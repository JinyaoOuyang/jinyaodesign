const TurndownService = require('turndown')

function isTrackingPixel(src) {
    if (!src) return false
    const url = URL.parse(src, 'https://medium.com')
    return url !== null &&
        (url.hostname === 'medium.com' || url.hostname.endsWith('.medium.com')) &&
        url.pathname === '/_/stat'
}

const turndown = new TurndownService({ headingStyle: 'atx' })
turndown.addRule('mediumTrackingPixel', {
    filter: node => node.nodeName === 'IMG' && isTrackingPixel(node.getAttribute('src')),
    replacement: () => '',
})

function importMediumContent(html) {
    const images = Array.from(html.matchAll(/<img\b[^>]*?\s+src=["']([^"']+)["']/gi), match => match[1])
    return {
        mdBody: turndown.turndown(html),
        coverImage: images.find(src => !isTrackingPixel(src)) || '',
    }
}

module.exports = { importMediumContent, isTrackingPixel }
