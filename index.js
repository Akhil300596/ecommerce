const express = require("express");
const routes = require("./Routes/productRoutes")
const adminRoutes = require("./Routes/admin")
const cors = require("cors")

const app = express();

app.use(cors()) //{origin:"www.flipkart.com"}

app.use(express.json())

app.use(express.urlencoded())

app.use(routes)
app.use(adminRoutes)

app.use((req, res) => {
  res.send("<h1>404 not found</h1>");
});

app.listen(3000, () => {
  console.log("server started prort 3000");
});


//mvc - model view controller