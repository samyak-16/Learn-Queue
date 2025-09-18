// This worker is initialized in another server   - micro services :
import { redisConnection } from '../redisConnection.js';
import { notificationQueue, Queuemap } from './queue.js';
import { Worker } from 'bullmq';

//Custom delay function

function delay(ms) {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject("Time can't be negative");
    }
    setTimeout(() => {
      resolve('Sending Notification');
    }, ms);
  });
}

export const videoProcessingWorker = new Worker(
  Queuemap.VIDEO_PROCESSING_QUEUE,
  async (job) => {
    console.log('Processing Job', job.id);
    //Fake loading time - rate-limiting to process 1 video per  5sec
    await delay(5000)
      .then(() => {
        notificationQueue.add('finished-processing', {
          message: `Video Processing completed of video id - ${job.id} `,
        });
      })
      .then(() => {
        console.log('Transcoding Job', job.data);
      });
  },
  { autorun: false, connection: redisConnection }
);
export const notificationWorker = new Worker(
  Queuemap.NOTIFICATION_QUEUE,
  async (job) => {
    console.log('New Notification : ', job.data.message);
  },
  { connection: redisConnection }
);
