# API de Cuentas de Ahorro - NestJS

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  API REST completa para gestión de cuentas de ahorro y transacciones con autenticación JWT
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18+-green" alt="Node.js Version" />
  <img src="https://img.shields.io/badge/TypeScript-5.1+-blue" alt="TypeScript Version" />
  <img src="https://img.shields.io/badge/NestJS-10+-red" alt="NestJS Version" />
  <img src="https://img.shields.io/badge/PostgreSQL-13+-blue" alt="PostgreSQL Version" />
  <img src="https://img.shields.io/badge/JWT-Authentication-black" alt="JWT Auth" />
</p>

## 📋 Descripción

Esta es una API REST completa construida con **NestJS** y **TypeScript** que permite gestionar cuentas de ahorro y sus transacciones. Implementa arquitectura limpia (Clean Architecture), autenticación JWT, validación de datos y documentación Swagger.

### ✨ Características Principales

- 🔐 **Autenticación JWT** completa con registro y login de usuarios
- 🏦 **Gestión de Cuentas** de ahorro con validación de números únicos
- 💰 **Transacciones** seguras (depósitos y retiros) con control de saldo
- 🏗️ **Clean Architecture** con separación clara de responsabilidades
- 📚 **Documentación Swagger** automática
- ✅ **Validación completa** de datos con class-validator
- 🧪 **Pruebas unitarias** con Jest
- 🔒 **Seguridad** con hash de contraseñas (bcrypt)
- 🌐 **CORS** configurado para frontend Angular (puerto 4200)

## 🚀 Instalación y Ejecución

### 📦 Instalación de Dependencias

```bash
npm install
```

### 🗄️ Configuración de Base de Datos

1. **Instalar PostgreSQL** (versión 13 o superior)
2. **Crear base de datos:**
   ```sql
   CREATE DATABASE savings_db;
   ```
3. **Actualizar credenciales** en `src/app.module.ts` si es necesario

### ▶️ Ejecutar la Aplicación

```bash
# Modo desarrollo (con hot reload)
npm run start:dev

# Modo producción
npm run start:prod

# Modo normal
npm run start
```

La aplicación estará disponible en:
- **API**: `http://localhost:3100`
- **Documentación Swagger**: `http://localhost:3100/api`

### 🧪 Ejecutar Pruebas

```bash
# Pruebas unitarias
npm run test

# Pruebas unitarias en modo watch
npm run test:watch

# Cobertura de pruebas
npm run test:cov

# Pruebas e2e
npm run test:e2e
```

## 📡 API Endpoints

### 🔐 Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/auth/register` | Registrar nuevo usuario |
| `POST` | `/auth/login` | Iniciar sesión y obtener JWT |

### 🏦 Cuentas

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| `POST` | `/accounts` | Crear nueva cuenta | ✅ JWT |
| `GET` | `/accounts` | Listar todas las cuentas | ✅ JWT |
| `GET` | `/accounts/:id` | Obtener cuenta por ID | ✅ JWT |

### 💰 Transacciones

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| `POST` | `/transactions` | Crear nueva transacción | ✅ JWT |
| `GET` | `/transactions/:accountId` | Listar transacciones de cuenta | ✅ JWT |

## 🏗️ Arquitectura del Proyecto

```
src/
├── domain/                    # Reglas de negocio
│   ├── entities/             # Entidades del dominio
│   └── repositories/         # Interfaces de repositorios
├── application/              # Casos de uso
│   └── use-cases/           # Lógica de aplicación
├── infrastructure/           # Detalles de implementación
│   ├── config/              # Configuraciones (JWT, Guards)
│   ├── controllers/         # Controladores REST
│   ├── database/            # Implementaciones de repositorios
│   └── dto/                 # Objetos de transferencia de datos
└── main.ts                  # Punto de entrada
```

## 🔒 Seguridad

- **JWT Authentication**: Tokens con expiración de 1 hora
- **Password Hashing**: Bcrypt para encriptación de contraseñas
- **Input Validation**: Validación completa con class-validator
- **CORS**: Configurado para frontend Angular (puerto 4200)

## 🧪 Pruebas

- **Cobertura**: Pruebas unitarias para casos de uso principales
- **Framework**: Jest con configuración completa
- **Mocks**: Simulación de dependencias para aislamiento

## 📚 Documentación

La documentación completa de la API está disponible en Swagger UI:
- **URL**: `http://localhost:3100/api`
- **Características**: Pruebas en vivo, esquemas de datos, autenticación

## 🗄️ Base de Datos

### Esquema PostgreSQL

```sql
-- Ejecutar el archivo database-schema.sql para crear las tablas
```

### Variables de Entorno

Actualizar las credenciales de base de datos en `src/app.module.ts`:

```typescript
TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'tu_usuario',
  password: 'tu_password',
  database: 'savings_db',
  // ...
})
```

## 🚀 Despliegue

### Producción

```bash
npm run build
npm run start:prod
```

### Docker (Opcional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist/ ./dist/
EXPOSE 3100
CMD ["node", "dist/main"]
```

## 📋 Ejemplos de Uso

### 🔐 Registro de Usuario

```bash
curl -X POST http://localhost:3100/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "password123"
  }'
```

### 🔑 Inicio de Sesión

```bash
curl -X POST http://localhost:3100/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "password123"
  }'
```

### 🏦 Crear Cuenta (Requiere JWT)

```bash
curl -X POST http://localhost:3100/accounts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "holderName": "John Doe",
    "accountNumber": "ACC-001",
    "initialBalance": 1000.00
  }'
```

### 💰 Crear Transacción (Requiere JWT)

```bash
curl -X POST http://localhost:3100/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "accountId": 1,
    "type": "deposit",
    "amount": 500.00
  }'
```

## 🛠️ Tecnologías Utilizadas

- **Framework**: [NestJS](https://nestjs.com/) - Framework Node.js progresivo
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/) - JavaScript con tipos
- **Base de Datos**: [PostgreSQL](https://www.postgresql.org/) - Base de datos relacional
- **ORM**: [TypeORM](https://typeorm.io/) - Mapeo objeto-relacional
- **Autenticación**: [JWT](https://jwt.io/) - JSON Web Tokens
- **Validación**: [class-validator](https://github.com/typestack/class-validator) - Validación de datos
- **Documentación**: [Swagger](https://swagger.io/) - Documentación de API
- **Encriptación**: [bcrypt](https://www.npmjs.com/package/bcrypt) - Hash de contraseñas
- **Testing**: [Jest](https://jestjs.io/) - Framework de pruebas

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto:

- 📧 **Email**: [tu-email@ejemplo.com]
- 💬 **Issues**: Crear issue en el repositorio
- 📖 **Documentación**: Revisar la documentación en `/api`

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

<p align="center">
  Desarrollado con ❤️ usando NestJS
</p>
