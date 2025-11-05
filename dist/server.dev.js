"use strict";

var express = require("express"); // const path = require("path");


var app = express();
app.set("view engine", "pug");
app.set("Views", "./views");
app.use(express["static"]("public"));
app.use(express.urlencoded({
  extended: true
}));
var port = 3000;
app.get("/", function (req, res) {
  res.render("form");
});
app.post("/login", function (req, res) {
  var _req$body = req.body,
      name = _req$body.name,
      password = _req$body.password;
  var userID = 1000 + Math.floor(Math.random() * 1000000);
  console.log(name, "", password);
  res.render("dashboard", {
    name: name,
    userID: userID
  });
});
app.listen(port, console.log("Server Running on port: ".concat(port)));