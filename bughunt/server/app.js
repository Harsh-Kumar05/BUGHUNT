const express = require('express');
const cors = require('cors');
const debugRoutes = require('./routes/debugRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/debug', debugRoutes);

app.listen(5000, () => console.log('Server started on port 5000'));
