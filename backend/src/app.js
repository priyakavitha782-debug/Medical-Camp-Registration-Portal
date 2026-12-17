import express from 'express';
import cors from 'cors';
import baseRouter from './routes/index.js';

const app = express();

// Core middleware setup
app.use(cors());
app.use(express.json());

// Mount API routes
app.use('/api', baseRouter);

// Handle malformed JSON payloads gracefully
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request payload.',
    });
  }
  return next(err);
});

export default app;
