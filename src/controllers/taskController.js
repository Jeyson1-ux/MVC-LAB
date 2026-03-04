import mongoose from 'mongoose';
import Task from '../models/taskModel.js';

export const createTasks = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

export const getTasks = async (req, res) => {
    try{
        if (req.params.id) {
            if (!mongoose. Types.ObjectId.isValid(req.params.id)) {
                return res.status(400).json({ message: "Invalid ID"});
            }

            const task = await Task.findById(req.params.id);
            
            if (!task) {
                return res.status(404).json({ message: "Task not found"});
            }

            return res.json(task);
        }

        const tasks = await Task.find();
        res.json(tasks); 
        
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
   
};

export const updateTask = async (req, res) => {
    try{
        const updatedTask = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true } //Returnerar uppdaterad task
    );

    res.json(updatedTask);

    } catch (error) {
        res.status(500).json({ message: error.message});
    }  
};

export const deleteTasks = async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    
    res.json({
        message: "Task deleted"
    });
};