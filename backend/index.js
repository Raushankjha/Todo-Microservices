import express from 'express';
import dotenv from 'dotenv';
import getConnection from './config/db.js';
import userRoutes from './routes/user.route.js';


dotenv.config();

const app = express();
app.use(express.json());
getConnection();

app.get('/check-health', (req, res) => {
  res.send('Hello World');
});


app.use('/users', userRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});