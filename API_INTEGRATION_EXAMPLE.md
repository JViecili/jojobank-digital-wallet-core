# 🔌 Exemplo de Integração com Backend

Este documento mostra como integrar o JojoBank frontend com um backend real.

## 📡 API Service

Crie um arquivo `src/app/services/api.ts`:

```typescript
const API_URL = process.env.VITE_API_URL || 'http://localhost:3000/api';

export const api = {
  // Auth
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },

  register: async (data: RegisterData) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Transactions
  deposit: async (amount: number, description: string, token: string) => {
    const response = await fetch(`${API_URL}/transactions/deposit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ amount, description }),
    });
    return response.json();
  },

  withdraw: async (amount: number, description: string, token: string) => {
    const response = await fetch(`${API_URL}/transactions/withdraw`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ amount, description }),
    });
    return response.json();
  },

  transfer: async (to: string, amount: number, description: string, token: string) => {
    const response = await fetch(`${API_URL}/transactions/transfer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ to, amount, description }),
    });
    return response.json();
  },

  // Get data
  getBalance: async (token: string) => {
    const response = await fetch(`${API_URL}/accounts/balance`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return response.json();
  },

  getTransactions: async (token: string) => {
    const response = await fetch(`${API_URL}/transactions`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return response.json();
  },

  getAllAccounts: async (token: string) => {
    const response = await fetch(`${API_URL}/admin/accounts`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return response.json();
  },
};
```

## 🔐 Auth Context com API

Modifique o `BankContext.tsx` para usar a API:

```typescript
import { api } from '../services/api';

export function BankProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Account | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('token')
  );

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await api.login(email, password);
      if (response.success) {
        setToken(response.token);
        setCurrentUser(response.user);
        localStorage.setItem('token', response.token);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const deposit = async (amount: number, description: string) => {
    if (!token) return;
    try {
      const response = await api.deposit(amount, description, token);
      if (response.success) {
        setCurrentUser(response.user);
      }
    } catch (error) {
      console.error('Deposit error:', error);
    }
  };

  // ... outros métodos similares
}
```

## 🗄️ Backend Example (Node.js + Express)

```typescript
// server.ts
import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth';
import { transactionsRouter } from './routes/transactions';
import { adminRouter } from './routes/admin';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/admin', adminRouter);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

```typescript
// routes/transactions.ts
import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';
import { TransactionService } from '../services/TransactionService';

const router = Router();
const service = new TransactionService();

router.post('/deposit', authenticateToken, async (req, res) => {
  const { amount, description } = req.body;
  const userId = req.user.id;

  try {
    const result = await service.deposit(userId, amount, description);
    res.json({ success: true, user: result });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// ... outras rotas
```

## 🗃️ Banco de Dados (Prisma)

```prisma
// schema.prisma
model User {
  id            String        @id @default(uuid())
  name          String
  email         String        @unique
  cpf           String        @unique
  passwordHash  String
  accountNumber String        @unique
  balance       Decimal       @default(0)
  isAdmin       Boolean       @default(false)
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
  transactions  Transaction[]
}

model Transaction {
  id          String          @id @default(uuid())
  type        TransactionType
  amount      Decimal
  description String
  userId      String
  user        User            @relation(fields: [userId], references: [id])
  toAccount   String?
  createdAt   DateTime        @default(now())
}

enum TransactionType {
  DEPOSIT
  WITHDRAWAL
  TRANSFER
}
```

## 🔒 Middleware de Autenticação

```typescript
// middleware/auth.ts
import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};
```

## 🌐 Variáveis de Ambiente

```env
# .env
DATABASE_URL="postgresql://user:password@localhost:5432/jojobank"
JWT_SECRET="your-secret-key-here"
PORT=3000
NODE_ENV="development"
```

## 📦 Packages Necessários

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "bcrypt": "^5.1.1",
    "jsonwebtoken": "^9.0.2",
    "@prisma/client": "^5.0.0",
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "@types/express": "^4.17.17",
    "@types/node": "^20.0.0",
    "prisma": "^5.0.0",
    "typescript": "^5.0.0"
  }
}
```

## 🧪 Testando a Integração

```typescript
// test-api.ts
import { api } from './services/api';

// Testar login
const testLogin = async () => {
  const result = await api.login('joao@example.com', 'senha123');
  console.log('Login:', result);
};

// Testar depósito
const testDeposit = async (token: string) => {
  const result = await api.deposit(100, 'Teste de depósito', token);
  console.log('Deposit:', result);
};
```

---

## 📚 Recursos Adicionais

- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [JWT Best Practices](https://jwt.io/introduction)
- [REST API Design](https://restfulapi.net/)

---

**Nota**: Este é um exemplo simplificado para fins educacionais. Em produção, adicione validações robustas, tratamento de erros, logging, rate limiting, e outras camadas de segurança.
