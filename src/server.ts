import app from './app';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n===================================`);
  console.log(` Server is running on port ${PORT}`);
  console.log(` http://localhost:${PORT}`);
  console.log(`===================================\n`);
});