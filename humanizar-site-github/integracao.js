(function(){
var C=window.HZ||{},db=C.url&&C.key&&window.supabase?supabase.createClient(C.url,C.key,{auth:{persistSession:false,storageKey:'hz-publico'}}):null;
function aviso(el,t){var p=document.createElement('p');p.className='note';p.setAttribute('role','status');p.textContent=t;el.prepend(p);return p}
// municípios (IBGE); se falhar, a digitação continua livre
document.addEventListener('change',function(e){var s=e.target;if(s.tagName!=='SELECT'||!/uf$/.test(s.id))return;var i=document.getElementById(s.id.slice(0,-2)+'cid'),m=s.value.match(/\((\w\w)\)/);if(!i||!m)return;
fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados/'+m[1]+'/municipios').then(function(r){return r.json()}).then(function(l){var d=document.getElementById(i.id+'l')||document.body.appendChild(document.createElement('datalist'));d.id=i.id+'l';d.textContent='';l.forEach(function(c){d.appendChild(new Option(c.nome))});i.setAttribute('list',d.id)}).catch(function(){})});
function pdf(a,quando){var J=window.jspdf.jsPDF,d=new J(),y=38,K=['S','C','F','M'],n=[0,0,0,0];a.forEach(function(v){n[v]++});
function txt(t,sz,b){d.setFont('helvetica',b?'bold':'normal');d.setFontSize(sz);d.splitTextToSize(t,178).forEach(function(l){if(y>280){d.addPage();y=20}d.text(l,16,y);y+=sz*.5});y+=2}
d.setFillColor(10,22,52);d.rect(0,0,210,26,'F');d.setTextColor(255);d.setFontSize(16);d.text('HUMANIZAR | Relatório de temperamentos',16,17);d.setTextColor(15,26,58);
txt('Participante: '+ID.nome,12,1);txt('Data da avaliação: '+quando.toLocaleDateString('pt-BR'),11);
var u=n.filter(function(v,i){return n.indexOf(v)===i}).sort(function(x,z){return z-x}),top=K.filter(function(k,i){return n[i]===u[0]}),sec=top.length===1&&u[1]>0?K.filter(function(k,i){return n[i]===u[1]}):[];
function nm(l){return l.map(function(k){return T[k].n}).join(' e ')}
txt((top.length>1?'Empate entre ':'Predominante: ')+nm(top),13,1);if(sec.length)txt('Secundário: '+nm(sec),12);
K.forEach(function(k,i){d.setFontSize(10);d.text(T[k].n+' '+n[i]*5+'%',16,y+4);d.setFillColor(221,228,241);d.rect(60,y,120,5,'F');d.setFillColor(10,111,214);if(n[i])d.rect(60,y,n[i]*6,5,'F');y+=9});y+=4;
top.concat(sec).forEach(function(k){txt(T[k].n,14,1);txt(R[k].desc,10);[['Potencialidades',R[k].f],['Pontos de desenvolvimento',R[k].m]].forEach(function(g){txt(g[0],12,1);g[1].forEach(function(x){txt(x[0]+': '+x[1],10)})})});
txt('Continue sua jornada: Conhece-te, Aceita-te e Supera-te.',11,1);txt('Instrumento de autoconhecimento. Não é diagnóstico psicológico.',9);d.save('relatorio-temperamento.pdf')}
var f0=finish;finish=function(){var a=ans.slice(),q=new Date();f0();var box=$('rs'),b=document.createElement('button');b.type='button';b.className='btn p';b.textContent='Baixar relatório em PDF';b.onclick=function(){if(window.jspdf)pdf(a,q);else aviso(box,'Não foi possível carregar o gerador de PDF. Verifique sua conexão.')};box.appendChild(b);
if(!db)return;var note=box.querySelector('#rd').parentNode.previousElementSibling;
(function envia(){note.textContent='Registrando seu resultado...';db.rpc('enviar_teste',{p:{nome:ID.nome,email:ID.email,sexo:ID.sexo,uf:ID.uf,cidade:ID.cid,cpf:ID.cpf,termo:CONS.v,respostas:a}}).then(function(r){if(!r.error){note.textContent='Seu resultado foi registrado.';return}note.textContent='Não foi possível registrar o resultado. ';var t=document.createElement('button');t.type='button';t.className='btn s sm';t.textContent='Tentar novamente';t.onclick=envia;note.appendChild(t)})})()};
if(!db)return;
addEventListener('error',function(e){if(e.message)db.rpc('registrar_erro',{msg:String(e.message).slice(0,200)}).then(function(){})});
})();
