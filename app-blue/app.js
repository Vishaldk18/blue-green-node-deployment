const express = require("express");
const app = express();
 
app.set("view engine", "ejs");
 
app.get("/", (req, res) => {
  res.render("index", {
    color: "BLUE",
    version: "v1"
  });
});
 
app.listen(3000, () => {
  console.log("Blue app running on port 3000");
});
