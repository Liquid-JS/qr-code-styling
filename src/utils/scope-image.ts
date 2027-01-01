const escapePattern = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** At-rules holding rules, whose selectors are scoped like top-level ones */
const groupingRules = /^@(media|supports|layer|container|document|scope|starting-style)\b/i

/** Remove CSS comments in one linear pass; an unterminated comment is left as it is, as a regex match would */
function stripComments(css: string) {
    let out = ''
    let i = 0
    for (;;) {
        const open = css.indexOf('/*', i)
        const close = open < 0 ? -1 : css.indexOf('*/', open + 2)
        if (close < 0) return out + css.slice(i)
        out += css.slice(i, open)
        i = close + 2
    }
}

/** Split a selector list on its top-level commas */
function splitSelectors(prelude: string) {
    const parts = new Array<string>()
    let depth = 0
    let quote = ''
    let start = 0
    for (let i = 0; i < prelude.length; i++) {
        const c = prelude[i]
        if (quote) {
            if (c == '\\') i++
            else if (c == quote) quote = ''
        } else if (c == '"' || c == '\'') quote = c
        else if (c == '(' || c == '[') depth++
        else if (c == ')' || c == ']') depth--
        else if (c == ',' && !depth) {
            parts.push(prelude.substring(start, i))
            start = i + 1
        }
    }
    parts.push(prelude.substring(start))
    return parts
}

/** Call `scope` with each style rule's selector list, outside at-rules that hold no rules (`@keyframes`, `@font-face`…) */
function mapSelectors(css: string, scope: (prelude: string) => string) {
    let out = ''
    let prelude = ''
    // Per open block, whether its contents are rules
    const blocks = new Array<boolean>()
    const inRules = () => blocks.length == 0 || blocks[blocks.length - 1]
    for (let i = 0; i < css.length; i++) {
        const c = css[i]
        if (c == '"' || c == '\'') {
            // Copy strings as they are
            let j = i + 1
            while (j < css.length && css[j] != c) j += css[j] == '\\' ? 2 : 1
            prelude += css.substring(i, j + 1)
            i = j
        } else if (c == '{') {
            const trimmed = prelude.trim()
            const isAtRule = trimmed.startsWith('@')
            out += inRules() && !isAtRule ? scope(prelude) : prelude
            out += c
            prelude = ''
            blocks.push(isAtRule && groupingRules.test(trimmed))
        } else if (c == '}' || c == ';') {
            out += prelude + c
            prelude = ''
            if (c == '}') blocks.pop()
        } else prelude += c
    }
    return out + prelude
}

/**
 * Keep an SVG image that's drawn inline within another SVG to itself: add `suffix` to its ids and class names and
 * to the references to them inside it, and limit its style sheets' rules to the image
 *
 * - Ids and their references: `url(#id)` in attributes and style sheets, `#id` links, `#id` selectors,
 *   `aria-labelledby` and `aria-describedby` id lists, and `id.event` in animation timing. References to ids
 *   outside the image stay as they are.
 * - Class names in `class` attributes and `.name` selectors.
 * - Style rules apply to the whole document, so each selector gets the image's id in front; an image without an id
 *   gets `fallbackId`. `:root` and a leading `svg` stand for the image itself.
 */
export function scopeImage(root: Element, suffix: string, fallbackId: string) {
    const elements = [root, ...Array.from(root.getElementsByTagName('*'))]

    const ids = new Set<string>()
    const classes = new Set<string>()
    for (const element of elements) {
        const id = element.getAttribute('id')
        if (id) ids.add(id)
        for (const name of (element.getAttribute('class') || '').split(/\s+/))
            if (name) classes.add(name)
    }

    const rename = (names: Set<string>) => (name: string) => (names.has(name) ? name + suffix : name)
    const renameId = rename(ids)
    const renameClass = rename(classes)
    const pattern = (names: Set<string>) => Array.from(names, escapePattern).sort((a, b) => b.length - a.length).join('|')
    const idNames = pattern(ids)
    // url(#id), url('#id') or url("#id")
    const urls = new RegExp(`url\\(\\s*(['"]?)#(${idNames})\\1\\s*\\)`, 'g')
    const withUrls = (value: string) => value.replace(urls, (_m, quote: string, id: string) => `url(${quote}#${id}${suffix}${quote})`)
    // id.event in begin and end, e.g. "other.end+1s; 2s"
    const timing = new RegExp(`(^|[;\\s+-])(${idNames})\\.`, 'g')
    // #id and .class in a selector, not followed by more of a name
    const selectors = new RegExp(`([#.])(${idNames}${classes.size ? '|' + pattern(classes) : ''})(?![\\w-])`, 'g')

    const rootId = root.getAttribute('id')
    const scope = `#${rootId ? rootId + suffix : fallbackId}`
    const scopeSelector = (selector: string) => {
        const renamed = selector.replace(selectors, (match, kind: string, name: string) =>
            (kind == '#' ? ids : classes).has(name) ? `${kind}${name}${suffix}` : match
        )
        const start = renamed.length - renamed.trimStart().length
        const head = renamed.substring(0, start)
        const body = renamed.substring(start)
        const self = body.match(/^(:root|svg)(?![\w-])/i)
        return self ? head + scope + body.substring(self[0].length) : `${head}${scope} ${body}`
    }

    for (const element of elements) {
        const updates = new Array<[string | null, string, string]>()
        for (const { namespaceURI, name, value } of Array.from(element.attributes)) {
            const local = name.split(':').pop()
            let next: string
            if (name == 'id') next = renameId(value)
            else if (name == 'class') next = value.split(/(\s+)/).map(renameClass).join('')
            else if (local == 'href') next = value.startsWith('#') ? `#${renameId(value.substring(1))}` : value
            else if (name == 'aria-labelledby' || name == 'aria-describedby') next = value.split(/(\s+)/).map(renameId).join('')
            else if (name == 'begin' || name == 'end') next = value.replace(timing, (_m, before: string, id: string) => `${before}${id}${suffix}.`)
            else next = withUrls(value)
            if (next != value) updates.push([namespaceURI, name, next])
        }
        for (const [namespaceURI, name, value] of updates) element.setAttributeNS(namespaceURI, name, value)
        if (element == root && !rootId) root.setAttribute('id', fallbackId)

        if (element.localName == 'style' && element.textContent) {
            const css = element.textContent
            const next = withUrls(mapSelectors(stripComments(css), (prelude) => splitSelectors(prelude).map(scopeSelector).join(',')))
            if (next == css) continue
            // Keep a CDATA section, so the style sheet stays readable as HTML too
            const cdata = Array.from(element.childNodes).some((node) => node.nodeType == 4)
            while (element.firstChild) element.removeChild(element.firstChild)
            const document = element.ownerDocument
            element.appendChild(cdata ? document.createCDATASection(next) : document.createTextNode(next))
        }
    }
}
