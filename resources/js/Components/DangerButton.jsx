export default function DangerButton({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            disabled={disabled}
            className={`button-danger ${className}`}
        >
            {children}
        </button>
    )
}
