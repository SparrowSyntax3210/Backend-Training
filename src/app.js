const express = require("express");
const app = express();
const path = require("path");
const Login = require("../models/list");

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));


app.get("/root",(req,res)=> {
    res.send("Hello I am root");
});

app.get("/tushti",(req,res)=>{
    res.send("Hello Tushti");
});

app.get("/ejs",(req,res)=>{
    res.render("index");
});

app.get("/mongo", async (req, res) => {
    const newLogin = new Login({
        Username: "Harsh",
        Email: "abc@gmail.com",
        Pass: 1234,
    });
    await newLogin.save();
    res.send(newLogin);
});

module.exports = app;

// CRUD operations 

// C- Create
//R-Read
// U - Update
// D - Delete

// Save , Update , Delete , Find 

// App functions

// get,post,update,delete,listen

// save , delete , find , update , connect 