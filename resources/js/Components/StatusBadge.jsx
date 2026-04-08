
export default function StatusBadge({ tone = 'slate', children }) {
    return (
        <span className={`status-badge status-${tone}`}>
            {children}
        </span>
    )
}
