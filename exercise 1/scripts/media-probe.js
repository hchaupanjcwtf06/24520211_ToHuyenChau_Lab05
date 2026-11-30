import {spawnSync} from 'node:child_process';
import probe from '@ffprobe-installer/ffprobe';

export function probeMedia(file,{countFrames=false}={}) {
 const result=spawnSync(probe.path,['-v','error',...(countFrames?['-count_frames']:[]),'-show_format','-show_streams','-of','json',file],{encoding:'utf8',windowsHide:true,maxBuffer:4*1024*1024});
 if(result.status!==0)throw new Error(result.stderr||'Media probing failed.');
 const metadata=JSON.parse(result.stdout),video=metadata.streams.find(stream=>stream.codec_type==='video'),audio=metadata.streams.find(stream=>stream.codec_type==='audio');
 if(!video)throw new Error('No video stream found.');
 const [numerator,denominator]=video.avg_frame_rate.split('/').map(Number);
 return {width:video.width,height:video.height,fps:numerator/denominator,frameRate:video.avg_frame_rate,frames:Number(video.nb_read_frames||video.nb_frames)||null,seconds:Number(video.duration||metadata.format.duration),codec:video.codec_name,pixelFormat:video.pix_fmt,audioCodec:audio?.codec_name||null};
}
