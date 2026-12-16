# OPE_Sites

Repositório para reunir demonstrações de sites de clientes em Astro, React e TypeScript. O projeto está preparado para GitHub Pages; ainda não há conteúdo de cliente nesta versão inicial.

## Organização

- `master` é a versão integrada que o GitHub Pages publica.
- Cada cliente trabalha em uma branch `cliente/<slug>`. A branch `cliente/primeiro-cliente` está reservada para o primeiro briefing.
- As páginas de cada cliente ficam em `src/pages/clientes/<slug>/`. Por exemplo, `src/pages/clientes/loja-exemplo/index.astro` gera `/clientes/loja-exemplo/`.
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
2. Implemente a página em `src/pages/clientes/<slug>/` e adicione o cliente à barra de navegação compartilhada.
3. Abra um pull request para `master` e integre as alterações para publicar a demonstração.
