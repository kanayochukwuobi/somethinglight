const express = require("express");
// const path = require("path");
const app = express();

app.set("view engine", "pug");
app.set("Views","./views");
app.use(express.static("public"));
app.use(express.urlencoded({ extended:true }))
const port = 3000;

app.get("/", (req, res) =>{
    res.render("form");
})
app.post("/login", (req, res)=> {
    const { name, password } = req.body;
    let userID = 1000 + Math.floor(Math.random()*1000000);
    console.log(name,"",password);
    res.render("dashboard", {name, userID});
})
app.listen(port, console.log(`Server Running on port: ${port}`))
