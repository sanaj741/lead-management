export default function PrimaryButton({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            disabled={disabled}
            className={`button-primary ${className}`}
        >
            {children}
        </button>
    )
}
