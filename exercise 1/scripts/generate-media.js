import { mkdir, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpeg from '@ffmpeg-installer/ffmpeg';

const output = fileURLToPath(new URL('../public/media/', import.meta.url));
await mkdir(output, { recursive: true });
const scenes = [
  { name: 'demo-erangel', color: '0x153128', accent: '0xd5ed8a', tone: 220 },
  { name: 'demo-miramar', color: '0x3b3023', accent: '0xefbf7f', tone: 260 },
  { name: 'demo-taego', color: '0x1d3040', accent: '0x9ad8de', tone: 300 },
];
const manifest = [];
for (const scene of scenes) {
  const path = `${output}/${scene.name}.mp4`;
  const graph = `[0:v]drawgrid=w=60:h=60:t=1:c=white@0.10,drawbox=x=70:y=680:w=115:h=150:c=white@0.1:t=fill,drawbox=x=330:y=600:w=130:h=240:c=white@0.1:t=fill,drawbox=x=252:y=480:w=36:h=1:c=white@0.6:t=fill,drawbox=x=270:y=462:w=1:h=36:c=white@0.6:t=fill[bg];[bg][1:v]overlay=x='W/2+W*0.25*sin(2*PI*t/6)':y='H/2+H*0.18*cos(2*PI*t/6)'[v]`;
  const result = spawnSync(ffmpeg.path, ['-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'lavfi', '-i', `color=c=${scene.color}:s=540x960:r=60:d=6`,
    '-f', 'lavfi', '-i', `color=c=${scene.accent}:s=18x18:r=60:d=6`,
    '-f', 'lavfi', '-i', `sine=frequency=${scene.tone}:sample_rate=44100:duration=6`,
    '-filter_complex', graph, '-map', '[v]', '-map', '2:a', '-af', 'volume=0.015',
    '-frames:v', '360', '-r', '60', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24',
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart',
    '-metadata', 'comment=Generated demo, not real gameplay footage', '-shortest', path], { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) throw new Error(result.stderr || 'FFmpeg generation failed');
  const decoded = spawnSync(ffmpeg.path, ['-hide_banner', '-i', path, '-map', '0:v:0', '-f', 'null', '-'], { encoding: 'utf8', windowsHide: true });
  const frames = [...decoded.stderr.matchAll(/frame=\s*(\d+)/g)].at(-1)?.[1];
  if (decoded.status !== 0 || !/60 fps/.test(decoded.stderr) || Number(frames) !== 360) throw new Error(`60fps/360-frame verification failed: ${scene.name}`);
  manifest.push({ file: `${scene.name}.mp4`, width: 540, height: 960, fps: 60, frames: 360, seconds: 6, provenance: 'Generated local demo; illustrative telemetry only' });
  console.info(`Verified ${scene.name}: 60fps, 360 decoded frames.`);
}
await writeFile(`${output}/demo-manifest.json`, `${JSON.stringify(manifest, null, 2)}\n`);
