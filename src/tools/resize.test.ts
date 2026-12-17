import { suite, test } from '@testdeck/mocha'
import { expect } from 'chai'
import { Kernel, Kernels, KernelType, resample } from './resize.js'

/** The resampling loop as it was before it was sped up, kept to check the output doesn't change */
function original(sdata: Uint8ClampedArray, cwidth: number, cheight: number, width: number, height: number, kernel: Kernel) {
    const ddata = new Uint8ClampedArray(width * height * 4)
    const values = new Array<number>()
    const sX = width / cwidth
    const sY = height / cheight

    let filterSize = 3
    if (sX > 0.01 && sY > 0.01 && sX < 1 && sY < 1) {
        if (sX <= 0.2 || sY <= 0.2) {
            filterSize = 2
        } else if (sX <= 0.05 || sY <= 0.05) {
            filterSize = 1
        } else {
            filterSize = 3
        }
    }
    const sw1 = cwidth - 1
    const sh1 = cheight - 1
    const isx = 1.0 / sX
    const isy = 1.0 / sX
    const cw = 1.0 / width
    const ch = 1.0 / height
    const csx = Math.min(1, sX) * Math.min(1, sX)
    const csy = Math.min(1, sX) * Math.min(1, sX)
    const cachePrecision = 1000
    const cache: { [key: number]: number } = {}
    const max = filterSize * filterSize * cachePrecision
    for (let cacheKey = 0; cacheKey < max; cacheKey++) {
        const value = kernel(filterSize, Math.sqrt(cacheKey / cachePrecision))
        cache[cacheKey] = value < 0 ? 0 : value
    }
    let y = height

    while (y--) {
        const sourcePixelY = (y + 0.5) * isy
        let y1b = sourcePixelY - filterSize
        if (y1b < 0) y1b = 0
        let y1e = sourcePixelY + filterSize
        if (y1e > sh1) y1e = sh1
        const cy = y * ch - sourcePixelY
        const y3 = y * width
        let x = width
        while (x--) {
            const sourcePixelX = (x + 0.5) * isx
            let x1b = sourcePixelX - filterSize
            if (x1b < 0) x1b = 0
            let x1e = sourcePixelX + filterSize
            if (x1e > sw1) x1e = sw1
            const cx = x * cw - sourcePixelX
            let i = 0
            let total = 0
            for (let y1 = y1b >> 0; y1 <= y1e; y1++) {
                const distanceY = (y1 + cy) * (y1 + cy) * csy
                for (let x1 = x1b >> 0; x1 <= x1e; x1++) {
                    total += values[i++] = cache[((x1 + cx) * (x1 + cx) * csx + distanceY) * cachePrecision >> 0] || 0
                }
            }
            total = 1.0 / total
            i = 0
            let a = 0
            let r = 0
            let g = 0
            let b = 0
            for (let y1 = y1b >> 0; y1 <= y1e; y1++) {
                const y2 = y1 * cwidth
                for (let x1 = x1b >> 0; x1 <= x1e; x1++) {
                    const value = values[i++] * total
                    const idxi = ((y2 + x1) >> 0) * 4
                    r += sdata[idxi] * value
                    g += sdata[idxi + 1] * value
                    b += sdata[idxi + 2] * value
                    a += sdata[idxi + 3] * value
                }
            }
            const idx = ((x + y3) >> 0) * 4
            ddata[idx] = r
            ddata[idx + 1] = g
            ddata[idx + 2] = b
            ddata[idx + 3] = a
        }
    }
    return ddata
}

/** Opaque pixels with hard edges, as a drawn code has, and some noise; the same for the same arguments */
function pixels(width: number, height: number, seed: number) {
    const data = new Uint8ClampedArray(width * height * 4)
    let state = seed
    const random = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4
            const module = ((x / 7 | 0) * 31 + (y / 7 | 0) * 17) % 3 == 0
            data[i] = module ? 20 : 240 + random() * 15
            data[i + 1] = module ? 40 : random() * 255
            data[i + 2] = module ? 200 : 250
            data[i + 3] = 255
        }
    }
    return data
}

@suite
export class ResizeTest {
    @test
    'Resample an opaque image to the same bytes as before it was sped up'() {
        const sizes: Array<[number, number, number, number]> = [
            [480, 480, 239, 239],
            [482, 482, 239, 239],
            [602, 602, 300, 300],
            [300, 300, 97, 97],
            [96, 96, 300, 300],
            [500, 320, 233, 149],
            [320, 500, 149, 233],
            [400, 400, 60, 60],
            [700, 700, 9, 9],
            [64, 64, 63, 63]
        ]
        let seed = 1
        for (const kernel of [Kernels[KernelType.Lanczos], Kernels[KernelType.Linear]]) {
            for (const [sw, sh, w, h] of sizes) {
                const source = pixels(sw, sh, seed++)
                const target = new Uint8ClampedArray(w * h * 4)
                resample(source, sw, sh, target, w, h, kernel)
                const expected = original(source, sw, sh, w, h, kernel)
                const differing = target.findIndex((v, i) => v !== expected[i])
                expect(differing, `${sw}×${sh} → ${w}×${h}`).to.equal(-1)
            }
        }
    }

    @test
    'Keep transparent pixels from darkening the edges next to them'() {
        // White on the left, transparent (stored as black) on the right, as around a code with a light background
        const width = 60
        const height = 20
        const source = new Uint8ClampedArray(width * height * 4)
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width / 2; x++)
                source.set([255, 255, 255, 255], (y * width + x) * 4)
        }
        for (const [w, h] of [[23, 7], [30, 10], [13, 5]]) {
            const target = new Uint8ClampedArray(w * h * 4)
            resample(source, width, height, target, w, h)
            const edge = new Array<string>()
            for (let i = 0; i < target.length; i += 4) {
                if (target[i + 3] > 0 && Math.min(target[i], target[i + 1], target[i + 2]) < 254)
                    edge.push(target.slice(i, i + 4).join(','))
            }
            expect(edge, `${w}×${h}`).to.deep.equal([])
        }
    }
}
