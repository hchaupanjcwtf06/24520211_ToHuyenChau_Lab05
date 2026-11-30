import {test,expect} from '@playwright/test';
test('native WebMCP executes read-only search and unregisters on logout',async({page})=>{
 await page.goto('/');await expect(page.getByText('Đã kết nối',{exact:true})).toBeVisible();
 await expect.poll(()=>page.evaluate(async()=>Boolean(document.modelContext&&(await document.modelContext.getTools()).some(tool=>tool.name==='searchEvidenceClips')))).toBe(true);
 const result=await page.evaluate(async()=>{const tool=(await document.modelContext.getTools()).find(item=>item.name==='searchEvidenceClips');const raw=await document.modelContext.executeTool(tool,{player:'Himass',map:'Erangel',limit:2});return typeof raw==='string'?JSON.parse(raw):raw;});
 expect(result.total).toBe(2);expect(result.clips).toHaveLength(2);expect(result.clips.every(clip=>clip.playerName==='Himass')).toBe(true);
 await page.getByRole('button',{name:'Đăng xuất'}).click();await expect.poll(()=>page.evaluate(async()=>(await document.modelContext.getTools()).some(tool=>tool.name==='searchEvidenceClips'))).toBe(false);
});
test('unsupported native API keeps human evidence search usable',async({page})=>{
 await page.addInitScript(()=>{Object.defineProperty(document,'modelContext',{value:undefined});Object.defineProperty(navigator,'modelContext',{value:undefined});});
 await page.goto('/');await page.locator('.evidence-panel summary').click();await expect(page.getByText('Tra cứu trực tiếp · WebMCP chưa khả dụng',{exact:true})).toBeVisible();await page.getByLabel('Tuyển thủ',{exact:true}).fill('TanVuu');await expect(page.getByText('6 tư liệu phù hợp')).toBeVisible();await page.getByRole('combobox',{name:'Bản đồ',exact:true}).selectOption('Erangel');await expect(page.getByText('2 tư liệu phù hợp')).toBeVisible();
});
