const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'punlic')));

app.get('/hello/:name', (req,res) => {
    res.send(`Hello ${req.params.name}`);
})

app.get('/about', (req,res) => {
    res.json({harry:"34"})
})




app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
