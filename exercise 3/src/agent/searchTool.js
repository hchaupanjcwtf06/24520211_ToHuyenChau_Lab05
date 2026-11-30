import { searchEvidence } from './search.js';

export const searchSchema=Object.freeze({type:'object',additionalProperties:false,properties:{player:{type:'string',maxLength:80,description:'Player name; omitted or empty returns all players.'},map:{type:'string',enum:['','Erangel','Miramar','Taego']},limit:{type:'integer',minimum:1,maximum:20,default:12}}});

export function createSearchTool(query=searchEvidence) {
  return {name:'searchEvidenceClips',description:'Search the local evidence clip catalog by player and map. Read-only; records are demonstration data.',inputSchema:searchSchema,annotations:{readOnlyHint:true},
    execute:async(input={},options={})=>{if(options.signal?.aborted)return {error:'Search canceled.',code:'CANCELED'};try{return query(input);}catch(error){return {error:error.message,code:'INVALID_INPUT'};}}
  };
}
