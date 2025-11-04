# 🎮 GameControl - Landing Page de Controles Gamer

Landing page interativa e moderna focada em controles gamer, com sistema de tema dinâmico, animações fluidas e design futurista.

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **TailwindCSS** (estilização)
- **Framer Motion** (animações)
- **shadcn/ui** (componentes UI)
- **Lucide React** (ícones)

## ✨ Funcionalidades

### Tema Dinâmico
Ao clicar em qualquer controle, o tema completo do site muda suavemente:
- **Xbox**: Azul vibrante (#3a5bde)
- **PlayStation**: Rosa/Magenta (#ff3c6a)
- **Switch**: Verde/Ciano (#00c29a)
- **Elite**: Roxo personalizado (#b83dff)

### Animações
- Entrada suave de seções com Framer Motion
- Efeitos neon e glow nos elementos interativos
- Background animado com orbs flutuantes
- Transições de cor suaves (500ms)
- Hover effects em cards e botões

### Responsividade
Layout 100% responsivo com breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── AnimatedBackground.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ControllerCard.tsx
│   ├── ControllerGallery.tsx
│   ├── ControllerModal.tsx
│   ├── SpecsSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── AboutSection.tsx
│   ├── CTASection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
│
├── hooks/              # Custom Hooks
│   ├── useTheme.ts         # Gerenciamento de tema
│   ├── useFetch.ts         # Requisições à API
│   ├── useScrollAnimation.ts # Animações no scroll
│   └── useModal.ts         # Controle de modais
│
├── services/           # API Mock
│   └── api.ts              # Dados dos controles
│
├── types/              # TypeScript Types
│   └── controller.ts
│
├── pages/              # Páginas
│   ├── Index.tsx           # Landing page principal
│   └── NotFound.tsx
│
└── index.css           # Design System (cores, gradientes, efeitos)
```

## 🎣 Hooks Customizados

### 1. useTheme
**Objetivo**: Gerenciar o tema dinâmico da aplicação

```typescript
const { theme, changeTheme } = useTheme();

// Mudar para tema Xbox
changeTheme('xbox');
```

**Implementação**:
- Usa `useState` para armazenar o tema atual
- Usa `useEffect` para aplicar o atributo `data-theme` no HTML
- Temas disponíveis: 'xbox', 'playstation', 'switch', 'custom'

### 2. useFetch
**Objetivo**: Buscar dados da API de forma simplificada

```typescript
const { data, loading, error, refetch } = useFetch(fetchControllers);
```

**Implementação**:
- Generic type para flexibilidade: `useFetch<T>`
- Estados: data, loading, error
- Função `refetch` para recarregar dados
- Executa automaticamente no mount

### 3. useScrollAnimation
**Objetivo**: Detectar quando elementos entram no viewport

```typescript
const ref = useRef(null);
const isVisible = useScrollAnimation(ref, 0.1);
```

**Implementação**:
- Usa `IntersectionObserver` API
- Threshold configurável (padrão: 0.1)
- Retorna `isVisible` quando elemento está visível
- Cleanup automático

### 4. useModal
**Objetivo**: Gerenciar estado de modais com dados tipados

```typescript
const { isOpen, modalData, openModal, closeModal } = useModal<Controller>();

// Abrir modal com dados
openModal(selectedController);
```

**Implementação**:
- Generic type para dados do modal
- Controla abertura/fechamento
- Delay no cleanup para animações de saída
- Type-safe com TypeScript

## 🎨 Design System

### Cores Base (HSL)
```css
--background: 0 0% 4%         /* Preto fosco */
--foreground: 0 0% 98%        /* Branco suave */
--card: 0 0% 8%               /* Card background */
--border: 0 0% 20%            /* Bordas */
```

### Cores Dinâmicas (mudam com tema)
```css
--primary: 217 91% 60%        /* Cor principal do tema */
--primary-glow: 217 91% 70%   /* Versão mais clara */
--accent: 217 91% 60%         /* Cor de destaque */
```

### Efeitos Especiais
```css
/* Glow em textos */
.glow-text {
  text-shadow: 0 0 10px hsl(var(--primary) / 0.5);
}

/* Bordas neon */
.neon-border {
  border: 2px solid hsl(var(--primary) / 0.5);
  box-shadow: 0 0 10px hsl(var(--primary) / 0.5);
}

/* Background com glow */
.glow-bg {
  background: radial-gradient(
    circle at center, 
    hsl(var(--primary) / 0.15), 
    transparent 70%
  );
}
```

### Animações
```css
/* Float suave */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

/* Pulse com glow */
@keyframes pulse-glow {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

## 🔌 API Mock

### Estrutura de Dados

```typescript
interface Controller {
  id: number;
  name: string;
  brand: string;
  color: string;
  theme: 'xbox' | 'playstation' | 'switch' | 'custom';
  price: number;
  image: string;
  features: string[];
  specs: {
    connectivity: string;
    battery: string;
    compatibility: string[];
    weight: string;
  };
  rating: number;
  reviews: number;
}
```

### Funções da API
```typescript
// Buscar todos os controles
fetchControllers(): Promise<Controller[]>

// Buscar controle por ID
fetchControllerById(id: number): Promise<Controller | undefined>

// Buscar depoimentos
fetchTestimonials(): Promise<Testimonial[]>
```

**Nota**: A API simula delay de rede (300-500ms) para experiência realista.

## 🎯 Componentes Principais

### 1. AnimatedBackground
Background animado com orbs flutuantes e grid pattern

### 2. Navbar
Navegação fixa com animação de entrada e menu mobile

### 3. Hero
Seção principal com CTA, stats e controle animado

### 4. ControllerGallery
Grid de cards de controles com seleção de tema

### 5. ControllerCard
Card interativo com hover effects e informações

### 6. ControllerModal
Modal completo com especificações detalhadas

### 7. SpecsSection
Grid de especificações técnicas com ícones

### 8. TestimonialsSection
Depoimentos de usuários com ratings

### 9. AboutSection
Informações da empresa com estatísticas

### 10. CTASection
Call-to-action com oferta especial

### 11. ContactSection
Formulário de contato e informações

### 12. Footer
Rodapé com links e redes sociais

## 📱 Seções da Landing Page

1. **Home (#home)**: Hero section com destaque principal
2. **Modelos (#modelos)**: Galeria de controles interativa
3. **Especificações (#specs)**: Specs técnicas
4. **Sobre (#about)**: Informações da empresa
5. **Contato (#contact)**: Formulário e dados de contato

## 🚀 Como Usar

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## 🎮 Como Funciona o Sistema de Tema

1. Usuário clica em um controle na galeria
2. `ControllerCard` chama `onSelect(controller)`
3. `ControllerGallery` chama `changeTheme(controller.theme)`
4. Hook `useTheme` atualiza o atributo `data-theme` no HTML
5. CSS aplica as novas cores via variáveis CSS
6. Transição suave de 500ms ocorre

## 🎨 Personalizando Cores

Para adicionar um novo tema, edite `src/index.css`:

```css
[data-theme="novo-tema"] {
  --primary: [H] [S%] [L%];
  --primary-glow: [H] [S%] [L%];
  --accent: [H] [S%] [L%];
  --ring: [H] [S%] [L%];
}
```

E adicione o tipo em `src/types/controller.ts`:
```typescript
theme: 'xbox' | 'playstation' | 'switch' | 'custom' | 'novo-tema';
```

## 📦 Dependências Principais

- `framer-motion`: Animações fluidas
- `lucide-react`: Ícones SVG
- `tailwindcss`: Utility-first CSS
- `@radix-ui/*`: Componentes acessíveis (base do shadcn)

## 🎯 Boas Práticas Implementadas

✅ TypeScript para type safety  
✅ Componentes pequenos e reutilizáveis  
✅ Hooks customizados para lógica compartilhada  
✅ Design system consistente  
✅ Semantic HTML  
✅ Acessibilidade (aria-labels, keyboard navigation)  
✅ Responsividade mobile-first  
✅ Performance (lazy loading, memoization)  
✅ Clean code e comentários  

## 📄 Licença

MIT © 2024 GameControl

---

**Desenvolvido com ❤️ e muita cafeína ☕**
