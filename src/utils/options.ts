import { ErrorCorrectionLevel, Mode, TypeNumber } from '@liquid-js/qrcode-generator/lib/qrcode/QRCodeMinimal.js'
import { browserImageTools } from '../tools/browser-image-tools.js'
import { DrawArgs } from '../types/helper.js'
import { ColorElementValue } from './color.js'
import { Gradient, sanitizeGradient } from './gradient.js'

export enum DotType {
    dot = 'dot',
    randomDot = 'random-dot',
    rounded = 'rounded',
    extraRounded = 'extra-rounded',
    verticalLine = 'vertical-line',
    horizontalLine = 'horizontal-line',
    classy = 'classy',
    classyRounded = 'classy-rounded',
    square = 'square',
    smallSquare = 'small-square',
    diamond = 'diamond',
    wave = 'wave',
    heart = 'heart',
    star = 'star',
    weave = 'weave',
    pentagon = 'pentagon',
    hexagon = 'hexagon',
    octagon = 'octagon',
    circuit = 'circuit',
    zebraHorizontal = 'zebra-horizontal',
    zebraVertical = 'zebra-vertical',
    blocksHorizontal = 'blocks-horizontal',
    blocksVertical = 'blocks-vertical',
    blobs = 'blobs',
    soft = 'soft'
}

export enum CornerDotType {
    dot = 'dot',
    square = 'square',
    heart = 'heart',
    extraRounded = 'extra-rounded',
    classy = 'classy',
    inpoint = 'inpoint',
    outpoint = 'outpoint',
    star = 'star',
    pentagon = 'pentagon',
    hexagon = 'hexagon',
    octagon = 'octagon',
    diamond = 'diamond'
}

export enum CornerSquareType {
    dot = 'dot',
    square = 'square',
    extraRounded = 'extra-rounded',
    classy = 'classy',
    inpoint = 'inpoint',
    outpoint = 'outpoint',
    centerCircle = 'center-circle'
}

export enum ShapeType {
    square = 'square',
    circle = 'circle'
}

export enum ImageMode {
    /**
     * Place image in the center of the code
     */
    center = 'center',
    /**
     * Place image over the center of the code
     */
    overlay = 'overlay',
    /**
     * Use image as background, draw dots over it
     */
    background = 'background'
}

export interface GeneratorMask {
    /**
     * Matrix indexed as mask[x][y]; false hides the segment at [x, y]
     *
     * The QR code occupies [startX, startX + count) × [startY, startY + count), with count as passed to
     * Plugin.applyMask; it must lie inside the mask with the requested padding and its corners visible,
     * or an error is thrown.
     * Remaining segments are filled pseudo-randomly.
     *
     * With a mask, the shape is square and the QR code is drawn from [0, 0], with extra segments outside the
     * viewBox. Options that extend the image size are ignored, except the image margin in ImageMode.background.
     */
    mask: boolean[][]
    /** Mask column where the QR code starts */
    startX: number
    /** Mask row where the QR code starts */
    startY: number
    /**
     * Center the gradient at the mask bounds instead of the QR code (scaled proportionally either way)
     *
     * @default false
     */
    fitGradient?: boolean
}

/**
 * Mask applied to the QR code, with its rendering data
 */
export interface AppliedMask extends GeneratorMask {
    /** QR code size in segments */
    count: number
    /** Segment size */
    dotSize: number
    /** Position of the mask's [0, 0] segment within the SVG */
    x: number
    y: number
}

export interface Plugin {
    /**
     * Modify the options before rendering
     */
    configure?: (options: Options) => Options | undefined | void
    /**
     * Add (or hide) QR code segments, e.g. to fit a QR code into a custom shape, the same way
     * ShapeType.circle fits it inside a circle
     *
     * @param count QR code size in segments
     * @param padding Mask rows and columns required on each side of the QR code (1 in ImageMode.background)
     * @returns Segment mask; if undefined, try the next plugin or draw without a mask
     */
    applyMask?: (count: number, padding: number) => GeneratorMask | undefined | void
    /**
     * Draw a single dot
     *
     * @returns Dot element; if undefined, try to use the next plugin or the default function
     */
    drawDot?: (args: DrawArgs) => SVGElement | undefined | void
    /**
     * Draw corner dot
     *
     * @returns Corner dot element; if undefined, try to use the next plugin or the default function
     */
    drawCornerDot?: (args: DrawArgs) => SVGElement | undefined | void
    /**
     * Draw corner square
     *
     * @returns Corner square element and corner mask (used with ImageMode.background); if undefined, try to use the next plugin or the default function
     */
    drawCornerSquare?: (args: DrawArgs) => readonly [SVGElement, SVGElement] | undefined | void
    /**
     * Alter the generated SVG, e.g. add borders
     */
    postProcess?: (svg: SVGSVGElement, options: Options, colors: {
        dots?: ColorElementValue
        background?: ColorElementValue
    }) => void | Promise<void>
}

export interface Options {
    /** Use a custom DOM domplementation */
    document: Document
    /** Use a custom image fetching & serializaton implementation */
    imageTools?: typeof browserImageTools
    /**
     * @ignore
     * @deprecated kept for compatibility with older extensions, use options.size
     */
    width: number
    /**
     * @ignore
     * @deprecated kept for compatibility with older extensions, use options.size
     */
    height: number
    /** @ignore */
    size: number
    /** @ignore Mask applied to the QR code */
    mask?: AppliedMask
    /** The data will be encoded in the QR code */
    data: string
    /** The image will be copied to the center of the QR code */
    image?: string | Buffer | Blob
    /**
     * QR code shape
     *
     * @default ShapeType.square
     */
    shape: `${ShapeType}`
    /** Options will be passed to `@liquid-js/qrcode-generator` lib */
    qrOptions: {
        typeNumber: TypeNumber
        mode?: `${Mode}`
        /** @default ErrorCorrectionLevel.Q */
        errorCorrectionLevel: `${ErrorCorrectionLevel}`
    }
    imageOptions: {
        /**
         * Image mode
         *
         * @default ImageMode.center
         */
        mode: `${ImageMode}`
        /**
         * Fill blank areas of the code with selected color
         */
        fill: {
            /**
             * Color of QR dots
             *
             * @default "rgba(255,255,255,0.75)"
             */
            color: string
            /** Gradient of Corners Dot */
            gradient?: Gradient
        }
        /**
         * Coefficient of the image size
         *
         * @default 0.4
         */
        imageSize: number
        /**
         * Margin of the image (in blocks)
         *
         * @default 0
         */
        margin: number
        /**
         * CORS setting for loading the image from a link in the browser; `use-credentials` sends cookies with it
         *
         * [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLImageElement/crossOrigin)
         */
        crossOrigin?: string
    }
    dotsOptions: {
        /**
         * QR dot size (in pixels)
         *
         * @default 10
         */
        size: number
        /**
         * Color of QR dots
         *
         * @default "#000"
         */
        color: string
        /** Gradient of QR dots */
        gradient?: Gradient
        /**
         * Style of QR dots
         *
         * @default DotType.square
         */
        type: `${DotType}`
    }
    /** Corners Square options, omitted values match dots */
    cornersSquareOptions?: {
        /** Color of Corners Square */
        color?: string
        /** Gradient of Corners Square */
        gradient?: Gradient
        /** Style of Corners Square */
        type?: `${CornerSquareType | DotType}`
    }
    /** Corners Dot options, omitted values match squares */
    cornersDotOptions?: {
        /** Color of Corners Dot */
        color?: string
        /** Gradient of Corners Dot */
        gradient?: Gradient
        /** Style of Corners Dot */
        type?: `${CornerDotType | DotType}`
    }
    /** QR background styling options, false to disable background */
    backgroundOptions?: {
        /** Background roundnes, from 0 (square) to 1 (circle) */
        round?: number
        /** Background color */
        color?: string
        /** Background Gradient */
        gradient?: Gradient
        /**
         * Margin (in blocks) between background and the QR code
         *
         * @default 0
         */
        margin?: number
    } | false
    /** `import { stringToBytesFuncs } from "@liquid-js/qr-code-styling/kanji";` to add Kanji support */
    stringToBytesFuncs?: { [encoding: string]: (s: string) => number[] }
    plugins?: Plugin[]
}

export const defaultOptions: Options = {
    document: undefined as never,
    shape: ShapeType.square,
    /* eslint-disable @typescript-eslint/no-deprecated -- kept for older extensions */
    width: undefined as never,
    height: undefined as never,
    /* eslint-enable @typescript-eslint/no-deprecated */
    size: undefined as never,
    data: '',
    qrOptions: {
        typeNumber: TypeNumber[0],
        mode: undefined,
        errorCorrectionLevel: ErrorCorrectionLevel.Q
    },
    imageOptions: {
        mode: ImageMode.center,
        imageSize: 0.4,
        crossOrigin: undefined,
        margin: 0,
        fill: {
            color: 'rgba(255,255,255,0.75)'
        }
    },
    dotsOptions: {
        type: DotType.square,
        color: '#000',
        size: 10
    }
}

export function sanitizeOptions(options: Options): Options {
    const newOptions = { ...options }

    newOptions.imageOptions = {
        ...newOptions.imageOptions,
        imageSize: Math.min(1, Number(newOptions.imageOptions.imageSize)) || 1,
        margin: Number(newOptions.imageOptions.margin),
        fill: {
            ...newOptions.imageOptions.fill
        }
    }

    if (newOptions.imageOptions.mode == ImageMode.overlay) newOptions.imageOptions.margin = 0
    if (newOptions.imageOptions.fill.gradient) {
        newOptions.imageOptions.fill.gradient = sanitizeGradient(newOptions.imageOptions.fill.gradient)
    }

    newOptions.dotsOptions = {
        ...newOptions.dotsOptions
    }
    if (newOptions.dotsOptions.gradient) {
        newOptions.dotsOptions.gradient = sanitizeGradient(newOptions.dotsOptions.gradient)
    }
    // Ensure integer dot size
    newOptions.dotsOptions.size = Math.round(Math.max(0, newOptions.dotsOptions.size) || 10)

    if (newOptions.cornersSquareOptions) {
        newOptions.cornersSquareOptions = {
            ...newOptions.cornersSquareOptions
        }
        if (newOptions.cornersSquareOptions.gradient) {
            newOptions.cornersSquareOptions.gradient = sanitizeGradient(newOptions.cornersSquareOptions.gradient)
        }
    }

    if (newOptions.cornersDotOptions) {
        newOptions.cornersDotOptions = {
            ...newOptions.cornersDotOptions
        }
        if (newOptions.cornersDotOptions.gradient) {
            newOptions.cornersDotOptions.gradient = sanitizeGradient(newOptions.cornersDotOptions.gradient)
        }
    }

    if (newOptions.backgroundOptions) {
        newOptions.backgroundOptions = {
            ...newOptions.backgroundOptions
        }
        if (newOptions.backgroundOptions.gradient) {
            newOptions.backgroundOptions.gradient = sanitizeGradient(newOptions.backgroundOptions.gradient)
        }
    }

    if (!newOptions.document) newOptions.document = document

    return newOptions
}
