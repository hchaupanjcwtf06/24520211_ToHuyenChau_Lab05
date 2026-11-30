import { expect,it } from 'vitest';
import { searchEvidence } from '../src/agent/search.js';
import { evidenceClips } from '../src/data/evidence.js';
it('filters players case-insensitively and returns deterministic isolated copies',()=>{const before=JSON.stringify(evidenceClips);const a=searchEvidence({player:'  HIMASS ',map:'Erangel',limit:1});expect(a.total).toBeGreaterThan(1);expect(a.clips).toHaveLength(1);a.clips[0].title='changed';expect(JSON.stringify(evidenceClips)).toBe(before);expect(searchEvidence({player:'no such player'}).clips).toEqual([]);expect(searchEvidence()).toEqual(searchEvidence());});
it('rejects malformed queries and enforces result limits',()=>{for(const input of [null,[],{limit:0},{limit:21},{player:4},{player:'a'.repeat(81)},{map:'unknown'},{approved:true}])expect(()=>searchEvidence(input)).toThrow();});
