import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import ffmpeg from '@ffmpeg-installer/ffmpeg';
import {probeMedia} from './media-probe.js';

const output=fileURLToPath(new URL('../public/media/',import.meta.url));
const source=process.argv[2]?path.resolve(process.argv[2]):fileURLToPath(new URL('../../video/',import.meta.url));
const files=fs.readdirSync(source).filter(file=>/\.mov$/i.test(file)).sort();
if(files.length!==3)throw new Error('Expected exactly three MOV source files.');
fs.mkdirSync(output,{recursive:true});
const manifest=[];
for(const [index,name] of files.entries()){
 const input=path.join(source,name),number=String(index+1).padStart(2,'0'),file=`user-clip-${number}.mp4`,target=path.join(output,file);
 const sourceHash=crypto.createHash('sha256').update(fs.readFileSync(input)).digest('hex'),original=probeMedia(input);
 console.info(`Converting ${name}: first ${Math.min(60,original.seconds).toFixed(3)}s at native ${original.fps}fps.`);
 const filter="scale=w='trunc(iw*min(576/iw,1024/ih)/2)*2':h='trunc(ih*min(576/iw,1024/ih)/2)*2',pad=576:1024:(ow-iw)/2:(oh-ih)/2,setsar=1";
 const result=spawnSync(ffmpeg.path,['-nostdin','-hide_banner','-loglevel','error','-y','-i',input,'-t','60','-map','0:v:0','-map','0:a:0?','-vf',filter,'-vsync','0','-c:v','libx264','-preset','fast','-crf','22','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-map_metadata','-1','-movflags','+faststart',target],{encoding:'utf8',windowsHide:true,maxBuffer:4*1024*1024});
 if(result.status!==0)throw new Error(result.stderr||'Video conversion failed.');
 const converted=probeMedia(target,{countFrames:true});
 if(converted.codec!=='h264'||converted.pixelFormat!=='yuv420p'||converted.width!==576||converted.height!==1024||Math.abs(converted.fps-original.fps)>.01||Math.abs(converted.seconds-Math.min(60,original.seconds))>.1||converted.frames<1)throw new Error(`Converted media validation failed: ${file}`);
 const verifyHash=crypto.createHash('sha256').update(fs.readFileSync(input)).digest('hex');if(sourceHash!==verifyHash)throw new Error('Source file changed during conversion.');
 manifest.push({file,title:`Video ${number}`,sourceFile:name,sourceSha256:sourceHash,source:original,...converted,trimStartSeconds:0,maxSeconds:60,provenance:'User-provided local clip; original author, esports identity and telemetry not supplied.'});
 console.info(`Verified ${file}: ${converted.frames} decoded frames, ${converted.seconds}s, ${converted.fps}fps, source unchanged.`);
}
const previous=path.join(output,'manifest.json'),demo=path.join(output,'demo-manifest.json');
if(fs.existsSync(previous)&&!fs.existsSync(demo)){const records=JSON.parse(fs.readFileSync(previous,'utf8'));if(records.every(record=>record.file.startsWith('demo-')))fs.writeFileSync(demo,JSON.stringify(records,null,2)+'\n');}
fs.writeFileSync(previous,JSON.stringify(manifest,null,2)+'\n');
fs.writeFileSync(fileURLToPath(new URL('../server/media-manifest.json',import.meta.url)),JSON.stringify(manifest,null,2)+'\n');
