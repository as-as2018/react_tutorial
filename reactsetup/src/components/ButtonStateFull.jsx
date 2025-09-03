import { useState } from "react";

export const ButtonStateFull = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 text-white p-2 rounded cursor-pointer"
      >
        Click me
      </button>
      <span>{count}</span>
    </>
  );
};
