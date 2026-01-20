const express = require("express");
const app = express();
 
app.set("view engine", "ejs");
 
app.get("/", (req, res) => {
  res.render("index", {
    color: "GREEN",
    version: "v2"
  });
});
 
app.listen(3000, () => {
  console.log("Green app running on port 3000");
});
