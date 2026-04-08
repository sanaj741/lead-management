export function appUrl(path = '') {
    const base =
        document.body?.dataset?.appUrl ||
        window.__APP_URL__ ||
        ''

    if (!path) {
        return base || '/'
    }

    if (/^[a-z][a-z\d+\-.]*:\/\//i.test(path)) {
        return path
    }

    const normalizedBase = base.replace(/\/$/, '')
    const normalizedPath = path.startsWith('/') ? path : `/${path}`

    return `${normalizedBase}${normalizedPath}`
}

export function currentPath(url = '') {
    return (url || '').split('?')[0]
}

export function pathIsActive(path = '', target = '') {
    if (target.endsWith('/*')) {
        const prefix = target.slice(0, -2)
        return path === prefix || path.startsWith(`${prefix}/`)
    }

    return path === target
}
