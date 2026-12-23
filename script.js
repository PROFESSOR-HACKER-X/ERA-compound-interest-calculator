function money(n){return document.getElementById('cur').value+' '+Math.round(n).toLocaleString()}
function calc(){const P=+document.getElementById('principal').value||0,M=+document.getElementById('monthly').value||0;
const r=(+document.getElementById('rate').value||0)/100/12,years=Math.min(50,Math.max(1,+document.getElementById('years').value||1));
let bal=P;const rows=[];
for(let y=1;y<=years;y++){for(let m=0;m<12;m++)bal=bal*(1+r)+M;rows.push([y,bal])}
const invested=P+M*12*years;
document.getElementById('final').textContent=money(bal);document.getElementById('invested').textContent=money(invested);
document.getElementById('earned').textContent=money(bal-invested);
const max=rows[rows.length-1][1]||1;
document.getElementById('yearsList').innerHTML=rows.map(([y,b])=>'<div class="item">Year '+y+' — <b>'+money(b)+'</b><div class="bar" style="margin-top:8px"><i style="width:'+Math.round(b/max*100)+'%"></i></div></div>').join('')}
['principal','monthly','rate','years','cur'].forEach(id=>document.getElementById(id).oninput=calc);calc();
