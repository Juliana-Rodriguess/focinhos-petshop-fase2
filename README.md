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

## Desenvolvido por

Juliana de Lima Rodrigues.
