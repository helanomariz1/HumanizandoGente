(function(){
'use strict';
const prefix='hz-result-v1:';
const labels={temperamento:'Teste de Temperamento',arquetipos:'Teste de Arquétipos de Identidade',vocacional:'Teste de Vocação Pessoal e Profissional',dha:'Diagnóstico Empresarial'};
const routes={temperamento:'#teste',arquetipos:'arquetipos/',vocacional:'vocacional/',dha:'diagnostico/'};
const rec={temperamento:[['arquetipos','Conheça suas tendências de comportamento, comunicação e liderança.'],['vocacional','Explore os interesses e atividades que mais combinam com você.']],arquetipos:[['temperamento','Compreenda melhor suas reações, emoções e relacionamentos.'],['vocacional','Relacione seus interesses às possibilidades pessoais e profissionais.']],vocacional:[['arquetipos','Conheça seu estilo de identidade, comunicação e atuação.'],['temperamento','Aprofunde o conhecimento de suas tendências emocionais e comportamentais.']],dha:[['temperamento','Compreenda as diferenças de comportamento que influenciam as relações na equipe.'],['arquetipos','Reflita sobre estilos de liderança, comunicação e tomada de decisão.']]};
const intros={temperamento:'Compreender seu temperamento é um passo importante para reconhecer suas potencialidades e desenvolver relações mais saudáveis.',arquetipos:'Conhecer suas tendências de comportamento e liderança é um passo importante para reconhecer potencialidades e oportunidades de desenvolvimento.',vocacional:'Reconhecer seus interesses, talentos e valores é um passo importante para construir escolhas mais conscientes.',dha:'Conhecer os desafios da sua empresa é um passo importante. Antes de transformar o ambiente, precisamos compreender e desenvolver as pessoas que fazem parte dele.'};
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
const read=tipo=>{try{const v=JSON.parse(sessionStorage.getItem(prefix+tipo));return v&&v.v===1&&typeof v.stamp==='string'?v:null}catch{return null}};
const save=(tipo,d)=>{try{sessionStorage.setItem(prefix+tipo,JSON.stringify({...d,v:1}));return true}catch{return false}};
const clear=tipo=>{try{sessionStorage.removeItem(prefix+tipo)}catch{}};
const mark=(tipo,stamp,state)=>{const d=read(tipo);if(d&&d.stamp===stamp)save(tipo,{...d,state})};
function status(node,t,d,state){if(!node)return;node.classList.add('hz-status');node.dataset.state=state||'neutral';node.setAttribute('role','status');node.replaceChildren();const title=el('strong',t),desc=el('span',d);node.append(title,desc)}
function restoredStatus(node,state){if(state==='success')status(node,'Seu resultado está salvo nesta sessão','A avaliação já foi registrada. Consulte ou baixe o relatório sem refazer o teste.','success');else status(node,'Seu resultado está disponível nesta sessão','O registro anterior não foi confirmado nesta sessão. Você ainda pode consultar e salvar seu relatório.','neutral')}
function final(container,tipo,opts){
 const base=opts.base||'./',section=el('section',null,'hz-final'),photo=el('img');photo.src=base+'img/helano-981.webp';photo.alt='Helano Mariz, fundador da Humanizar';photo.loading='lazy';
 const founder=el('div',null,'hz-founder'),bio=el('div',null,'hz-founder-copy');bio.append(el('h2','Toda transformação começa com a coragem de reconhecer o que precisa mudar.'),el('p',intros[tipo]),el('p','A transformação acontece quando esse conhecimento se converte em decisões, comportamentos e atitudes. Na Humanizar, acreditamos que cada dificuldade identificada também pode representar uma oportunidade de crescimento.'),el('strong','Helano Mariz','hz-founder-name'),el('p','Fundador da Humanizar • Desenvolver pessoas para transformar ambientes.','hz-founder-role'));
 founder.append(photo,bio);section.append(founder);
 const actions=el('div',null,'hz-final-actions');
 const button=(txt,fn,cls)=>{const b=el('button',txt,cls);b.type='button';b.onclick=fn;return b};
 const aLink=(txt,href,cls)=>{const a=el('a',txt,cls);a.href=href;return a};
 actions.append(button('Baixar meu relatório em PDF',opts.pdf,'hz-final-primary'));
 if(opts.path)actions.append(aLink('Conhecer os caminhos de desenvolvimento',opts.path,'hz-final-secondary'));
 const whats=aLink('Conversar com Helano sobre meu resultado','https://wa.me/5538999601923?text='+encodeURIComponent('Olá, Helano! Realizei o '+labels[tipo]+' da Humanizar e gostaria de conversar sobre meu resultado.'),'hz-final-secondary');whats.target='_blank';whats.rel='noopener noreferrer';actions.append(whats);section.append(actions);
 const next=el('div',null,'hz-next');next.append(el('h3','Continue sua jornada de autoconhecimento'),el('p','Cada avaliação explora uma dimensão diferente. Escolha seu próximo passo:'));
 const grid=el('div',null,'hz-next-grid');rec[tipo].forEach(([k,desc])=>{const a=aLink('',base+routes[k],'hz-next-card');a.append(el('strong',labels[k]),el('span',desc),el('b','Acessar avaliação →'));grid.append(a)});next.append(grid);section.append(next);
 const foot=el('div',null,'hz-final-foot');foot.append(aLink('Voltar à página inicial',base+'#inicio','hz-final-secondary'),button('Refazer o teste',opts.reset,'hz-final-secondary'));section.append(foot,el('p','Seu resultado pode ser consultado nesta aba durante a sessão. Em computadores compartilhados, encerre a sessão ou use “Refazer o teste” para limpar o resultado local.','hz-session-note'));container.append(section);return section;
}
function confirmReset(){return window.confirm('Deseja refazer esta avaliação? O resultado guardado nesta aba será limpo. Se quiser mantê-lo, baixe o PDF antes.')}
window.HZUI={status,read,save,clear,mark,restoredStatus,final,confirmReset,stamp:()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)};
})();
