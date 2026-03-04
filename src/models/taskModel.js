import mongoose from 'mongoose';

// Skapar ett schema (en mall för hur en Task ska se ut i databasen)

const taskSchema = new mongoose.Schema({
    title: {
        type: String, //text
        required: true // Måste finnas
    },

    description: {
        type: String,
    },

    completed: {
        type:Boolean, // Antingen sant eller falskt att den är klar
        default: false // Om inget anges kommer den att säga falskt för ingen förvirring
    },

    user: {
        type: mongoose.Schema.Types.ObjectId, // referend-id
        ref: "User" // refererar till User-modellen
    }

    }, {
        timestamps: true // skapar createdAt och updatedAt automatiskt
    });

//Skapar en modell för schemat
const Task = mongoose.model("Task", taskSchema);

export default Task; // Exportera modellen