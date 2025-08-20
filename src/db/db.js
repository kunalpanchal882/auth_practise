const mongoose = require('mongoose')

function connectToDb(){
    mongoose.connect(process.env.MONGODB)
    .then(() => {
        console.log('db connected');
    }).catch((err) => {
        console.log(err);  
    })
}

module.exports = connectToDb