# Arquitetura do JojoBank

## 📐 Estrutura do Projeto

```
src/app/
├── components/          # Componentes reutilizáveis
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   ├── Modal.tsx
│   ├── Logo.tsx
│   └── ...
├── pages/              # Páginas da aplicação
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Deposit.tsx
│   ├── Withdraw.tsx
│   ├── Transfer.tsx
│   ├── Statement.tsx
│   └── Admin.tsx
├── context/            # Context API
│   └── BankContext.tsx
├── hooks/              # Custom Hooks
│   ├── useConfetti.ts
│   ├── useModal.ts
│   └── useToast.ts
├── utils/              # Funções utilitárias
│   └── formatters.ts
├── constants/          # Constantes da aplicação
│   └── app.ts
├── types/              # TypeScript types
│   └── index.ts
├── routes.tsx          # Configuração de rotas
└── App.tsx             # Componente raiz
```

## 🏗️ Padrões Arquiteturais

### 1. Context API para Estado Global
- **BankContext**: Gerencia usuários, transações e operações bancárias
- Evita prop drilling
- Facilita acesso ao estado em qualquer componente

### 2. Atomic Design
- **Átomos**: Button, Input, Badge
- **Moléculas**: Card, Modal, QuickActionCard
- **Organismos**: PageHeader, TransactionChart
- **Templates**: Layouts de página
- **Pages**: Páginas completas

### 3. Custom Hooks
- Lógica reutilizável isolada
- Melhor testabilidade
- Código mais limpo

### 4. Rotas Protegidas
- Validação de autenticação
- Controle de acesso admin
- Redirecionamentos automáticos

## 🎨 Design System

### Cores Principais
```css
Roxo Escuro: #2E1065
Roxo Médio:  #7C3AED
Dourado:     #FACC15
Verde:       #22C55E
Vermelho:    #EF4444
Fundo:       #F8FAFC
```

### Componentes de UI
Todos os componentes seguem as cores e estilos do JojoBank, garantindo consistência visual.

## 🔄 Fluxo de Dados

### Autenticação
```
Login → BankContext.login() → Atualiza currentUser → Redireciona para Dashboard
```

### Transações
```
Formulário → Validação → BankContext.{deposit|withdraw|transfer}() → 
Atualiza saldo → Adiciona transação → Feedback visual
```

### Administração
```
Verifica isAdmin → Acessa getAllAccounts() → Renderiza tabela → 
Busca e filtragem locais
```

## 🧪 Validações

### Frontend
- Validação de formulários
- Verificação de saldo
- Validação de CPF
- Formatação de valores

### Lógica de Negócio
- Saldo insuficiente
- Conta inexistente
- Transferência para mesma conta
- Valores inválidos

## 📱 Responsividade

- Mobile First
- Breakpoints Tailwind:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px

## 🚀 Performance

### Otimizações
- Lazy loading de rotas (React Router)
- Memoização com useCallback
- Context otimizado
- Animações com GPU (transform, opacity)

### Best Practices
- Componentes funcionais
- TypeScript para type safety
- Separação de concerns
- DRY (Don't Repeat Yourself)

## 🔐 Segurança

⚠️ **Nota Importante**: Este é um projeto acadêmico!

Para produção, implementar:
- Autenticação JWT
- Hashing de senhas (bcrypt)
- HTTPS obrigatório
- Rate limiting
- CORS configurado
- Validação no backend
- Auditoria de transações
- Criptografia de dados sensíveis

## 🎯 Próximos Passos

### Backend
- [ ] API REST com Node.js
- [ ] Banco de dados PostgreSQL
- [ ] Autenticação JWT
- [ ] Validações no servidor
- [ ] Logs e auditoria

### Features
- [ ] Recuperação de senha
- [ ] 2FA (Two-Factor Authentication)
- [ ] Histórico de login
- [ ] Notificações
- [ ] Dark mode
- [ ] Múltiplas moedas
- [ ] Pagamento de contas
- [ ] QR Code para transferências

### DevOps
- [ ] CI/CD Pipeline
- [ ] Testes automatizados
- [ ] Docker
- [ ] Monitoramento
- [ ] Backup automático

---

**JojoBank** - Arquitetura acadêmica para aprendizado de core bancário 🎓
