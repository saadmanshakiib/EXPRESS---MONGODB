const mongoose = require("mongoose");

const config = require("./config");

const dbUrl = config.db.url;

mongoose.connect(dbUrl).then(()=>{
    console.log("MongoDB is Connected")
})
.catch((error)=>{
    console.log("Couldnt Connect" + error);
})