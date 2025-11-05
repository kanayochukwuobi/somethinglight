const express = require ("express");
const app = express();
app.use(express.static("public"));
app.set("view engine", "pug");
app.set("Views", "./views");

app.get("/", (req, res)=>{
    res.render("./pages/home")
});
app.get("/team", (req, res)=>{
    res.render("./pages/teams")
});
app.get("/contact", (req, res)=>{
    res.render("./pages/contact")
});
app.get("/projects", (req, res)=>{
    res.render("./pages/project")
});

app.listen(3000,()=>{
    console.log("Server running on port 3000")
});