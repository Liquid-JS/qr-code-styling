# QR Code Styling

[![GitHub license](https://img.shields.io/github/license/Liquid-JS/qr-code-styling.svg)](https://github.com/Liquid-JS/qr-code-styling/blob/master/LICENSE)
[![npm](https://img.shields.io/npm/dm/@liquid-js/qr-code-styling.svg)](https://www.npmjs.com/package/@liquid-js/qr-code-styling)
[![scope](https://img.shields.io/npm/v/@liquid-js/qr-code-styling.svg)](https://www.npmjs.com/package/@liquid-js/qr-code-styling)

Styled QR codes as SVG, PNG or canvas in the browser and Node.js: dot and corner shapes, gradients, logos, borders, image masks, and Wi-Fi, vCard and calendar plugins.

**[Docs](https://qrky.to/docs/qr-styling/quickstart/)** · **[Generator](https://qrky.to/generator/link/)** · **[API reference](https://liquid-js.github.io/qr-code-styling/)** · **[CLI](https://qrky.to/docs/qr-styling-cli/quickstart/)**

<p>
<a href="https://qrky.to/generator/link/"><img src="https://raw.githubusercontent.com/Liquid-JS/qr-code-styling/master/.github/assets/example-border.png" width="170" alt="A round code in a purple-to-blue gradient, with a border reading Make your QR codes pop with QRky.to" /></a>
<a href="https://qrky.to/generator/link/"><img src="https://raw.githubusercontent.com/Liquid-JS/qr-code-styling/master/.github/assets/example-background.png" width="170" alt="A round code with soft dots over a background image" /></a>
<a href="https://qrky.to/generator/link/"><img src="https://raw.githubusercontent.com/Liquid-JS/qr-code-styling/master/.github/assets/example-image-mask.png" width="170" alt="A code filling a pink heart, drawn with the image mask plugin" /></a>
<a href="https://qrky.to/generator/link/"><img src="https://raw.githubusercontent.com/Liquid-JS/qr-code-styling/master/.github/assets/example-overlay.png" width="170" alt="A blue code with circuit corners and a logo over it" /></a>
</p>

Every code above was drawn by this library, and each one opens [qrky.to](https://qrky.to/).

## Installation

    npm install @liquid-js/qr-code-styling

## Features

-   **Shapes**: 25 dot shapes, corner square and corner dot shapes, and square or round codes.
-   **Colours**: solid colours or linear and radial gradients for the dots, corners and background.
-   **Logos and images**: in the centre, behind the code, or over it.
-   **Borders**: frames with rounded corners and text along them, with their fonts embedded.
-   **Image masks**: fill a shape or a logo with the code.
-   **Data plugins**: Wi-Fi networks, vCard contacts and calendar events, ready to scan.
-   **Your own shapes**: plugins that draw dots and corners with SVG.
-   **Output**: SVG that opens in design tools, PNG, JPEG and WebP downloads, or a canvas; SVG on Node.js.
-   **TypeScript**: typed options, and the same import in the browser and on Node.js.

## Design it visually

<a href="https://qrky.to/"><img src="https://raw.githubusercontent.com/Liquid-JS/qr-code-styling/master/.github/assets/banner.png" width="100%" alt="Design your QR code at qrky.to: the free generator built on this library, with no sign-up, SVG and PNG downloads, and the options to use in your code" /></a>

Design a code in the [QRky generator](https://qrky.to/generator/link/) and copy its **JSON config** into your code. Plugins are listed there by entry point; create them with `new`, as in [Plugins](#plugins). To make many codes in one design, e.g. in CI or for print, use [QR Code Styling CLI](https://qrky.to/docs/qr-styling-cli/quickstart/) with the generator's **CLI config**.

## Usage

### Browser

```HTML
<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <title>QR Code Styling</title>
</head>

<body>
    <canvas id="code" style="width: 300px; height: 300px"></canvas>
    <button type="button"
        id="dl">Download</button>
    <script type="module">
        import { QRCodeStyling, browserUtils } from 'https://unpkg.com/@liquid-js/qr-code-styling/lib/qr-code-styling.js'

        const qrCode = new QRCodeStyling({
            data: 'https://www.example.com/',
            image: './logo.svg',
            shape: 'circle',
            dotsOptions: {
                type: 'soft',
                gradient: {
                    type: 'linear',
                    rotation: Math.PI / 4,
                    colorStops: [
                        { offset: 0, color: '#a855f7' },
                        { offset: 1, color: '#29c6fa' }
                    ]
                }
            },
            cornersSquareOptions: {
                type: 'extra-rounded'
            },
            backgroundOptions: {
                color: '#ffffff',
                margin: 3,
                round: 1
            },
            imageOptions: {
                margin: 1,
                imageSize: 0.5
            }
        })

        // In device pixels, so the code stays sharp
        const canvas = document.getElementById('code')
        canvas.width = canvas.clientWidth * devicePixelRatio
        canvas.height = canvas.clientHeight * devicePixelRatio
        browserUtils.drawOnCanvas(qrCode, canvas)

        document.getElementById('dl').addEventListener('click', () => {
            browserUtils.download(qrCode, { extension: 'png' }, { width: 1200, height: 1200 })
        })
    </script>
</body>

</html>
```

`drawOnCanvas` draws the code at four times the size its SVG gives and lets the browser scale it to the canvas, which is quick. Call it again after `qrCode.update(...)`. It also takes the SVG from `qrCode.serialize()`, e.g. one you've already made.

PNG, JPEG and WebP downloads are drawn larger and scaled down with a Lanczos filter instead, for the finest detail. That takes a moment for a large image, so to keep the page responsive meanwhile, give `download` a function that scales in a worker:

```js
// resize-worker.js
import { lanczos } from '@liquid-js/qr-code-styling/resize'

onmessage = ({ data: { image, width, height }, ports: [port] }) => {
    const resized = lanczos(image, width, height)
    port.postMessage(resized, [resized.data.buffer])
}
```

```js
// On the page: each call gets its answer on a channel of its own
const worker = new Worker(new URL('./resize-worker.js', import.meta.url), { type: 'module' })
const resize = (image, width, height) => new Promise(resolve => {
    const { port1, port2 } = new MessageChannel()
    port1.onmessage = ({ data }) => resolve(data)
    worker.postMessage({ image, width, height }, [image.data.buffer, port2])
})

await browserUtils.download(qrCode, { extension: 'png' }, { width: 1200, height: 1200 }, false, resize)
```

`drawToCanvas` and `drawOnCanvas` take the same function as their third argument, for a canvas drawn as downloads are.

<img align="right" src="https://raw.githubusercontent.com/Liquid-JS/qr-code-styling/master/src/assets/border.png" width="240" alt="A code with two borders, the outer one reading Scan the QR code" /> `qrCode.append(element)` inserts the SVG into the page instead, and updates it with the code. It suits demos and debugging: the SVG's ids and style sheets then share the page with everything else on it, including other codes.

### Shapes and image modes

Shape and mode options take string values, typed as template literals of their enums, e.g. `` `${DotType}` ``, so
`type: 'rounded'` and `type: DotType.rounded` are the same. The enums are named exports of the main entry point.

| Option                      | Type                                   | Values                                                                                                                                                                                                                                                                                                                                                                               | Default            |
| --------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `dotsOptions.type`          | `` `${DotType}` ``                     | `'square'`, `'dot'`, `'random-dot'`, `'rounded'`, `'extra-rounded'`, `'vertical-line'`, `'horizontal-line'`, `'classy'`, `'classy-rounded'`, `'small-square'`, `'diamond'`, `'wave'`, `'heart'`, `'star'`, `'weave'`, `'pentagon'`, `'hexagon'`, `'octagon'`, `'circuit'`, `'zebra-horizontal'`, `'zebra-vertical'`, `'blocks-horizontal'`, `'blocks-vertical'`, `'blobs'`, `'soft'` | `'square'`         |
| `cornersSquareOptions.type` | `` `${CornerSquareType \| DotType}` `` | `'square'`, `'dot'`, `'extra-rounded'`, `'classy'`, `'inpoint'`, `'outpoint'`, `'center-circle'`, or any dot type                                                                                                                                                                                                                                                                    | `dotsOptions.type` |
| `cornersDotOptions.type`    | `` `${CornerDotType \| DotType}` ``    | `'square'`, `'dot'`, `'heart'`, `'extra-rounded'`, `'classy'`, `'inpoint'`, `'outpoint'`, `'star'`, `'pentagon'`, `'hexagon'`, `'octagon'`, `'diamond'`, or any dot type                                                                                                                                                                                                             | `dotsOptions.type` |
| `imageOptions.mode`         | `` `${ImageMode}` ``                   | `'center'`: the image in the centre, with no dots behind it; `'overlay'`: the image over the centre's dots; `'background'`: the image behind the code, with the dots over it                                                                                                                                                                                                         | `'center'`         |

A corner shape draws the corner's 7 × 7 ring or 3 × 3 centre as one shape, and a dot type draws it with dots of that
shape; a name in both, e.g. `'dot'`, is the corner shape. An omitted corner dot type follows `dotsOptions.type`, not
the corner square's; its colour follows the corner square's.

`imageOptions.mode` replaced `hideBackgroundDots` in 4.0.0: `hideBackgroundDots: true`, the old default, is
`mode: 'center'`, and `hideBackgroundDots: false` is `mode: 'overlay'`.

```ts
import { CornerSquareType, DotType, ImageMode, QRCodeStyling } from '@liquid-js/qr-code-styling'

const qrCode = new QRCodeStyling({
    data: 'https://www.example.com/',
    image: 'https://www.example.com/logo.svg',
    dotsOptions: { type: DotType.rounded },
    cornersSquareOptions: { type: CornerSquareType.extraRounded },
    cornersDotOptions: { type: 'dot' },
    imageOptions: { mode: ImageMode.overlay, imageSize: 0.4 }
})
```

The [customisation guide](https://qrky.to/docs/qr-styling/customisation/) and the
[generator](https://qrky.to/generator/link/) show every shape.

### Plugins

Plugins are default exports of their own entry points, passed as instances in the `plugins` option. Several plugins, or several instances of one, can be combined.

#### Borders

`BorderPlugin` draws a frame around the code, with text along it. To create a QR code with a complex border:

```ts
import BorderPlugin from '@liquid-js/qr-code-styling/border-plugin'
import FontFacesPlugin from '@liquid-js/qr-code-styling/font-faces-plugin'

const qrCode = new QRCodeStyling({
    plugins: [
        new BorderPlugin({
            round: 1,
            size: 2,
            color: '#20c9dc'
        }),
        new BorderPlugin({
            round: 1,
            size: 60,
            color: '#4267b2',
            text: {
                font: 'sans-serif',
                color: '#e9ebee',
                size: 30,
                top: {
                    content: 'Scan the'.toUpperCase()
                },
                bottom: {
                    content: 'QR code'.toUpperCase()
                }
            }
        }),
        /**
         * Embed fonts used with BorderPlugin
         *
         * Not needed when using standard or local fonts, but recommended for portability and consistency; use
         * subsetting if possible to reduce the generated file size.
         */
        new FontFacesPlugin([{
            font: 'sans-serif',
            src: `url(data:font/otf;base64,d09GMgABAA...)`
        }])
    ]
    // ...other options
})
```

#### Data plugins

Data plugins fill in the code's data, so a scan joins a network, saves a contact or adds an event:

```ts
import WiFiPlugin from '@liquid-js/qr-code-styling/wifi-plugin'
import VCardPlugin from '@liquid-js/qr-code-styling/vcard-plugin'
import EventPlugin from '@liquid-js/qr-code-styling/event-plugin'

const wifi = new QRCodeStyling({
    plugins: [new WiFiPlugin({ ssid: 'Guest', password: 'SuperSecret123', encryption: 'WPA' })]
})

const contact = new QRCodeStyling({
    plugins: [new VCardPlugin({
        fullName: 'Jane Smith',
        company: 'Example Ltd',
        email: [{ type: 'work', value: 'jane.smith@example.com' }],
        phone: [{ type: 'cell', value: '+1 555 0100' }]
    })]
})

const meetup = new QRCodeStyling({
    plugins: [new EventPlugin({
        summary: 'Design meetup',
        start: '2027-03-04T18:00:00Z',
        end: '2027-03-04T20:00:00Z',
        location: 'Example Hall, London'
    })]
})
```

On Node.js, the event plugin needs `ical-generator`, and the vCard plugin `vcards-js` and `vcf`.

#### Image mask

`ImageMaskPlugin` fits the QR code into an area of an image outlined by a path, e.g. to fill a logo or a shape with QR code segments, and draws the image behind the code. The largest square inside the area (preferring squares closer to its center) holds the QR code itself, the rest of the area is filled with random segments. The image is independent of `options.image`, so the code can still have its own logo or background image.

```ts
import ImageMaskPlugin from '@liquid-js/qr-code-styling/image-mask-plugin'

const qrCode = new QRCodeStyling({
    plugins: [
        new ImageMaskPlugin({
            image: 'https://example.com/heart.png',
            // Area to fill with QR code segments, in the image's viewBox (pixels for a raster image)
            path: 'M 256 464 C 120 360 32 270 32 158 A 114 114 0 0 1 256 128 A 114 114 0 0 1 480 158 C 480 270 392 360 256 464 Z',
            fillRule: 'nonzero'
        })
    ]
    // ...other options
})
```

Background and border options are ignored, as the image defines the size of the output. Leave an even gap between the path and the shape's edge in the image, so the code doesn't run into it.

An SVG image is drawn inline. Its ids and class names get the suffix `-image-mask` (`imageMaskSuffix`), and its style rules apply only inside it, so it can't restyle the logo or the code. The image's root element gets the id `image-mask` if it has none.

See [Image mask](https://qrky.to/docs/qr-styling/image-mask/) for every option, four samples, and what keeps the code scannable.

#### Your own shapes

A simple plugin example to customize QR code dots:

```ts
import { svgPath, type DrawArgs } from '@liquid-js/qr-code-styling/plugin-utils'

const qrCode = new QRCodeStyling({
    plugins: [
        {
            drawDot: (args: DrawArgs): SVGElement | undefined => {
                const { size, x, y, document } = args

                const element = document.createElementNS('http://www.w3.org/2000/svg', 'path')
                // Insert your own SVG path definition, or implement neighbour-aware logic through args.getNeighbor()
                element.setAttribute(
                    'd',
                    svgPath`M ${x} ${y}
                        v ${size}
                        h ${size / 2}
                        a ${size / 2} ${size / 2} 0 0 0 0 ${-size}
                        z`
                )

                return element
            }
        }
    ]
    // ...other options
})
```

See [Border plugin](https://github.com/Liquid-JS/qr-code-styling/blob/master/src/plugins/border.ts) and [figures](https://github.com/Liquid-JS/qr-code-styling/tree/master/src/figures) for further reference.

### Node

> ⚠️ **Note**: make sure to install peer dependencies when running on Node (not needed for browser environments)
>
>     npm install @liquid-js/qrcode-generator @xmldom/xmldom
>
> `file-type` and `sharp` are only needed for codes with an image, and load when the first image renders:
>
>     npm install file-type sharp

```js
import { QRCodeStyling } from '@liquid-js/qr-code-styling'
import { writeFile } from 'fs/promises'
import PDFDocument from 'pdfkit'
import SVGtoPDF from 'svg-to-pdfkit'

const qrCode = new QRCodeStyling({
    data: 'https://www.example.com/',
    image: 'https://qrky.to/favicon.png',
    dotsOptions: {
        color: '#4267b2',
        type: 'rounded',
        size: 10
    },
    backgroundOptions: {
        color: '#e9ebee',
        margin: 1
    },
    imageOptions: {
        margin: 1,
        imageSize: 0.5
    }
})

const svgCode = await qrCode.serialize()

const { width, height } = qrCode.size
const buffers = []
const doc = new PDFDocument({ size: [width, height] })
doc.on('data', (v) => buffers.push(v))
const buffer = await new Promise((resolve) => {
    doc.on('end', () => {
        resolve(Buffer.concat(buffers))
    })
    SVGtoPDF(doc, svgCode, 0, 0, {
        width,
        height,
        assumePt: true
    })
    doc.end()
})
await writeFile('qr.pdf', buffer)
```

### Kanji support

For Kanji mode to work, import `stringToBytesFuncs` from `@liquid-js/qr-code-styling/kanji` and include it with the config.

```js
import { Mode, QRCodeStyling } from '@liquid-js/qr-code-styling'
import { stringToBytesFuncs } from '@liquid-js/qr-code-styling/kanji'

const qrCode = new QRCodeStyling({
    data: '漢字',
    qrOptions: {
        mode: Mode.kanji
    },
    stringToBytesFuncs
    // ...other options
})
```

### Upgrading from extensions

Before version `5.0.0`, the library supported a single `postProcess` hook through `applyExtension`. Existing extensions still work as `plugins: [{ postProcess: extensionFn }]`.

## License

[MIT License](https://github.com/Liquid-JS/qr-code-styling/blob/master/LICENSE)
