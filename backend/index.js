const express = require('express');
const cors = require('cors');
require('dotenv').config();
const appRoute = require('./common/routes/app.route');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', appRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server CGV API đang chạy tại http://localhost:${PORT}`);
});