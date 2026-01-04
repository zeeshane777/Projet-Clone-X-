const express = require('express');
const connectDB = require('./config/db_mongo');
const ENV = require('./config/env');
const cookieParser = require('cookie-parser')

const app = express();


app.use(express.json());
app.use(cookieParser())


connectDB(ENV.MONGO_URI, ENV.DB_NAME);


const utilisateurRouter = require('./router/Utilisateur.router');
const tweeteRouter = require ('./router/Tweet.router');
const messageRouter = require('./router/Message.router');





app.use('/api/utilisateur', utilisateurRouter);
app.use('/api/tweet', tweeteRouter);
app.use('/api/message', messageRouter);



app.use((error, req , res , next ) => {
    const status = error.status || 500

    const message = error.message || "une erreur est survenue."

    const detail = error.details || null

    res.status(status).json({
        error: {
            status,
            message,
            detail
        }
    })
})

module.exports = app;
