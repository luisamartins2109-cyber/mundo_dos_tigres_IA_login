// Perfil local de demonstração. Não substitui autenticação no servidor.
(() => {
 const $=id=>document.getElementById(id), KEY='tigria-perfis-v1', SESSION='tigria-sessao-v1';
 const profiles=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{return {};}};
 const user=()=>{try{const id=sessionStorage.getItem(SESSION);return id&&Object.hasOwn(profiles(),id)?id:null;}catch{return null;}};
 const save=p=>localStorage.setItem(KEY,JSON.stringify(p));
 const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
 async function hash(password,salt){const encoder=new TextEncoder();const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode(salt),iterations:150000,hash:'SHA-256'},key,256));}
 window.TigerAccount={record(score){try{const id=user();if(!id)return;const p=profiles();p[id].best=Math.max(p[id].best||0,score);save(p);}catch{}}};
 if($('account-link')){const id=user();if(id)$('account-link').textContent='Meu perfil';}
 if(!$('account-form'))return;
 let registering=false;
 function tab(reg){registering=reg;$('tab-register').setAttribute('aria-pressed',String(reg));$('tab-login').setAttribute('aria-pressed',String(!reg));$('name-field').hidden=!reg;$('display-name').required=reg;$('account-submit').textContent=reg?'Criar perfil':'Entrar';$('login-title').textContent=reg?'Crie seu perfil':'Bem-vindo!';$('login-subtitle').textContent=reg?'Use um apelido e uma senha fictícia.':'Entre com seu perfil de demonstração.';$('account-status').textContent='';}
 function render(){const id=user(),p=profiles();$('account-form').hidden=!!id;$('account-tabs').hidden=!!id;$('signed-in').hidden=!id;if(id){$('login-title').textContent='Olá, explorador!';$('login-subtitle').textContent='Seu perfil está ativo neste navegador.';$('signed-name').textContent='Perfil: '+p[id].name;$('best-score').textContent=`Melhor resultado no quiz: ${p[id].best||0} de 5`; }else tab(false);}
 $('tab-login').addEventListener('click',()=>tab(false));$('tab-register').addEventListener('click',()=>tab(true));
 $('show-password').addEventListener('click',()=>{const shown=$('password').type==='text';$('password').type=shown?'password':'text';$('show-password').textContent=shown?'Mostrar':'Ocultar';$('show-password').setAttribute('aria-pressed',String(!shown));});
 $('account-form').addEventListener('submit',async e=>{e.preventDefault();const status=$('account-status'),button=$('account-submit'),id=$('username').value.trim().toLowerCase(),password=$('password').value,reg=registering;button.disabled=true;try{if(!window.crypto?.subtle)throw Error('Abra pelo Live Server em localhost ou HTTPS para usar o perfil.');if(!/^[a-z0-9_]{3,24}$/.test(id))throw Error('Escolha um usuário fictício válido.');const p=profiles();if(reg){const name=$('display-name').value.trim();if(!name)throw Error('Informe um apelido.');if(Object.hasOwn(p,id))throw Error('Esse usuário já existe neste navegador.');const salt=hex(crypto.getRandomValues(new Uint8Array(16)));Object.defineProperty(p,id,{value:{name,salt,hash:await hash(password,salt),best:0},enumerable:true,writable:true,configurable:true});save(p);}else{if(!Object.hasOwn(p,id)||await hash(password,p[id].salt)!==p[id].hash)throw Error('Usuário ou senha incorretos.');}sessionStorage.setItem(SESSION,id);$('account-form').reset();render();$('signed-in').querySelector('a').focus();}catch(err){status.textContent=err.message||'Não foi possível acessar o perfil.';}finally{button.disabled=false;}});
 $('logout').addEventListener('click',()=>{sessionStorage.removeItem(SESSION);render();$('username').focus();});render();
})();
