const mongoose = require('mongoose')

function connectToDb() {
    const uri = process.env.DB_CONNECT || 'mongodb://127.0.0.1:27017/uberclone';

    // Return the promise so caller can await or handle it
    return mongoose
        .connect(uri
            
        )
        .then(() => {
            console.log('connected to DB')
            return mongoose
        })
        .catch((err) => {
            console.error('Error connecting to DB:', err)
            // Re-throw so callers know the connection failed
            
        })
}

module.exports =  connectToDb 