# 🔧 Guia de Manutenção - Kreaflux

Documento completo para manutenção, monitoramento e operação do projeto Kreaflux.

## 📖 Índice

1. [Manutenção Rotineira](#manutenção-rotineira)
2. [Gerenciamento de Dependências](#gerenciamento-de-dependências)
3. [Monitoramento e Performance](#monitoramento-e-performance)
4. [Backup e Recuperação](#backup-e-recuperação)
5. [Segurança](#segurança)
6. [Troubleshooting](#troubleshooting)
7. [Checklist de Release](#checklist-de-release)

---

## 🔄 Manutenção Rotineira

### Diária

- ✅ Verificar logs de produção
- ✅ Monitorar uptime da aplicação
- ✅ Conferir alertas de erro em tempo real

**Comando para verificar status:**
```bash
npm run preview
# Ou confira o servidor de produção
```

### Semanal

- ✅ Executar suite de testes completa
- ✅ Revisar performance metrics
- ✅ Verificar issues no repositório
- ✅ Atualizar documentação se necessário

**Comandos:**
```bash
# Testes completos
npm run test

# Build e preview
npm run build
npm run preview

# Verificar linting
npm run lint
```

### Mensal

- ✅ Auditoria de segurança de dependências
- ✅ Atualizar packages non-breaking
- ✅ Revisar e documentar mudanças
- ✅ Teste de backup e recuperação

**Comandos:**
```bash
# Verificar vulnerabilidades
npm audit

# Atualizar dependências de patch/minor
npm update

# Verificar disponibilidade de novas versões
npm outdated
```

### Trimestral

- ✅ Atualizar dependências major (com testes)
- ✅ Revisar arquitetura e padrões
- ✅ Otimizar performance
- ✅ Atualizar Node.js se necessário

---

## 📦 Gerenciamento de Dependências

### Verificar Dependências Desatualizadas

```bash
# Ver todas as dependências que podem ser atualizadas
npm outdated

# Ver apenas vulnaribilidades críticas
npm audit --audit-level=moderate
```

### Atualizar Dependências Seguramente

#### Atualizações de Patch (1.2.3 → 1.2.4)
```bash
# Seguro instalar
npm update

# Teste completo
npm run test
npm run build
```

#### Atualizações de Minor (1.2.3 → 1.3.0)
```bash
# Atualize um package por vez
npm install package-name@latest

# Teste sempre após
npm run test
npm run build
npm run lint
```

#### Atualizações de Major (1.2.3 → 2.0.0)
```bash
# Crie uma branch para teste
git checkout -b deps/major-update

# Atualize o package
npm install package-name@latest

# Teste extensivamente
npm run test:watch
npm run build -- --debug
npm run preview

# Se tudo OK, commit e merge
git add package*
git commit -m "chore: update package-name to v2"
```

### Adicionar Nova Dependência

```bash
# Dependência de produção
npm install package-name

# Dependência de desenvolvimento
npm install -D package-name

# Com versão específica
npm install package-name@1.2.3
```

### Remover Dependências Não Utilizadas

```bash
# Verificar dependências não utilizadas
npx depcheck

# Remover dependência
npm uninstall package-name
```

### Limpar Cache e Reinstalar

```bash
# Se enfrentar problemas persistentes
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps  # Se necessário
npm run build
```

---

## 📊 Monitoramento e Performance

### Analisar Build

```bash
# Gere relatório de tamanho de bundle
npm run build -- --debug

# Use Vite para analisar
npx vite-plugin-visualizer
```

### Monitorar Performance em Desenvolvimento

```bash
# Ative modo debug
npm run dev

# Abra DevTools do navegador (F12)
# - Performance tab
# - Network tab
# - Lighthouse
```

### Pontos de Atenção

1. **Tamanho do Bundle**
   - Ideal: < 250KB gzipped
   - Crítico: > 500KB gzipped

2. **Tempo de Carregamento**
   - First Contentful Paint (FCP): < 1.5s
   - Largest Contentful Paint (LCP): < 2.5s

3. **Core Web Vitals**
   - Cumulative Layout Shift (CLS): < 0.1
   - Time to Interactive (TTI): < 3.8s

### Ferramentas de Análise

```bash
# Lighthouse (recomendado)
npm install -g lighthouse
lighthouse https://seu-dominio.com --view

# WebPageTest
# Acesse https://www.webpagetest.org
```

---

## 💾 Backup e Recuperação

### Estratégia de Backup

```bash
# Backup do repositório
git clone --mirror https://seu-repo.git seu-repo.git.backup

# Backup de configurações de produção
tar -czf kreaflux-config-$(date +%Y%m%d).tar.gz \
  .env.production \
  tailwind.config.ts \
  vite.config.ts
```

### Recuperação de Disaster

```bash
# 1. Verifique histórico de commits
git log --oneline

# 2. Reverta para commit anterior se necessário
git revert <commit-hash>

# 3. Ou resetar branch (CUIDADO!)
git reset --hard <commit-hash>

# 4. Force push (apenas em emergência)
git push --force-with-lease
```

### Backup Automático (GitHub Actions)

```yaml
name: Backup Diário
on:
  schedule:
    - cron: '0 2 * * *'

jobs:
  backup:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Criar backup
        run: tar -czf backup.tar.gz .
      - name: Upload backup
        run: |
          # Upload para S3, Azure ou outro armazenamento
```

---

## 🔐 Segurança

### Auditoria Regular

```bash
# Verificar vulnerabilidades
npm audit

# Atualizar para versões seguras
npm audit fix

# Atualizar até packages que quebram SemVer
npm audit fix --force
```

### Gerenciamento de Secrets

**NUNCA commite:**
- `.env.local`
- `.env.production`
- Chaves de API
- Senhas

**Use:**
```bash
# Arquivo .env.local (nunca commitar)
DATABASE_URL=xxx
API_KEY=xxx
SECRET_KEY=xxx

# Em CI/CD (GitHub Actions, GitLab, etc)
# Use Secrets do repositório
```

### Validação de Input

```typescript
// Sempre valide dados de entrada
import { z } from 'zod';

const emailSchema = z.string().email();

try {
  emailSchema.parse(userInput);
} catch (error) {
  console.error('Email inválido');
}
```

### Headers de Segurança

Configure em `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    }
  }
});
```

### Checklist de Segurança Antes de Deploy

- [ ] Todos os secrets estão em variáveis de ambiente
- [ ] Sem console.logs de dados sensíveis
- [ ] HTTPS habilitado
- [ ] npm audit limpo
- [ ] Dependências atualizadas
- [ ] Testes passando
- [ ] CORS configurado corretamente
- [ ] Validação de input implementada

---

## 🐛 Troubleshooting

### Problema: "Cannot find module"

**Solução:**
```bash
# Limpar cache
rm -rf node_modules package-lock.json

# Reinstalar
npm install

# Se persistir, verificar import
# Certifique-se que o caminho está correto
// ✅ Correto
import { Button } from '@/components/ui/button';

// ❌ Errado
import { Button } from './components/ui/button';
```

### Problema: HMR não funciona

**Solução:**
```bash
# Reinicie o servidor
# 1. Ctrl+C para parar
# 2. npm run dev

# Se não funcionar, verifique firewall/proxy
# Edite vite.config.ts:
export default defineConfig({
  server: {
    hmr: {
      host: 'seu-ip-externo',
      port: 443,
      protocol: 'wss'
    }
  }
});
```

### Problema: Build fails

**Solução:**
```bash
# Análise de erro
npm run build -- --debug

# Possíveis causas:
# 1. TypeScript errors
npm run build -- --diagnosticsPath=/tmp/ts-diag

# 2. Circular dependencies
# 3. Falha em compilation

# Tente incremental
npm run build:dev
```

### Problema: Performance lenta

**Solução:**
```bash
# Analise tamanho de bundle
npm run build

# Procure por dependências grandes
npx vite-bundle-analyzer

# Implemente lazy loading
const Component = lazy(() => import('./Component'));

# Verifique network requests no DevTools
```

### Problema: Teste com falha

**Solução:**
```bash
# Modo watch para debug
npm run test:watch

# Rode teste específico
npm run test -- src/components/Button.test.ts

# Com verbose output
npm run test -- --reporter=verbose
```

### Problema: Erro de CORS

**Solução:**
```typescript
// Configure proxy em vite.config.ts
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://seu-backend.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
});
```

---

## ✅ Checklist de Release

### Antes de Fazer Release

```bash
# 1. Sincronize com main
git checkout main
git pull origin main

# 2. Crie branch de release
git checkout -b release/v1.0.0

# 3. Atualize versão
npm version minor  # ou patch/major

# 4. Execute testes completos
npm run lint
npm run test
npm run build

# 5. Verifique preview
npm run preview

# 6. Atualize CHANGELOG
# Documente mudanças em CHANGELOG.md

# 7. Commit e push
git add .
git commit -m "chore: release v1.0.0"
git push origin release/v1.0.0

# 8. Abra Pull Request
# Aguarde aprovação

# 9. Merge em main
git checkout main
git merge release/v1.0.0

# 10. Tag de versão
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# 11. Deploy para produção
vercel deploy --prod
# ou
netlify deploy --prod
```

### Pós-Release

- [ ] Verificar produção está funcionando
- [ ] Monitorar logs de erro
- [ ] Comunicar mudanças ao time
- [ ] Documentar hotfixes se necessário

---

## 📝 Documentação Importante

### Documentos Relacionados

- [README.md](./README.md) - Guia geral do projeto
- [CHANGELOG.md](#) - Histórico de mudanças
- [package.json](./package.json) - Dependências e scripts

### Adicionar Novo Documento de Manutenção

```bash
# Ao documentar procedimento novo
# Atualize este arquivo e adicione em /docs
cp MAINTENANCE.md docs/MAINTENANCE-$(date +%Y%m%d).md
```

---

## 🆘 Contatos e Escalação

| Situação | Responsável | Tempo de Resposta |
|----------|-------------|------------------|
| Bug crítico | DevOps | 30 min |
| Performance degradada | DevOps/Backend | 1 hora |
| Nova feature | Tech Lead | 24 horas |
| Security issue | Security Team | 15 min |
| Questions gerais | Team Lead | 48 horas |

---

## 📋 Registro de Manutenção

Mantenha um log de manutenções realizadas:

```markdown
## Log de Manutenção

### 2026-06-08
- **Tipo**: Atualização de dependências
- **Responsável**: Developer Name
- **O que foi feito**: Atualizadas 5 dependências minor
- **Status**: ✅ Completado
- **Notas**: Todos os testes passaram

### 2026-06-01
- **Tipo**: Security audit
- **Responsável**: DevOps
- **O que foi feito**: Removidas 2 vulnerabilidades críticas
- **Status**: ✅ Completado
- **Notas**: Nenhuma, segurança em dia
```

---

**Última atualização**: Junho de 2026  
**Mantido por**: Equipe de Desenvolvimento Kreaflux  
**Próxima revisão**: Setembro de 2026
