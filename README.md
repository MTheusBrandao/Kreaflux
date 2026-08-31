# Kreaflux

> Plataforma moderna e responsiva para apresentação de serviços e portfólio

## 📋 Visão Geral

Kreaflux é uma aplicação web profissional desenvolvida com as mais modernas tecnologias do ecossistema React. O projeto oferece uma experiência de usuário otimizada com suporte multilíngue, componentes reutilizáveis e performance excepcional.

### ✨ Características Principais

- ⚡ **Performance Otimizada** - Construído com Vite para builds rápidos e HMR instantâneo
- 🌍 **Multilíngue** - Suporte para múltiplos idiomas com sistema de internacionalização
- 🎨 **Design Moderno** - Utiliza Shadcn UI e Tailwind CSS para interfaces polidas
- 📱 **Totalmente Responsivo** - Experiência perfeita em todos os dispositivos
- 🧪 **Testado** - Suite de testes com Vitest
- ♿ **Acessível** - Componentes construídos com foco em acessibilidade
- 🔍 **SEO Friendly** - Otimizado para motores de busca

## 🚀 Tecnologias

### Frontend
- **React 18** - Biblioteca UI declarativa
- **TypeScript** - Tipagem estática para maior segurança
- **Vite** - Build tool moderno e rápido
- **Tailwind CSS** - Framework CSS utility-first
- **Shadcn UI** - Componentes reutilizáveis de alta qualidade
- **React Hook Form** - Gerenciamento eficiente de formulários
- **TanStack Query** - Sincronização de dados do servidor
- **Zod** - Validação de schemas TypeScript-first

### Desenvolvimento
- **ESLint** - Linting de código
- **Vitest** - Framework de testes unitários
- **PostCSS** - Processamento de CSS avançado

## 📦 Pré-requisitos

- Node.js >= 18.0.0
- npm >= 9.0.0 ou yarn >= 3.0.0

## 🛠️ Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/kreaflux.git
cd kreaflux
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
# Edite o arquivo .env.local com suas configurações
```

## 💻 Desenvolvimento

### Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:8080` no seu navegador. O servidor recarga automaticamente ao salvar alterações.

### Build para produção
```bash
npm run build
```
Os arquivos otimizados serão gerados na pasta `dist/`.

### Build de desenvolvimento
```bash
npm run build:dev
```
Cria um build com otimizações de desenvolvimento.

### Preview do build
```bash
npm run preview
```
Visualiza localmente a versão de produção built.

## 🧪 Testes

### Executar testes uma vez
```bash
npm run test
```

### Modo watch - testes contínuos
```bash
npm run watch:test
```

## 📝 Linting

### Verificar código
```bash
npm run lint
```

## 📁 Estrutura do Projeto

```
kreaflux/
├── src/
│   ├── components/        # Componentes React reutilizáveis
│   │   ├── ui/           # Componentes Shadcn UI
│   │   └── ...           # Componentes customizados
│   ├── pages/            # Páginas/rotas principais
│   ├── context/          # Context API para estado global
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilitários e funções helpers
│   ├── assets/           # Imagens, ícones e arquivos estáticos
│   ├── content/          # Conteúdo estático/dados
│   ├── test/             # Testes unitários
│   ├── App.tsx           # Componente raiz
│   ├── main.tsx          # Ponto de entrada
│   ├── index.css         # Estilos globais
│   ├── App.css           # Estilos da aplicação
│   ├── vite-env.d.ts     # Tipos Vite
│   └── translations.ts   # Configuração i18n
├── public/               # Arquivos estáticos públicos
├── dist/                 # Build de produção (gerado)
├── node_modules/         # Dependências (gerado)
├── vite.config.ts        # Configuração Vite
├── tailwind.config.ts    # Configuração Tailwind CSS
├── tsconfig.json         # Configuração TypeScript
├── postcss.config.js     # Configuração PostCSS
├── eslint.config.js      # Configuração ESLint
├── package.json          # Dependências e scripts
└── README.md             # Este arquivo
```

## 🌐 Internacionalização (i18n)

O projeto suporta múltiplos idiomas através do `LocaleContext`. Adicione ou modifique idiomas em `src/translations.ts`:

```typescript
// src/translations.ts
export const translations = {
  en: {
    // Traduções em inglês
  },
  pt: {
    // Traduções em português
  },
};
```

Use o componente `LanguageSwitcher` para permitir que usuários mudem de idioma.

## 🎨 Customização de Estilos

### Tailwind CSS
Modifique o arquivo `tailwind.config.ts` para customizar temas e extensões:

```typescript
export default {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
      },
    },
  },
};
```

### CSS Global
Estilos globais estão em `src/index.css` e `src/App.css`.

## 🔧 Adicionando Novos Componentes

### Adicionar um componente Shadcn UI
```bash
npx shadcn-ui@latest add component-name
```

### Criar um componente customizado
```typescript
// src/components/MyComponent.tsx
import React from 'react';

interface MyComponentProps {
  prop1: string;
  prop2?: number;
}

export const MyComponent: React.FC<MyComponentProps> = ({ prop1, prop2 }) => {
  return (
    <div className="...">
      {prop1}
    </div>
  );
};
```

## 📊 Monitoramento e Logging

Para produção, considere integrar ferramentas de:
- Monitoramento de erros (Sentry, LogRocket)
- Analytics (Google Analytics, Mixpanel)
- APM (Application Performance Monitoring)

## 🔒 Segurança

- ✅ Mantenha dependências atualizadas: `npm audit`
- ✅ Use variáveis de ambiente para dados sensíveis
- ✅ Valide inputs com Zod/React Hook Form
- ✅ Implemente HTTPS em produção
- ✅ Configure CSP (Content Security Policy)

## 📱 Deploy

### Vercel
```bash
# Instale o CLI Vercel
npm install -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Instale o CLI Netlify
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🐛 Resolução de Problemas

### "Module not found" errors
```bash
# Limpe cache e reinstale
rm -rf node_modules package-lock.json
npm install
```

### HMR não funciona
Verifique a configuração em `vite.config.ts` e reinicie o servidor de desenvolvimento.

### Problema de build
```bash
npm run build -- --debug
```

## 📚 Recursos Úteis

- [Documentação React](https://react.dev)
- [Documentação Vite](https://vitejs.dev)
- [Documentação Tailwind CSS](https://tailwindcss.com)
- [Shadcn UI](https://ui.shadcn.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🤝 Contribuindo

1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

### Padrões de Código
- Use TypeScript com tipos explícitos
- Siga o ESLint
- Escreva testes para novas funcionalidades
- Faça commits semânticos

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo LICENSE para detalhes.

## 👥 Autores

- **Kreaflux** - Equipe de Desenvolvimento

## 📞 Suporte

Para dúvidas ou issues, abra uma issue no repositório ou entre em contato através do site.

---

**Última atualização:** Junho de 2026
