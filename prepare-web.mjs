import {mkdir,copyFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);await mkdir(new URL('www/',root),{recursive:true});
for(const name of ['index.html','manifest.webmanifest','sw.js','icon-192.png','icon-512.png'])await copyFile(new URL(name,root),new URL('www/'+name,root));
console.log('Mobile web assets copied; server and credentials excluded.');
