import express from 'express';
import { verifyAPIKey } from '../middleware/verifyAPIKey.js';
// I backend, speciella routes först
// importera controller funktioner
import {
    createTasks,
    getTasks, 
    updateTask, 
    deleteTasks
} from "../controllers/taskController.js";


//Här skapar vi router
const Router = express.Router();

// POST /api/tasks/:id
Router.post('/', createTasks);


// GET /api/tasks/:id
Router.get('/', getTasks);

//GET id
Router.get('/:id', getTasks);


// PUT /api/tasks/:id
Router.put('/:id', updateTask); // I ES modules, namn måste matcha

// DELETE/api/tasks/:id
Router.delete('/:id', deleteTasks);


export default Router;

// När en request kommer in sker det olika grejer
//Om vi har t.ex GET /api/tasks
// Flöde:

// 1. server.js tar emot request

// 2. Den ser /api/tasks

// 3. Skickar den till taskRoutes

// 4. router.get("/") matchar

// 5. getTasks körs

// 6. Databasen frågas

// 7. JSON skickas tillbaka

// 8. Detta är backendens livscykel.