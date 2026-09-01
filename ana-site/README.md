# Site pessoal — Ana Fernandes

Projeto em **React + Sass**, criado com Vite.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (geralmente http://localhost:5173).

## Gerando a versão de produção

```bash
npm run build
```

Os arquivos finais vão para a pasta `dist/`, prontos para publicar em qualquer
serviço de hospedagem estática (Vercel, Netlify, GitHub Pages, etc).

## Estrutura

```
src/
  components/
    Nav/       navegação fixa no topo
    Hero/      abertura com nome, título e links
    Story/     narrativa pessoal (texto principal)
    Roles/     onde você atua (AJURCC, Em Poder e Ação, tutoria)
    Journey/   trajetória no IEEE WIE UFCG
    Talks/     participações especiais (podcast, palestra, roda de conversa)
    Gallery/   galeria de fotos
    Quotes/    frases suas em destaque
    Contact/   rodapé com contato
  styles/
    _tokens.scss   cores, tipografia e espaçamentos — mude aqui para
                    ajustar a identidade visual do site inteiro
    _base.scss     estilos globais e classes reaproveitáveis (.btn, .section)
```

## O que falta preencher

- **Fotos**: em `src/components/Gallery/Gallery.jsx`, troque o campo `src: ''`
  de cada item pelo caminho da imagem (coloque os arquivos em `public/images/`
  e use, por exemplo, `src: '/images/oficina-01.jpg'`).
- **Frases**: em `src/components/Quotes/Quotes.jsx`, edite o array `QUOTES`
  com suas próprias frases e o contexto de cada uma.

## Identidade visual

- Cores: verde-floresta (`$accent`) e ocre (`$accent-warm`) sobre um fundo
  claro em tom sálvia — definidas em `src/styles/_tokens.scss`.
- Tipografia: **Fraunces** (títulos e destaques) + **IBM Plex Sans** (texto).
