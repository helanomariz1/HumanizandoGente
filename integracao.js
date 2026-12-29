(function(){
'use strict';
function aviso(el,t){var p=document.createElement('p');p.className='hz-status';p.setAttribute('role','status');p.textContent=t;el.prepend(p);return p}
function pdf(a,quando,nome){
var J=window.jspdf.jsPDF,d=new J(),y=38,K=['S','C','F','M'],n=[0,0,0,0];a.forEach(function(v){n[v]++});
function txt(t,sz,b){d.setFont('helvetica',b?'bold':'normal');d.setFontSize(sz);d.splitTextToSize(t,178).forEach(function(l){if(y>280){d.addPage();y=20}d.text(l,16,y);y+=sz*.5});y+=2}
d.setFillColor(10,22,52);d.rect(0,0,210,26,'F');d.setTextColor(255);d.setFontSize(16);d.text('HUMANIZAR | Relatório de temperamentos',16,17);d.setTextColor(15,26,58);
txt('Participante: '+nome,12,1);txt('Data da avaliação: '+quando.toLocaleDateString('pt-BR'),11);
var u=n.filter(function(v,i){return n.indexOf(v)===i}).sort(function(x,z){return z-x}),top=K.filter(function(k,i){return n[i]===u[0]}),sec=top.length===1&&u[1]>0?K.filter(function(k,i){return n[i]===u[1]}):[];
function nm(l){return l.map(function(k){return T[k].n}).join(' e ')}
txt((top.length>1?'Empate entre ':'Predominante: ')+nm(top),13,1);if(sec.length)txt('Secundário: '+nm(sec),12);
K.forEach(function(k,i){d.setFontSize(10);d.text(T[k].n+' '+n[i]*5+'%',16,y+4);d.setFillColor(221,228,241);d.rect(60,y,120,5,'F');d.setFillColor(10,111,214);if(n[i])d.rect(60,y,n[i]*6,5,'F');y+=9});y+=4;
top.concat(sec).forEach(function(k){txt(T[k].n,14,1);txt(R[k].desc,10);[['Potencialidades',R[k].f],['Pontos de desenvolvimento',R[k].m]].forEach(function(g){txt(g[0],12,1);g[1].forEach(function(x){txt(x[0]+': '+x[1],10)})})});
txt('Continue sua jornada: Conhece-te, Aceita-te e Supera-te.',11,1);txt('Instrumento de autoconhecimento. Não é diagnóstico psicológico.',9);d.save('relatorio-temperamento.pdf')}
var original=finish,cycle=0;
function addResultActions(respostas,quando,nome){
  var box=$('rs'), status=aviso(box,''), actions=document.createElement('div'), b=document.createElement('button');
  actions.className='hz-result-actions';
  b.type='button';b.className='btn p';b.textContent='Baixar meu relatório em PDF';
  function download(){if(window.jspdf&&window.jspdf.jsPDF)pdf(respostas,quando,nome);else window.alert('Não foi possível carregar o gerador de PDF. Verifique sua conexão.')}
  b.onclick=download;actions.append(b);status.after(actions);
  HZUI.final(box,'temperamento',{base:'./',pdf:download,reset:function(){if(HZUI.confirmReset()){cycle++;start();window.scrollTo({top:0,behavior:'instant'})}}});
  return status;
}
window.hzRestaurarTemperamento=function(){
  var d=HZUI.read('temperamento');
  if(!d||!Array.isArray(d.respostas)||d.respostas.length!==20||!d.respostas.every(v=>Number.isInteger(v)&&v>=0&&v<=3)||typeof d.nome!=='string'||!d.nome.trim()||!Number.isFinite(Date.parse(d.data))){if(d){HZUI.clear('temperamento');start()}return false}
  if(!$('rs').hidden)return true;
  ans=d.respostas.slice();i=19;ID={nome:d.nome};original();
  HZUI.restoredStatus(addResultActions(d.respostas,new Date(d.data),d.nome),d.state);
  return true;
};
finish=function(){
  var respostas=ans.slice(), quando=new Date(), nome=ID.nome, stamp=HZUI.stamp(), run=++cycle;
  HZUI.save('temperamento',{stamp:stamp,nome:nome,data:quando.toISOString(),respostas:respostas,state:'pending'});
  original.apply(this,arguments);
  var status=addResultActions(respostas,quando,nome);
  var C=window.HZ||{};
  if(C.envioAtivo!==true){HZUI.status(status,'Seu resultado está disponível','O relatório pode ser baixado nesta página.','neutral');return;}
  HZUI.status(status,'Preparando sua avaliação','O PDF estará disponível nesta página.','neutral');
  if(!C.turnstileSiteKey || !C.endpoint || !window.crypto || !window.crypto.randomUUID){
    HZUI.status(status,'Seu resultado está disponível','O registro não pôde ser iniciado. Baixe seu relatório em PDF.','error');return;
  }
  var p={id:window.crypto.randomUUID(),nome:nome,email:ID.email,sexo:ID.sexo,
    uf:HZF.sigla(ID.uf),cidade:ID.cid,termo:CONS.v,respostas:respostas};
  function verificar(){
    return new Promise(function(resolve,reject){
      var div=document.createElement('div'),widget,fim=false;
      HZUI.status(status,'Só falta uma etapa','Conclua a verificação de segurança para registrar sua avaliação.','neutral');
      status.after(div);
      var timer=setTimeout(function(){fechar()},180000);
      function fechar(token){
        if(fim)return; fim=true;clearTimeout(timer);
        if(widget!=null){try{window.turnstile.remove(widget)}catch(e){}}
        div.remove();
        if(token){HZUI.status(status,'Registrando seu resultado','Aguarde um instante.','neutral');resolve(token)}else reject(new Error());
      }
      function iniciar(){if(fim)return;try{
        widget=window.turnstile.render(div,{sitekey:C.turnstileSiteKey,size:'flexible',callback:fechar,'error-callback':function(){fechar();return true},'expired-callback':function(){fechar()},'timeout-callback':function(){fechar()}});
      }catch(e){fechar()}}
      if(window.turnstile)return iniciar();
      var script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.onload=iniciar;script.onerror=function(){script.remove();fechar()};document.head.appendChild(script);
    });
  }
  async function enviar(){
    HZUI.status(status,'Registrando seu resultado','Aguarde um instante.','neutral');
    try{
      var token=await verificar();
      if(run!==cycle)return;
      var codigo=await HZF.enviar({tipo:'temperamento',id:p.id,hp:'',dados:{nome:p.nome,email:p.email,sexo:p.sexo,uf:p.uf,cidade:p.cidade},termo:p.termo,respostas:p.respostas,turnstileToken:token});
      if(typeof codigo!=='string'||!codigo) throw new Error();
      HZUI.mark('temperamento',stamp,'success');
      HZUI.status(status,'Avaliação concluída com sucesso!','Seu resultado foi registrado. Você já pode baixar seu relatório em PDF.','success');
    }catch(e){
      if(run!==cycle)return;
      HZUI.mark('temperamento',stamp,'error');
      HZUI.status(status,'Não foi possível confirmar o registro','Seu resultado continua disponível. Tente novamente ou baixe o PDF.','error');
      var t=document.createElement('button');t.type='button';t.className='btn s sm';
      t.textContent='Tentar novamente';t.onclick=function(){t.disabled=true;enviar()};status.appendChild(t);
    }
  }
  enviar();
};
if(location.hash==='#teste')window.hzRestaurarTemperamento();
})();
