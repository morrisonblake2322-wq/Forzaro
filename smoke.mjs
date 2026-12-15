import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import {once} from 'node:events';
const port=18765, base=`http://127.0.0.1:${port}`;
const child=spawn(process.execPath,['server.mjs'],{env:{PATH:process.env.PATH,PORT:String(port),HOST:'127.0.0.1',PUBLIC_ORIGIN:base},stdio:['ignore','pipe','inherit']});
try {
 await Promise.race([once(child.stdout,'data'),new Promise((_,reject)=>setTimeout(()=>reject(Error('Startup timeout')),5000).unref())]);
 for(const [path,status] of [['/',200],['/?code=test',200],['/?billing=return',200],['/health',200],['/manifest.webmanifest',200],['/icon-192.png',200],['/icon-512.png',200],['/sw.js',200],['/.env',404],['/server.mjs',404],['/schema.sql',404]]){
  const r=await fetch(base+path);assert.equal(r.status,status,path);await r.arrayBuffer();console.log('PASS',path,status);
 }
 for(const [path,origin,status] of [['/api/coach',base,401],['/api/coach','https://invalid.example',403],['/api/account/delete',base,401],['/api/billing/checkout',base,503]]){
 const r=await fetch(base+path,{method:'POST',headers:{origin,'content-type':'application/json'},body:'{}'});assert.equal(r.status,status,path);console.log('PASS',path,status);
 }
 const pre=await fetch(base+'/api/coach',{method:'OPTIONS',headers:{origin:'https://localhost','access-control-request-method':'POST','access-control-request-headers':'authorization,content-type'}});assert.equal(pre.status,204);assert.equal(pre.headers.get('access-control-allow-origin'),'https://localhost');console.log('PASS native preflight');
 const denied=await fetch(base+'/api/coach',{method:'POST',headers:{origin:'https://localhost','content-type':'application/json'},body:'{}'});assert.equal(denied.status,401);console.log('PASS native unauthorized');
 const bad=await fetch(base+'/api/coach',{method:'OPTIONS',headers:{origin:'https://evil.example'}});assert.equal(bad.headers.get('access-control-allow-origin'),null);console.log('PASS foreign origin');
}finally{child.kill();}
