# Fit One Manaus · site da academia

Site oficial da academia **Fit One Manaus** (Vila da Prata, Manaus/AM), no ar em **[fitonemanaus.com.br](https://fitonemanaus.com.br)**.

Projeto para cliente real, feito por **Carlos Victor** ([@cvictor7](https://github.com/cvictor7)): do layout à publicação, domínio, SEO local e medição de visitas.

**Stack:** HTML, CSS e JavaScript puros (sem framework e sem build) · Cloudflare Pages · Umami

---

## O que o site tem

- **Página inicial e página de planos**, com preços, modalidades (Musculação, Cross, Hybrid, Spinning e Kids), horários e botão direto para o WhatsApp
- **"Aberto agora"** calculado pelo horário de Manaus, com suporte a feriados e dias de horário especial
- **Avisos com data de validade:** faixas no topo que aparecem e somem sozinhas nas datas configuradas (ex.: campanha de Black Friday)
- **Vídeos do tour pela academia** com pôster leve (WebP) e versão menor para celular
- **Configuração em um arquivo só** (`config.js`): o cliente troca WhatsApp, avisos, feriados e campanhas editando pelo próprio GitHub, e o Cloudflare publica sozinho

## SEO local e performance

- Dados estruturados **JSON-LD** (`ExerciseGym`, horários, endereço, coordenadas, catálogo de planos e `FAQPage`) para aparecer melhor no Google e no Maps
- `sitemap.xml`, `robots.txt`, URL canônica e prévia de link para WhatsApp e Instagram (Open Graph)
- Fontes próprias em WOFF2 (Big Shoulders Display + Archivo), sem depender do Google Fonts
- Cabeçalhos de segurança e cache no Cloudflare (`_headers`)

## Medição

- **Umami** (sem cookies, respeita a LGPD) para visitas e cliques no WhatsApp
- Links curtos com UTM (`_redirects`): `/ig` para a bio do Instagram e `/g` para o perfil do Google, assim dá para saber de onde vêm os alunos

---

## Estrutura

```
index.html    página inicial
planos.html   planos e preços
config.js     tudo que o cliente pode mudar sem mexer no código
site.js       comportamento (aberto agora, avisos, campanhas, menu)
style.css     visual
assets/       logo, fontes, fotos e vídeos
_headers      segurança e cache (Cloudflare Pages)
_redirects    links curtos com UTM
```

## Rodar localmente

Não precisa instalar nada. Abra a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
```

## Publicação

Cloudflare Pages ligado a este repositório: cada `git push` na `main` publica sozinho, sem comando de build.
