import {pathToFileURL} from 'node:url';
import {EvidenceReel} from './models/EvidenceReel.js';
import {reelFixtures} from './fixtures.js';
import {connectDatabase,disconnectDatabase} from './database.js';
import {loadConfig} from './config.js';

export async function replaceKnownMedia(Reel=EvidenceReel) {
 for(const record of reelFixtures){const {_id,...fields}=record;await Reel.updateOne({_id},{$set:fields,$setOnInsert:{endorsements:0}},{upsert:true,runValidators:true});}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{await connectDatabase(loadConfig().mongodbUri);const before=await EvidenceReel.find({_id:{$in:reelFixtures.map(clip=>clip._id)}}).select('_id endorsements').lean();await replaceKnownMedia();const after=await EvidenceReel.find({_id:{$in:reelFixtures.map(clip=>clip._id)}}).lean();for(const record of before)if(after.find(clip=>String(clip._id)===String(record._id))?.endorsements!==record.endorsements)throw new Error('Counter preservation check failed.');console.info(JSON.stringify(after.map(clip=>({id:String(clip._id),title:clip.title,videoUrl:clip.videoUrl,fps:clip.fps,endorsements:clip.endorsements}))));}
 finally{await disconnectDatabase();}
}
