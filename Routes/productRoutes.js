const express = require("express");
const { getProduct, getDetails, postDetails } = require("../controller/product");

const route = express.Router();

route.get("/product", getProduct);

route.get("/getDetails", getDetails);

route.post("/getDetails", postDetails);


module.exports = route;
