const express = require("express");
const path = require("path");
const { title } = require("process");                           
const app = express();
app.use(express.static("public"));
app.set("view engine", "pug");
app.set("Views","./views");
app.use(express.json())
app.use(express.urlencoded({ extended:true }))

const port = 3000;

app.get("/", (req,res)=>{
    res.render("./pages/pac", { title: "Home", activePage: "home" })
});
app.get("/about", (req,res)=>{
    res.render("./pages/abus", { title: "About Us", activePage: "abus" })
});
app.get("/calculator", (req,res)=>{
    res.render("./pages/calculator", { title: "Calculator", activePage: "calculator" })
});
app.get("/square-perimeter", (req,res)=>{
    res.render("./pages/sqsp", { title: "Calculator", activePage: "calculator" })
});
app.get("/square-area", (req,res)=>{
    res.render("./pages/sqsa", { title: "Calculator", activePage: "calculator" })
});
app.get("/trapezium-area", (req,res)=>{
    res.render("./pages/trpsa", { title: "Calculator", activePage: "calculator" })
});
app.get("/trapezium-perimeter", (req,res)=>{
    res.render("./pages/trpsp", { title: "Calculator", activePage: "calculator" })
});
app.get("/triangle-area", (req,res)=>{
    res.render("./pages/tsa", { title: "Calculator", activePage: "calculator" })
});
app.get("/triangle-perimeter", (req,res)=>{
    res.render("./pages/tsp", { title: "Calculator", activePage: "calculator" })
});
app.get("/circle-perimeter", (req,res)=>{
    res.render("./pages/csp", { title: "Calculator", activePage: "calculator" })
});
app.get("/circle-area", (req,res)=>{
    res.render("./pages/csa", { title: "Calculator", activePage: "calculator" })
});
app.post("/sqsa-answer", (req,res)=>{
    const { side } = req.body;
    console.log(side);
    const sqsaResult = (side * side);
    const sqsaResultFixed = sqsaResult.toFixed(4);
    console.log(sqsaResultFixed)
    res.render("./pages/sqsa-ans",{sqsaResultFixed, title: "Calculator", activePage: "calculator" })
});
app.post("/sqsp-answer", (req,res)=>{
    const { side } = req.body;
    console.log(side);
    const sqspResult = (side * 4);
    const sqspResultFixed = sqspResult.toFixed(4);
    console.log(sqspResultFixed)
    res.render("./pages/sqsp-ans",{sqspResultFixed, title: "Calculator", activePage: "calculator" })
});
app.post("/csa-answer", (req,res)=>{
    const { radius } = req.body;
    console.log(radius);
    const csaResult = (3.1415926535) * (radius * radius);
    const csaResultFixed = csaResult.toFixed(4);
    console.log(csaResultFixed)
    res.render("./pages/csa-ans",{csaResultFixed, title: "Calculator", activePage: "calculator" })
});
app.post("/csp-answer", (req,res)=>{
    const { radius } = req.body;
    console.log(radius);
    const cspResult = 2 * (3.1415926535) * (radius);
    const cspResultFixed = cspResult.toFixed(4);
    console.log(cspResultFixed);
    res.render("./pages/csp-ans",{cspResultFixed, title: "Calculator", activePage: "calculator" })
});
app.post("/tsp-answer",(req,res)=>{
    const { side1,side2,side3 } = req.body;
    console.log(side1,"",side2,"",side3);
    const tspResult = parseFloat(side1) + parseFloat(side2) + parseFloat(side3);
    const tspResultFixed = tspResult.toFixed(4);
    console.log(tspResultFixed);
    res.render("./pages/tsp-ans",{tspResultFixed, title: "Calculator", activePage:"calculator" })
});
app.post("/tsa-answer", (req,res)=>{
    const { base,height } = req.body;
    console.log(base,"",height);
    const tsaResult = ((0.5) * (base) * (height)).toFixed(4);
    console.log(tsaResult);
    res.render("./pages/tsa-ans",{tsaResult, title:"Calculator", activePage:"calculator"})
});
app.post("/trpsp-answer", (req,res)=>{
    const { side1,side2,side3,side4 } = req.body;
    console.log(req.body);
    const trpspResult = ((parseFloat(side1)) + (parseFloat(side2)) + (parseFloat(side3)) + (parseFloat(side4))).toFixed(4);
    console.log(trpspResult);
    res.render("./pages/trpsp-ans",{trpspResult, title:"Calculator", activePage:"calculator"})
});
app.post("/trpsa-answer", (req,res)=>{
    const { base1,base2,height } = req.body;
    console.log(req.body);
    const trpsaResult = ((0.5) * (parseFloat(base1) + parseFloat(base2)) * (height)).toFixed(4);
    console.log(trpsaResult);
    res.render("./pages/trpsa-ans",{trpsaResult, title:"Calculator", activePage:"calculator"})
});
app.listen(port, console.log(`App is running on port ${port}`));