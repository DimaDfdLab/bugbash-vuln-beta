const express = require('express');
const app = express();
var password = 'super_secret_123';
app.get('/exec', (req, res) => {
  eval(req.query.code);
  res.send('done');
});
app.listen(3000);
