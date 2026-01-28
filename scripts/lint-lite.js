const fs = require("fs");
const path = require("path");

function walk(dir, out=[]){
  for(const ent of fs.readdirSync(dir, {withFileTypes:true})){
    if(["node_modules",".git","dist","data"].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if(ent.isDirectory()) walk(p,out); else out.push(p);
  }
  return out;
}

const files = walk(process.cwd()).filter(f=>/\.(js|md|json|sh|py)$/i.test(f));
let bad=0;

for(const f of files){
  const txt = fs.readFileSync(f,"utf8");
  if(/AIzaSy[0-9A-Za-z\-_]{20,}/.test(txt)){
    console.error("Possible Google API key found in:", f);
    bad++;
  }
}

if(bad) process.exit(1);
console.log("lint-lite: OK");
