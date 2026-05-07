const express = require('express');
const cors = require('cors');
const testRoutes = require('./routes/test.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(express.json());
// app.use(cors());

// Разрешаем запросы с фронтенда (домен подставим позже)
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:9000',
    credentials: true
}));


app.use("/api", authRoutes);
app.use("/api/tests", testRoutes);

app.listen('3000', () =>
    console.log(`Server started`)
)