import { expect,it } from 'vitest';
import request from 'supertest';
import { createApp } from '../server/app.js';
import { createPusher } from '../server/pusher.js';
import { firebaseVerifier } from '../server/auth.js';
it('exposes degraded stream health and refuses incomplete production config',async()=>{const app=createApp({health:()=>({status:'degraded',stream:'reconnecting'})});expect((await request(app).get('/api/health')).status).toBe(503);expect(()=>createPusher({pusher:{}})).toThrow('PUSHER');expect(()=>firebaseVerifier({})).toThrow('FIREBASE');});
