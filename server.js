// @ts-nocheck
const express = require('express');
const sequelize = require('./database/database')
const PORT = 4040;

const router = require('./routes/artisteRouter');
const app = express();
app.use(express.json())

// const router = require('./routes/artisteRouter')

app.use(router);


const database = async () => {
  try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
}

database();

app.listen(PORT, () => {
  console.log(`Server is listening to PORT: ${PORT}`); 
});