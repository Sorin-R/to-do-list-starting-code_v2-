import React, { useState, useEffect } from 'react';
import './App.css';
import { getTodos, createTodo, removeTodo } from './util';

const App = () => {
  const [todo, setTodo] = useState({
    description: '',
  });
  const [todoList, setTodoList] = useState([]);
  const [error, setError] = useState();

  const fetchTodos = async () => {
    try {
      const data = await getTodos();
      setTodoList(data);
      setError('');
    } catch (fetchError) {
      setError(fetchError.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeTodo(id);
      setError('');
      await fetchTodos();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await createTodo(todo);
      setTodo({ description: '' });
      setError('');
      await fetchTodos();
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);
  return (
    <div className="App">
      <h1>To-Do List</h1>
      <form onSubmit={(e) => handleSubmit(e)}>
        <input
          type="text"
          value={todo.description}
          onChange={(event) => {
            setTodo({ ...todo, description: event.target.value });
          }}
        ></input>
        <button type="submit">Add Todo</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ol>
        {todoList?.map((todoItem) => (
          <li
            key={todoItem.todo_id}
            onClick={() => {
              handleDelete(todoItem.todo_id);
            }}
          >
            {todoItem.description}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default App;
