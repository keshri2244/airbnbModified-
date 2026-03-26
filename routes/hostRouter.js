//core Module
const path = require('path');


//External Modules
const express = require('express');
const hostRouter = express.Router();

//local Modules
const rootDir = require("../utils/pathUtil");


hostRouter.get("/add-home",(req,res,next)=>{
   res.sendFile(path.join(rootDir,'views','addHome.html'));
});

hostRouter.post("/add-home",(req,res,next)=>{
   res.sendFile(path.join(rootDir,'views','homeAdded.html'));
});

module.exports = hostRouter;