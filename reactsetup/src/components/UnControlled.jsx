import { useRef } from "react";

export const UnControlled = () => {
    const inputRef = useRef(null);
    return (
        <>
        <input ref={inputRef} type="text" className="border p-2 rounded " />
          Value: {inputRef.current?.value}
        </>
    )
}
