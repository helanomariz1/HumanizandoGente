(function(){
'use strict';
const A=document.body.dataset.t==='a',tipo=A?'arquetipos':'vocacional',D=window.D[A?'a':'v'],m=document.getElementById('m');
const VERSAO='humanizar-2026-12-29-v2',TERMO='autoconhecimento-2026-12-29-v2';
const Q=A?D.q:D.q.concat(D.d),ESC=['Não me identifico','Identifico-me pouco','Identifico-me moderadamente','Identifico-me muito','Identifico-me plenamente'];
let cadastro={}, R=[], p=0, started=false, finished=false, enviando=false, codigo='', data, stamp;
document.getElementById('lg').src=window.LOGO;
function el(n,txt,a){const e=document.createElement(n);if(txt!=null)e.textContent=txt;if(a)Object.assign(e,a);return e}
function aviso(w,msg,shake=false){w.classList.toggle('bad',!!msg);const area=w.querySelector('small');if(area)area.textContent=msg;const input=w.querySelector('input,select,textarea');if(input)input.setAttribute('aria-invalid',String(!!msg));if(msg&&shake){w.classList.remove('sk');void w.offsetWidth;w.classList.add('sk')}}
function move(){m.focus({preventScroll:true});m.scrollIntoView({block:'start',behavior:'instant'})}
function campo(k,rot,tipo,ops){const w=el('div',null,{className:'hz-field'}),i=el(ops?'select':'input',null,{id:k,required:true});
 if(ops){i.add(new Option('Selecione',''));ops.forEach(o=>i.add(Array.isArray(o)?new Option(o[1],o[0]):new Option(o,o)))}
 else{i.type=tipo||'text';i.maxLength=k==='email'?254:150}
 const msg=el('small',null,{id:k+'-msg'});msg.setAttribute('aria-live','polite');i.setAttribute('aria-describedby',msg.id);
 w.append(el('label',rot+' *',{htmlFor:k}),i,msg);m.append(w);return i}
function idade(){m.textContent='';m.append(el('h2','Antes de começar'),el('p',A?'Descubra suas tendências de comportamento e liderança. 25 perguntas · cerca de 8–12 minutos.':'Explore seus interesses e possibilidades profissionais. 30 afirmações e 10 reflexões · cerca de 20–30 minutos.'));const i=campo('idade','Qual é a sua idade?','number');i.min=14;i.max=110;
 const erroIdade=()=>{const n=Number(i.value);return !i.value||!Number.isInteger(n)||n<14||n>110?(n&&n<14?'Este instrumento é destinado a participantes a partir de 14 anos.':'Informe uma idade válida.'):''};
 let tentou=false;i.addEventListener('input',()=>{if(tentou)aviso(i.parentNode,erroIdade())});
 m.append(el('button','Continuar',{onclick(){tentou=true;const erro=erroIdade();aviso(i.parentNode,erro,true);if(erro){i.focus();return}cadastro.idade=Number(i.value);formulario()}}))}
function formulario(){m.textContent='';m.append(el('h2','Antes de começar, queremos conhecer você.'),el('p','Preencha seus dados para personalizar o resultado e receber seu relatório por e-mail. Todos os campos com * são obrigatórios.'));
 if(cadastro.idade<18){m.append(el('p','Você tem entre 14 e 17 anos. Converse com seu responsável antes de preencher o cadastro e não informe dados sensíveis ou informações de outras pessoas. Seus dados, respostas e resultado serão registrados e enviados conforme os termos e a política de privacidade. Esta avaliação é de autoconhecimento, não um instrumento para decidir contratação.',{className:'hz-privacy'}))}
 const f=[['nome','Nome completo'],['email','E-mail','email'],['whatsapp','WhatsApp com DDD','tel'],['sexo','Sexo',null,['Feminino','Masculino','Outro','Prefiro não informar']],['xuf','Estado',null,HZF.UF.map(u=>[u[1],u[0]])],['xcid','Cidade']];
 if(!A)f.push(['escolaridade','Escolaridade',null,['Ensino fundamental incompleto','Ensino fundamental completo','Ensino médio incompleto','Ensino médio completo','Ensino técnico','Ensino superior incompleto','Ensino superior completo','Pós-graduação','Mestrado','Doutorado']]);
 f.push(['profissao','Profissão ou ocupação (inclusive estudante)']);
 if(!A)f.push(['situacao_profissional','Situação profissional',null,['Estudante','Empregado','Empresário ou empreendedor','Profissional autônomo','Servidor público','Em busca de emprego','Em transição de carreira','Aposentado','Outra situação']],['outra_situacao','Especifique a situação']);
 const els={},grid=el('div',null,{className:'hz-form-grid'});f.forEach(c=>{const input=campo(...c);els[c[0]]=input;grid.append(input.parentNode);if(['nome','profissao','outra_situacao'].includes(c[0]))input.parentNode.classList.add('wide')});m.append(grid);
 els.nome.autocomplete='name';els.email.autocomplete='email';els.whatsapp.autocomplete='tel';els.whatsapp.inputMode='tel';els.xcid.disabled=true;
 const z=el('div',null,{className:'hz-terms'}),ck=el('input',null,{type:'checkbox',required:true}),l=el('label');l.append(ck,' Li e concordo com os ');
 ['termos','privacidade'].forEach((d,i)=>{if(i)l.append(' e a ');const a=el('a',i?'Política de Privacidade':'Termos de Uso',{href:'../#'+d});a.dataset.doc=d;l.append(a)});l.append(' *');const termMsg=el('small');termMsg.setAttribute('aria-live','polite');z.append(l,termMsg);m.append(z);
 let tentou=false;
 function validar(c,shake=false){const k=c[0],i=els[k],v=i.value.trim(),w=i.parentNode;if(w.hidden){aviso(w,'');w.classList.remove('ok');return ''}let e='';
 if(!v)e='O preenchimento deste campo é obrigatório.';else if(k==='nome')e=HZF.nome(v);else if(k==='email')e=HZF.email(v);else if(k==='whatsapp')e=HZF.zap(v);else if(k==='xcid')e=HZF.cidade(k);
 aviso(w,e,shake);w.classList.toggle('ok',!e&&!!v);return e}
 if(!A){const o=els.outra_situacao.parentNode;o.hidden=true;els.outra_situacao.required=false;els.situacao_profissional.addEventListener('change',()=>{o.hidden=els.situacao_profissional.value!=='Outra situação';els.outra_situacao.required=!o.hidden;if(o.hidden)els.outra_situacao.value='';if(tentou)validar(['outra_situacao'])})}
 els.whatsapp.addEventListener('input',()=>{els.whatsapp.value=HZF.mascaraZap(els.whatsapp.value)});
 f.forEach(c=>['input','change'].forEach(event=>els[c[0]].addEventListener(event,()=>{if(tentou||els[c[0]].parentNode.classList.contains('ok'))validar(c);if(c[0]==='xuf'&&tentou)setTimeout(()=>validar(['xcid']),0)})));
 ck.addEventListener('change',()=>{if(tentou)aviso(z,ck.checked?'':'Aceite os termos para continuar.')});
 const go=el('button','Iniciar meu teste',{onclick(){tentou=true;let first;
 f.forEach(c=>{const k=c[0],i=els[k];if(i.parentNode.hidden)return;const e=validar(c,true);if(e)first=first||i;cadastro[k==='xuf'?'uf':k==='xcid'?'cidade':k]=i.value.trim()});
 aviso(z,ck.checked?'':'É necessário aceitar os termos para continuar.',true);if(!ck.checked)first=first||ck;
 if(first){first.scrollIntoView({block:'center',behavior:'smooth'});first.focus({preventScroll:true});return}if(!A&&cadastro.situacao_profissional!=='Outra situação')delete cadastro.outra_situacao;
 started=true;pergunta()}});m.append(go);move()}
function pergunta(){m.textContent='';const q=Q[p],diss=!A&&p>=30,w=el('div',null,{className:'hz-question'});const responded=R.filter(v=>v!==undefined&&v!=='').length;
 m.append(el('progress',null,{max:Q.length,value:responded}),el('p', 'Pergunta '+(p+1)+' de '+Q.length+' · '+Math.round(100*responded/Q.length)+'% concluído',{className:'hz-progress-label'}),w);
 w.append(el('h2',A?q[0]:q));
 if(diss){const ta=el('textarea',null,{rows:4,maxLength:600,value:R[p]||'',placeholder:'Se ainda não tiver clareza, escreva “Ainda não sei”. Evite dados sensíveis ou de terceiros.'});ta.setAttribute('aria-label',q);ta.oninput=()=>{R[p]=ta.value.trim();if(R[p])aviso(w,'')};w.append(ta)}
 else (A?q[1].map(o=>o[0]):ESC).forEach((o,i)=>{const l=el('label',null,{className:'op'}),r=el('input',null,{type:'radio',name:'r',checked:R[p]===(A?i:i+1)});r.onchange=()=>{R[p]=A?i:i+1;aviso(w,'')};l.append(r,' '+o);w.append(l)});
 const small=el('small');small.setAttribute('aria-live','polite');w.append(small);
 const nav=el('div',null,{className:'nav'});m.append(nav);if(p)nav.append(el('button','Anterior',{className:'s',onclick(){p--;pergunta()}}));
 nav.append(el('button',p===Q.length-1?'Ver meu resultado':'Próxima pergunta',{onclick(){if(R[p]===undefined||R[p]===''){aviso(w,diss?'Preencha sua resposta para continuar.':'Selecione uma resposta para continuar.',true);const first=w.querySelector('textarea,input');if(first)first.focus({preventScroll:true});return}if(p<Q.length-1){p++;pergunta()}else if(Q.every((_,i)=>R[i]!==undefined&&R[i]!==''))resultado()}}));move()}
function calcular(){const n=Object.fromEntries(Object.keys(D.r).map(k=>[k,0]));
 if(A)R.forEach((v,i)=>n[D.q[i][1][v][1]]++);else Object.keys(n).forEach(k=>n[k]=D.m[k].reduce((s,i)=>s+R[i-1],0));
 const ord=Object.keys(n).sort((a,b)=>n[b]-n[a]), vals=[...new Set(ord.map(k=>n[k]))],top=ord.filter(k=>n[k]===vals[0]),sec=vals.length>1&&vals[1]>0?ord.filter(k=>n[k]===vals[1]):[];
 return {n,ord,top,sec}}
function textoResultado(c){const {n,ord,top,sec}=c,linhas=[],nm=l=>l.map(k=>D.r[k].n).join(', '),add=(t,h=0,b=null)=>linhas.push({t,h,b});
 add('Participante: '+cadastro.nome);add('Data: '+data.toLocaleDateString('pt-BR'));
 add((top.length>1?'Empate na maior pontuação: ':'Predominante: ')+nm(top),1);if(sec.length)add('Segunda maior pontuação: '+nm(sec),1);
 ord.forEach(k=>{const x=n[k];add(D.r[k].n+': '+(A?x*4+'%':x+' de 25 — interesse '+(x>20?'muito elevado':x>16?'elevado':x>12?'moderado':x>8?'baixo':'muito baixo')),0,x/25)});
 [...top,...sec].forEach(k=>{add(D.r[k].n,1);D.r[k].i.forEach(x=>add(x[0]+': '+x[1]))});
 if(!A){add('Valores e propósito',1);D.d.forEach((q,i)=>{add(q,1);add(R[30+i])})}
 add('Conhece-te. Aceita-te. Supera-te. — Humanizar | Volta pra Você',1);add('Instrumento de reflexão, não diagnóstico psicológico. As faixas propostas não possuem validação normativa demonstrada. humanizandogente.com.br');
 return linhas}
function baixar(linhas){if(!window.jspdf){alert('Gerador de PDF indisponível. Verifique sua conexão e tente novamente.');return}
 const d=new window.jspdf.jsPDF(),titulo=A?'Arquétipos de Identidade':'Vocação Pessoal e Profissional';let y=0;
 function cab(){d.setFillColor(6,40,75);d.rect(0,0,210,25,'F');d.setTextColor(255);d.setFontSize(12);d.text('HUMANIZAR | '+titulo,14,15);try{d.addImage(window.LOGO,'PNG',16,29,50,17.7);y=54}catch{y=37}}
 cab();linhas.forEach(l=>{d.setFont('helvetica',l.h?'bold':'normal');d.setFontSize(l.h?12:10);d.setTextColor(28,52,75);
 const ls=d.splitTextToSize(l.t,178);if(y+Math.min(ls.length,2)*5.4>273){d.addPage();cab()}ls.forEach(s=>{if(y>273){d.addPage();cab();d.setFontSize(l.h?12:10);d.setTextColor(28,52,75)}d.text(s,16,y);y+=5.4});
 if(l.b!==null){if(y+8>275){d.addPage();cab()}d.setFillColor(225,234,242);d.rect(16,y,178,4,'F');d.setFillColor(0,114,206);d.rect(16,y,178*l.b,4,'F');y+=8}y+=2});
 for(let i=1;i<=d.getNumberOfPages();i++){d.setPage(i);d.setTextColor(82,96,127);d.setFontSize(8);d.text('humanizandogente.com.br  |  '+i+'/'+d.getNumberOfPages(),16,288)}d.save('relatorio-'+tipo+'.pdf')}
function verificar(status){return new Promise((resolve,reject)=>{const C=window.HZ||{},div=el('div');status.after(div);let wid,done=false;
 const timer=setTimeout(()=>encerrar(),180000);
 function encerrar(token){if(done)return;done=true;clearTimeout(timer);if(wid!=null)try{window.turnstile.remove(wid)}catch{}div.remove();token?resolve(token):reject(Error('Verificação não concluída'))}
 function iniciar(){if(done)return;try{wid=window.turnstile.render(div,{sitekey:C.turnstileSiteKey,size:'flexible',callback:encerrar,'error-callback':()=>{encerrar();return true},'expired-callback':()=>encerrar(),'timeout-callback':()=>encerrar()})}catch{encerrar()}}
 if(window.turnstile)return iniciar();const script=el('script',null,{src:'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',onload:iniciar,onerror:()=>{script.remove();encerrar()}});document.head.append(script)})}
async function enviar(status){if(enviando)return;const C=window.HZ||{};if(C.envioAtivo!==true||!C.turnstileSiteKey||!codigo){HZUI.status(status,'Seu resultado está disponível','O registro não pôde ser iniciado. Você pode baixar o relatório.','error');return}
 enviando=true;HZUI.status(status,'Só falta uma etapa','Conclua a verificação de segurança para registrar sua avaliação.','neutral');
 try{const token=await verificar(status);HZUI.status(status,'Registrando seu resultado','Aguarde um instante.','neutral');const ret=await HZF.enviar({tipo,id:codigo,hp:'',dados:cadastro,termo:TERMO,versao:VERSAO,respostas:A?R.slice():R.slice(0,30),dissertativas:A?undefined:R.slice(30),turnstileToken:token});
 if(ret!==codigo)throw Error('Sem confirmação');HZUI.mark(tipo,stamp,'success');HZUI.status(status,'Avaliação concluída com sucesso!','Seu resultado foi registrado. O relatório será processado para envio ao e-mail informado. Você também pode baixá-lo nesta página.','success')}
 catch{HZUI.mark(tipo,stamp,'error');HZUI.status(status,'Não foi possível confirmar o registro','Seu resultado continua disponível. Tente novamente ou baixe o relatório.','error');status.append(el('button','Tentar novamente',{onclick(){enviar(status)}}))}finally{enviando=false}}
function resultado(restaurado=null){if(finished)return;finished=true;
 if(!restaurado){data=new Date();codigo=window.crypto?.randomUUID?.()||'';stamp=HZUI.stamp();HZUI.save(tipo,{stamp,nome:cadastro.nome,data:data.toISOString(),respostas:R.slice(),state:'pending'})}
 const c=calcular(),linhas=textoResultado(c),nm=k=>D.r[k].n,valor=n=>A?n*4+'%':n+' de 25';m.textContent='';
 const intro=el('div',null,{className:'hz-result-intro'});intro.append(el('h2','Seu resultado está pronto!'),el('p','Parabéns, '+cadastro.nome.split(' ')[0]+'! Este é um convite para conhecer melhor suas tendências, refletir sobre suas escolhas e transformar o autoconhecimento em crescimento.'),el('p',cadastro.nome+' · '+data.toLocaleDateString('pt-BR'),{className:'hz-result-meta'}));m.append(intro);
 const status=el('div',null,{className:'hz-status'});HZUI.status(status,'Preparando sua avaliação','O relatório em PDF já está disponível abaixo.','neutral');m.append(status);
 const acts=el('div',null,{className:'hz-result-actions'});acts.append(el('button','Baixar meu relatório em PDF',{onclick(){baixar(linhas)}}));m.append(acts);
 const profiles=el('section',null,{className:'hz-result-panel'});profiles.append(el('h2',A?'Seus arquétipos em destaque':'Seus interesses em destaque'));
 function tile(keys,label){if(!keys.length)return;const t=el('div',null,{className:'hz-profile'});t.append(el('small',label),el('h3',keys.map(nm).join(' e ')));profiles.append(t)}
 tile(c.top,c.top.length>1?'Empate na maior pontuação':'Predominante');tile(c.sec,c.sec.length>1?'Empate na segunda maior pontuação':'Secundário');m.append(profiles);
 const scores=el('section',null,{className:'hz-result-panel'});scores.append(el('h2',A?'Distribuição dos quatro arquétipos':'As seis dimensões vocacionais'),el('p',A?'Os quatro percentuais descrevem a distribuição das suas respostas.':'Cada dimensão é independente, de 5 a 25 pontos.'));
 c.ord.forEach(k=>{const item=el('div',null,{className:'hz-score'}),row=el('div',null,{className:'hz-score-row'});row.append(el('span',nm(k)),el('b',valor(c.n[k])+(A?'':' · interesse '+(c.n[k]>20?'muito elevado':c.n[k]>16?'elevado':c.n[k]>12?'moderado':c.n[k]>8?'baixo':'muito baixo'))));const track=el('div',null,{className:'bar-track'}),bar=el('div',null,{className:'bar'});track.setAttribute('role','progressbar');track.setAttribute('aria-label',nm(k));track.setAttribute('aria-valuenow',String(c.n[k]));track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','25');bar.style.width=(c.n[k]/25*100)+'%';track.append(bar);item.append(row,track);scores.append(item)});m.append(scores);
 [...c.top,...c.sec].forEach(k=>{const card=el('section',null,{className:'hz-result-panel'});card.append(el('h2',nm(k)));D.r[k].i.forEach(([t,desc])=>{const v=el('div',null,{className:'hz-detail-item'});v.append(el('b',t),el('p',desc));card.append(v)});m.append(card)});
 if(!A){const card=el('section',null,{className:'hz-result-panel'});card.append(el('h2','Valores e propósito'));D.d.forEach((q,i)=>{const v=el('div',null,{className:'hz-detail-item'});v.append(el('b',q),el('p',R[30+i]));card.append(v)});m.append(card)}
 const note=el('section',null,{className:'hz-result-panel'});note.append(el('h3','Conhece-te. Aceita-te. Supera-te.'),el('p','Use seu resultado como ponto de partida: escolha uma potencialidade para fortalecer e uma atitude concreta para desenvolver. O instrumento é orientativo, não constitui diagnóstico psicológico nem decisão de seleção profissional.'));m.append(note);
 HZUI.final(m,tipo,{base:'../',pdf:()=>baixar(linhas),reset:()=>{if(HZUI.confirmReset()){HZUI.clear(tipo);location.reload()}}});
 move();if(restaurado)HZUI.restoredStatus(status,restaurado.state);else enviar(status)}
function restaurar(){
 const d=HZUI.read(tipo),v=d?.respostas;
 if(!d||typeof d.nome!=='string'||!d.nome.trim()||!Number.isFinite(Date.parse(d.data))||!Array.isArray(v)||v.length!==Q.length||!v.slice(0,A?25:30).every(x=>Number.isInteger(x)&&x>=(A?0:1)&&x<=(A?3:5))||(!A&&!v.slice(30).every(x=>typeof x==='string'&&x.trim()&&x.length<=600))){if(d)HZUI.clear(tipo);return false}
 cadastro={nome:d.nome};R=v.slice();data=new Date(d.data);stamp=d.stamp;resultado(d);return true
}
window.addEventListener('beforeunload',e=>{if(started&&!finished){e.preventDefault();e.returnValue=''}});
if(!restaurar())idade();
})();
