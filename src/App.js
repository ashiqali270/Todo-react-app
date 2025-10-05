import './App.css';
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [todotext, setTodoText] = useState('');

  const handleInputChange = (event) => {
    setTodoText(event.target.value);
  };

  const addTodo = () => {
    if (!todotext.trim()) return;

    const todoItem = {
      todo_text: todotext,
      completed: false,
    };
    setTodos([...todos, todoItem]);
    setTodoText('');
  };

  const completeTodo = (index) => {
    const todosCopy = [...todos];
    const item = todosCopy[index];
    item.completed = true;
    todosCopy[index] = item;
    setTodos(todosCopy);
  };

  const deleteTodo = (index) => {
    const todosCopy = [...todos];
    todosCopy.splice(index, 1);
    setTodos(todosCopy);
  };

  return (
    <div className="container">
      <h1>Todo App</h1>
      <div className="todo-input">
        <input
          type="text"
          className="todo-input-text"
          placeholder="Enter todo text"
          value={todotext}
          onChange={handleInputChange}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map((todo, index) => (
          <li
            className={todo.completed ? "completed" : ""}
            key={index.toString()}
          >
            <span>{todo.todo_text}</span>
            <button
              className="complete-button"
              onClick={() => completeTodo(index)}
              disabled={todo.completed} 
            >
              Complete
            </button>
            <button
              className="delete-button"
              onClick={() => deleteTodo(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
