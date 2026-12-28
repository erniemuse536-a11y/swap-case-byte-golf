f=require('fs');[n]=f.readdirSync(i='/input/')
f.writeFileSync('/output/'+n.slice(0,-2)+'out',f.readFileSync(i+n).map(b=>b^32*((b|32)-97>>>0<26)))