const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Home Page</h1><a href='/about'>About</a> | <a href='/contact'>Contact</a>");
});

app.get("/about", (req, res) => {
  res.send("<h1>About Page</h1><p>Welcome to our website.</p><a href='/'>Home</a>");
});

app.get("/contact", (req, res) => {
  res.send("<h1>Contact Page</h1><p>Contact us at info@example.com</p><a href='/'>Home</a>");
});

app.listen(3000, () => {
  console.log("Multi-route website running on http://localhost:3000");
});
