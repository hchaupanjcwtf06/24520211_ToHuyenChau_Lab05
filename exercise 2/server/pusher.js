import Pusher from 'pusher';
export function createPusher(config){if(['appId','key','secret','cluster'].some(key=>!config.pusher[key]))throw new Error('Complete PUSHER_APP_ID, PUSHER_KEY, PUSHER_SECRET and PUSHER_CLUSTER in .env');return new Pusher(config.pusher);}
