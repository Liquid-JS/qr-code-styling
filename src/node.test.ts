import { readFile } from 'node:fs/promises'
import { suite, test } from '@testdeck/mocha'
import { expect } from 'chai'
import { QRCodeStyling } from './node.js'

@suite('Node')
export class NodeTest {
    @test('A code without an image renders to SVG')
    async withoutImage() {
        const svg = await new QRCodeStyling({ data: 'https://example.com' }).serialize()
        expect(svg).to.match(/<svg[\s>]/)
        expect(svg).not.to.contain('<image')
    }

    @test('A code with an image embeds it, loading what images need on first use')
    async withImage() {
        const image = await readFile(new URL('./assets/facebook.png', import.meta.url))
        const svg = await new QRCodeStyling({ data: 'https://example.com', image }).serialize()
        expect(svg).to.contain('<image')
        expect(svg).to.contain('data:image/png;base64,')
    }

    @test('An SVG image is drawn as SVG, with or without an XML declaration before it')
    async svgImage() {
        const plain = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><circle cx="5" cy="5" r="5"/></svg>'
        const declared = '\uFEFF<?xml version="1.0" encoding="UTF-8"?>\n<!-- A comment -->\n'
            + '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">\n'
            + '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><circle cx="5" cy="5" r="5"/></svg>'
        for (const image of [plain, declared]) {
            const svg = await new QRCodeStyling({ data: 'https://example.com', image: Buffer.from(image) }).serialize()
            // In the code itself, as the browser draws an SVG image, rather than linked as an image of no known type
            expect(svg).to.contain('<circle')
            expect(svg).not.to.contain('data:undefined')
        }
    }

    @test('An image is told from SVG quickly, whatever comes before its first element')
    async svgCheckTime() {
        // Comments the check doesn't reach an <svg> after, here because of a stylesheet instruction: a check that let a
        // comment run past its --> would try each way of grouping them, doubling the time with each one
        const image = '<!---->'.repeat(30) + '<?xml-stylesheet href="a.css"?>'
            + '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><circle cx="5" cy="5" r="5"/></svg>'
        const start = performance.now()
        await new QRCodeStyling({ data: 'https://example.com', image: Buffer.from(image) }).serialize()
        expect(performance.now() - start).to.be.below(2000)
    }

    @test('An image given as a Blob embeds as one given as a Buffer')
    async blobImage() {
        const png = await readFile(new URL('./assets/facebook.png', import.meta.url))
        const svg = await new QRCodeStyling({ data: 'https://example.com', image: new Blob([png]) }).serialize()
        expect(svg).to.contain(`data:image/png;base64,${png.toString('base64')}`)
    }

    @test('An SVG image keeps text beyond ASCII as it is')
    async svgImageText() {
        const image = Buffer.from('<?xml version="1.0" encoding="UTF-8"?>\n'
            + '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="10"><text>Café №1</text></svg>')
        const svg = await new QRCodeStyling({ data: 'https://example.com', image }).serialize()
        expect(svg).to.contain('Café №1')
    }
}
