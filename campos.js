window.HZF=(function(){
var UF='Acre,AC|Alagoas,AL|Amapá,AP|Amazonas,AM|Bahia,BA|Ceará,CE|Distrito Federal,DF|Espírito Santo,ES|Goiás,GO|Maranhão,MA|Mato Grosso,MT|Mato Grosso do Sul,MS|Minas Gerais,MG|Pará,PA|Paraíba,PB|Paraná,PR|Pernambuco,PE|Piauí,PI|Rio de Janeiro,RJ|Rio Grande do Norte,RN|Rio Grande do Sul,RS|Rondônia,RO|Roraima,RR|Santa Catarina,SC|São Paulo,SP|Sergipe,SE|Tocantins,TO'.split('|').map(function(x){return x.split(',')});
var DDD='11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' ');
var cidades={};
function nac(v){v=v.replace(/\D/g,'');return v.length>11&&v.indexOf('55')===0?v.slice(2):v}
function zap(v){var n=nac(v);if(!n)return 'O preenchimento do WhatsApp é obrigatório.';if(n.length<11)return 'Informe o número do WhatsApp com DDD.';return n.length===11&&DDD.indexOf(n.slice(0,2))>-1&&n[2]==='9'&&!/^(\d)\1+$/.test(n.slice(3))?'':'O número informado parece inválido. Confira o DDD e o telefone.'}
function mascaraZap(v){var n=nac(v).slice(0,11);return n.length<3?n:'('+n.slice(0,2)+') '+n.slice(2,7)+(n.length>7?'-'+n.slice(7):'')}
function cnpj(v){var c=v.toUpperCase().replace(/[.\/\-\s]/g,'');if(!/^[0-9A-Z]{12}\d{2}$/.test(c)||/^(.)\1+$/.test(c))return false;
return [12,13].every(function(t){for(var s=0,i=0;i<t;i++)s+=(c.charCodeAt(i)-48)*((t-1-i)%8+2);var r=s%11;return(r<2?0:11-r)===+c[t]})}
function mascaraCnpj(v){var c=v.toUpperCase().replace(/[^0-9A-Z]/g,'').slice(0,14),o='';for(var i=0;i<c.length;i++)o+=({2:'.',5:'.',8:'/',12:'-'}[i]||'')+c[i];return o}
function nome(v){v=v.trim().replace(/\s+/g,' ');if(!v)return 'O preenchimento deste campo é obrigatório.';return /^[A-Za-zÀ-ÿ'’.\-]+( [A-Za-zÀ-ÿ'’.\-]+)+$/.test(v)?'':'Por favor, informe seu nome e sobrenome.'}
function email(v){return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(v.trim())?'':'Digite um endereço de e-mail válido.'}
function sigla(v){var m=String(v).match(/\((\w\w)\)/);return m?m[1]:v}
function ligar(s){var i=document.getElementById(s.id.slice(0,-2)+'cid');if(!i)return;var uf=sigla(s.value);i.disabled=!uf;i.setAttribute('autocomplete','off');i.placeholder=uf?'Digite as primeiras letras':'Selecione o estado primeiro';cidades[i.id]=null;i.removeAttribute('list');if(!uf)return;
fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados/'+uf+'/municipios').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(l){if(sigla(s.value)!==uf)return;var d=document.getElementById(i.id+'l')||document.body.appendChild(document.createElement('datalist'));d.id=i.id+'l';d.textContent='';cidades[i.id]=l.map(function(c){d.appendChild(new Option(c.nome));return c.nome});i.setAttribute('list',d.id)}).catch(function(){i.placeholder='Lista indisponível: digite sua cidade'})}
function cidade(id){var v=document.getElementById(id).value.trim(),l=cidades[id];return !v||(l&&l.indexOf(v)<0)?'Selecione sua cidade.':''}
if(typeof document!=='undefined'){
document.addEventListener('change',function(e){var s=e.target;if(s.tagName==='SELECT'&&/uf$/.test(s.id)){var i=document.getElementById(s.id.slice(0,-2)+'cid');if(i)i.value='';ligar(s)}});
new MutationObserver(function(){[].forEach.call(document.querySelectorAll('select[id$="uf"]:not([data-l])'),function(s){s.setAttribute('data-l',1);ligar(s)})}).observe(document.documentElement,{childList:true,subtree:true})}

// Envio único por avaliação enquanto a requisição estiver em andamento.
var pendentes = new Map();
function enviar(dados) {
  var config = window.HZ || {};
  if (config.envioAtivo !== true) return null;
  if (!dados || !['dha','temperamento','arquetipos','vocacional'].includes(dados.tipo) ||
      typeof dados.id !== 'string' || !/^[a-zA-Z0-9_-]{10,100}$/.test(dados.id)) {
    return Promise.reject(new Error('Tipo ou código de avaliação inválido.'));
  }
  var chave = dados.tipo + ':' + dados.id;
  if (pendentes.has(chave)) return pendentes.get(chave);
  var tarefa = registrar(dados, config).finally(function(){ pendentes.delete(chave); });
  pendentes.set(chave, tarefa);
  return tarefa;
}
async function registrar(dados, config) {
  if (config.endpoint !== 'https://topqwplcdbmigpwnjczx.supabase.co/functions/v1/receber-avaliacao') {
    throw new Error('Confira o endereço da função no config.js.');
  }
  // O formulário deve obter um token novo do Turnstile para cada tentativa.
  var token = dados.turnstileToken;
  if (typeof token !== 'string' || !token.trim() || token.length > 2048) {
    throw new Error('Conclua a verificação de segurança.');
  }
  var controle = new AbortController();
  var limite = setTimeout(function(){controle.abort();}, 30000);
  try {
    var resposta = await fetch(config.endpoint, {
      method: 'POST', credentials: 'omit', redirect: 'error',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(dados), signal: controle.signal
    });
    if (!resposta.ok) throw new Error('Registro não confirmado.');
    var retorno = await resposta.json();
    if (!retorno || retorno.ok !== true || retorno.codigo !== dados.id) {
      throw new Error('Registro não confirmado.');
    }
    return retorno.codigo;
  } finally { clearTimeout(limite); }
}
return{UF:UF,zap:zap,mascaraZap:mascaraZap,cnpj:cnpj,mascaraCnpj:mascaraCnpj,nome:nome,email:email,cidade:cidade,sigla:sigla,enviar:enviar}})();
if(typeof module!=='undefined')module.exports=window.HZF;

// Documentos de consentimento: abertura sem perder os dados da etapa atual.
if(typeof document!=='undefined'){
  window.HZF.extra={};
  document.addEventListener('click',function(e){
    var link=e.target.closest('[data-doc]');
    if(!link)return;
    var tipo=link.getAttribute('data-doc');
    if(tipo!=='termos'&&tipo!=='privacidade')return;
    e.preventDefault();
    // Abertura de um termo nao implica aceite do checkbox.
    var anterior=document.querySelector('dialog.hzd[open]');
    var origem=anterior?anterior._origem:link;
    if(anterior){anterior.onclose=null;anterior.close();anterior.remove()}
    var d=document.createElement('dialog');
    d.className='hzd';
    d.setAttribute('aria-label',tipo==='termos'?'Termos de Uso':'Política de Privacidade');
    d._origem=origem;
    d.innerHTML='<button type="button" class="hzx" autofocus>Fechar ✕</button><div><div class="hz-extra"></div><section class="hz-conteudo" aria-live="polite">Carregando...</section></div>';
    document.body.appendChild(d);
    d.querySelector('.hz-extra').innerHTML=window.HZF.extra[tipo]||'';
    d.showModal();
    d.querySelector('.hzx').onclick=function(){d.close()};
    d.onclose=function(){d.remove();if(origem&&origem.isConnected)origem.focus({preventScroll:true})};
    function mostrar(doc){
      var v=doc.getElementById('v-'+tipo);
      if(!v)throw Error('Documento indisponível');
      var conteudo=d.querySelector('.hz-conteudo');
      conteudo.innerHTML=v.innerHTML;
      conteudo.querySelectorAll('a[href="#termos"],a[href="#privacidade"]').forEach(function(a){
        a.setAttribute('data-doc',a.getAttribute('href').slice(1));
      });
    }
    if(document.getElementById('v-'+tipo))mostrar(document);
    else fetch('../index.html',{credentials:'same-origin'}).then(function(r){
      if(!r.ok)throw Error('Documento indisponível');return r.text();
    }).then(function(t){mostrar(new DOMParser().parseFromString(t,'text/html'))}).catch(function(){
      var aviso=d.querySelector('.hz-conteudo');aviso.textContent='Não foi possível carregar o documento completo. ';
      var a=document.createElement('a');a.href='../#'+tipo;a.target='_blank';a.rel='noopener';a.textContent='Abrir documento em outra aba';aviso.appendChild(a);
    });
  });
}
