const express = require('express');
const app = express();
const serialize = require('node-serialize');

app.get('/', (req, res) => {
  let data = req.query.data;
  if (data) {
    let obj = serialize.unserialize(data); 
    res.send("Processed data");
  } else {
    res.send("Hello from Vulnerable App");
  }
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});
