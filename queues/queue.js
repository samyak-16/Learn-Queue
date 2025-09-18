import { Queue } from 'bullmq';
import { redisConnection } from '../redisConnection.js';

export const Queuemap = {
  VIDEO_PROCESSING_QUEUE: 'VIDEO_PROCESSING_QUEUE',
  NOTIFICATION_QUEUE: 'NOTIFICATION_QUEUE',
};
export const videoProcessingQueue = new Queue(Queuemap.VIDEO_PROCESSING_QUEUE, {
  connection: redisConnection,
});
export const notificationQueue = new Queue(Queuemap.NOTIFICATION_QUEUE, {
  connection: redisConnection,
});
