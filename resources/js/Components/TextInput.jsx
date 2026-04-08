import { forwardRef, useImperativeHandle, useRef } from 'react'

const TextInput = forwardRef(function TextInput(
    { className = '', isFocused = false, type = 'text', ...props },
    ref,
) {
    const localRef = useRef(null)

    useImperativeHandle(ref, () => localRef.current)

    return (
        <input
            {...props}
            type={type}
            className={`field-input ${className}`}
            ref={isFocused ? (element) => element?.focus() : localRef}
        />
    )
})

export default TextInput
