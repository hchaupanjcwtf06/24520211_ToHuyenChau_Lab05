import {expect,it} from 'vitest';
import {openDatabaseFixture} from './helpers/databaseFixture.js';
import {EvidenceReel} from '../server/models/EvidenceReel.js';
import {reelFixtures} from '../server/fixtures.js';
import {replaceKnownMedia} from '../server/replace-media.js';

it('replaces known media metadata while preserving IDs, counters and unrelated records',async()=>{const fixture=await openDatabaseFixture();try{
 const id=reelFixtures[0]._id;await EvidenceReel.updateOne({_id:id},{$set:{title:'old demo',videoUrl:'/media/demo-erangel.mp4',player:'Himass',map:'Erangel',fps:60,verticalRecoilDeg:1.4,syncOffsetMs:0,endorsements:7}});
 await EvidenceReel.create({...reelFixtures[1],_id:'200000000000000000000001',title:'unrelated'});
 await replaceKnownMedia();await replaceKnownMedia();const record=await EvidenceReel.findById(id).lean();expect(record).toMatchObject({title:'Video 01',fps:30,player:null,map:null,verticalRecoilDeg:null,syncOffsetMs:null,endorsements:7,videoUrl:'/media/user-clip-01.mp4'});expect(await EvidenceReel.countDocuments()).toBe(4);expect((await EvidenceReel.findById('200000000000000000000001')).title).toBe('unrelated');
 }finally{await fixture.stop();}});
