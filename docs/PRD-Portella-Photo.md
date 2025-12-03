# PRD — Portella Photo

## 1. Visão Geral

Criação de um portfólio digital minimalista para Reginaldo Portella, focado em
fotografia urbana, skate e natureza. A referência estética é o site
AtibaPhoto.com, porém com identidade própria (tema escuro, tipografia clean e
foco total nas imagens).

## 2. Objetivos Principais

1. Exibir fotos em alta qualidade com navegação intuitiva via React Photo Album.
2. Reforçar a identidade street / skate / lifestyle / natureza.
3. Facilitar contato comercial (Instagram, WhatsApp, Email).
4. Garantir performance, SEO e responsividade.
5. Facilitar atualização: basta adicionar fotos em `public/photos`.

## 3. Público-Alvo

- Skatistas e crews
- Marcas de streetwear
- Produtores culturais
- Agências e editoras
- Clientes de fotografia autoral

## 4. Requisitos Funcionais

### 4.1 Páginas

| Página | Conteúdo | Observações |
| --- | --- | --- |
| `/` | Hero + texto curto + galeria | Lightbox ao clicar |
| `/video` | Grid de iframes YouTube/Vimeo | Responsivo |
| `/about` | Texto autoral + foto | Identidade pessoal |
| `/contact` | Links diretos (IG/WA/Email) | Botões grandes |

### 4.2 Galeria

- React Photo Album com `layout="rows"`.
- Lightbox fullscreen com zoom, swipe e download.
- Lazy loading e otimização por `next/image`.
- Configuração simples via `data/photos.ts` apontando para `public/photos`.

### 4.3 UI/UX

- Navbar fixa translúcida, escurecendo ao rolar.
- Tema escuro (#000, #111, #A3A3A3).
- Tipografia uppercase com tracking amplo.
- Framer Motion para transições suaves.

## 5. Requisitos Não Funcionais

- SEO com `Metadata` do Next.
- SSR/SSG amigável.
- Mobile-first, grid fluido.
- Build pronto para Vercel.
- Organização clara por features.

## 6. Estrutura de Pastas

```
app/
  layout.tsx
  page.tsx
  about/page.tsx
  video/page.tsx
  contact/page.tsx
components/
  Navbar.tsx
  Footer.tsx
  Gallery.tsx
  PageTransition.tsx
data/
  photos.ts
  videos.ts
public/photos/
tailwind.config.ts
```

## 7. Identidade Visual

- Paleta: Preto #000000, Cinza escuro #111111, Cinza suave #A3A3A3, Branco #ffffff.
- Tipografia: Space Grotesk (heading) + Inter (body), uppercase e tracking 0.2–0.3em.
- Fotos grandes, destaque para textura e contraste.

## 8. Critérios de Aceite

- Todas as páginas entregues com conteúdos placeholder solicitados.
- Galeria funcional com lightbox interativo.
- Navbar fixa e footer minimalista.
- Responsividade testada nos principais breakpoints.
- Pronto para deploy (scripts npm e Tailwind configurados).

