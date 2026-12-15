import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {dirname,join} from 'node:path';
import {DEFAULT_LAYOUT,EVENTS,sanitizeLayout,normalize,sessionStats,demoProfile} from './model.js';
const PUBLIC=join(dirname(fileURLToPath(import.meta.url)),'../public');
const assets={'/':['index.html','text/html'], '/overlay':['overlay.html','text/html'], '/events':['overlay.html','text/html'], '/style.css':['style.css','text/css'], '/app.js':['app.js','text/javascript'], '/overlay.js':['overlay.js','text/javascript'], '/render.js':['render.js','text/javascript']};
const API='https://open.faceit.com/data/v4';
function apiError(code){return ({401:'FACEIT rejected this API key.',403:'The API key is not permitted to access this data.',404:'Player or CS2 statistics not found.',429:'FACEIT rate limit reached. Retrying later.',503:'FACEIT is temporarily unavailable.'})[code]||`FACEIT request failed (${code}).`;}
export function createApp({fetcher=globalThis.fetch,pollMs=60000}={}){
  let key='',playerId='',profile=demoProfile(),base={...profile},mode='demo',layout={...DEFAULT_LAYOUT},status='Demo mode',updated=null,event=null,serial=0,busy=false,lastAttempt=0,generation=0;
  const emit=type=>{event={type,id:++serial,at:Date.now()};};
  const state=()=>({mode,profile,session:sessionStats(profile,base),layout,status,updated,event,connected:mode==='live',refreshSeconds:pollMs/1000});
  async function data(path,token){const response=await fetcher(API+path,{headers:{Authorization:`Bearer ${token}`,Accept:'application/json'},signal:AbortSignal.timeout(12000)});if(!response.ok)throw new Error(apiError(response.status));return response.json();}
  async function refresh(force=false){if(mode!=='live'||busy||(!force&&Date.now()-lastAttempt<Math.min(pollMs,15000)))return;busy=true;lastAttempt=Date.now();const current=generation;try{
    const [p,s]=await Promise.all([data('/players/'+encodeURIComponent(playerId),key),data('/players/'+encodeURIComponent(playerId)+'/stats/cs2',key)]);if(current!==generation)return;
    const next=normalize(p,s),old=profile;profile=next;updated=Date.now();status='Connected · live FACEIT data';
    if(next.level!==null&&old.level!==null&&next.level>old.level)emit('LEVEL UP');else if(next.wins!==null&&old.wins!==null&&next.wins>old.wins)emit('MATCH WIN');
  }catch(e){if(current===generation)status=e instanceof Error&&/^FACEIT|^Player |^The API|^This profile/.test(e.message)?e.message:'FACEIT connection failed. Will retry.';}finally{busy=false;}}
  const json=(res,code,value)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
  async function body(req){if(!String(req.headers['content-type']||'').startsWith('application/json'))throw Object.assign(new Error('JSON required.'),{code:415});let s='';for await(const chunk of req){s+=chunk;if(s.length>16000)throw Object.assign(new Error('Request too large.'),{code:413});}try{return JSON.parse(s||'{}');}catch{throw Object.assign(new Error('Invalid JSON.'),{code:400});}}
  const server=http.createServer(async(req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'");
    const localPort=server.address()?.port;const hosts=[`127.0.0.1:${localPort}`,`localhost:${localPort}`];if(!hosts.includes(req.headers.host))return json(res,403,{error:'Local access only.'});
    let path;try{path=new URL(req.url,'http://localhost').pathname;}catch{return json(res,400,{error:'Invalid URL.'});}
    if(req.method==='GET'&&assets[path]){try{const [f,t]=assets[path];res.writeHead(200,{'Content-Type':t+'; charset=utf-8','Cache-Control':'no-store'});return res.end(await readFile(join(PUBLIC,f)));}catch{return json(res,500,{error:'Asset missing.'});}}
    if(req.method==='GET'&&path==='/api/state')return json(res,200,state());
    if(req.method!=='POST'||!path.startsWith('/api/'))return json(res,404,{error:'Not found.'});
    if(req.headers.origin!==`http://${req.headers.host}`||req.headers['sec-fetch-site']==='cross-site')return json(res,403,{error:'Same-origin requests only.'});
    try{const b=await body(req);if(!b||typeof b!=='object'||Array.isArray(b))return json(res,400,{error:'Expected an object.'});
      if(path==='/api/connect'){
        if(busy)return json(res,409,{error:'Please wait for the current refresh.'});
        const token=typeof b.apiKey==='string'?b.apiKey.trim():'',nick=typeof b.nickname==='string'?b.nickname.trim():'';
        if(token.length<10||token.length>512||/\s/.test(token)||!nick||nick.length>64)return json(res,400,{error:'Enter your FACEIT nickname and a valid server-side API key.'});
        busy=true;try{const p=await data('/players?nickname='+encodeURIComponent(nick),token);if(!p.player_id)throw new Error('Player not found.');const s=await data('/players/'+encodeURIComponent(p.player_id)+'/stats/cs2',token);const next=normalize(p,s);generation++;key=token;playerId=p.player_id;profile=next;base={...next};mode='live';event=null;updated=Date.now();lastAttempt=updated;status='Connected · live FACEIT data';}finally{busy=false;}
      }else if(path==='/api/demo'){generation++;key='';playerId='';profile=demoProfile();base={...profile};mode='demo';updated=null;status='Demo mode';event=null;}
      else if(path==='/api/layout')layout=sanitizeLayout({...layout,...b});
      else if(path==='/api/reset'){base={...profile};event=null;}
      else if(path==='/api/event'){if(!EVENTS.includes(b.type))return json(res,400,{error:'Unknown event.'});emit(b.type);}
      else if(path==='/api/refresh'){if(Date.now()-lastAttempt<15000)return json(res,429,{error:'Wait 15 seconds between live refreshes.'});await refresh(true);}
      else if(path==='/api/demo-match'){if(mode!=='demo')return json(res,400,{error:'Demo only.'});const win=b.win===true;profile={...profile,matches:profile.matches+1,wins:profile.wins+(win?1:0),elo:profile.elo+(win?25:-25)};if(win)emit('MATCH WIN');}
      else return json(res,404,{error:'Not found.'});return json(res,200,state());
    }catch(e){return json(res,Number.isInteger(e.code)&&e.code>=400&&e.code<=599?e.code:400,{error:typeof e.message==='string'&&/^FACEIT|^Player |^The API|^This profile|^JSON required|^Invalid JSON|^Request too large/.test(e.message)?e.message:'Could not complete the request. Check your connection and settings.'});}
  });
  const timer=setInterval(()=>refresh(),pollMs);timer.unref();server.on('close',()=>clearInterval(timer));return server;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){const port=Number(process.env.PORT||3210);if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid PORT');const server=createApp();server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port already in use. Set PORT to another available port.':'Could not start local server.');process.exitCode=1;});server.listen(port,'127.0.0.1',()=>console.log(`FACEIT Overlay Studio — http://127.0.0.1:${port}\nMade by Faustinas. Press Ctrl+C to stop.`));}
