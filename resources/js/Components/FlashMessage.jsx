export default function FlashMessage({ message, tone = 'success' }) {
    if (!message) {
        return null
    }

    return <div className={`flash ${tone === 'error' ? 'flash-error' : 'flash-success'}`}>{message}</div>
}
