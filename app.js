const groups = [
 {name:"Tempo e localização",icon:"🕒",items:[["Relógio mundial","🌍","Consulta as horas em várias cidades."],["Meteorologia","🌤️","Abre a previsão meteorológica."],["Conversor de fusos horários","🗺️","Compara horários entre fusos."],["Calendário","📅","Consulta o calendário."],["Contador de dias entre datas","🗓️","Calcula o intervalo entre duas datas."],["Nascer e pôr do sol","🌅","Consulta os horários solares."]]},
 {name:"Dinheiro e cálculos",icon:"🧮",items:[["Conversor de moedas","💱","Converte valores entre moedas (taxa indicativa manual)."],["Calculadora de percentagens","％","Calcula percentagens rapidamente."],["Calculadora de IVA","🧾","Adiciona ou retira IVA."],["Calculadora de descontos","🏷️","Calcula o preço após desconto."],["Calculadora de salário","💶","Faz cálculos simples de salário."],["Calculadora de empréstimos","🏦","Estima a prestação mensal."],["Calculadora de gorjetas","🍽️","Divide a conta e a gorjeta."]]},
 {name:"Texto e escrita",icon:"✍️",items:[["Contador de palavras","📝","Conta palavras e caracteres."],["Contador de caracteres","🔠","Conta caracteres com e sem espaços."],["Conversor de maiúsculas e minúsculas","Aa","Altera a capitalização do texto."],["Corretor de texto","🪄","Sugestões básicas de escrita do navegador."],["Gerador de ideias","💡","Gera sugestões aleatórias."],["Comparador de textos","↔️","Compara dois textos."],["Texto para Morse","📡","Converte texto para código Morse."]]},
 {name:"PDF e ficheiros",icon:"📄",items:[["Juntar PDFs","📚","Ferramenta de junção a acrescentar."],["Dividir PDFs","✂️","Ferramenta de divisão a acrescentar."],["Comprimir PDFs","🗜️","Ferramenta de compressão a acrescentar."],["PDF para imagem","🖼️","Conversão a acrescentar."],["Imagem para PDF","📑","Conversão a acrescentar."],["JPG para PNG","🌄","Conversão a acrescentar."],["PNG para WebP","🧩","Conversão a acrescentar."]]},
 {name:"Design e cores",icon:"🎨",items:[["Seletor de cores","🎨","Escolhe uma cor e copia o código."],["Gerador de paletas","🟣","Cria uma paleta aleatória."],["HEX para RGB","🔢","Converte códigos de cor."],["Gerador de gradientes","🌈","Cria um gradiente CSS."],["Gerador de sombras CSS","◫","Cria uma sombra CSS."],["Redimensionador de imagens","↔️","Redimensionamento a acrescentar."]]},
 {name:"Diversão",icon:"🎉",items:[["Roleta de decisões","🎡","Escolhe uma opção aleatoriamente."],["Sorteador de números","🎲","Sorteia um número."],["Gerador de equipas","👥","Divide nomes em equipas."],["Cara ou coroa","🪙","Lança uma moeda virtual."],["Pedra, papel ou tesoura","✊","Joga contra o computador."],["Teste de velocidade de escrita","⌨️","Mede a velocidade de escrita."]]}
];
const tools = groups.flatMap(g=>g.items.map(x=>({name:x[0],emoji:x[1],desc:x[2],category:g.name})));
let category="Todas",favorites=JSON.parse(localStorage.getItem("ut-favs")||"[]"),history=JSON.parse(localStorage.getItem("ut-history")||"[]");
const $=s=>document.querySelector(s);
function renderTabs(){ $("#tabs").innerHTML=["Todas",...groups.map(g=>g.name),"★ Favoritos"].map(c=>`<button class="tab ${c===category?"active":""}" data-cat="${c}">${c==="Todas"?"Todas":c==="★ Favoritos"?c:groups.find(g=>g.name===c).icon+" "+c}</button>`).join("");}
function render(){renderTabs();let q=$("#search").value.toLowerCase();let list=tools.filter(t=>(category==="Todas"||t.category===category||(category==="★ Favoritos"&&favorites.includes(t.name)))&&(t.name+" "+t.desc+" "+t.category).toLowerCase().includes(q));$("#count").textContent=list.length+" ferramentas";$("#sectionTitle").textContent=category==="Todas"?"Todas as ferramentas":category;$("#tools").innerHTML=list.map(t=>`<button class="tool" data-tool="${t.name}"><span class="emoji">${t.emoji}</span><h3>${t.name}</h3><p>${t.desc}</p><small>${favorites.includes(t.name)?"★ Favorito":"☆ Adicionar aos favoritos"}</small></button>`).join("")||"<p>Não foram encontradas ferramentas.</p>";}
$("#tabs").addEventListener("click",e=>{let b=e.target.closest("[data-cat]");if(b){category=b.dataset.cat;render();}});
$("#search").addEventListener("input",render);
$("#tools").addEventListener("click",e=>{let b=e.target.closest("[data-tool]");if(!b)return;let t=tools.find(x=>x.name===b.dataset.tool);if(e.target.tagName==="SMALL"){favorites=favorites.includes(t.name)?favorites.filter(x=>x!==t.name):[...favorites,t.name];localStorage.setItem("ut-favs",JSON.stringify(favorites));render();return;}openTool(t);});
function field(label,id,placeholder="",type="text"){return `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" placeholder="${placeholder}"></div>`}
function panel(title,desc,body){$("#tools").hidden=true;$("#tabs").hidden=true;$("#workspace").hidden=false;$("#toolPanel").innerHTML=`<div class="panel"><h2>${title}</h2><p>${desc}</p>${body}</div>`;window.scrollTo({top:0,behavior:"smooth"});}
function openTool(t){history=[t.name,...history.filter(x=>x!==t.name)].slice(0,8);localStorage.setItem("ut-history",JSON.stringify(history));let body="",action="";
switch(t.name){
case "Contador de palavras":case "Contador de caracteres":body=`<div class="field"><label>O teu texto</label><textarea id="txt"></textarea></div><div class="result" id="res">0 palavras · 0 caracteres</div>`;action=`$("#txt").addEventListener("input",()=>{let v=$("#txt").value;$("#res").textContent=v.trim()?v.trim().split(/\\s+/).length+" palavras · "+v.length+" caracteres · "+v.replace(/\\s/g,"").length+" sem espaços":"0 palavras · 0 caracteres";});`;break;
case "Conversor de maiúsculas e minúsculas":body=`<div class="field"><label>Texto</label><textarea id="txt"></textarea></div><button class="action" id="upper">MAIÚSCULAS</button> <button class="action" id="lower">minúsculas</button><button class="action" id="copy">Copiar</button>`;action=`$("#upper").onclick=()=>$("#txt").value=$("#txt").value.toUpperCase();$("#lower").onclick=()=>$("#txt").value=$("#txt").value.toLowerCase();$("#copy").onclick=()=>navigator.clipboard?.writeText($("#txt").value);`;break;
case "Calculadora de percentagens":body=field("Valor","a","Ex.: 150","number")+field("Percentagem (%)","b","Ex.: 20","number")+`<button class="action" id="calc">Calcular</button><div class="result" id="res"></div>`;action=`$("#calc").onclick=()=>$("#res").textContent=(Number($("#a").value)*Number($("#b").value)/100).toLocaleString("pt-PT");`;break;
case "Calculadora de IVA":body=field("Preço sem IVA (€)","a","100","number")+field("Taxa de IVA (%)","b","23","number")+`<button class="action" id="calc">Calcular</button><div class="result" id="res"></div>`;action=`$("#calc").onclick=()=>{let n=Number($("#a").value),r=Number($("#b").value)/100;$("#res").textContent="IVA: "+(n*r).toFixed(2)+" € · Total: "+(n*(1+r)).toFixed(2)+" €";};`;break;
case "Calculadora de descontos":body=field("Preço original (€)","a","50","number")+field("Desconto (%)","b","10","number")+`<button class="action" id="calc">Calcular</button><div class="result" id="res"></div>`;action=`$("#calc").onclick=()=>$("#res").textContent="Preço final: "+(Number($("#a").value)*(1-Number($("#b").value)/100)).toFixed(2)+" €";`;break;
case "Calculadora de gorjetas":body=field("Valor da conta (€)","a","40","number")+field("Gorjeta (%)","b","10","number")+field("Número de pessoas","c","2","number")+`<button class="action" id="calc">Calcular</button><div class="result" id="res"></div>`;action=`$("#calc").onclick=()=>{let total=Number($("#a").value)*(1+Number($("#b").value)/100);$("#res").textContent="Total: "+total.toFixed(2)+" € · Por pessoa: "+(total/Math.max(1,Number($("#c").value))).toFixed(2)+" €";};`;break;
case "Seletor de cores":body=`<div class="field"><label>Escolhe uma cor</label><input id="color" type="color" value="#5b63e6"></div><div class="result" id="res">#5b63e6</div><button class="action" id="copy">Copiar HEX</button>`;action=`$("#color").oninput=()=>$("#res").textContent=$("#color").value;$("#copy").onclick=()=>navigator.clipboard?.writeText($("#color").value);`;break;
case "HEX para RGB":body=field("Código HEX","hex","#5b63e6")+`<button class="action" id="calc">Converter</button><div class="result" id="res"></div>`;action=`$("#calc").onclick=()=>{let h=$("#hex").value.replace("#","");if(/^[0-9a-f]{6}$/i.test(h))$("#res").textContent="rgb("+[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)).join(", ")+")";else $("#res").textContent="Código HEX inválido.";};`;break;
case "Gerador de gradientes":body=`<button class="action" id="gen">Gerar gradiente</button><div class="result" id="res">linear-gradient(90deg, #5b63e6, #f3a6c8)</div>`;action=`$("#gen").onclick=()=>{let a="#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0"),b="#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");$("#res").textContent="linear-gradient(90deg, "+a+", "+b+")";};`;break;
case "Roleta de decisões":body=`<div class="field"><label>Opções (uma por linha)</label><textarea id="opts" placeholder="Pizza&#10;Hambúrguer&#10;Salada"></textarea></div><button class="action" id="go">Escolher por mim</button><div class="result" id="res"></div>`;action=`$("#go").onclick=()=>{let a=$("#opts").value.split("\\n").map(x=>x.trim()).filter(Boolean);$("#res").textContent=a.length?a[Math.floor(Math.random()*a.length)]:"Adiciona pelo menos uma opção.";};`;break;
case "Sorteador de números":body=field("Mínimo","a","1","number")+field("Máximo","b","100","number")+`<button class="action" id="go">Sortear</button><div class="result" id="res"></div>`;action=`$("#go").onclick=()=>{let a=Math.ceil(Number($("#a").value)),b=Math.floor(Number($("#b").value));$("#res").textContent=b>=a?Math.floor(Math.random()*(b-a+1))+a:"Intervalo inválido.";};`;break;
case "Cara ou coroa":body=`<button class="action" id="go">Lançar moeda</button><div class="result" id="res"></div>`;action=`$("#go").onclick=()=>$("#res").textContent=Math.random()<.5?"Cara!":"Coroa!";`;break;
case "Pedra, papel ou tesoura":body=`<button class="action" data-choice="Pedra">✊ Pedra</button> <button class="action" data-choice="Papel">✋ Papel</button> <button class="action" data-choice="Tesoura">✌️ Tesoura</button><div class="result" id="res"></div>`;action=`document.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{let c=["Pedra","Papel","Tesoura"][Math.floor(Math.random()*3)],u=b.dataset.choice;let r=u===c?"Empate":({Pedra:"Tesoura",Papel:"Pedra",Tesoura:"Papel"}[u]===c?"Ganhaste!":"Perdeste!");$("#res").textContent="Tu: "+u+" · Computador: "+c+" — "+r;});`;break;
case "Gerador de paletas":body=`<button class="action" id="go">Gerar paleta</button><div class="result" id="res"></div>`;action=`$("#go").onclick=()=>$("#res").innerHTML=Array.from({length:5},()=>"#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0")).map(c=>"<span style='display:inline-block;background:"+c+";padding:22px 10px;color:white'>"+c+"</span>").join("");`;break;
case "Texto para Morse":body=`<div class="field"><label>Texto</label><textarea id="txt"></textarea></div><button class="action" id="go">Converter</button><div class="result" id="res"></div>`;action=`$("#go").onclick=()=>{let m={a:".-",b:"-...",c:"-.-.",d:"-..",e:".",f:"..-.",g:"--.",h:"....",i:"..",j:".---",k:"-.-",l:".-..",m:"--",n:"-.",o:"---",p:".--.",q:"--.-",r:".-.",s:"...",t:"-",u:"..-",v:"...-",w:".--",x:"-..-",y:"-.--",z:"--.."," ":"/"};$("#res").textContent=$("#txt").value.toLowerCase().split("").map(c=>m[c]||c).join(" ");};`;break;
case "Calendário":body=`<div class="result" id="res"></div>`;action=`$("#res").textContent=new Date().toLocaleDateString("pt-PT",{weekday:"long",year:"numeric",month:"long",day:"numeric"});`;break;
case "Contador de dias entre datas":body=field("Data inicial","a","","date")+field("Data final","b","","date")+`<button class="action" id="go">Calcular</button><div class="result" id="res"></div>`;action=`$("#go").onclick=()=>$("#res").textContent=$("#a").value&&$("#b").value?Math.abs(Math.round((new Date($("#b").value)-new Date($("#a").value))/86400000))+" dias":"Escolhe as duas datas.";`;break;

case "Juntar PDFs":
body=`<div class="field"><label>Escolhe os ficheiros PDF (dois ou mais)</label><input id="pdfFiles" type="file" accept="application/pdf" multiple></div><button class="action" id="merge">Juntar PDFs</button><div class="result" id="res"></div>`;
action=`$("#merge").onclick=async()=>{
let files=$("#pdfFiles").files;
if(files.length<2){$("#res").textContent="Escolhe pelo menos dois PDFs.";return;}
$("#res").textContent="A juntar os ficheiros...";
try{
if(!window.PDFLib){
let script=document.createElement("script");
script.src="https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js";
document.head.appendChild(script);
await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=reject;});
}
let merged=await PDFLib.PDFDocument.create();
for(let file of files){
let bytes=await file.arrayBuffer();
let pdf=await PDFLib.PDFDocument.load(bytes);
let pages=await merged.copyPages(pdf,pdf.getPageIndices());
pages.forEach(page=>merged.addPage(page));
}
let result=await merged.save();
let url=URL.createObjectURL(new Blob([result],{type:"application/pdf"}));
let link=document.createElement("a");
link.href=url;
link.download="PDF-junto.pdf";
link.click();
setTimeout(()=>URL.revokeObjectURL(url),1000);
$("#res").textContent="PDFs unidos com sucesso!";
}catch(error){
$("#res").textContent="Não foi possível juntar os PDFs. Verifica se os ficheiros são válidos.";
console.error(error);
}
};`;
break;
case "Dividir PDFs":
body=`<div class="field"><label>Escolhe um ficheiro PDF</label><input id="pdfFile" type="file" accept="application/pdf"></div>
<div class="field"><label>Páginas a extrair (ex.: 1,3,5-7)</label><input id="pages" type="text" placeholder="1,3,5-7"></div>
<button class="action" id="split">Dividir PDF</button>
<div class="result" id="res"></div>`;
action=`$("#split").onclick=async()=>{
let file=$("#pdfFile").files[0];
if(!file){$("#res").textContent="Escolhe um PDF.";return;}
try{
if(!window.PDFLib){
let script=document.createElement("script");
script.src="https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js";
document.head.appendChild(script);
await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=reject;});
}
let pdf=await PDFLib.PDFDocument.load(await file.arrayBuffer());
let total=pdf.getPageCount();
let pages=[];
let parts=$("#pages").value.split(",");
for(let part of parts){
let range=part.trim().split("-");
let start=Number(range[0]),end=Number(range[1]||range[0]);
if(!Number.isInteger(start)||!Number.isInteger(end)||start<1||end<start||end>total)throw Error("Páginas inválidas");
for(let n=start;n<=end;n++)if(!pages.includes(n-1))pages.push(n-1);
}
if(!pages.length)throw Error("Indica as páginas.");
let output=await PDFLib.PDFDocument.create();
let copied=await output.copyPages(pdf,pages);
copied.forEach(p=>output.addPage(p));
let bytes=await output.save();
let url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
let link=document.createElement("a");
link.href=url;link.download="PDF-dividido.pdf";link.click();
setTimeout(()=>URL.revokeObjectURL(url),1000);
$("#res").textContent="PDF criado com sucesso!";
}catch(e){$("#res").textContent="Não foi possível dividir. Verifica as páginas indicadas.";console.error(e);}
};`;
break;

 default:body=`<div class="result">Esta ferramenta está prevista para uma próxima atualização. Podes voltar às ferramentas e experimentar outra opção.</div>`;
}
panel(t.name,t.desc,body);try{(new Function(action))();}catch(e){console.error(e)}
}
$("#back").onclick=()=>{$("#workspace").hidden=true;$("#tools").hidden=false;$("#tabs").hidden=false;};
$("#theme").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("ut-dark",document.body.classList.contains("dark")?"1":"0");};
if(localStorage.getItem("ut-dark")==="1")document.body.classList.add("dark");
$("#year").textContent=new Date().getFullYear();render();
