import { Link } from '@inertiajs/react'

export default function Pagination({ links = [] }) {
    if (!links.length) {
        return null
    }

    return (
        <div className="pagination">
            {links.map((link, index) => (
                <Link
                    key={`${link.label}-${index}`}
                    href={link.url || ''}
                    preserveScroll
                    className={`pagination-link ${link.active ? 'active' : ''} ${
                        !link.url ? 'disabled' : ''
                    }`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    )
}
