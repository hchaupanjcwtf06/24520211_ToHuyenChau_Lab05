import express from 'express';
import request from 'supertest';
import { expect,it } from 'vitest';
import { requireIdentity } from '../server/auth.js';
const app=express();app.get('/',requireIdentity(async token=>{if(token!=='verified')throw new Error('Invalid');return {uid:'u1',name:'Chau',role:'admin'};}),(req,res)=>res.json(req.identity));
it('rejects missing, malformed and invalid bearer tokens',async()=>{for(const header of ['', 'Basic verified','Bearer invalid','Bearer a b'])expect((await request(app).get('/').set('Authorization',header)).status).toBe(401);});
it('derives identity from verified claims with a restricted role',async()=>{expect((await request(app).get('/').set('Authorization','Bearer verified')).body).toEqual({uid:'u1',name:'Chau',role:'member'});});
