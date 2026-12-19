const fs=require('fs'),vm=require('vm')
const test=fs.readFileSync('check.cjs','utf8').split("fs.writeFileSync(\"flat\"")[0].replace('getContext(){return gl}','getContext(){return null}')
eval(test+';assert(els.main.hidden&&!els.reader.hidden&&els.back.hidden&&els.all.hidden);console.log("Fallback OK")')
