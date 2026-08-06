import React, { useReducer, useState } from "react";

const initialState = [];

function todoReducer(state, action) {
    switch (action.type) {
        case "ADD":
            return [
                ...state,
                {
                    id: Date.now(),
                    text: action.payload,
                    completed: false,
                },
            ];

        case "DELETE":
            return state.filter((todo) => todo.id !== action.payload);

        case "EDIT":
            return state.map((todo) =>
                todo.id === action.payload.id
                    ? { ...todo, text: action.payload.text }
                    : todo
            );

        case "TOGGLE":
            return state.map((todo) =>
                todo.id === action.payload
                    ? { ...todo, completed: !todo.completed }
                    : todo
            );

        default:
            return state;
    }
}

export default function TodoApp() {
    const [todos, dispatch] = useReducer(todoReducer, initialState);
    const [text, setText] = useState("");

    return (
        <div>
            <h2>Todo App</h2>

            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter todo"
            />

            <button
                onClick={() => {
                    if (text.trim()) {
                        dispatch({ type: "ADD", payload: text });
                        setText("");
                    }
                }}
            >
                Add
            </button>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span
                            onClick={() =>
                                dispatch({ type: "TOGGLE", payload: todo.id })
                            }
                            style={{
                                textDecoration: todo.completed ? "line-through" : "none",
                                cursor: "pointer",
                            }}
                        >
                            {todo.text}
                        </span>

                        <button
                            onClick={() => {
                                const updated = prompt("Edit Todo", todo.text);
                                if (updated) {
                                    dispatch({
                                        type: "EDIT",
                                        payload: {
                                            id: todo.id,
                                            text: updated,
                                        },
                                    });
                                }
                            }}
                        >
                            Edit
                        </button>

                        <button
                            onClick={() =>
                                dispatch({ type: "DELETE", payload: todo.id })
                            }
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}