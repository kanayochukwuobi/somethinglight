"use strict";

var express = require("express");

var path = require("path");

var _require = require("process"),
    title = _require.title;

var app = express();
app.use(express["static"]("public"));
app.set("view engine", "pug");
app.set("Views", "./views");
app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));
var port = 3000;
app.get("/", function (req, res) {
  res.render("./pages/pac", {
    title: "Home",
    activePage: "home"
  });
});
app.get("/about", function (req, res) {
  res.render("./pages/abus", {
    title: "About Us",
    activePage: "abus"
  });
});
app.get("/calculator", function (req, res) {
  res.render("./pages/calculator", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.get("/square-perimeter", function (req, res) {
  res.render("./pages/sqsp", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.get("/square-area", function (req, res) {
  res.render("./pages/sqsa", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.get("/trapezium-area", function (req, res) {
  res.render("./pages/trpsa", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.get("/trapezium-perimeter", function (req, res) {
  res.render("./pages/trpsp", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.get("/triangle-area", function (req, res) {
  res.render("./pages/tsa", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.get("/triangle-perimeter", function (req, res) {
  res.render("./pages/tsp", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.get("/circle-perimeter", function (req, res) {
  res.render("./pages/csp", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.get("/circle-area", function (req, res) {
  res.render("./pages/csa", {
    title: "Calculator",
    activePage: "calculator"
  });
});
app.post("/sqsa-answer", function (req, res) {
  var side = req.body.side;
  console.log(side);
  var sqsaResult = side * side;
  var sqsaResultFixed = sqsaResult.toFixed(4);
  console.log(sqsaResultFixed);
  res.render("./pages/sqsa-ans", {
    sqsaResultFixed: sqsaResultFixed,
    title: "Calculator",
    activePage: "calculator"
  });
});
app.post("/sqsp-answer", function (req, res) {
  var side = req.body.side;
  console.log(side);
  var sqspResult = side * 4;
  var sqspResultFixed = sqspResult.toFixed(4);
  console.log(sqspResultFixed);
  res.render("./pages/sqsp-ans", {
    sqspResultFixed: sqspResultFixed,
    title: "Calculator",
    activePage: "calculator"
  });
});
app.post("/csa-answer", function (req, res) {
  var radius = req.body.radius;
  console.log(radius);
  var csaResult = 3.1415926535 * (radius * radius);
  var csaResultFixed = csaResult.toFixed(4);
  console.log(csaResultFixed);
  res.render("./pages/csa-ans", {
    csaResultFixed: csaResultFixed,
    title: "Calculator",
    activePage: "calculator"
  });
});
app.post("/csp-answer", function (req, res) {
  var radius = req.body.radius;
  console.log(radius);
  var cspResult = 2 * 3.1415926535 * radius;
  var cspResultFixed = cspResult.toFixed(4);
  console.log(cspResultFixed);
  res.render("./pages/csp-ans", {
    cspResultFixed: cspResultFixed,
    title: "Calculator",
    activePage: "calculator"
  });
});
app.post("/tsp-answer", function (req, res) {
  var _req$body = req.body,
      side1 = _req$body.side1,
      side2 = _req$body.side2,
      side3 = _req$body.side3;
  console.log(side1, "", side2, "", side3);
  var tspResult = parseFloat(side1) + parseFloat(side2) + parseFloat(side3);
  var tspResultFixed = tspResult.toFixed(4);
  console.log(tspResultFixed);
  res.render("./pages/tsp-ans", {
    tspResultFixed: tspResultFixed,
    title: "Calculator",
    activePage: "calculator"
  });
});
app.post("/tsa-answer", function (req, res) {
  var _req$body2 = req.body,
      base = _req$body2.base,
      height = _req$body2.height;
  console.log(base, "", height);
  var tsaResult = (0.5 * base * height).toFixed(4);
  console.log(tsaResult);
  res.render("./pages/tsa-ans", {
    tsaResult: tsaResult,
    title: "Calculator",
    activePage: "calculator"
  });
});
app.post("/trpsp-answer", function (req, res) {
  var _req$body3 = req.body,
      side1 = _req$body3.side1,
      side2 = _req$body3.side2,
      side3 = _req$body3.side3,
      side4 = _req$body3.side4;
  console.log(req.body);
  var trpspResult = (parseFloat(side1) + parseFloat(side2) + parseFloat(side3) + parseFloat(side4)).toFixed(4);
  console.log(trpspResult);
  res.render("./pages/trpsp-ans", {
    trpspResult: trpspResult,
    title: "Calculator",
    activePage: "calculator"
  });
});
app.post("/trpsa-answer", function (req, res) {
  var _req$body4 = req.body,
      base1 = _req$body4.base1,
      base2 = _req$body4.base2,
      height = _req$body4.height;
  console.log(req.body);
  var trpsaResult = (0.5 * (parseFloat(base1) + parseFloat(base2)) * height).toFixed(4);
  console.log(trpsaResult);
  res.render("./pages/trpsa-ans", {
    trpsaResult: trpsaResult,
    title: "Calculator",
    activePage: "calculator"
  });
});
app.listen(port, console.log("App is running on port ".concat(port)));