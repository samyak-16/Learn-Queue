import { notificationWorker, videoProcessingWorker } from './queues/worker.js';

async function init() {
  await videoProcessingWorker.run();
  await notificationWorker.run();
}
init();
