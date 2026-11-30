export function createRateLimit({limit=100,windowMs=60000,now=()=>performance.now()}={}) {
  let timestamps=[];
  return ()=>{const current=now();timestamps=timestamps.filter(value=>value>current-windowMs);if(timestamps.length>=limit)return false;timestamps.push(current);return true;};
}
