import { QRCodeStyling } from '../core/qr-code-styling.js'
import { RecursivePartial } from '../types/helper.js'
import { CanvasOptions, defaultCanvasOptions, sanitizeCanvasOptions } from '../utils/canvas-options.js'
import { mergeDeep } from '../utils/merge.js'
import { lanczos, Resize } from './resize.js'

export enum FileExtension {
    svg = 'svg',
    png = 'png',
    jpeg = 'jpeg',
    webp = 'webp'
}

function createCanvas(width: number, height: number): HTMLCanvasElement | OffscreenCanvas {
    try {
        return new OffscreenCanvas(width, height)
    } catch (_) {
        // Fallback to regular canvas element
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        return canvas
    }
}

/**
 * Draw the code `aaFactor` times the size its SVG gives, by default at least twice as large as it fits within
 * `width` × `height` pixels, keeping its proportions, to be scaled to `width` × `height` of `size`; `x` and `y` centre
 * it in the area.
 */
async function drawLarge(xml: string | undefined, width: number, height: number, aaFactor?: number) {
    const match = xml?.match(/viewBox="([^"]+)"/i)
    if (!xml || !match) return
    const viewBox = match[1].split(/\s+/g).map(parseFloat)

    const fit = Math.min(width / viewBox[2], height / viewBox[3])
    const size = { width: Math.max(1, Math.round(viewBox[2] * fit)), height: Math.max(1, Math.round(viewBox[3] * fit)) }

    // Ensure pixel-perfect rendering of SVG to avoid artefact, then downscale to requested size
    const factor = aaFactor ?? Math.ceil(2 * fit)
    const [x, y, w, h] = viewBox.map(v => v * factor)
    const dx = ((x % 1) + 1) % 1
    const dy = ((y % 1) + 1) % 1

    const container = new DOMParser().parseFromString(xml, 'text/xml')
    const svg = container.getElementsByTagName('svg')[0]
    if (!svg) return
    svg.setAttribute('width', w.toFixed(10))
    svg.setAttribute('height', h.toFixed(10))
    const source = '<?xml version="1.0" standalone="no"?>\r\n' + new XMLSerializer().serializeToString(svg)

    const image = new Image()
    await new Promise((resolve, reject) => {
        image.onload = resolve
        image.onerror = image.onabort = reject
        // As text rather than base64, which can't hold characters outside Latin-1, e.g. in a border's text
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source)
    })

    const aaCanvas = createCanvas(Math.ceil(w + dx + 2), Math.ceil(h + dy + 2))
    const ctx = aaCanvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(image, dx + 1, dy + 1, w, h)
    return {
        canvas: aaCanvas,
        ctx,
        size,
        x: Math.floor((width - size.width) / 2),
        y: Math.floor((height - size.height) / 2)
    }
}

/**
 * Draw the code to fit within `width` × `height` pixels, scaled down with `resize`; `x` and `y` centre it in the area
 */
async function drawCode(xml: string | undefined, width: number, height: number, resize: Resize) {
    const code = await drawLarge(xml, width, height)
    if (!code) return
    const { canvas, ctx, size, x, y } = code
    return { data: await resize(ctx.getImageData(0, 0, canvas.width, canvas.height), size.width, size.height), x, y }
}

/**
 * Create a canvas of the given size and draw the code on it, as for raster downloads: drawn at least twice as large,
 * then scaled down with `resize`, by default `lanczos` from `@liquid-js/qr-code-styling/resize`.
 */
export function drawToCanvas(
    qrCode: QRCodeStyling,
    options?: RecursivePartial<CanvasOptions>,
    resize: Resize = lanczos
): { canvas: HTMLCanvasElement, canvasDrawingPromise: Promise<void> | undefined } | undefined {
    const { width, height, margin } = options
        ? sanitizeCanvasOptions(mergeDeep(defaultCanvasOptions, options) as CanvasOptions)
        : defaultCanvasOptions

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height

    const canvasDrawingPromise = qrCode.serialize().then(xml => drawCode(xml, width - 2 * margin, height - 2 * margin, resize)).then((code) => {
        if (code) canvas.getContext('2d')?.putImageData(code.data, margin + code.x, margin + code.y)
    })

    return { canvas, canvasDrawingPromise }
}

/**
 * Draw the code on a canvas, replacing what's on it. The code fills the canvas (centred, keeping its proportions).
 *
 * This is the way to show a code on a page. Inserting the SVG (`append`) suits demos and debugging, but the SVG's
 * ids and style sheets then share the page with everything else on it, including other codes.
 *
 * `qrCode` is a code or its SVG, e.g. from `serialize()`. Size the canvas in device pixels for a sharp image:
 *
 * ```js
 * canvas.width = canvas.clientWidth * devicePixelRatio
 * canvas.height = canvas.clientHeight * devicePixelRatio
 * await browserUtils.drawOnCanvas(qrCode, canvas)
 * ```
 *
 * The code is drawn at four times the size its SVG gives, and the browser scales that to the canvas, which is quick;
 * by halves while it's more than twice the canvas's size, as one step would skip pixels and leave edges jagged.
 * Given `resize`, it's drawn and scaled down as raster downloads are instead (see `download`).
 */
export async function drawOnCanvas(
    qrCode: QRCodeStyling | string | undefined,
    canvas: HTMLCanvasElement | OffscreenCanvas,
    resize?: Resize
): Promise<void> {
    const xml = typeof qrCode == 'object' ? await qrCode.serialize() : qrCode
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (resize) {
        const code = await drawCode(xml, canvas.width, canvas.height, resize)
        if (!code) return
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.putImageData(code.data, code.x, code.y)
    } else {
        const code = await drawLarge(xml, canvas.width, canvas.height, 4)
        if (!code) return
        let drawing = code.canvas
        while (drawing.width >= 2 * code.size.width) {
            const half = createCanvas(Math.round(drawing.width / 2), Math.round(drawing.height / 2))
            half.getContext('2d')?.drawImage(drawing, 0, 0, half.width, half.height)
            drawing = half
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(drawing, code.x, code.y, code.size.width, code.size.height)
    }
}

/**
 * Download the code as a file, or share it with `share` where the browser can. PNG, JPEG and WebP images are drawn at
 * least twice as large and scaled down with `resize`, by default `lanczos` from `@liquid-js/qr-code-styling/resize`.
 * For a large image that takes a moment, e.g. about a tenth of a second for 840 × 840 pixels on a laptop and longer on
 * a phone. To keep the page responsive meanwhile, run it in a worker:
 *
 * ```js
 * // resize-worker.js
 * import { lanczos } from '@liquid-js/qr-code-styling/resize'
 *
 * onmessage = ({ data: { image, width, height }, ports: [port] }) => {
 *     const resized = lanczos(image, width, height)
 *     port.postMessage(resized, [resized.data.buffer])
 * }
 *
 * // on the page: each call gets its answer on a channel of its own
 * const worker = new Worker(new URL('./resize-worker.js', import.meta.url), { type: 'module' })
 * const resize = (image, width, height) => new Promise(resolve => {
 *     const { port1, port2 } = new MessageChannel()
 *     port1.onmessage = ({ data }) => resolve(data)
 *     worker.postMessage({ image, width, height }, [image.data.buffer, port2])
 * })
 * await browserUtils.download(qrCode, { extension: 'png' }, { width: 1200, height: 1200 }, false, resize)
 * ```
 */
export async function download(
    qrCode: QRCodeStyling,
    downloadOptions?: { name?: string, extension: `${FileExtension}` },
    options?: RecursivePartial<CanvasOptions>,
    share = false,
    resize: Resize = lanczos
): Promise<void> {
    let extension: `${FileExtension}` = FileExtension.png
    let name = 'qr'

    if (downloadOptions) {
        if (downloadOptions.name) {
            name = downloadOptions.name
        }
        if (downloadOptions.extension) {
            extension = downloadOptions.extension
        }
    }

    let url: string
    if (extension.toLowerCase() === 'svg') {
        const source = await qrCode.serialize()
        if (!source) return
        url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source)
    } else {
        const res = drawToCanvas(qrCode, options, resize)
        if (!res) return
        const { canvas, canvasDrawingPromise } = res
        await canvasDrawingPromise
        url = canvas.toDataURL(`image/${extension}`)
    }

    const blob = await (await fetch(url)).blob()
    downloadURI(blob, `${name}.${extension}`, share)
}

export function downloadURI(uri: string | Blob, name: string, share = false): void {
    const isBlob = uri instanceof Blob
    if (uri instanceof Blob) {
        if (share) {
            const file = new File([uri], name, { type: uri.type })
            if (navigator.canShare?.({ files: [file] })) {
                try {
                    navigator.share({ files: [file] }).catch((err) => {
                        if (err.name == 'AbortError')
                            return
                        console.warn(err)
                        downloadURI(uri, name)  // Fallback
                    })
                    return
                } catch (err) {
                    console.error(err)
                }
            }
        }
        uri = URL.createObjectURL(uri)
    }
    const link = document.createElement('a')
    link.download = name
    link.href = uri
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    if (isBlob)
        setTimeout(() => URL.revokeObjectURL(uri), 60_000)
}
