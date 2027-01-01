import { suite, test } from '@testdeck/mocha'
import { DOMParser as XmlDomParser } from '@xmldom/xmldom'
import { expect } from 'chai'
import { scopeImage } from './scope-image.js'

const tag = (root: Element, name: string) => Array.from(root.getElementsByTagName(name))

// The browser's DOM, and xmldom on Node.js
for (const [name, Parser] of [['jsdom', DOMParser], ['xmldom', XmlDomParser]] as const) {
    const scoped = (source: string, suffix = '-x', fallbackId = 'img') => {
        const root = new Parser().parseFromString(source, 'text/xml').documentElement as unknown as Element
        scopeImage(root, suffix, fallbackId)
        return root
    }

    @suite(`Test scopeImage (${name})`)
    class ScopeImageTest {
        @test('Add the suffix to ids and the references to them')
        ids() {
            const root = scoped(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="logo">
            <linearGradient id="g"/><path id="p" fill="url(#g)" style="stroke: url('#g')" clip-path="url(#outside)"/>
            <use href="#p"/><use xlink:href="#p"/><title id="t">Logo</title><g aria-labelledby="t other"/>
            <animate id="a" begin="0s"/><animate begin="a.end+1s; 2s"/>
        </svg>`)
            expect(root.getAttribute('id')).to.equal('logo-x')
            expect(tag(root, 'linearGradient')[0].getAttribute('id')).to.equal('g-x')
            const path = tag(root, 'path')[0]
            expect(path.getAttribute('id')).to.equal('p-x')
            expect(path.getAttribute('fill')).to.equal('url(#g-x)')
            expect(path.getAttribute('style')).to.equal('stroke: url(\'#g-x\')')
            // Ids outside the image stay as they are
            expect(path.getAttribute('clip-path')).to.equal('url(#outside)')
            const uses = tag(root, 'use')
            expect(uses[0].getAttribute('href')).to.equal('#p-x')
            expect(uses[1].getAttributeNS('http://www.w3.org/1999/xlink', 'href')).to.equal('#p-x')
            expect(tag(root, 'g')[0].getAttribute('aria-labelledby')).to.equal('t-x other')
            expect(tag(root, 'animate')[1].getAttribute('begin')).to.equal('a-x.end+1s; 2s')
        }

        @test('Add the suffix to class names')
        classes() {
            const root = scoped('<svg xmlns="http://www.w3.org/2000/svg"><path class="cls-1  cls-2"/></svg>')
            expect(tag(root, 'path')[0].getAttribute('class')).to.equal('cls-1-x  cls-2-x')
        }

        @test('Limit style rules to the image')
        styles() {
            const root = scoped(`<svg xmlns="http://www.w3.org/2000/svg"><style><![CDATA[
            /* comment { */ .cls-1, path > .cls-1:not(#g) { fill: url(#g) }
            svg .cls-2, :root { fill: red }
            @media (min-width: 10px) { .cls-1 { opacity: .5 } }
            @keyframes spin { from { opacity: 0 } 50% { opacity: 1 } }
            @font-face { font-family: "a{b" }
            [data-x="a,b"], .other { fill: blue }
        ]]></style><linearGradient id="g"/><path class="cls-1 cls-2"/></svg>`)
            const style = tag(root, 'style')[0]
            expect(style.firstChild?.nodeType).to.equal(4)
            const css = (style.textContent || '').replace(/\s+/g, ' ').trim()
            expect(css).to.equal([
                '#img .cls-1-x, #img path > .cls-1-x:not(#g-x) { fill: url(#g-x) }',
                '#img .cls-2-x, #img { fill: red }',
                '@media (min-width: 10px) { #img .cls-1-x { opacity: .5 } }',
                '@keyframes spin { from { opacity: 0 } 50% { opacity: 1 } }',
                '@font-face { font-family: "a{b" }',
                '#img [data-x="a,b"], #img .other { fill: blue }'
            ].join(' '))
            expect(root.getAttribute('id')).to.equal('img')
        }

        @test('Strips comments from a large style sheet quickly')
        commentTime() {
            // Many comment openings that never close: a global regex rescans from each, growing quadratically; the
            // single pass doesn't
            const start = performance.now()
            scoped(`<svg xmlns="http://www.w3.org/2000/svg"><style>${'/**x'.repeat(80000)}</style><path class="cls-1"/></svg>`)
            expect(performance.now() - start).to.be.below(2000)
            // An unterminated comment is left as it is, so a real comment before a rule still scopes it
            const ok = scoped('<svg xmlns="http://www.w3.org/2000/svg"><style>/* c */ .cls-1 { fill: red }</style><path class="cls-1"/></svg>')
            expect((tag(ok, 'style')[0].textContent || '').trim()).to.equal('#img .cls-1-x { fill: red }')
        }
    }
    void ScopeImageTest
}
