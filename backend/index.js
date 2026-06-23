const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const appRoute = require('./routes/app.route');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files (like images) from public folder
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', appRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server CGV API đang chạy tại http://localhost:${PORT}`);
});