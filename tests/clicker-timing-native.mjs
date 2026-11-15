import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync,writeFileSync,readFileSync,existsSync,unlinkSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {Browser,delay} from './cdp.mjs';

// Run against a development app started with --remote-debugging-port=9224.
const endpoint=process.env.WEBVIEW_DEBUG_URL||'http://localhost:9224';
const dataPath=join(process.env.APPDATA,'com.omnipulse.studio','clicker-items.json');
const before=existsSync(dataPath)?readFileSync(dataPath):null;
const input=(operation,code=0,x=0,y=0)=>execFileSync('powershell.exe',['-NoProfile','-File',resolve('tests/windows-input.ps1'),'-Operation',operation,'-Code',String(code),'-X',String(x),'-Y',String(y)],{windowsHide:true,encoding:'utf8'}).trim();
const cursor=JSON.parse(input('cursor'));
const version=await(await fetch(endpoint+'/json/version')).json();
const browser=await Browser.connect(version.webSocketDebuggerUrl);
let page,testId,original=[],itemsLoaded=false;
const invoke=(name,args={})=>page.eval(({name,args})=>window.__TAURI_INTERNALS__.invoke(name,args),{name,args});
const output=resolve('.taste-skill/clicker-native');mkdirSync(output,{recursive:true});
try{
 const targets=await(await fetch(endpoint+'/json/list')).json();
 page=await browser.attach(targets.find(target=>!target.url.includes('surface=')).id);
 await page.send('Page.reload');await page.wait(()=>!!document.querySelector('.recorder-page')&&!document.querySelector('.devtune-splash'));
 original=await invoke('get_clicker_items');itemsLoaded=true;
 await invoke('stop_autoclicker',{id:null});
 for(const item of original)await invoke('delete_clicker_item',{id:item.id});
 await invoke('tray_action',{action:'clicker'});await page.wait(()=>document.hasFocus());
 // A dedicated inert surface receives OS events without touching application controls.
 const point=await page.eval(()=>{
  const target=document.createElement('div');target.id='native-input-test-target';
  Object.assign(target.style,{position:'fixed',left:'100px',top:'120px',width:'240px',height:'180px',zIndex:99999,background:'#202020',color:'#fff',padding:'24px'});
  target.textContent='Testing click timing…';document.body.append(target);
  window.__mouseTiming=[];
  for(const type of ['pointerdown','pointerup'])target.addEventListener(type,event=>{event.preventDefault();window.__mouseTiming.push({type,time:performance.now(),trusted:event.isTrusted});});
  return {x:screenX+220,y:screenY+210};
 });
 input('move',0,point.x,point.y);
 testId='timing-'+Date.now();
 const item={id:testId,action:{vk:1,ctrl:false,alt:false,shift:false,win:false,label:'Mouse left'},trigger:null,mode:'repeat',press_ms:30,interval_ms:50,hold_ms:1000,burst_ms:1000,pause_ms:1000};
 const run=async duration=>{await page.eval(()=>{window.__mouseTiming=[];});await invoke('start_autoclicker',{id:testId});await delay(duration);await invoke('stop_autoclicker',{id:testId});return page.eval(()=>window.__mouseTiming);};
 const median=values=>values.toSorted((a,b)=>a-b)[Math.floor(values.length/2)];
 const measurements=[];
 for(const press of [10,30]){
  await invoke('save_clicker_item',{item:{...item,press_ms:press}});
  const events=await run(1200),presses=[],pauses=[];
  assert(events.length>=16,JSON.stringify(events));assert(events.every(event=>event.trusted));
  assert.equal(events.length%2,0);assert.equal(events.at(-1).type,'pointerup');
  for(let n=0;n+2<events.length;n+=2){
   assert.equal(events[n].type,'pointerdown');assert.equal(events[n+1].type,'pointerup');
   presses.push(events[n+1].time-events[n].time);pauses.push(events[n+2].time-events[n+1].time);
  }
  assert(median(presses)>=press-5&&median(presses)<press+30,'Press median '+median(presses));
  assert(median(pauses)>=40&&median(pauses)<85,'Released gap median '+median(pauses));
  assert.equal(input('pressed',1),'false');
  measurements.push({configuredPressMs:press,configuredWaitMs:50,medianPressMs:median(presses),medianWaitMs:median(pauses),events});
 }
 await invoke('save_clicker_item',{item:{...item,press_ms:10000}});
 await invoke('start_autoclicker',{id:testId});await delay(80);assert.equal(input('pressed',1),'true');
 let started=performance.now();await invoke('stop_autoclicker',{id:testId});assert(performance.now()-started<400);assert.equal(input('pressed',1),'false');
 await invoke('save_clicker_item',{item:{...item,interval_ms:10000}});
 await page.eval(()=>{window.__mouseTiming=[];});await invoke('start_autoclicker',{id:testId});
 await page.wait(()=>window.__mouseTiming.length>=2);await delay(150);
 assert.equal((await page.eval(()=>window.__mouseTiming)).length,2);
 started=performance.now();await invoke('stop_autoclicker',{id:testId});assert(performance.now()-started<400);await delay(150);
 assert.equal((await page.eval(()=>window.__mouseTiming)).length,2);assert.equal(input('pressed',1),'false');
 await invoke('save_clicker_item',{item:{...item,press_ms:10000}});await invoke('start_autoclicker',{id:testId});await delay(80);
 input('stopall');await delay(100);assert.equal(input('pressed',1),'false');
 assert(!(await invoke('get_autoclicker_status')).some(status=>status.running));
 writeFileSync(resolve(output,'mouse-timing.json'),JSON.stringify(measurements,null,2));
 console.log('PASS Windows mouse down/up, 10/30 ms presses, 50 ms released gaps, interruptible long presses/waits and emergency release.');
 console.log(JSON.stringify(measurements.map(({events,...values})=>({...values,eventCount:events.length})),null,2));
}finally{
 if(page){
  await invoke('stop_autoclicker',{id:null}).catch(()=>{});
  if(testId)await invoke('delete_clicker_item',{id:testId}).catch(()=>{});
  if(itemsLoaded){
   for(const item of original)await invoke('save_clicker_item',{item});
   if(before)writeFileSync(dataPath,before);else if(existsSync(dataPath))unlinkSync(dataPath);
  }
  await page.eval(()=>document.querySelector('#native-input-test-target')?.remove()).catch(()=>{});
 }
 input('move',0,cursor.x,cursor.y);await browser.close();
}
