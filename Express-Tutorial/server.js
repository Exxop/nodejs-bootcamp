const express = require('express');
const timeLoggerMiddleware = require('./src/middleware');

const app = express();

app.use(timeLoggerMiddleware);

app.get('/', (req, res)=> {
    res.send('Home Page')
});

app.get('/about', (req, res)=> {
    res.send('About Page')
});

const port = 3005
app.listen(port, () => {
    console.log(`Server is connected on port ${port}`)
})