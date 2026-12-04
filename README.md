# Focinhos Pet Shop

Site de um pet shop, feito no Projeto da Disciplina Fundamentos de Sistemas Web (PUCRS Online).
A Fase 1 foi feita só com HTML5. Na Fase 2 o site ganhou CSS, Bootstrap e JavaScript,
um formulário de cadastro e agendamento, e melhorias na acessibilidade.

Site publicado (GitHub Pages): https://juliana-rodriguess.github.io/focinhos-petshop-fase2/

## Páginas

- `index.html` | Home: carrossel de fotos, categorias em cartões, destaques da semana e como comprar.
- `acessorios.html` | 2 acessórios com foto, descrição e valor.
- `racoes.html` | 2 rações com foto, descrição e valor.
- `higiene.html` | 2 produtos de higiene e limpeza com foto, descrição e valor.
- `servicos.html` | Banho, tosa e banho e tosa, com valor sem e com tele-busca e botão para agendar.
- `cadastro.html` | Formulário de cadastro do cliente e do pet, com agendamento do serviço.
- `ajuda.html` | Explica como usar o site.

## Pastas

- `css/style.css` | Estilos do site (cores e fontes do Manual de Identidade Visual).
- `js/script.js` | Funções em JavaScript.
- `imagens/` | Logo, favicon e fotos dos produtos e serviços.

## Funcionalidades

- Identidade visual: logo, favicon, cores e fontes da marca em todas as páginas.
- Carrossel (Bootstrap): fotos que passam sozinhas na Home, com setas e links.
- Categorias em cartões: grade do Bootstrap, com hover.
- Formulário de cadastro: dados do cliente, endereço e dados do pet, com campos obrigatórios,
  placeholder, radio, checkbox, number, e-mail, telefone e lista de opções.
- Agendamento: banho e/ou tosa, tele-busca ou entrega na loja, e calendário com dia e hora.
- Conferir agendamento (JavaScript): avisa se faltou escolher o serviço ou a data, não permite
  domingos e horários fora do horário comercial (8h as 18h30) e calcula o valor total.
- Aberto agora ou Fechado (JavaScript): aviso com relógio no cabeçalho, atualizado a cada segundo.
- Pedido de produtos por e-mail: links `mailto` com assunto e mensagem preenchidos.
- Acessibilidade: texto alternativo em todas as imagens, rótulo em todos os campos, idioma
  pt-BR, bom contraste de cores e navegação completa pelo teclado.

## Ajustes

- lang="pt-BR" em todas as páginas para ter acessibilidade
- bootstrap em todas as páginas
- nova página de cadastro.html com formulário do cliente e do pet
- agendamento: banho e/ou tosa, tele-busca ou entrega na loja, calendário com data e hora
- os arquivos estão separados e organizados: HTML, css/style.css e js/script.js
- identidade visual aplicada: logo no cabeçalho e cores da marca
- favicon com a logo secundária
- botões com a cor da marca
- carrossel de fotos na home (bootstrap), com links para as páginas de cada produto/serviço
- troquei as fotos de banho e tosa, rações e acessórios por outras com mais qualidade
- categorias da home uma do lado da outras (bootstrap), com foto e hover
- formulário estilizado com css: grupos em caixas com borda, um campo por linha, destaque no campo que estiver digitando
- javaScript: botão de "conferir agendamento" valida/confere serviço, dia e horário e calcula o valor total
- javaScript: aviso "Aberto agora / Fechado" com relógio no cabeçalho, atualizado a cada segundo (setInterval)
- acessibilidade: alt em todas as imagens, label em todos os campos do formulário, idioma pt-BR, contraste das cores e navegação completa só pelo tab
- na página de banho e tosa: os antigos 6 links de agendamento por e-mail viraram 3 botões de agendar que levam pro formulário
- página de ajuda atualizada: nova página de cadastro, carrossel, as categorias, aviso de aberto/fechado, como agendar e as funções de acessibilidade
- README atualizado com as páginas, pastas e funções da fase 2
- cabeçalho estilizado: linha lilás embaixo, slogan e informações nas cores da marca, menu centralizado arredondado
- rodapé: menu e créditos centralizados
- fontes: montserrat (Google Fonts) nos textos e Gill Sans MT nos títulos
- produtos de acessórios, rações e higiene lado a lado (bootstrap)
- formulário: rádios agrupados em blocos, cada campo começa em uma linha nova

## Desenvolvido por

Juliana de Lima Rodrigues.
