const start=l=>({t:['020','1212','20101'][l],a:'012',p:'',n:[4,6,8][l]})
const step=(s,i)=>({...s,a:s.a.slice(1)+s.a[0],p:s.p+(i?s.a[0]:''),n:s.n-1})
const labels=s=>['Roll inks','Stamp']
const won=s=>s.p===s.t
const lost=s=>!s.t.startsWith(s.p)||(!s.n&&!won(s))
const names=['star','pine','snow']
const status=s=>won(s)?'The ornaments are ready.':lost(s)?'The print slipped. Undo or start over.':s.n+' turns · Ink '+names[s.a[0]]+' · Need '+names[s.t[s.p.length]]

export {start,step,won,lost,status,labels}
