require("dotenv").config();
require("./config/db")
const express = require("express");
const app = require("./index");
const cors = require("cors");
const router_ = require("./Routes/router");
const config = require("./config/config");

app.use(cors());
app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.use(router_);

app.use((req,res,next)=>{
    res.status(400).json({
        message : "File Not Found"
    })
    next();
})

app.use((err,req,res,next)=>{
res.status(500).json({
    message : "Server Error"
})
})


const port = config.app.port;

app.listen(port,()=>{
    console.log(`server is running at ${port}`);
})

