const express = require('express');
const mongoose = require('mongoose');
const { db } = require('./database/db');

const app = express();
const port = Number(process.env.PORT || 8000);

app.use(express.json());
app.use('/api/census', require('./routes/census.routes'));

async function startServer() {
  await mongoose.connect(db);
  console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);

  app.listen(port, () => {
    console.log(`Census API listening on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error('Could not start the Census API:', error.message);
  process.exitCode = 1;
});