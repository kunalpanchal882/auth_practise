require("dotenv").config();
const app = require('./src/app')
const connected = require('./src/db/db')
connected()

app.listen('3000',() => {
    console.log("server is running n port 3000");
})