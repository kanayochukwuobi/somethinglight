"use strict";

var express = require("express");

var app = express();
app.use(express["static"]("public"));
app.set("view engine", "pug");
app.set("Views", "./views");
app.get("/", function (req, res) {
  res.render("./pages/home");
});
app.get("/team", function (req, res) {
  res.render("./pages/teams");
});
app.get("/contact", function (req, res) {
  res.render("./pages/contact");
});
app.get("/projects", function (req, res) {
  res.render("./pages/project");
});
app.listen(3000, function () {
  console.log("Server running on port 3000");
});