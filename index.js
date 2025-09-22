const express = require('express');

const app = express();


app.get("/",(req,res)=>{
    res.send("Hello World");
})


app.get("/notes",(req,res)=>{
    res.send("these are notes");
})


const PORT = 3000;

app.listen(PORT,()=>{
    console.log("run success");
})