import {spawnSync} from 'node:child_process';
import {existsSync,mkdirSync,copyFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import os from 'node:os';
const root=fileURLToPath(new URL('../',import.meta.url));
const win=process.platform==='win32';
const env={...process.env};
const sdk=env.ANDROID_HOME||env.ANDROID_SDK_ROOT||(win?path.join(env.LOCALAPPDATA||os.homedir(),'Android','Sdk'):path.join(os.homedir(),'Android','Sdk'));
if(!existsSync(path.join(sdk,'platforms'))) {console.error('Android SDK not found. Install it in Android Studio and set ANDROID_HOME.');process.exit(1);}
env.ANDROID_HOME=sdk;
if(win&&!env.JAVA_HOME){const jbr=path.join(env.ProgramFiles||'C:\\Program Files','Android','Android Studio','jbr');if(existsSync(jbr))env.JAVA_HOME=jbr;}
const pathKey=Object.keys(env).find(k=>k.toLowerCase()==='path')||'PATH';
const oldPath=env[pathKey]||'';
for(const k of Object.keys(env))if(k.toLowerCase()==='path')delete env[k];
env[pathKey]=[...(env.JAVA_HOME?[path.join(env.JAVA_HOME,'bin')]:[]),path.dirname(process.execPath),oldPath].filter(Boolean).join(path.delimiter);
function run(cmd,args,cwd=root){const r=spawnSync(cmd,args,{cwd,env,stdio:'inherit',shell:false});if(r.error)console.error(r.error.message);if(r.status!==0)process.exit(r.status||1);}
run(process.execPath,[path.join(root,'scripts','prepare-web.mjs')]);
const cap=path.join(root,'node_modules','@capacitor','cli','bin','capacitor');
if(!existsSync(path.join(root,'android','gradlew.bat'))&&!existsSync(path.join(root,'android','gradlew')))run(process.execPath,[cap,'add','android']);
run(process.execPath,[cap,'sync','android']);
if(win)run(env.ComSpec||env.COMSPEC||'cmd.exe',['/d','/c','gradlew.bat','assembleDebug'],path.join(root,'android'));else run('./gradlew',['assembleDebug'],path.join(root,'android'));
const out=path.join(root,'android','app','build','outputs','apk','debug','app-debug.apk');
if(!existsSync(out)){console.error('Expected APK was not generated. Inspect Gradle output.');process.exit(1);}
mkdirSync(path.join(root,'builds'),{recursive:true});copyFileSync(out,path.join(root,'builds','Forzaro-5.6-debug.apk'));console.log('APK: builds/Forzaro-5.6-debug.apk');
