import {rm,mkdir,cp,readFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const path of ['index.html','src','public'])await cp(path,`dist/${path}`,{recursive:true});
const text=await readFile('dist/index.html','utf8');if(!text.includes('src/app.js'))throw Error('Entrada ausente');console.log('Build estático concluído: dist/');
