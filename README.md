# OPE_Sites

Repositório para reunir demonstrações de sites de clientes em Astro, React e TypeScript. O projeto está preparado para GitHub Pages.

## Organização

- `master` é a versão integrada que o GitHub Pages publica.
- Cada cliente trabalha em uma branch `cliente/<slug>`. A primeira demo usa `cliente/leribi`.
- As páginas de cada cliente ficam em `src/pages/<slug>/`. Por exemplo, `src/pages/loja-exemplo/index.astro` gera `/loja-exemplo/`.
- Componentes compartilhados, incluindo a futura barra de navegação, ficam em `src/components/`.

Para publicar uma atualização, integre a branch do cliente ao `master` por um pull request. Cada atualização em `master` inicia automaticamente um novo build e deploy. Assim, as demonstrações ficam disponíveis juntas no mesmo Pages, e a navegação pode ligar para cada rota.

## GitHub Pages

O workflow em `.github/workflows/deploy.yml` prepara o Pages, compila o projeto e publica o conteúdo de `dist/` a cada push em `master`. Também pode ser iniciado manualmente pela aba **Actions**.

URL prevista: <https://yrickzc.github.io/OPE_Sites/>.

O caminho base `/OPE_Sites` é aplicado durante os builds do GitHub Actions. Ao criar links internos ou carregar assets, use `import.meta.env.BASE_URL` para que funcionem no Pages.

## Desenvolvimento local

Requer Node.js 24 ou superior.

```sh
npm install
npm run dev
```

Comandos disponíveis:

```sh
npm run check
npm run build
npm run preview
```

## Adicionar um cliente

1. Crie ou use a branch `cliente/<slug>`.
2. Implemente a página em `src/pages/<slug>/` e adicione o cliente à barra de navegação compartilhada.
3. Abra um pull request para `master` e integre as alterações para publicar a demonstração.

## Leribi Brechó · prévia comercial

Com Node 24, rode `npm ci` e depois `npm run dev`. Abra http://localhost:4321/leribi/. No Pages a rota após integração será /OPE_Sites/leribi/. Home reservada ao seletor.

Edite `src/leribi.ts` (price em reais, size, width e length em cm planos, depth da bolsa, sold true para vendida, condition, alt e copy). Troque o WebP em `public/leribi/<id>.webp`. Mantenha os IDs. Carrinho local com quantidades. A compra exibe uma prévia do WhatsApp sem envio. Antes de lançar, confirmar com a dona fotos e direitos, estoque, medidas, conservação, valores, nome, contato, Instagram e condições de atendimento e retirada.

### Créditos

Fotos de origem sob [licença Pexels](https://www.pexels.com/license/). Fotos ilustrativas. Ícones, flores e guias SVG próprios.
- 1.webp · [Jonathan Borba](https://www.pexels.com/photo/minimalist-white-shirt-hanging-on-hanger-28576622/)
- 1-azul.webp · Edição de cor da foto 1, feita com geração de imagem para representar a opção azul.
- 1-costas.webp, 1-punho.webp, 1-azul-costas.webp e 1-azul-punho.webp · Vistas adicionais geradas a partir das referências da camisa para apresentar a galeria.
- 2.webp · [Karina Kholina](https://www.pexels.com/photo/blue-denim-jeans-beside-daisy-flowers-12389575/)
- 3.webp · [Lisa Fotios](https://www.pexels.com/photo/vintage-floral-dress-on-hanger-in-closet-31683079/)
- 4.webp · [Diana Light](https://www.pexels.com/photo/trendy-brown-purse-placed-on-stool-4830926/)
- 5.webp · [PNW Production](https://www.pexels.com/photo/a-blazer-hanging-on-a-clothes-hanger-9218536/)
- 6.webp · [Lisa Fotios](https://www.pexels.com/photo/a-black-and-white-photo-of-a-dress-hanging-on-a-curtain-27631694/)

### Decisões de vitrine

- [Amie](https://www.amiebrecho.com.br/) combina seleção curta e conversa. A primeira foto já abre o caminho até a pergunta.
- [Capricho à Toa](https://www.brechocaprichoatoa.com.br/roupas/vestido/vestido-midi-zara-pp-568200) identifica o vestido por referência na ficha. Levamos esse identificador junto na mensagem.
- [Peguei Bode](https://www.pegueibode.com.br/products/bolsa-celine-maillon-triomphe-bucket-bag-preta) mostra esgotado e contato por WhatsApp na ficha. Aqui a consulta fica nas disponíveis e a vendida leva a outros achados.
- [Baymard](https://baymard.com/research-articles/apparel-5-best-practices) destaca tamanho e fotos de caimento. Sem fotos no corpo, mostramos as medidas reais da simulação e como comparar uma roupa em casa.
- [Shopify](https://www.shopify.com/blog/8211159-9-simple-ways-to-write-product-descriptions-that-sell) orientou a combinar uso concreto com um detalhe para decidir.
