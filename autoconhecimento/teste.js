(function(){
'use strict';
const A=document.body.dataset.t==='a',tipo=A?'arquetipos':'vocacional',D=window.D[A?'a':'v'],m=document.getElementById('m');
const VERSAO='humanizar-2026-12-29-v2',TERMO='autoconhecimento-2026-12-29-v1';
const Q=A?D.q:D.q.concat(D.d),ESC=['Não me identifico','Identifico-me pouco','Identifico-me moderadamente','Identifico-me muito','Identifico-me plenamente'];
let cadastro={}, R=[], p=0, started=false, finished=false, enviando=false, codigo='', data;
document.getElementById('lg').src=window.LOGO;
function el(n,txt,a){const e=document.createElement(n);if(txt!=null)e.textContent=txt;if(a)Object.assign(e,a);return e}
function aviso(w,msg){w.classList.toggle('bad',!!msg);w.querySelector('small').textContent=msg;if(msg){w.classList.remove('sk');void w.offsetWidth;w.classList.add('sk')}}
function move(){m.focus({preventScroll:true});m.scrollIntoView({block:'start',behavior:'instant'})}
function campo(k,rot,tipo,ops){const w=el('div'),i=el(ops?'select':'input',null,{id:k,required:true});
 if(ops){i.add(new Option('Selecione',''));ops.forEach(o=>i.add(Array.isArray(o)?new Option(o[1],o[0]):new Option(o,o)))}
 else{i.type=tipo||'text';i.maxLength=k==='email'?254:150}
 const msg=el('small',null,{id:k+'-msg'});msg.setAttribute('aria-live','polite');i.setAttribute('aria-describedby',msg.id);
 w.append(el('label',rot,{htmlFor:k}),i,msg);m.append(w);return i}
function idade(){m.textContent='';m.append(el('h2','Antes de começar'),el('p',A?'25 perguntas de escolha única. Reserve cerca de 8–12 minutos.':'30 afirmações e 10 perguntas de reflexão. Reserve cerca de 20–30 minutos.'));const i=campo('idade','Qual é a sua idade?','number');i.min=14;i.max=110;
 m.append(el('button','Continuar',{onclick(){const n=Number(i.value);if(!i.value||!Number.isInteger(n)||n<14||n>110){aviso(i.parentNode,n&&n<14?'Este teste é destinado a partir dos 14 anos.':'Informe uma idade válida.');i.focus();return}
 if(n<18){m.textContent='';m.append(el('h2','Em breve para você'),el('p','O cadastro de participantes de 14 a 17 anos será liberado quando o fluxo de autorização do responsável estiver disponível. Nenhum cadastro foi registrado.'),el('a','Voltar à página inicial',{href:'../'}));move();return}
 cadastro.idade=n;formulario()}}))}
function formulario(){m.textContent='';m.append(el('h2','Seus dados'));
 const f=[['nome','Nome completo'],['email','E-mail','email'],['whatsapp','WhatsApp com DDD','tel'],['sexo','Sexo',null,['Feminino','Masculino','Outro','Prefiro não informar']],['xuf','Estado',null,HZF.UF.map(u=>[u[1],u[0]])],['xcid','Cidade']];
 if(!A)f.push(['escolaridade','Escolaridade',null,['Ensino fundamental incompleto','Ensino fundamental completo','Ensino médio incompleto','Ensino médio completo','Ensino técnico','Ensino superior incompleto','Ensino superior completo','Pós-graduação','Mestrado','Doutorado']]);
 f.push(['profissao','Profissão ou ocupação (ou Estudante / Sem atividade no momento)']);
 if(!A)f.push(['situacao_profissional','Situação profissional',null,['Estudante','Empregado','Empresário ou empreendedor','Profissional autônomo','Servidor público','Em busca de emprego','Em transição de carreira','Aposentado','Outra situação']],['outra_situacao','Especifique a situação']);
 const els={};f.forEach(c=>els[c[0]]=campo(...c));els.whatsapp.addEventListener('input',()=>{els.whatsapp.value=HZF.mascaraZap(els.whatsapp.value)});els.xcid.disabled=true;
 if(!A){const o=els.outra_situacao.parentNode;o.hidden=true;els.situacao_profissional.onchange=()=>{o.hidden=els.situacao_profissional.value!=='Outra situação';els.outra_situacao.required=!o.hidden;if(o.hidden)els.outra_situacao.value=''}}
 const z=el('div'),ck=el('input',null,{type:'checkbox',required:true}),l=el('label');l.append(ck,' Li e concordo com os ');
 ['termos','privacidade'].forEach((d,i)=>{if(i)l.append(' e a ');const a=el('a',i?'Política de Privacidade':'Termos de Uso',{href:'../#'+d});a.dataset.doc=d;l.append(a)});z.append(l,el('small'));m.append(z);
 m.append(el('p','Confira seu e-mail, pois ele será utilizado para o envio do relatório.'));
 m.append(el('button','Iniciar teste',{onclick(){let first;
 f.forEach(c=>{const k=c[0],i=els[k],v=i.value.trim();let e='';if(i.parentNode.hidden)return;
 if(!v)e='Preenchimento obrigatório.';else if(k==='nome')e=HZF.nome(v);else if(k==='email')e=HZF.email(v);else if(k==='whatsapp')e=HZF.zap(v);else if(k==='xcid')e=HZF.cidade(k);
 aviso(i.parentNode,e);if(e)first=first||i;cadastro[k==='xuf'?'uf':k==='xcid'?'cidade':k]=v});
 aviso(z,ck.checked?'':'É necessário aceitar para continuar.');if(!ck.checked)first=first||ck;
 if(first){first.focus();return}if(!A&&cadastro.situacao_profissional!=='Outra situação')delete cadastro.outra_situacao;
 started=true;pergunta()}}));move()}
function pergunta(){m.textContent='';const q=Q[p],diss=!A&&p>=30,w=el('div');const responded=R.filter(v=>v!==undefined&&v!=='').length;
 m.append(el('progress',null,{max:Q.length,value:responded}),el('p', 'Pergunta '+(p+1)+' de '+Q.length+' · '+Math.round(100*responded/Q.length)+'% concluído'),w);
 w.append(el('h2',A?q[0]:q));
 if(diss){const ta=el('textarea',null,{rows:4,maxLength:600,value:R[p]||'',placeholder:'Se ainda não tiver clareza, escreva “Ainda não sei”. Evite dados sensíveis ou de terceiros.'});ta.setAttribute('aria-label',q);ta.oninput=()=>R[p]=ta.value.trim();w.append(ta)}
 else (A?q[1].map(o=>o[0]):ESC).forEach((o,i)=>{const l=el('label',null,{className:'op'}),r=el('input',null,{type:'radio',name:'r',checked:R[p]===(A?i:i+1)});r.onchange=()=>{R[p]=A?i:i+1;aviso(w,'')};l.append(r,' '+o);w.append(l)});
 const small=el('small');small.setAttribute('aria-live','polite');w.append(small);
 const nav=el('div',null,{className:'nav'});m.append(nav);if(p)nav.append(el('button','Anterior',{className:'s',onclick(){p--;pergunta()}}));
 nav.append(el('button',p===Q.length-1?'Ver meu resultado':'Próxima pergunta',{onclick(){if(R[p]===undefined||R[p]===''){aviso(w,diss?'Preencha sua resposta para continuar.':'Selecione uma resposta para continuar.');return}if(p<Q.length-1){p++;pergunta()}else if(Q.every((_,i)=>R[i]!==undefined&&R[i]!==''))resultado()}}));move()}
function calcular(){const n=Object.fromEntries(Object.keys(D.r).map(k=>[k,0]));
 if(A)R.forEach((v,i)=>n[D.q[i][1][v][1]]++);else Object.keys(n).forEach(k=>n[k]=D.m[k].reduce((s,i)=>s+R[i-1],0));
 const ord=Object.keys(n).sort((a,b)=>n[b]-n[a]), vals=[...new Set(ord.map(k=>n[k]))],top=ord.filter(k=>n[k]===vals[0]),sec=vals.length>1&&vals[1]>0?ord.filter(k=>n[k]===vals[1]):[];
 return {n,ord,top,sec}}
function textoResultado(c){const {n,ord,top,sec}=c,linhas=[],nm=l=>l.map(k=>D.r[k].n).join(', '),add=(t,h=0,b=null)=>linhas.push({t,h,b});
 add('Participante: '+cadastro.nome);add('Data: '+data.toLocaleDateString('pt-BR'));if(codigo)add('Código: '+codigo);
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
async function enviar(status){if(enviando)return;const C=window.HZ||{};if(C.envioAtivo!==true||!C.turnstileSiteKey||!codigo){status.textContent='Registro indisponível. Você pode baixar o relatório normalmente.';return}
 enviando=true;status.textContent='Conclua a verificação de segurança para registrar seu resultado.';
 try{const token=await verificar(status);status.textContent='Registrando sua avaliação...';const ret=await HZF.enviar({tipo,id:codigo,hp:'',dados:cadastro,termo:TERMO,versao:VERSAO,respostas:A?R.slice():R.slice(0,30),dissertativas:A?undefined:R.slice(30),turnstileToken:token});
 if(ret!==codigo)throw Error('Sem confirmação');status.textContent='Avaliação registrada. Código: '+codigo+'. Seu relatório por e-mail será encaminhado pela automação da Humanizar, sujeito à disponibilidade do serviço.'}
 catch{status.textContent='Não foi possível confirmar o registro. Seu PDF continua disponível. ';status.append(el('button','Tentar novamente',{onclick(){enviar(status)}}))}finally{enviando=false}}
function resultado(){if(finished)return;finished=true;data=new Date();codigo=window.crypto?.randomUUID?.()||'';const linhas=textoResultado(calcular());m.textContent='';m.append(el('h2','Parabéns por dar mais um passo na jornada do autoconhecimento!'));
 linhas.forEach(l=>{m.append(el(l.h?'h3':'p',l.t));if(l.b!==null){const track=el('div',null,{className:'bar-track'}),b=el('div',null,{className:'bar'});b.style.width=(l.b*100)+'%';track.append(b);m.append(track)}});
 const status=el('p','Preparando o registro...', {className:'status'});status.setAttribute('role','status');m.append(status,el('button','Baixar meu relatório em PDF',{onclick(){baixar(linhas)}}));
 const j=el('nav',null,{className:'jornada'});j.append(el('h3','Continue sua jornada'));[['../#teste','Teste de Temperamento'],A?['../vocacional/','Teste Vocacional']:['../arquetipos/','Teste de Arquétipos'],['../projetos/','Conhecer os projetos'],['https://wa.me/5538999601923','Conversar com Helano Mariz'],['../','Voltar à página inicial']].forEach(([href,label])=>j.append(el('a',label,{href})));m.append(j);move();enviar(status)}
window.addEventListener('beforeunload',e=>{if(started&&!finished){e.preventDefault();e.returnValue=''}});
idade();
})();
