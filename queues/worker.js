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
    // console.log('Processing Job', job.id);
    //Fake loading time cls

    // await delay(5000)
    //   .then(() => {
    //     notificationQueue.add('finished-processing', {
    //       message: `Video Processing completed of video id - ${job.id} `,
    //     });
    //   })
    //   .then(() => {
    //     console.log('Transcoding Job', job.id);
    //   });
    console.log('Processing Job ', job.id);
    await delay(2000);
    await notificationQueue.add('finished-processing', {
      message: `Video Processing completed of video id - ${job.id} `,
    });
    console.log('Completed Processing  Job', job.id);
  },
  { autorun: false, connection: redisConnection, concurrency: 1 }
);

// It doesn't matter if   multiple video are processed in very short time , the notification of video processed will be sent slowly as we set rate - limiter on it ie : 1 notification job per 10 secends
export const notificationWorker = new Worker(
  Queuemap.NOTIFICATION_QUEUE,
  async (job) => {
    console.log('New Notification : ', job.data.message);
  },
  {
    autorun: false,
    connection: redisConnection,
    limiter: {
      max: 1,
      duration: 10000,
    },
  }
);
