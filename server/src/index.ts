import express from 'express';
import 'dotenv/config'
import { toNodeHandler } from 'better-auth/node';
import { auth } from './lib/auth.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.all('api/auth/{*any}', toNodeHandler(auth))

app.get('/', (req, res) => {
  res.send('Hello, World!');
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});