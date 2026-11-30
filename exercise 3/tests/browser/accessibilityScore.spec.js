import fs from 'node:fs';
import {test,expect,chromium} from '@playwright/test';
import lighthouse from 'lighthouse';

test('Lighthouse accessibility score meets the PDF quality gate',async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--remote-debugging-port=9228','--enable-experimental-web-platform-features']});
 try{
  const report=await lighthouse('http://127.0.0.1:5178/',{port:9228,onlyCategories:['accessibility'],output:'json',logLevel:'error',formFactor:'desktop',screenEmulation:{disabled:true},disableStorageReset:true});
  fs.writeFileSync('../tmp/ex3-lighthouse.json',JSON.stringify(report.lhr,null,2));
  const score=report.lhr.categories.accessibility.score;const failed=Object.values(report.lhr.audits).filter(audit=>audit.score===0).map(audit=>({id:audit.id,title:audit.title}));
  console.log(JSON.stringify({accessibilityScore:score*100,failed}));expect(score).toBeGreaterThanOrEqual(.95);
 }finally{await browser.close();}
});
