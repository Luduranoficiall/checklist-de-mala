# Checklist de Mala

Eu sou Lucas Duran, fundador da Luduranoficiall, e criei este produto web original. Eu criei este checklist para você montar a mala de cada tipo de viagem com os seus próprios itens e enxergar, antes de fechar o zíper, qual essencial ainda ficou de fora.

## Preço

* Português: a partir de R$ 29,90.
* Inglês: from US$ 6.
* Espanhol: desde 5 €.

## O que eu entrego

* Itens seus por tipo de viagem e por categoria.
* Quantidade, onde o item vai e nota sua.
* Marca de essencial e marca do que já está na mala.
* Percentual pronto por tipo de viagem e alerta de essencial fora.
* Filtro, edição, exclusão, CSV e impressão.
* Página responsiva, navegável por teclado e sem biblioteca externa.

## Limite importante

Eu não conheço regra de companhia aérea, peso permitido, documento exigido nem item proibido. Confira sempre as fontes oficiais da viagem e não anote número de documento nem de cartão.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado. Não há conta, servidor de dados, rastreador ou sincronização. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há etapa de instalação nem dependência de rede.

## Testes

Com Node instalado, rode:

```bash
node tests/test.js
```

A suíte cobre escape de HTML, validações, regras próprias do produto, resumo e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
