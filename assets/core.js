(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.ChecklistMalaCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function texto(v){return String(v==null?"":v).trim();}
function numero(v){var s=String(v==null?"":v).trim();if(s.indexOf(",")>=0)s=s.replace(/\./g,"").replace(",",".");var n=Number(s);return Number.isFinite(n)?n:NaN;}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){s=texto(s);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;var p=s.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csvGenerico(registros,colunas){var linhas=[colunas.map(function(c){return c[0];})];(registros||[]).forEach(function(r){linhas.push(colunas.map(function(c){var v=typeof c[1]==="function"?c[1](r):r[c[1]];return typeof v==="boolean"?(v?"Sim":"Não"):v;}));});return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");}
function dinheiro(v){return (Number(v)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});}
function contarPor(registros,campo){var m={};(registros||[]).forEach(function(r){var k=texto(r[campo])||"Sem classificação";m[k]=(m[k]||0)+1;});return m;}

function validar(r){var e=[];r=r||{};if(!texto(r.tipo))e.push("Escolha o tipo de viagem.");if(!texto(r.item))e.push("Informe o item.");if(!texto(r.categoria))e.push("Escolha a categoria.");var q=numero(r.quantidade);if(!Number.isInteger(q)||q<1||q>200)e.push("A quantidade deve ser um número inteiro entre 1 e 200.");return e;}
function normalizar(r){return {id:texto(r.id),tipo:texto(r.tipo),item:texto(r.item),categoria:texto(r.categoria),quantidade:numero(r.quantidade),onde:texto(r.onde),nota:texto(r.nota),essencial:!!r.essencial,naMala:!!r.naMala};}
function percentual(rs){rs=rs||[];if(!rs.length)return 0;return Math.round(rs.filter(function(r){return r.naMala;}).length/rs.length*100);}
function essenciaisFora(rs){return (rs||[]).filter(function(r){return r.essencial&&!r.naMala;});}
function resumo(rs){rs=rs||[];return [["Itens anotados",rs.length],["Já na mala",rs.filter(function(r){return r.naMala;}).length],["Mala pronta",percentual(rs)+"%"],["Essenciais ainda fora",essenciaisFora(rs).length]];}
function painelExtra(rs){var tipos=Object.keys(contarPor(rs,"tipo")).sort();var linhas=tipos.map(function(t){var doTipo=rs.filter(function(r){return r.tipo===t;});return t+": "+percentual(doTipo)+"% na mala, com "+essenciaisFora(doTipo).length+" essenciais ainda fora.";});var fora=essenciaisFora(rs);if(fora.length)linhas.push("Essenciais fora agora: "+fora.map(function(r){return r.item;}).join(", ")+".");return {titulo:"Andamento por tipo de viagem",linhas:linhas.length?linhas:["Nenhum item anotado ainda."]};}
function gerarCSV(rs){return csvGenerico(rs,[["Tipo de viagem","tipo"],["Item","item"],["Categoria","categoria"],["Quantidade","quantidade"],["Onde vai","onde"],["Nota","nota"],["Essencial","essencial"],["Na mala","naMala"]]);}
return {escapeHtml:escapeHtml,numero:numero,dataValida:dataValida,validar:validar,normalizar:normalizar,percentual:percentual,essenciaisFora:essenciaisFora,resumo:resumo,painelExtra:painelExtra,gerarCSV:gerarCSV};
});
