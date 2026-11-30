import { evidenceClips } from '../data/evidence.js';

export function validateSearch(input={}) {
  if(!input||typeof input!=='object'||Array.isArray(input)||Object.getPrototypeOf(input)!==Object.prototype)throw new Error('Input must be an object.');
  if(Object.keys(input).some(key=>!['player','map','limit'].includes(key)))throw new Error('Unknown search field.');
  const {player='',map='',limit=12}=input;
  if(typeof player!=='string'||player.length>80)throw new Error('Player must be a string of at most 80 characters.');
  if(typeof map!=='string'||!['','Erangel','Miramar','Taego'].includes(map))throw new Error('Unknown map.');
  if(!Number.isInteger(limit)||limit<1||limit>20)throw new Error('Limit must be between 1 and 20.');
  return {player:player.trim().normalize('NFKC').toLocaleLowerCase('vi'),map,limit};
}

export function searchEvidence(input={},dataset=evidenceClips) {
  const query=validateSearch(input);
  const matches=dataset.filter(clip=>(!query.player||clip.playerName.toLocaleLowerCase('vi').includes(query.player))&&(!query.map||clip.map===query.map));
  return {total:matches.length,clips:matches.slice(0,query.limit).map(clip=>({...clip})),provenance:'User-approved demonstration records; no assertion of real telemetry or event history.'};
}
