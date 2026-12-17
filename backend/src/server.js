import 'dotenv/config';
import app from './app.js';
import { testDatabaseConnection } from './config/db.js';

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Medical Camp Registration Portal backend running on port ${PORT}`);
  try {
    const dbStatus = await testDatabaseConnection();
    console.log(
      `MySQL connected to "${dbStatus.database}" (${dbStatus.host}:${dbStatus.port}) | Tables: ${dbStatus.tables.join(', ') || 'none'}`
    );
  } catch (error) {
    console.error(`MySQL connection failed: ${error.message}`);
  }
});
