const express = require('express');
const cors = require('cors');
const app = express();
const port = 2611;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
})