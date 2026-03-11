const parseJSON = async (response) => {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
};

export const createTodo = async (todo) => {
  const formData = new FormData();
  formData.append('description', todo.description);

  const response = await fetch('/api/todo/create', {
    method: 'POST',
    body: formData,
  });

  const data = await parseJSON(response);

  if (!response.ok) {
    throw new Error(data?.error || 'Failed to create todo.');
  }

  return data;
};

export const getTodos = async () => {
  const response = await fetch('/api/todos');
  const data = await parseJSON(response);

  if (!response.ok) {
    throw new Error(data?.error || 'Failed to fetch todos.');
  }

  return data || [];
};

export const removeTodo = async (id) => {
  const response = await fetch(`/api/todo/${id}`, {
    method: 'DELETE',
  });
  const data = await parseJSON(response);

  if (!response.ok) {
    throw new Error(data?.error || 'Failed to remove todo.');
  }

  return data;
};
