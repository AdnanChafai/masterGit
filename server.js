//make this code more professional and clean and add comments to explain the code


import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());

// Set the port from environment variables 
const port = process.env.PORT || 3000;

// Use user routes for API endpoints
app.use("/api/users", userRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});     
