import express from 'express';
import Task from '../models/taskModel.js';

const router = express.Router();

//static
router.get('/tasksHub', async (req, res) => {
    const tasks = await Task.find();
    res.render('tasks/tasksHub', {tasks});
});

//Alla användare fast med webbsidan
router.get("/", async (req, res) => {
    const tasks = await Task.find();
    res.render('tasks/list', { tasks, message: req.flash('Success') });
});

router.get('/create', (req,res) => {
    res.render('tasks/create');
});



router.post("/", async (req, res) => {
    const { title, description} = req.body;
    await Task.create({ title, description });
    req.flash('Success', 'Task Created!');
    res.redirect('/tasks');
});

//Visa en task från databasen - dynamic
router.get("/:id", async (req, res) => {
    const task = await Task.findById(req.params.id);
    res.render('tasks/view', { task });
});


router.get('/:id/edit', async (req, res) => {
    const task = await Task.findById(req.params.id);
    res.render('tasks/edit', { task });
});

router.put('/:id', async (req, res) => {
    const { title, description } = req.body;
    await Task.findByIdAndUpdate(req.params.id, {title, description});
    req.flash('Success', 'Task Updated');
    res.redirect('/tasks');
});

router.delete('/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    req.flash('Success', 'Task deleted!');
    res.redirect('/tasks');
});

export default router;