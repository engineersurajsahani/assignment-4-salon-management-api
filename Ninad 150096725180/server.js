const express = require('express');
const authRouter = require('./router/authRouter');
const salonRouter = require('./router/salonRouter');
const serviceRouter = require('./router/serviceRouter');
const db = require('./config/db').default;
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.use((request, response, next) => {
    console.log(`[${new Date().toISOString()}] ${request.method} ${request.url}`);
    next();
});

app.get(`/`, (request, response) => {
    response.status(200).json({ message: "Welcome to Salon APIs" });
});

app.use(`/`, authRouter);
app.use(`/salons`, salonRouter);
app.use(`/services`, serviceRouter);

app.listen(4000, () => {
    console.log(`Server is running on port 4000`);
});
