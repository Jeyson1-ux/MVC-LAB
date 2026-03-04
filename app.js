import express from 'express'; // Importerar webbserver - ramverket
import dotenv from 'dotenv'; // Laddar miljövariabler (databas-URL)
import connectDB from './src/db.js';
import helmet from 'helmet';
import path from 'path';
import methodOverride from 'method-override';
import session from 'express-session'; //Server kan komma ihåg en användare mellan requests
import flash from 'connect-flash';
import taskWebRoutes from './src/routes/taskWebRoutes.js';

import taskRoutes from './src/routes/taskRoutes.js';
import authRoutes from './src/routes/authRoutes.js';

dotenv.config(); // Läser .env filen
connectDB(); // kopplar till databasen

const app = express();

app.use(helmet());
//Helmet sätter säkra HTTP-header automatiskt

app.disable('x-powered-by');
//Avslöjar inte vad du kör så attackeras kan inte se att du kör på express

app.use(express.json());// Gör så att vi kan nu läsa och tolka JSON
app.use(express.urlencoded({ extended: true })); //Viktigt för forms

app.use(express.static(path.join(process.cwd(), 'public')));

app.use(session({
    secret: 'secretkey1',
    resave:false,
    saveUninitialized: true
}));


//Använder flash meddelanden
app.use(flash());

//Viktigt innan webbroutes so PUT/DELETE fungerar i formuläret
app.use(methodOverride('_method'));


//Få alla tasken
app.use('/tasks', taskWebRoutes);

//EJS som template engine
app.set('view engine', 'ejs');

app.set('views', path.join(process.cwd(), 'views'));

app.get('/', (req, res) => {
    res.render('index', {title: 'Welcome to Lab 3'})
});


app.get('/friday', (req, res) => {
    //Kolla om query string date finns
    let dateQuery;

    if (req.query.date) {
        const [year, month, day] = req.query.date.split('-').map(Number);
        dateQuery = new Date(year, month - 1, day); //-1 eftersom JS månade är 0-11
    } else {
        dateQuery = new Date(); //dagens datum
    }

    //Formatera datum till något läsbart
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'};
    const formattedDate = dateQuery.toLocaleDateString('en-US', options);

    //Här tar vi reda på vilken dag det är
    const day = dateQuery.getDay();

    res.render('friday', {
        date: formattedDate,
        isFriday: day === 5
    });
});


app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes); //Alla routes för tasks börjar med /api/tasks

app.listen(3000, () => console.log("Serving is currently running...."));

