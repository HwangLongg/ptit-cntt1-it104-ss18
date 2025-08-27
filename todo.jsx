import React, { useState, useContext, useRef } from "react";
import { TodoContext } from "../App";

export default function TodoInput() {
  const { dispatch } = useContext(TodoContext);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef();

  const handleAdd = () => {
    if (!text.trim()) {
      setError("Vui lòng nhập tên công việc!");
      return;
    }
    dispatch({ type: "ADD", text });
    setText("");
    setError("");
    inputRef.current.focus();
  };

  return (
    <div className="mb-4">
      <input
        ref={inputRef}
        type="text"
        placeholder="Nhập công việc..."
        className="border rounded-md p-2 w-full mb-2"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mt-2 w-full"
        onClick={handleAdd}
      >
        adđ
      </button>
    </div>
  );
}
