import express from 'express';
import taskRoutes from './routes/taskRoutes.js';

const app = express();

app.use(express.json());

app.get('/', (request, response) => {
  response.send('Daily Task Manager server is running.');
});

app.use('/api/tasks', taskRoutes);

export default app;
