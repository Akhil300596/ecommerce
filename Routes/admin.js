const express = require("express")

const routes = express.Router();

routes.get("/admin",(req,res)=>{
    res.send("<h1>This is admin page</h1>")
})

module.exports = routes