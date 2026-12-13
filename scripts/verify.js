import {compare} from '../index.js'
const cases = [
  ['excalidraw/excalidraw','a0351b808cc3c41286da8f0f0cc5e746dc7cccca','packages/excalidraw/locales','double'],
  ['louislam/uptime-kuma','345293f809d2baa6dfb7f9368fa40b4327c69d94','src/lang','single']
]
for (const [repo,rev,path,syntax] of cases) {
  const files = await Promise.all(['en','es-ES'].map(async lang=>{
    const response=await fetch('https://raw.githubusercontent.com/'+repo+'/'+rev+'/'+path+'/'+lang+'.json')
    if (!response.ok) throw Error(response.statusText)
    return response.json()
  }))
  const issues=compare(...files,syntax)
  console.log(repo,issues.length,issues.filter(i=>i.code==='variables'))
}
