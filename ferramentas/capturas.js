// Gera as capturas de tela do README em imagens/.
// Uso: npm install playwright && npx playwright install chromium && node ferramentas/capturas.js
const {chromium}=require('playwright');
const path=require('path'),RAIZ=path.resolve(__dirname,'..'),URL='file://'+path.join(RAIZ,'index.html'),D=path.join(RAIZ,'imagens')+path.sep;
(async()=>{const b=await chromium.launch();
async function page(data,store){const p=await b.newPage({viewport:{width:960,height:640},deviceScaleFactor:2});
 await p.addInitScript(([d,s])=>{localStorage.setItem('dragao-fases',s);if(d)window.claude={hot:{data:d,ready:cb=>cb(d),snapshot:()=>{}}}},[data,store]);
 await p.goto(URL);await p.waitForTimeout(500);return p}
const shot=(p,n)=>p.screenshot({path:D+n,type:'jpeg',quality:82});
const skip=async p=>{while(await p.isVisible('#story')){await p.click('#cb button');await p.waitForTimeout(120)}};
let p=await page(null,'{}');await shot(p,'01-historia.jpg');await p.close();
p=await page({lv:0,stage:2,eaten:24,x:900,y:780,face:1},'{}');
await p.keyboard.down('ArrowRight');await p.waitForTimeout(900);await p.keyboard.up('ArrowRight');await shot(p,'02-floresta.jpg');await p.close();
p=await page({lv:0,stage:3,eaten:40,x:1990,y:300,face:1,found:true},'{"max":1}');await p.waitForTimeout(1500);
await p.keyboard.down('ArrowLeft');await p.waitForTimeout(500);await p.keyboard.up('ArrowLeft');await p.waitForTimeout(900);await shot(p,'03-familia.jpg');await p.close();
p=await page(null,'{"max":3,"grad":true}');
for(const [i,n,keys] of [[1,'04-agua.jpg','ArrowDown'],[2,'05-vento.jpg','ArrowRight'],[3,'06-terra.jpg','ArrowLeft']]){
 await p.click('#menu');await p.click(`#cb button:nth-child(${i+1})`);await skip(p);
 await p.keyboard.down(keys);await p.waitForTimeout(700);await p.keyboard.up(keys);
 await p.keyboard.press('Space');await p.waitForTimeout(250);await shot(p,n)}
await p.click('#menu');await p.click('#cb button:has-text("Formatura")');await p.waitForTimeout(400);await p.click('#cb button');await p.waitForTimeout(200);
await p.evaluate(()=>document.getElementById('story').hidden=true);await p.waitForTimeout(600);await shot(p,'07-formatura.jpg');
await p.click('#menu');await p.click('#cb button:has-text("Desafio")');await skip(p);
for(let i=0;i<22;i++){await p.keyboard.press(String(1+i%7));await p.keyboard.press('Space');await p.waitForTimeout(140)}
await shot(p,'08-desafio.jpg');
await b.close()})();
