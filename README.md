# 🏨 Hotel Elegance - Site Institucional

Site moderno e elegante desenvolvido para hotel, focado em conversão de reservas através do WhatsApp. Desenvolvido com Next.js 14, React, TypeScript e Tailwind CSS.

## ✨ Características

- 🎨 Design moderno, clean e profissional
- 📱 Totalmente responsivo (mobile, tablet e desktop)
- ⚡ Performance otimizada com Next.js 14
- 🎭 Animações suaves com Framer Motion
- 💬 Integração direta com WhatsApp para reservas
- 🖼️ Galeria de imagens interativa
- 🗺️ Mapa de localização integrado
- ♿ Acessível e SEO-friendly

## 🚀 Tecnologias

- **Next.js 14** - Framework React com SSR
- **React 18** - Biblioteca JavaScript
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Biblioteca de animações
- **Lucide React** - Ícones modernos

## 📦 Instalação

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Passos

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure o número do WhatsApp:**
   
   Abra os seguintes arquivos e altere o número `5511999999999` para o número do seu hotel (com código do país e DDD):
   - `components/Header.tsx`
   - `components/Hero.tsx`
   - `components/Rooms.tsx`
   - `components/Contact.tsx`
   - `components/Footer.tsx`

3. **Personalize as informações:**
   
   Edite os seguintes componentes com as informações do seu hotel:
   - `components/Location.tsx` - Endereço, telefone, e-mail
   - `components/Footer.tsx` - Informações de contato
   - `app/layout.tsx` - Metadados SEO
   - `components/Rooms.tsx` - Informações dos quartos e preços

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse o site:**
   
   Abra [http://localhost:3000](http://localhost:3000) no seu navegador

## 🏗️ Build para Produção

```bash
# Criar build otimizado
npm run build

# Iniciar servidor de produção
npm start
```

## 📂 Estrutura do Projeto

```
hotel-elegance/
├── app/
│   ├── layout.tsx          # Layout principal e metadados
│   ├── page.tsx            # Página inicial
│   └── globals.css         # Estilos globais
├── components/
│   ├── Header.tsx          # Cabeçalho com navegação
│   ├── Hero.tsx            # Banner principal
│   ├── About.tsx           # Seção sobre o hotel
│   ├── Rooms.tsx           # Quartos disponíveis
│   ├── Amenities.tsx       # Comodidades e serviços
│   ├── Gallery.tsx         # Galeria de fotos
│   ├── Location.tsx        # Localização e mapa
│   ├── Contact.tsx         # Formas de contato
│   └── Footer.tsx          # Rodapé
├── public/                 # Arquivos estáticos
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🎨 Customização

### Cores

As cores do tema podem ser alteradas em `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Altere os valores hexadecimais conforme necessário
    500: '#a67c24', // Cor principal
    600: '#956f20',
    // ...
  }
}
```

### Imagens

As imagens atualmente usam o Unsplash. Para usar suas próprias imagens:

1. Adicione as imagens na pasta `public/images/`
2. Substitua as URLs nos componentes por `/images/sua-imagem.jpg`
3. Atualize `next.config.js` se necessário

### Conteúdo

Todo o conteúdo está nos componentes dentro da pasta `components/`. Edite os textos, títulos e descrições diretamente nesses arquivos.

## 📱 Seções do Site

1. **Hero** - Banner principal com chamada para ação
2. **Sobre** - Apresentação do hotel com destaque para diferenciais
3. **Quartos** - Showcase das acomodações disponíveis
4. **Comodidades** - Serviços e facilidades oferecidos
5. **Galeria** - Fotos dos espaços do hotel
6. **Localização** - Mapa e informações de localização
7. **Contato** - Formas de contato e CTA para WhatsApp
8. **Rodapé** - Links e informações adicionais

## 🔧 Configurações Importantes

### WhatsApp

O botão de WhatsApp está configurado com a mensagem padrão. Personalize em cada componente:

```typescript
const whatsappNumber = '5511999999999' // Seu número aqui
const whatsappMessage = 'Sua mensagem personalizada'
```

### Google Maps

Atualize o iframe do mapa em `components/Location.tsx` com o endereço correto do seu hotel.

### SEO

Edite os metadados em `app/layout.tsx` para melhorar o SEO:

```typescript
export const metadata: Metadata = {
  title: 'Seu Título',
  description: 'Sua Descrição',
}
```

## 🌐 Deploy

### Vercel (Recomendado)

1. Faça push do código para o GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Importe o repositório
4. O deploy será automático

### Outras Plataformas

O site pode ser hospedado em qualquer plataforma que suporte Next.js:
- Netlify
- Railway
- AWS
- Digital Ocean

## 📝 Licença

Este projeto é de uso livre para fins comerciais e pessoais.

## 🤝 Suporte

Para dúvidas ou suporte, entre em contato através do e-mail configurado no site.

---

Desenvolvido com ❤️ para Hotel Elegance


