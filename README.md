# Gustavo Barber

Sistema completo de agendamentos para a barbearia Gustavo Barber. O projeto reúne um **backend** em Spring Boot (API REST) e um **frontend** em React + Vite, permitindo que clientes agendem serviços online e que o administrador gerencie agendamentos, serviços e horários.

## Visão geral

O projeto está organizado como um monorepo:

- **Backend** (raiz do repositório) — API REST em Java/Spring Boot com autenticação JWT, persistência em PostgreSQL e documentação via Swagger.
- **Frontend** (pasta `frontend/`) — interface em React + Vite que consome a API.

## Funcionalidades

### Área pública (clientes)

- Página inicial com apresentação da barbearia
- Listagem de serviços disponíveis
- Consulta de horários disponíveis por data e serviço
- Agendamento online (serviço, data, horário e dados do cliente)
- Confirmação do agendamento via WhatsApp

### Área administrativa

- Login do administrador com autenticação JWT
- Painel com listagem, pesquisa e filtros de agendamentos
- Cancelamento e conclusão de agendamentos
- Gestão de serviços (criação, edição e exclusão)
- Bloqueio de horários e datas específicas

## Tecnologias

### Backend

- Java 21
- Spring Boot 4
- Spring Web MVC
- Spring Data JPA
- Spring Security + JWT (JJWT)
- Bean Validation
- PostgreSQL
- Lombok
- springdoc-openapi (Swagger UI)

### Frontend

- React 19
- Vite
- React Router DOM
- Axios
- ESLint

## Estrutura do projeto

```text
.
├── src/                         # Código do backend (Spring Boot)
│   └── main/
│       ├── java/com/joaovictor/gustavobarber/
│       │   ├── config/          # Segurança, JWT, CORS, OpenAPI, admin inicial
│       │   ├── controller/      # Endpoints REST
│       │   ├── dto/             # Objetos de requisição/resposta
│       │   ├── enumerate/       # Enums (ex.: status do agendamento)
│       │   ├── exception/       # Tratamento global de exceções
│       │   ├── model/           # Entidades JPA
│       │   ├── repository/      # Repositórios Spring Data
│       │   └── service/         # Regras de negócio
│       └── resources/           # application*.properties
├── frontend/                    # Aplicação React + Vite
│   └── src/
│       ├── components/          # Componentes compartilhados
│       ├── pages/               # Home, Serviços, Agendamento, Admin
│       ├── services/            # Cliente HTTP (Axios)
│       └── assets/              # Imagens
├── pom.xml                      # Dependências e build do backend
└── mvnw / mvnw.cmd              # Maven Wrapper
```

## Modelo de domínio

Principais entidades gerenciadas pela API:

- **Cliente** — nome e telefone
- **Serviço** — nome, descrição, preço e duração em minutos
- **Agendamento** — data, horário, status, cliente e serviço
- **Bloqueio de horário** — data e intervalo de horário bloqueado
- **Administrador** — credenciais de acesso ao painel

Os agendamentos possuem os status: `PENDENTE`, `CONFIRMADO`, `CANCELADO` e `CONCLUIDO`.

## Pré-requisitos

- Java 21
- Maven (ou uso do Maven Wrapper incluído)
- Node.js (LTS) e npm
- PostgreSQL em execução

## Configuração do backend

O backend é configurado por variáveis de ambiente. Crie/defina os seguintes valores no seu ambiente (não os versione):

| Variável | Descrição |
| --- | --- |
| `DB_URL` | URL de conexão com o PostgreSQL |
| `DB_USERNAME` | Usuário do banco |
| `DB_PASSWORD` | Senha do banco |
| `JWT_SECRET` | Chave secreta usada para assinar os tokens JWT |
| `JWT_EXPIRATION` | Tempo de expiração do token em ms (padrão: `86400000`) |
| `ADMIN_EMAIL` | E-mail do administrador criado na inicialização |
| `ADMIN_PASSWORD` | Senha do administrador criado na inicialização |
| `APP_CORS_ALLOWED_ORIGINS` | Origens permitidas no CORS, separadas por vírgula |
| `SPRING_PROFILES_ACTIVE` | Perfil ativo (`dev` por padrão) |

Observações:

- Na primeira execução, um administrador é criado automaticamente a partir de `ADMIN_EMAIL` e `ADMIN_PASSWORD`. Defina essas variáveis antes de subir a aplicação.
- O perfil `dev` usa `ddl-auto=update` e exibe os SQLs; o perfil `prod` usa `ddl-auto=validate` e desativa a documentação Swagger.

## Como executar

### Backend

Com as variáveis de ambiente configuradas:

```bash
./mvnw spring-boot:run
```

No Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

A API sobe por padrão em `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend roda por padrão em `http://localhost:5173`.

Caso a API esteja em outra URL, crie um arquivo `.env` na pasta `frontend/` (veja `frontend/.env.example`):

```env
VITE_API_URL=http://localhost:8080
```

## Documentação da API

Com a aplicação em execução (e o Swagger habilitado no perfil ativo):

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## Principais endpoints

### Autenticação

- `POST /api/admin/login` — login do administrador (público)

### Serviços

- `GET /api/servicos` — listar serviços (público)
- `GET /api/servicos/{id}` — buscar serviço (público)
- `POST /api/servicos` — criar serviço (admin)
- `PUT /api/servicos/{id}` — atualizar serviço (admin)
- `DELETE /api/servicos/{id}` — excluir serviço (admin)

### Agendamentos

- `POST /api/agendamentos` — criar agendamento (público)
- `POST /api/agendamentos/disponibilidade` — consultar horários disponíveis (público)
- `GET /api/agendamentos` — listar agendamentos com pesquisa, filtros e paginação (admin)
- `GET /api/agendamentos/{id}` — buscar agendamento (admin)
- `PATCH /api/agendamentos/{id}/cancelar` — cancelar (admin)
- `PATCH /api/agendamentos/{id}/concluir` — concluir (admin)

### Clientes

- `POST /api/clientes` — cadastrar (autenticado)
- `GET /api/clientes` — listar (autenticado)
- `GET /api/clientes/{id}` — buscar (autenticado)
- `PUT /api/clientes/{id}` — atualizar (autenticado)

### Bloqueios de horário

- `POST /api/bloqueios-horarios` — criar bloqueio (admin)
- `GET /api/bloqueios-horarios?data=AAAA-MM-DD` — listar bloqueios de uma data (admin)
- `DELETE /api/bloqueios-horarios/{id}` — remover bloqueio (admin)

## Segurança

- Autenticação baseada em **JWT** enviado no header `Authorization: Bearer <token>`.
- Senhas de administrador armazenadas com hash **BCrypt**.
- Rotas administrativas protegidas por papel `ADMIN`.
- CORS configurável por ambiente via `APP_CORS_ALLOWED_ORIGINS`.
- Sessões stateless (sem estado no servidor).

## Scripts do frontend

Executados dentro da pasta `frontend/`:

- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run build` — gera a build de produção
- `npm run preview` — visualiza a build localmente
- `npm run lint` — executa o ESLint

## Testes

Os testes do backend ficam em `src/test/` e podem ser executados com:

```bash
./mvnw test
```
