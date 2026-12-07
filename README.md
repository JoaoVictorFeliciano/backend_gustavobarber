# Gustavo Barber — Frontend

Frontend em React + Vite para o sistema de agendamentos da Gustavo Barber.

## Funcionalidades

- Página inicial com apresentação da barbearia
- Listagem de serviços com atalho para agendamento
- Agendamento online (serviço, data, horário e dados do cliente)
- Confirmação do agendamento via WhatsApp
- Painel administrativo com login, gestão de agendamentos e bloqueio de horários

## Tecnologias

- React 19
- Vite
- React Router DOM
- Axios

## Pré-requisitos

- Node.js
- Backend da aplicação em execução (padrão: `http://localhost:8080`)

## Configuração

```bash
npm install
```

Crie um arquivo `.env` na raiz do frontend se precisar alterar a URL da API:

```env
VITE_API_URL=http://localhost:8080
```

## Scripts

- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run build` — gera a build de produção
- `npm run preview` — visualiza a build localmente
- `npm run lint` — executa o ESLint

## Estrutura

```text
src/
  components/   # componentes compartilhados (Header)
  pages/        # Home, Servicos, Agendamento, Admin
  services/     # cliente HTTP (Axios)
  assets/       # imagens
```
