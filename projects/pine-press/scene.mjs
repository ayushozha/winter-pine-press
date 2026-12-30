const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const wine='#a52f3c',dark='#113c32',gold='#efa744',bone='#fff1cc'
 const symbol=n=>n==='0'?path('M0-28L7-9H28L11 5L18 26L0 12L-19 26L-11 5L-28-9H-8Z',gold):n==='1'?path('M0-28L-20 0H-11L-26 18H-5V27H5V18H26L11 0H20Z',bone):repeat(6,i=>at(0,0,path('M0 0V-26M-6-19L0-12L6-19','none',bone,4),60*i))
 return sky('#edcd97','#da9e66')+repeat(28,i=>rect(0,i*20,700,2,'#733b1d14'))+rect(39,38,320,442,dark,30)+rect(415,0,96,520,bone)+rect(549,0,96,520,wine)+txt('ROLLER',199,103,29,bone)+repeat(3,i=>at(199,240,at(0,-82,dot(0,0,49,i?wine:'#e56142',gold,i?3:8)+symbol(s.a[i]),-i*120),i*120))+dot(199,240,24,gold)+path('M200 240L300 353','none',gold,20)+dot(300,353,21,wine)+txt('PRINT →',194,443,30,bone)+repeat(s.t.length,i=>at(463,86+i*88,dot(0,0,36,i<s.p.length?dark:'none',gold,4)+(i<s.p.length?symbol(s.p[i]):'')+dot(134,0,36,dark)+at(134,0,symbol(s.t[i]))))
}

export {scene}
