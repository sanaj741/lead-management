export default function SecondaryButton({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            disabled={disabled}
            className={`button-secondary ${className}`}
        >
            {children}
        </button>
    )
}
