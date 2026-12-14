# Guia Rápido de Edição e Publicação — Site HGM Empreendimentos

Este site foi construído em **HTML5, CSS3 e JavaScript puro (zero dependências)**. Você pode abrir o arquivo `index.html` diretamente no navegador com um duplo clique ou publicar a pasta inteira em qualquer hospedagem.

---

## 1. Como atualizar links, marcas e produtos (`dados-loja.js`)

Quase todas as informações do site ficam centralizadas no arquivo **`dados-loja.js`**.
Você pode abri-lo com o **Bloco de Notas** do Windows ou com o **VS Code**.

> **Regra de ouro:** altere apenas os textos dentro das aspas `"..."`. Não apague vírgulas `,`, colchetes `[ ]` nem chaves `{ }`.

### A) Link do Mercado Livre
No bloco `links:` dentro de `dados-loja.js`:
- `mercadoLivreLoja`: link oficial da sua loja (`https://www.mercadolivre.com.br/pagina/7oot6mci`).

### B) Campos opcionais (CNPJ, E-mail, Instagram, Horário)
No bloco `empresa:`:
- Quando estão vazios (`""`), o site **oculta automaticamente** essas linhas no rodapé e na caixa de suporte para não mostrar dados incompletos.
- Assim que quiser exibir qualquer um deles, basta preencher dentro das aspas:
  - `cnpj: "00.000.000/0001-00"`
  - `email: "contato@hgmempreendimentos.com.br"`
  - `instagram: "@hgmempreendimentos"`
  - `horarioAtendimento: "Seg. a Sex., das 08h às 18h"`

### C) Faixa de Marcas (`marcas`)
Adicione ou remova marcas na lista `marcas: [ ... ]`, mantendo cada marca entre aspas e separada por vírgula.

### D) Produtos da Vitrine "Campeões de Venda" (`produtosDestaque`)
Cada item dentro de `produtosDestaque` tem:
- `nome`: título do produto exibido no card.
- `categoriaId`: deve ser exatamente um destes códigos para o filtro funcionar:
  - `"lubrificantes"`
  - `"filtros"`
  - `"aditivos"`
  - `"quimicos"`
  - `"revisao"`
- `aplicacao`: `"Linha Leve"`, `"Linha Pesada"` ou `"Leve e Pesada"`.
- `imagem`: caminho da foto dentro de `assets/img/` (ex.: `"assets/img/prod-oleo-pesado.jpg"`).
- `linkMercadoLivre`: link do anúncio específico daquele produto no Mercado Livre (ou o link geral da loja).

---

## 2. Como trocar fotos de produtos

1. Salve a nova foto (JPG ou PNG, de preferência proporção 4:3) dentro da pasta `assets/img/`.
2. Atualize o campo `imagem` do produto correspondente no arquivo `dados-loja.js`.

---

## 3. Como publicar o site na internet

Você pode enviar **todo o conteúdo desta pasta** (`index.html`, `dados-loja.js` e a pasta `assets/`) para qualquer uma destas opções:

- **Hospedagem tradicional (Hostinger, HostGator, Locaweb, cPanel):** envie todos os arquivos para a pasta `public_html`.
- **Netlify Drop (gratuito):** acesse `app.netlify.com/drop` e arraste a pasta `hgm-empreendimentos` para colocar o site no ar em segundos.
- **Vercel ou GitHub Pages:** suba a pasta em um repositório e conecte diretamente (não precisa de etapa de build).
