let tasks = [];

// GET all tasks
const getTasks = (req, res) => {
    res.json(tasks);
};

// CREATE task
const createTask = (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({
            message: "Task text is required"
        });
    }

    const task = {
        id: Date.now(),
        text,
        completed: false,
        createdAt: new Date()
    };

    tasks.push(task);

    res.status(201).json(task);
};

// UPDATE task
const updateTask = (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(
        task => task.id === id
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { text, completed } = req.body;

    if (text !== undefined) {
        task.text = text;
    }

    if (completed !== undefined) {
        task.completed = completed;
    }

    res.json(task);
};

// DELETE task
const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(
        task => task.id === id
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks = tasks.filter(
        task => task.id !== id
    );

    res.json({
        message: "Task deleted successfully"
    });
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};