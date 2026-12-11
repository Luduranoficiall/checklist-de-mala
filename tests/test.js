"use strict";
const assert=require("assert");const C=require("../assets/core.js");let n=0;
function t(nome,fn){fn();n++;console.log("ok "+n+": "+nome);}
t("escape de HTML",()=>assert.strictEqual(C.escapeHtml('<img src=x onerror="a">'),"&lt;img src=x onerror=&quot;a&quot;&gt;"));
t("data real",()=>{assert.strictEqual(C.dataValida("2026-02-29"),false);assert.strictEqual(C.dataValida("2026-12-10"),true);});

t("item válido",()=>assert.deepStrictEqual(C.validar({tipo:"Praia",item:"Protetor",categoria:"Higiene",quantidade:1}),[]));
t("quantidade inteira",()=>assert.ok(C.validar({tipo:"Praia",item:"X",categoria:"Outros",quantidade:1.5}).length));
t("percentual vazio é zero",()=>assert.strictEqual(C.percentual([]),0));
t("percentual",()=>assert.strictEqual(C.percentual([{naMala:true},{naMala:true},{naMala:false},{naMala:false}]),50));
t("essencial fora",()=>assert.strictEqual(C.essenciaisFora([{essencial:true,naMala:false},{essencial:true,naMala:true},{essencial:false,naMala:false}]).length,1));
t("painel separa tipos",()=>{const p=C.painelExtra([{tipo:"Praia",item:"A",naMala:true},{tipo:"Trabalho",item:"B",essencial:true,naMala:false}]);assert.ok(p.linhas.some(l=>l.startsWith("Praia: 100%")));assert.ok(p.linhas.some(l=>l.includes("B")));});
t("resumo",()=>assert.deepStrictEqual(C.resumo([{naMala:true,essencial:true}]).map(x=>x[1]),[1,1,"100%",0]));
t("normaliza marcas",()=>assert.strictEqual(C.normalizar({item:" X ",quantidade:"2",essencial:1}).essencial,true));

t("CSV seguro contra fórmula",()=>{const r=C.normalizar({});r.item="=2+2";const csv=C.gerarCSV([r]);assert.ok(csv.startsWith("\ufeff"));assert.ok(csv.includes("'=2+2"));});
t("CSV vazio tem cabeçalho",()=>assert.ok(C.gerarCSV([]).length>10));
t("preço igual na página, no README e na arquitetura",()=>{const fs=require("fs"),path=require("path");for(const f of ["../index.html","../README.md","../docs/arquitetura.md"]){const x=fs.readFileSync(path.join(__dirname,f),"utf8");assert.ok(x.includes("a partir de R$ 29,90"),f);assert.ok(x.includes("from US$ 6"),f);assert.ok(x.includes("desde 5 €"),f);assert.ok(!x.includes("R$ 47"),f);}});
console.log(n+"/"+n+" testes passaram.");
