/**
 * @license -------------------------------------------------------------------
 *    module: Lanczos Resampling
 *       src: http://blog.yoz.sk/2010/11/lanczos-resampling-with-actionscript/
 *   authors: Jozef Chutka
 * copyright: (c) 2009-2010 Jozef Chutka
 *   license: MIT
 * -------------------------------------------------------------------
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */

export type Kernel = (size: number, x: number) => number

export enum KernelType {
    Lanczos = 'lanczos',
    Linear = 'linear'
}

const CACHE_PRECISION = 1000

export const Kernels: { [P in KernelType]: Kernel } = {
    [KernelType.Lanczos]: (size, x) => {
        if (x >= size || x <= -size) return 0
        if (x === 0) return 1
        const xpi = x * Math.PI
        return size * Math.sin(xpi) * Math.sin(xpi / size) / (xpi * xpi)
    },
    [KernelType.Linear]: (size, x) => {
        x = Math.abs(x)
        if (x <= 1) return (1 - x) * size
        return 0
    }
}

function createCache(kernel: Kernel, cachePrecision: number, filterSize: number) {
    const cache = new Float64Array(filterSize * filterSize * cachePrecision)
    const iPrecision = 1.0 / cachePrecision
    for (let cacheKey = 0; cacheKey < cache.length; cacheKey++) {
        const value = kernel(filterSize, Math.sqrt(cacheKey * iPrecision))
        cache[cacheKey] = value < 0 ? 0 : value
    }
    return cache
}

/**
 * Where an output row or column reads from: the first source index of each, how many it reads, and the kernel term of
 * each read (`stride` per row or column).
 */
function taps(size: number, sourceSize: number, scale: number, inverse: number, filterSize: number, curve: number) {
    const last = sourceSize - 1
    const stride = 2 * filterSize + 2
    const start = new Int32Array(size)
    const count = new Int32Array(size)
    const terms = new Float64Array(size * stride)
    for (let o = 0; o < size; o++) {
        const sourcePixel = (o + 0.5) * inverse
        let begin = sourcePixel - filterSize
        if (begin < 0) begin = 0
        let end = sourcePixel + filterSize
        if (end > last) end = last
        const offset = o * scale - sourcePixel
        let n = 0
        for (let s = begin >> 0; s <= end; s++)
            terms[o * stride + n++] = (s + offset) * (s + offset) * curve
        start[o] = begin >> 0
        count[o] = n
    }
    return { start, count, terms, stride }
}

/**
 * Resample `source` (RGBA, `sourceWidth` × `sourceHeight`) into `target` (RGBA, `width` × `height`).
 */
export function resample(
    source: Uint8ClampedArray,
    sourceWidth: number,
    sourceHeight: number,
    target: Uint8ClampedArray,
    width: number,
    height: number,
    kernel = Kernels[KernelType.Lanczos]
): void {
    const sX = width / sourceWidth
    const sY = height / sourceHeight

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
    // As the original: both directions are scaled by sX
    const inverse = 1.0 / sX
    const curve = Math.min(1, sX) * Math.min(1, sX)
    const cachePrecision = CACHE_PRECISION
    const cache = createCache(kernel, cachePrecision, filterSize)
    const cacheSize = cache.length

    const columns = taps(width, sourceWidth, 1.0 / width, inverse, filterSize, curve)
    const rows = taps(height, sourceHeight, 1.0 / height, inverse, filterSize, curve)
    const values = new Float64Array(columns.stride * rows.stride)

    // Colour weighted by alpha, so transparent pixels, stored as black, don't darken the edges next to them; an opaque
    // image is read as it is.
    let opaque = true
    for (let i = 3; i < source.length; i += 4) {
        if (source[i] != 255) {
            opaque = false
            break
        }
    }
    let colour: Uint8ClampedArray | Float64Array = source
    if (!opaque) {
        colour = new Float64Array(source.length)
        for (let i = 0; i < source.length; i += 4) {
            const alpha = source[i + 3] / 255
            colour[i] = source[i] * alpha
            colour[i + 1] = source[i + 1] * alpha
            colour[i + 2] = source[i + 2] * alpha
            colour[i + 3] = source[i + 3]
        }
    }

    for (let y = 0; y < height; y++) {
        const y1b = rows.start[y]
        const yn = rows.count[y]
        const yt = y * rows.stride
        for (let x = 0; x < width; x++) {
            const x1b = columns.start[x]
            const xn = columns.count[x]
            const xt = x * columns.stride
            let i = 0
            let total = 0
            for (let j = 0; j < yn; j++) {
                const distanceY = rows.terms[yt + j]
                for (let k = 0; k < xn; k++) {
                    const key = (columns.terms[xt + k] + distanceY) * cachePrecision >> 0
                    total += values[i++] = key < cacheSize ? cache[key] : 0
                }
            }
            total = 1.0 / total
            i = 0
            let a = 0
            let r = 0
            let g = 0
            let b = 0
            for (let j = 0; j < yn; j++) {
                const y2 = (y1b + j) * sourceWidth
                for (let k = 0; k < xn; k++) {
                    const value = values[i++] * total
                    const idxi = (y2 + x1b + k) * 4
                    r += colour[idxi] * value
                    g += colour[idxi + 1] * value
                    b += colour[idxi + 2] * value
                    a += colour[idxi + 3] * value
                }
            }
            const idx = (y * width + x) * 4
            if (!opaque) {
                const unweight = a > 0 ? 255 / a : 0
                r *= unweight
                g *= unweight
                b *= unweight
            }
            target[idx] = r
            target[idx + 1] = g
            target[idx + 2] = b
            target[idx + 3] = a
        }
    }
}

/**
 * Scales an image to `width` × `height` pixels: a function such as `lanczos`, or one that hands the image to a worker
 * and returns a promise of its answer.
 */
export type Resize = (image: ImageData, width: number, height: number) => ImageData | Promise<ImageData>

/**
 * Scale `image` to `width` × `height` pixels with the Lanczos filter of raster downloads, e.g. for `drawOnCanvas`. It
 * needs nothing from the page, so it runs in a worker as well.
 */
export function lanczos(image: ImageData, width: number, height: number): ImageData {
    if (image.width == width && image.height == height)
        return image
    const resized = new ImageData(width, height)
    resample(image.data, image.width, image.height, resized.data, width, height)
    return resized
}
