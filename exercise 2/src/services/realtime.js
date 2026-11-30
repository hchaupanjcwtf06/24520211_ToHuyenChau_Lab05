import Pusher from 'pusher-js';
export function createRealtime(config,api,Client=Pusher){return ()=>new Client(config.key,{cluster:config.cluster,forceTLS:true,channelAuthorization:{customHandler:({socketId,channelName},callback)=>{api.authorize({socket_id:socketId,channel_name:channelName}).then(data=>callback(null,data),error=>callback(error,null));}},...config.transport});}
