# 🚗 Prime Funilaria & Pintura - Landing Page

Landing page para uma funilaria e pintura automotiva, desenvolvida com **React**, **TypeScript**, **Vite** e **Tailwind CSS**, seguindo o mesmo padrão da landing page `LemonsLanches`.

## ✨ Funcionalidades

- 📱 **Totalmente responsivo** - celular, tablet e desktop
- 🛠️ **Serviços** - funilaria, pintura, martelinho de ouro, para-choques, polimento e vitrificação, cada um com link de orçamento direto
- 🔁 **Como funciona** - passo a passo do atendimento (fotos → orçamento → reparo → entrega)
- 📝 **Formulário de orçamento** - monta a mensagem e abre o WhatsApp já preenchido (não precisa de backend)
- ❓ **Perguntas frequentes** - acordeão acessível com `<details>`
- 🗺️ **Contato e mapa** - mapa gerado a partir do endereço configurado
- 💬 **Botão flutuante de WhatsApp**
- ♿ **Acessibilidade** - foco visível, rótulos nos campos e respeito a `prefers-reduced-motion`

## 🚀 Como começar

```bash
cd FunilariaAutomotiva
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`.

## 📦 Scripts

- `npm run dev` - servidor de desenvolvimento com hot reload
- `npm run build` - checagem de tipos + build de produção em `dist/`
- `npm run preview` - visualiza o build de produção localmente

## 🎯 Antes de publicar

Todos os dados do negócio ficam em **`src/config/site.ts`**:

1. **Nome** (`BUSINESS`) - nome e subtítulo exibidos no logo, textos e rodapé
2. **WhatsApp** (`WHATSAPP_NUMBER`) - formato `55` + DDD + número, só dígitos
3. **Contato** (`CONTACT`) - telefone, endereço e horário (o mapa usa o endereço automaticamente)

Também revise:

- **`index.html`** - `<title>` e `<meta name="description">` com o nome real
- **`src/components/Faq.tsx`** - confirme as respostas com o dono da oficina (seguro, pagamento, prazos)
- **Logo** - hoje é um ícone (`src/components/Logo.tsx`); troque por uma imagem em `public/images/` quando houver
- **Fotos** - as imagens são do Unsplash (uso livre) e ficam todas em **`src/config/images.ts`**. Para usar fotos reais da oficina, coloque os arquivos em `public/images/` e troque as URLs por `'/images/<arquivo>'`

## 🛠️ Tecnologias

- **React 18**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Lucide React** - ícones

## 📁 Estrutura

```
src/
├── components/
│   ├── Header.tsx            - Navegação e menu mobile
│   ├── Logo.tsx              - Marca (ícone + nome)
│   ├── Hero.tsx              - Seção inicial
│   ├── Services.tsx          - Serviços oferecidos
│   ├── Process.tsx           - Como funciona
│   ├── About.tsx             - Sobre a oficina
│   ├── CtaBanner.tsx         - Faixa de chamada com foto
│   ├── Quote.tsx             - Formulário de orçamento via WhatsApp
│   ├── Faq.tsx               - Perguntas frequentes
│   ├── Contact.tsx           - Contato e mapa
│   ├── Footer.tsx            - Rodapé
│   └── FloatingWhatsApp.tsx  - Botão flutuante
├── config/
│   ├── site.ts               - Dados do negócio
│   └── images.ts             - URLs das fotos
├── App.tsx
├── main.tsx
└── index.css                 - Estilos globais
```

## 🎨 Cores da marca

Definidas em `tailwind.config.js`:

- **Primária** (cinza aço): `#64748B` - fundos, bordas e textos de apoio
- **Secundária** (vermelho): `#DC2626` - destaques e chamadas para ação
- **Escuro**: `#11151C` - hero e rodapé

## 👨‍💻 Desenvolvido por

Samuel M. Pedroso
