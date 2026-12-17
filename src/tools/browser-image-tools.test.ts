import { suite, test } from '@testdeck/mocha'
import { expect } from 'chai'
import { QRCodeStyling } from '../core/qr-code-styling.js'
import ImageMaskPlugin from '../plugins/image-mask/index.js'
import { browserImageTools } from './browser-image-tools.js'

const globals = globalThis as unknown as { Image: unknown, XMLHttpRequest: unknown }

/** Run `fn` with an Image that records its crossOrigin and loads at once */
async function withImage(fn: () => Promise<unknown>) {
    const seen = new Array<string | null>()
    const original = globals.Image
    globals.Image = class {
        crossOrigin: string | null = null
        width = 10
        height = 10
        onload?: () => void
        set src(_value: string) {
            seen.push(this.crossOrigin)
            setTimeout(() => this.onload?.())
        }
    }
    try {
        await fn()
    } finally {
        globals.Image = original
    }
    return seen
}

/** Run `fn` with an XMLHttpRequest that records withCredentials and answers with a blob */
async function withRequest(fn: () => Promise<unknown>) {
    const seen = new Array<boolean>()
    const original = globals.XMLHttpRequest
    globals.XMLHttpRequest = class {
        withCredentials = false
        responseType = ''
        response = new window.Blob(['x'], { type: 'image/png' })
        onload?: () => void
        open() { }
        send() {
            seen.push(this.withCredentials)
            setTimeout(() => this.onload?.())
        }
    }
    try {
        await fn()
    } finally {
        globals.XMLHttpRequest = original
    }
    return seen
}

@suite('Test browserImageTools')
export class BrowserImageToolsTest {
    @test('Set crossOrigin on the image measured for its size')
    async size() {
        expect(await withImage(() => browserImageTools.getSize('https://example.com/a.png', 'anonymous'))).to.deep.equal(['anonymous'])
        expect(await withImage(() => browserImageTools.getSize('https://example.com/a.png'))).to.deep.equal([null])
    }

    @test('Fetch the image with credentials only for use-credentials')
    async fetch() {
        const load = (crossOrigin?: string) => withRequest(() => browserImageTools.toDataURL('https://example.com/a.png', crossOrigin))
        expect(await load('use-credentials')).to.deep.equal([true])
        expect(await load('anonymous')).to.deep.equal([false])
        expect(await load()).to.deep.equal([false])
    }

    @test('Pass crossOrigin from the options to both steps, for the image and the image mask')
    async options() {
        const calls = new Array<[string, unknown]>()
        const imageTools: typeof browserImageTools = {
            getSize: async (_src, crossOrigin) => {
                calls.push(['size', crossOrigin])
                return { width: 10, height: 10 }
            },
            toDataURL: async (_src, crossOrigin) => {
                calls.push(['data', crossOrigin])
                return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAQAAAAnOwc2AAAAEUlEQVR42mNk+M+AARiHsiAAcCIKAYwFoQ8AAAAASUVORK5CYII='
            }
        }
        ImageMaskPlugin.clearCache()
        await new QRCodeStyling({
            data: 'TEST',
            image: 'https://example.com/logo.png',
            imageOptions: { crossOrigin: 'use-credentials' },
            imageTools,
            plugins: [new ImageMaskPlugin({ image: 'https://example.com/mask.png', path: 'M 0 0 H 10 V 10 H 0 Z', crossOrigin: 'anonymous' })]
        }).serialize()
        expect(calls).to.have.deep.members([
            ['size', 'use-credentials'], ['data', 'use-credentials'],
            ['size', 'anonymous'], ['data', 'anonymous']
        ])
    }
}
