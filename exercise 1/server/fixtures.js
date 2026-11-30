import media from './media-manifest.json' with {type:'json'};

/** User-provided clips; measured frame rates, unknown esports identity/telemetry. */
export const reelFixtures=Object.freeze(media.map((clip,index)=>Object.freeze({
  _id:`10000000000000000000000${index+1}`,title:clip.title,player:null,map:null,
  videoUrl:`/media/${clip.file}`,fps:clip.fps,verticalRecoilDeg:null,syncOffsetMs:null,position:index,
})));
