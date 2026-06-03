
let current='kk';
let data={};
async function load(){
 data.kk=await (await fetch('data/kk.json')).json();
 data.kw=await (await fetch('data/kw.json')).json();
 render();
}
function render(){
 const q=(document.getElementById('q').value||'').toLowerCase();
 const arr=data[current].filter(x=>JSON.stringify(x).toLowerCase().includes(q));
 document.getElementById('content').innerHTML=arr.map(a=>`<div class="art" id="${current}-${a.art}"><h3>Art. ${a.art}</h3><p>${a.summary}</p></div>`).join('');
}
function sw(t){current=t;render();}
load();
