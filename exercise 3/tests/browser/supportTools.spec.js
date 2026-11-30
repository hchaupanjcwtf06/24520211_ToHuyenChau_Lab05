import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function ready(page){await page.goto('/');await expect(page.getByText('Đã kết nối',{exact:true})).toBeVisible();await expect.poll(()=>page.evaluate(async()=>(await document.modelContext.getTools()).some(tool=>tool.name==='sendSupportMessage'))).toBe(true);}
async function invoke(page,input,{abortable=false}={}){
 await page.evaluate(async({input,abortable})=>{
  const tool=(await document.modelContext.getTools()).find(value=>value.name==='sendSupportMessage');window.__toolOutcome=null;window.__toolAbort=new AbortController();
  document.modelContext.executeTool(tool,input,abortable?{signal:window.__toolAbort.signal}:{}).then(raw=>{window.__toolOutcome=typeof raw==='string'?JSON.parse(raw):raw;},error=>{window.__toolOutcome={error:error.message};});
 },{input,abortable});
}
test('denied native action and synthetic approval never write',async({page})=>{
 await ready(page);const writes=[];page.on('request',request=>{if(request.method()==='POST'&&/\/messages$/.test(request.url()))writes.push(request);});
 await invoke(page,{roomId:'appeal',message:'denied exact native message'});await expect(page.getByRole('dialog')).toBeVisible();expect(writes).toHaveLength(0);await expect(page.getByRole('button',{name:'Từ chối'})).toBeFocused();
 await page.getByRole('button',{name:'Đồng ý và gửi'}).evaluate(button=>button.click());await expect(page.getByRole('dialog')).toBeVisible();expect(writes).toHaveLength(0);
 await page.getByRole('button',{name:'Từ chối'}).click();await expect.poll(()=>page.evaluate(()=>window.__toolOutcome?.code)).toBe('DENIED');expect(writes).toHaveLength(0);await expect(page.getByRole('log').getByText('denied exact native message',{exact:true})).toHaveCount(0);
});
test('invalid input, room mismatch and cancellation cannot post',async({page})=>{
 await ready(page);const writes=[];page.on('request',request=>{if(request.method()==='POST'&&/\/messages$/.test(request.url()))writes.push(request);});
 await invoke(page,{roomId:'appeal',message:'forged',confirmed:true});await expect.poll(()=>page.evaluate(()=>Boolean(window.__toolOutcome?.error))).toBe(true);await expect(page.getByRole('dialog')).toHaveCount(0);
 await invoke(page,{roomId:'tactical',message:'wrong destination'});await expect.poll(()=>page.evaluate(()=>window.__toolOutcome?.code)).toBe('ROOM_CHANGED');
 await invoke(page,{roomId:'appeal',message:'abort before consent'},{abortable:true});await expect(page.getByRole('dialog')).toBeVisible();await page.evaluate(()=>window.__toolAbort.abort());await expect(page.getByRole('dialog')).toHaveCount(0);expect(writes).toHaveLength(0);
});
test('approved native action persists once and broadcasts to another tab',async({page,context})=>{
 await ready(page);const second=await context.newPage();await ready(second);const writes=[];page.on('request',request=>{if(request.method()==='POST'&&/\/messages$/.test(request.url()))writes.push(request);});const message=`approved native support ${Date.now()}`;
 await invoke(page,{roomId:'appeal',message});await expect(page.getByRole('dialog')).toBeVisible();expect(writes).toHaveLength(0);await expect(page.getByRole('dialog').getByText(message,{exact:true})).toBeVisible();await page.getByRole('button',{name:'Đồng ý và gửi'}).click();await expect.poll(()=>page.evaluate(()=>window.__toolOutcome?.sent)).toBe(true);expect(writes).toHaveLength(1);
 await expect(second.getByRole('log').getByText(message,{exact:true})).toBeVisible();await expect(page.getByRole('log').getByText(message,{exact:true})).toHaveCount(1);
 const result=await page.evaluate(()=>window.__toolOutcome.message);expect(result.senderUid).toBe('browser-user');expect(result._id).toMatch(/^[a-f0-9]{24}$/);const history=await page.request.get('/api/rooms/appeal/messages',{headers:{Authorization:'Bearer browser-test-token'}});expect((await history.json()).filter(doc=>doc._id===result._id)).toHaveLength(1);await second.close();
});
for(const width of [1440,390,320])test(`approval dialog keyboard and accessibility ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:950});await ready(page);await invoke(page,{roomId:'appeal',message:'Nội dung cần bạn xác nhận. <script>Không thực thi</script>'});await expect(page.getByRole('dialog')).toBeVisible();await expect(page.getByRole('button',{name:'Từ chối'})).toBeFocused();await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'Đồng ý và gửi'})).toBeFocused();await page.keyboard.press('Tab');await expect(page.getByRole('dialog').locator('[tabindex="0"]')).toBeFocused();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 const report=await new AxeBuilder({page}).analyze();expect(report.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}))).toEqual([]);await page.screenshot({path:`../tmp/ex3-approval-${width}.png`,fullPage:true});await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);
});
test('llms directory is public and describes the actual consent gate',async({request})=>{const response=await request.get('/llms.txt');expect(response.status()).toBe(200);expect(await response.text()).toContain('client.requestUserInteraction');});
