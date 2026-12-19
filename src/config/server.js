import { errorMiddleware, loggerMiddleware } from '../middleware/index.js';
import routes from '../routes/index.js';
import express, { json, urlencoded } from 'express';

const app = express();

app.use(json());
app.use(urlencoded({ extended: true }));

app.use(loggerMiddleware);

app.use('/api', routes);

app.use(errorMiddleware);

export default app;