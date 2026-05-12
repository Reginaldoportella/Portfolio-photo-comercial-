Portella Photo

Portfólio fotográfico minimalista inspirado no visual, desenvolvido com
Next.js 14 (App Router), TailwindCSS, React Photo Album, Yet-Another-React-Lightbox e Framer Motion.

Scripts

npm run dev — ambiente local em http://localhost:3000

npm run build — build de produção

npm run start — inicia o servidor em modo produção

npm run lint — verifica o código com ESLint

Estrutura

app/ — páginas (Home, About, Video, Contact) + layout

components/ — Navbar, Footer, Gallery, PageTransition

data/ — arrays de fotos e vídeos

public/photos/ — adicione aqui as imagens reais utilizadas no projeto

Imagens

Atualize data/photos.ts com as dimensões reais das imagens para manter o layout equilibrado.
Recomenda-se utilizar next/image no modo otimizado, já integrado ao componente de galeria.

SEO

Metadados principais configurados em app/layout.tsx.
Ajuste título, descrição e URLs antes do deploy final.

