const formidable = require('formidable');
const { create: createTodo, get, remove } = require('../model/todo');

const create = (req, res) => {
  const form = formidable({});

  form.parse(req, async (parseError, fields) => {
    if (parseError) {
      return res.status(400).json({
        error: 'Could not process form data.',
      });
    }

    const rawDescription = fields.description;
    const description = Array.isArray(rawDescription)
      ? rawDescription[0]
      : rawDescription;

    if (!description) {
      return res.status(400).json({
        error: 'Description is required.',
      });
    }

    try {
      const { rows } = await createTodo(description);
      return res.status(201).json(rows[0]);
    } catch (error) {
      return res.status(500).json({
        error: 'Unable to create todo.',
      });
    }
  });
};

const read = async (req, res) => {
  try {
    const { rows } = await get();
    return res.status(200).json(rows);
  } catch (error) {
    return res.status(500).json({
      error: 'Unable to fetch todos.',
    });
  }
};

const removeTodo = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      error: 'Todo id is required.',
    });
  }

  try {
    await remove(id);
    return res.status(200).json({
      message: 'Todo removed.',
    });
  } catch (error) {
    return res.status(500).json({
      error: 'Unable to remove todo.',
    });
  }
};

module.exports = {
  create,
  read,
  removeTodo,
};
