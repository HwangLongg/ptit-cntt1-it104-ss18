import React, { useState, useEffect, useReducer, useRef, useContext, useMemo, useCallback, createContext } from "react";


const TodoContext = createContext();

const initialState = JSON.parse(localStorage.getItem("todos")) || [];

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), text: action.text, completed: false }];
    case "DELETE":
      return state.filter(todo => todo.id !== action.id);
    case "TOGGLE":
      return state.map(todo =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
      );
    case "EDIT":
      return state.map(todo =>
        todo.id === action.id ? { ...todo, text: action.text } : todo
      );
    default:
      return state;
  }
}


function App() {
  const [todos, dispatch] = useReducer(todoReducer, initialState);


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoContext.Provider value={{ todos, dispatch }}>
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <div className="bg-white shadow-xl rounded-2xl p-6 w-[400px]">
          <h2 className="text-center text-2xl font-bold mb-4">Danh sách công việc</h2>
          <TodoInput />
          <TodoList />
          <TodoSummary />
        </div>
      </div>
    </TodoContext.Provider>
  );
}


function TodoInput() {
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
        Thêm
      </button>
    </div>
  );
}


function TodoList() {
  const { todos } = useContext(TodoContext);
  return (
    <ul className="mb-4">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

function TodoItem({ todo }) {
  const { dispatch } = useContext(TodoContext);

  const handleToggle = useCallback(() => {
    dispatch({ type: "TOGGLE", id: todo.id });
  }, [dispatch, todo.id]);

  const handleDelete = useCallback(() => {
    dispatch({ type: "DELETE", id: todo.id });
  }, [dispatch, todo.id]);

  return (
    <li className="flex justify-between items-center border-b py-2">
      <label className="flex items-center">
        <input type="checkbox" checked={todo.completed} onChange={handleToggle} />
        <span className={`ml-2 ${todo.completed ? "line-through text-gray-500" : ""}`}>
          {todo.text}
        </span>
      </label>
      <div>
        {}
        <button className="text-red-500 ml-2" onClick={handleDelete}>
          🗑
        </button>
      </div>
    </li>
  );
}


function TodoSummary() {
  const { todos } = useContext(TodoContext);

  const completed = useMemo(() => todos.filter(todo => todo.completed).length, [todos]);

  return (
    <p className="text-center text-green-600 font-semibold">
      {completed} / {todos.length} công việc đã hoàn thành
    </p>
  );
}

export default App;
