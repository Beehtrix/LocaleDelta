import {readFileSync,writeFileSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8').replaceAll('\r\n','\n')
writeFileSync('docs/index.html',read('scripts/demo.html').replace('/*CORE*/',()=>read('index.js').replaceAll('export function','function')))
