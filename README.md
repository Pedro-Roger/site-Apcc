## Sistema de Votação, Gestão e Associação – APCC Ceará

Plataforma Next.js 16 (App Router) em TypeScript, pensada para:

- Votação eletrônica com CPF + OTP + biometria facial e comprovante com QR Code.
- Cadastro e validação de produtores (3 NFes + IA + workflow manual).
- Cobrança de anuidade via PIX, boleto e cartão com liberação automática.
- Chatbot com IA integrado ao site e WhatsApp Business.
- Módulo de sorteios auditável e relatórios PDF para diretoria.
- Estrutura multiestado para expansão ABCC com base nacional única.

## Estrutura

- `src/app` – Páginas públicas (`/`, `/eleicoes`, `/votacao`, `/seja-associado`, `/dashboard`) e rotas de API (`/api/associates`, `/api/votes`, `/api/auth/otp`).
- `src/components` – Hero, grids, formulário de associado, layout reutilizável.
- `src/lib` – Prisma Client, validações Zod, workflows, serviços de IA, pagamentos e WhatsApp.
- `prisma/schema.prisma` – Modelagem completa (associados, eleições, pagamentos, sorteios, logs).

## Executar localmente

```bash
cp .env.example .env   # configure DATABASE_URL e tokens
npm install
npx prisma generate
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) para visualizar.

## Próximos passos recomendados

1. Provisionar PostgreSQL e rodar `npx prisma migrate dev`.
2. Integrar provedores reais (biometria, OCR/LLM, gateway de pagamento, WhatsApp).
3. Implementar autenticação NextAuth + RBAC (diretoria, auditores, associados).
4. Conectar storage seguro para upload das NFes (S3/R2) + verificação IA.
5. Adicionar testes (unitários, e2e) e monitoramento (OpenTelemetry, Sentry).
# site-Apcc
