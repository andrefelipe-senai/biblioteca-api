import express, { json, Router, urlencoded } from 'express';
const app = express();

import { loggerMiddleware } from '../middleware/index.js';

app.use(json());
app.use(urlencoded({ extended: true }));
app.use(loggerMiddleware);

export default app;