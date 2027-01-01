import { suite, test } from '@testdeck/mocha'
import { expect } from 'chai'
import VCardPlugin from './vcard.js'

const build = (options: ConstructorParameters<typeof VCardPlugin>[0]) => {
    const holder = { qrOptions: {} } as { data?: string, qrOptions: object }
    new VCardPlugin(options).configure?.(holder as never)
    return holder.data ?? ''
}

@suite('Test VCardPlugin')
export class VCardPluginTest {
    @test('Re-cases the messenger social profile and drops the charset parameter')
    messenger() {
        const data = build({ fullName: 'Jane Doe', social: [{ type: 'messenger', value: 'jane.doe' }] })
        expect(data).to.match(/X-SOCIALPROFILE;type=Messenger;/)
        expect(data).not.to.match(/CHARSET=UTF-8/i)
    }

    @test('Builds a card with many social profiles without a pathological slowdown')
    largeCard() {
        // Every generated property line has its colon before the value, so the cleanup passes never rescan
        const social = Array.from({ length: 4000 }, () => ({ type: 'messenger' as const, value: 'jane.doe' }))
        const start = performance.now()
        const data = build({ fullName: 'Jane Doe', social })
        expect(performance.now() - start).to.be.below(2000)
        expect(data).to.contain('type=Messenger;')
    }
}
