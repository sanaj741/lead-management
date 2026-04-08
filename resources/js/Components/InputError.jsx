export default function InputError({ message, className = '' }) {
    if (!message) {
        return null
    }

    return <p className={`field-error ${className}`}>{message}</p>
}
