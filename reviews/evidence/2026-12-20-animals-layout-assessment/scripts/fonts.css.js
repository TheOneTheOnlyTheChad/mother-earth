const fs=require('fs'),path=require('path');const N='/home/claude/spike/node_modules/@fontsource/';
const faces=[['Barlow Condensed','barlow-condensed',[500,600,700]],['IBM Plex Mono','ibm-plex-mono',[400,500]]];
let css='';const files={};
for(const [fam,dir,ws] of faces)for(const w of ws){const f=`${dir}-latin-${w}-normal.woff2`;const p=path.join(N,dir,'files',f);if(fs.existsSync(p)){files['/f/'+f]=p;css+=`@font-face{font-family:'${fam}';font-weight:${w};src:url(/f/${f}) format('woff2')}\n`;}}
module.exports={css,files};
