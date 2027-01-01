import { svgAttr } from '../../utils/svg.js'

/** CSS pixels per unit of an absolute length */
const units: Record<string, number | undefined> = { '': 1, 'px': 1, 'pt': 4 / 3, 'pc': 16, 'in': 96, 'cm': 96 / 2.54, 'mm': 96 / 25.4, 'q': 96 / 101.6 }

/** An absolute, positive length in pixels; `undefined` for percentages, relative units or anything else */
function length(value: string | null) {
    // Digits with an optional fraction, or a fraction alone: one way to match, so a long value fails in linear time
    const match = value?.trim().match(/^\+?((?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)([a-z]*)$/i)
    const scale = match ? units[match[2].toLowerCase()] : undefined
    const result = match && scale ? parseFloat(match[1]) * scale : NaN
    return result > 0 ? result : undefined
}

/** An image's area in the coordinates of the mask's path */
export interface ImageFrame {
    x: number
    y: number
    width: number
    height: number
}

/**
 * The area of an image, `element` as drawn inline, in the coordinates of the mask's path: an SVG's `viewBox`, or
 * `0 0 width height` for an SVG without one, which then gets that `viewBox` so its content keeps its proportions at
 * any size. Other images, and an SVG without a usable `width` or `height`, take the measured `size`.
 */
export function frameImage(element: Element, size: { width: number, height: number }): ImageFrame {
    if (element.localName != 'svg') return { x: 0, y: 0, ...size }

    const viewBox = (element.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(parseFloat)
    if (viewBox.length == 4 && viewBox.every(Number.isFinite) && viewBox[2] > 0 && viewBox[3] > 0) {
        const [x, y, w, h] = viewBox
        return { x, y, width: w, height: h }
    }

    const width = length(element.getAttribute('width')) ?? size.width
    const height = length(element.getAttribute('height')) ?? size.height
    element.setAttribute('viewBox', svgAttr`0 0 ${width} ${height}`)
    return { x: 0, y: 0, width, height }
}
