// Shared editable Figma construction helpers. Executed after switching to a target page.
const created = [];
const links = {};
const track = n => { created.push(n.id); return n; };
const V = Object.fromEntries((await figma.variables.getLocalVariablesAsync()).map(v => [v.name,v]));
const ST = Object.fromEntries((await figma.getLocalTextStylesAsync()).map(s => [s.name,s]));
await Promise.all(['Regular','Medium','SemiBold','Bold'].map(style => figma.loadFontAsync({family:'Poppins',style})));
const hex = s => ({r:parseInt(s.slice(1,3),16)/255,g:parseInt(s.slice(3,5),16)/255,b:parseInt(s.slice(5,7),16)/255});
function paint(key) { const v=V['color/'+key]; if(!v) throw new Error('Missing '+key); let rgb=Object.values(v.valuesByMode)[0]; for(let i=0;rgb&&rgb.type==='VARIABLE_ALIAS'&&i<8;i++){const target=Object.values(V).find(x=>x.id===rgb.id);rgb=Object.values(target.valuesByMode)[0];} return figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:rgb.r,g:rgb.g,b:rgb.b}},'color',v); }
function fill(n,key){ n.fills=key?[paint(key)]:[]; return n; }
function radius(n,v=16){ n.cornerRadius=v; if(V['radius/'+v]) n.setBoundVariable('cornerRadius',V['radius/'+v]); return n; }
function outline(n,key='border'){n.strokes=[paint(key)];n.strokeWeight=1;return n;}
function pad(n,p){ for(const k of ['paddingTop','paddingRight','paddingBottom','paddingLeft']){n[k]=p;if(V['space/'+p])n.setBoundVariable(k,V['space/'+p]);} }
function A(name,w,dir='VERTICAL',gap=16,p=0,bg=null){const n=track(figma.createAutoLayout(dir));n.name=name;n.resize(w,1);n.primaryAxisSizingMode=dir==='VERTICAL'?'AUTO':'FIXED';n.counterAxisSizingMode=dir==='VERTICAL'?'FIXED':'AUTO';n.itemSpacing=gap;if(V['space/'+gap])n.setBoundVariable('itemSpacing',V['space/'+gap]);pad(n,p);fill(n,bg);n.clipsContent=false;return n;}
function append(p,n){p.appendChild(n);return n;}
function T(value,size=16,weight='Regular',color='text',w){ const n=track(figma.createText());n.name=value.split('\n')[0].slice(0,60);n.fontName={family:'Poppins',style:weight};n.fontSize=size;n.lineHeight={unit:'PERCENT',value:size>=36?116:150};const s=ST['LG/'+weight+'/'+size];if(s)n.textStyleId=s.id;n.characters=value;fill(n,color);if(w){n.resize(w,1);n.textAutoResize='HEIGHT';}else n.textAutoResize='WIDTH_AND_HEIGHT';return n;}
function line(w,color='border'){const n=track(figma.createRectangle());n.name='Divider';n.resize(w,1);fill(n,color);return n;}
function space(h,w=1){const n=track(figma.createRectangle());n.name='Space';n.resize(w,h);n.fills=[];return n;}
function row(name,w,gap=16){const n=A(name,w,'HORIZONTAL',gap);n.counterAxisAlignItems='CENTER';return n;}
function spread(n){n.primaryAxisAlignItems='SPACE_BETWEEN';return n;}
function svgNode(svg,name,w,h){const n=track(figma.createNodeFromSvg(svg));n.name=name;n.resize(w,h);created.push(...n.findAll(()=>true).map(x=>x.id));return n;}
const paths={
 arrow:'M5 12h14m-5-5 5 5-5 5', back:'M19 12H5m5-5-5 5 5 5', check:'m5 12 4 4L19 6', plus:'M12 5v14M5 12h14',
 shield:'M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Zm-4 9 3 3 5-6', pin:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 home:'m3 10 9-7 9 7v11h-6v-7H9v7H3V10Z', land:'m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16',
 doc:'M6 3h8l5 5v13H6V3Zm8 0v6h5M9 13h7m-7 4h7', camera:'M3 7h5l2-3h4l2 3h5v13H3V7Zm6 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 bell:'M6 9a6 6 0 0 1 12 0v7l3 2H3l3-2V9Zm4 12h4', user:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21v-3a8 8 0 0 1 16 0v3',
 chat:'M3 4h18v13H9l-6 4V4Zm4 5h10M7 13h6', clock:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Zm0 4v5l4 3',
 upload:'M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6', calendar:'M4 5h16v16H4V5Zm0 5h16M8 3v4m8-4v4',
 menu:'M4 6h16M4 12h16M4 18h16', alert:'M12 3 2 21h20L12 3Zm0 6v5m0 3v1', search:'M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14Zm5 12 6 6',
 grid:'M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7', phone:'M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 5-9 1-14-4S0 3 5 3Z', lock:'M6 10h12v11H6V10Zm3 0V6a3 3 0 0 1 6 0v4', chevron:'m9 5 7 7-7 7', download:'M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4'
};
function icon(name,size=22,color='#112148'){return svgNode(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="${paths[name]||paths.land}" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,'Icon / '+name,size,size);}
async function logo(w=166,inverse=false){const comp=figma.root.children.find(p=>p.name==='03 · Brand & components'); const source=await figma.getNodeByIdAsync(LOGO_ID);const n=track(source.createInstance());n.resize(w,w*0.31);if(inverse){for(const t of n.findAllWithCriteria({types:['TEXT']}))fill(t,'white');}return n;}
async function button(label,style='Primary',w=0){const set=await figma.getNodeByIdAsync(BUTTON_ID);const c=set.children.find(n=>n.name===`Style=${style}, State=Default`);const n=track(c.createInstance());n.name='Action / '+label;const prop=Object.keys(set.componentPropertyDefinitions).find(k=>k.startsWith('Label#'));n.setProperties({[prop]:label});if(w)n.resize(w,48);else{n.primaryAxisSizingMode='AUTO';}return n;}
async function badge(label,style='Neutral'){const set=await figma.getNodeByIdAsync(BADGE_ID);const c=set.children.find(n=>n.name===`Status=${style}`);const n=track(c.createInstance());const prop=Object.keys(set.componentPropertyDefinitions).find(k=>k.startsWith('Label#'));n.setProperties({[prop]:label});n.primaryAxisSizingMode='AUTO';n.counterAxisSizingMode='AUTO';return n;}
async function input(label,value,w=342){const source=await figma.getNodeByIdAsync(INPUT_ID);const n=track(source.createInstance());n.name='Field / '+label;const defs=source.componentPropertyDefinitions;const lp=Object.keys(defs).find(k=>k.startsWith('Label#'));const vp=Object.keys(defs).find(k=>k.startsWith('Value#'));n.setProperties({[lp]:label,[vp]:value});n.resize(w,80);return n;}
function panel(name,w,bg='white',p=24,gap=16){return outline(radius(A(name,w,'VERTICAL',gap,p,bg),16));}
function kicker(text,w,color='muted'){const t=T(text,12,'SemiBold',color,w);t.letterSpacing={unit:'PIXELS',value:1.6};return t;}
function mapArt(w,h,selected=true){
 const parts=['<rect width="640" height="440" fill="#E5EADF"/>','<path d="M-20 65 680 300M20 470 490-20" stroke="#F7F6F0" stroke-width="46"/>','<path d="M-20 65 680 300M20 470 490-20" stroke="#D3D9CD" stroke-width="1.5"/>'];
 const plots=[[35,10,113,68],[159,15,118,80],[304,5,105,80],[497,4,123,95],[29,147,101,91],[159,180,104,90],[452,140,130,90],[17,301,120,119],[179,334,135,85],[345,292,103,119],[472,322,142,95]];
 plots.forEach((p,i)=>{parts.push(`<rect x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}" rx="3" fill="${i%3===0?'#CCD9BE':i%3===1?'#D9D4C0':'#C5D3C0'}" stroke="#B4C1AF"/>`); for(let j=1;j<4;j++)parts.push(`<path d="M${p[0]+7} ${p[1]+j*p[3]/4}h${p[2]-14}" stroke="#AABCA2" stroke-opacity=".4"/>`);});
 parts.push('<path d="M70 125 280 201 352 113 570 181" fill="none" stroke="#FFFFFF" stroke-width="9"/>');
 if(selected)parts.push('<path d="m301 177 124 41-41 104-122-41Z" fill="#112148" fill-opacity=".08" stroke="#ED2224" stroke-width="3"/><g fill="#FFF" stroke="#ED2224" stroke-width="2"><circle cx="301" cy="177" r="5"/><circle cx="425" cy="218" r="5"/><circle cx="384" cy="322" r="5"/><circle cx="262" cy="281" r="5"/></g><circle cx="344" cy="249" r="18" fill="#112148"/><path d="m337 249 5 5 9-11" fill="none" stroke="#FFF" stroke-width="2"/>');
 for(let i=0;i<12;i++){const x=(i*93+34)%625,y=(i*71+55)%420;parts.push(`<circle cx="${x}" cy="${y}" r="${i%3+5}" fill="#95AA8E" fill-opacity=".7"/>`);}
 const f=svgNode(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="440" viewBox="0 0 640 440">${parts.join('')}</svg>`,'Illustrative parcel map • not a survey',w,h);return f;
}
function photoArt(w,h,variant=0){const sky=variant?'#CED9D8':'#DDE7E3';const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="280" viewBox="0 0 500 280"><rect width="500" height="280" fill="${sky}"/><path d="M0 145 80 124 145 143 227 116 315 132 403 110 500 147V280H0Z" fill="#A8B695"/><path d="M0 170 500 158V280H0Z" fill="#C3BA9A"/><path d="M180 280 260 166 283 165 258 280Z" fill="#DCD1B2"/><path d="M40 280 100 151M480 280 405 151" stroke="#8A8974" stroke-width="3"/><path d="M40 256 101 158M469 254 406 158" stroke="#F6F3E9" stroke-width="2"/><g fill="#6E8261"><circle cx="76" cy="132" r="21"/><circle cx="425" cy="130" r="28"/><circle cx="470" cy="130" r="18"/></g><g stroke="#7B7867" stroke-width="5"><path d="M53 259v-29m17-10v-23m18-12v-21m367 93v-29m-18-12v-23m-18-12v-21"/></g><rect x="285" y="174" width="35" height="19" rx="2" fill="#112148"/><path d="M292 195v20m21-20v20" stroke="#112148" stroke-width="3"/></svg>`;return svgNode(svg,'Illustrated report image • placeholder',w,h);}
function allIds(root){return [root.id,...root.findAll(()=>true).map(n=>n.id)];}
