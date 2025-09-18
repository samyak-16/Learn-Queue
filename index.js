import express from 'express';
import { z } from 'zod';
import { videoProcessingQueue } from './queues/queue.js';

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 8000;

const requestVideoPostRequestSchema = z.object({
  videoURL: z.string(),
});

app.get('/', (req, res) => {
  return res.json({ status: 'Server is running' });
});
app.post('/video-process', async (req, res) => {
  const validationResult = await requestVideoPostRequestSchema.safeParseAsync(
    req.body
  );
  if (validationResult.error) {
    return res.status(400).json({ error: validationResult.error });
  }
  const { videoURL } = validationResult.data;
  const job = await videoProcessingQueue.add(`process-video`, { videoURL });
  return res.status(200).json({ message: 'enqueued', jobId: job.id });
});
app.listen(PORT, () => console.log(`Server is runnign on PORT ${PORT}`));
