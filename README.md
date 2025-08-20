# Hipertextos Verification Codes API - Node.js TypeScript

A modern Node.js TypeScript implementation of the Hipertextos Verification Codes API, cloned from the original C# .NET Core version.

## Features

- 🚀 **Modern Stack**: Node.js + TypeScript + Express.js + Prisma
- 🏗️ **Clean Architecture**: Service layer, controllers, middleware, validation
- 🔒 **Security**: Helmet, CORS, input validation, error handling
- 📊 **Database**: SQLite with Prisma ORM
- ✅ **Validation**: Request validation using express-validator
- 🐛 **Error Handling**: Comprehensive error handling and logging
- 📚 **Self-Documenting**: Built-in API documentation endpoints

## Core Business Logic

The API maintains the exact same verification logic as the C# version:

- **Verification Codes**: Each code can be used up to 3 times
- **Usage Tracking**: `iQuantity` field tracks usage count
- **Auto-Invalidation**: Codes become invalid after 3 uses
- **Entity Management**: Organizations that own verification codes

## Project Structure

```
src/
├── config/          # Configuration and database connection
├── controllers/     # Request handlers
├── middleware/      # Express middleware (validation, errors)
├── routes/          # API route definitions
├── services/        # Business logic layer
├── types/           # TypeScript type definitions
└── app.ts          # Main application entry point

prisma/
└── schema.prisma    # Database schema definition
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Generate Prisma Client

```bash
npm run db:generate
```

### 3. Create and Migrate Database

```bash
npm run db:migrate
```

### 4. Start Development Server

```bash
npm run dev
```

The API will be available at `http://localhost:3000/api`

## API Endpoints

### Entities
- `GET /api/entities` - Get all entities
- `GET /api/entities/:id` - Get entity by ID
- `GET /api/entities/:id/vcodes` - Get entity with verification codes
- `POST /api/entities` - Create new entity
- `PUT /api/entities/:id` - Update entity
- `DELETE /api/entities/:id` - Delete entity

### Verification Codes
- `GET /api/vcodes` - Get all verification codes
- `GET /api/vcodes/:id` - Get verification code by ID
- `GET /api/vcodes/verify/:code` - **Verify code (core endpoint)**
- `GET /api/vcodes/entity/:entityId` - Get codes for entity
- `POST /api/vcodes` - Create new verification code
- `PUT /api/vcodes/:id` - Update verification code
- `DELETE /api/vcodes/:id` - Delete verification code

### Utility
- `GET /api/health` - Health check
- `GET /api/` - API documentation

## Core Verification Logic

The verification endpoint (`GET /api/vcodes/verify/:code`) replicates the C# logic:

1. **Find Code**: Look up verification code in database
2. **Check Validity**: Ensure `iQuantity < 3`
3. **Increment Counter**: Increase `iQuantity` by 1
4. **Return Result**: Success with remaining uses or failure

```typescript
// Example verification response
{
  "success": true,
  "data": [{ ...vcode }],
  "message": "Verification successful. 2 uses remaining."
}
```

## Database Schema

### Entity Model
```sql
CREATE TABLE Entities (
  EntityId INTEGER PRIMARY KEY,
  EntityType TEXT NOT NULL,
  Name TEXT NOT NULL,
  CQuantity INTEGER NOT NULL,
  PDate DATETIME NOT NULL,
  Country TEXT,
  Address TEXT,
  Phone TEXT,
  Email TEXT,
  CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### VCode Model
```sql
CREATE TABLE VCodes (
  Id INTEGER PRIMARY KEY,
  Code TEXT NOT NULL,
  IQuantity INTEGER DEFAULT 0,
  Device TEXT,
  EntityId INTEGER NOT NULL,
  CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (EntityId) REFERENCES Entities(EntityId)
);
```

## Example Usage

### Create an Entity
```bash
curl -X POST http://localhost:3000/api/entities \
  -H "Content-Type: application/json" \
  -d '{
    "entityType": "Company",
    "name": "Acme Corp",
    "cQuantity": 100,
    "pDate": "2024-01-01T00:00:00.000Z",
    "email": "contact@acme.com"
  }'
```

### Create a Verification Code
```bash
curl -X POST http://localhost:3000/api/vcodes \
  -H "Content-Type: application/json" \
  -d '{
    "code": "ABC123",
    "entityId": 1,
    "device": "Mobile App"
  }'
```

### Verify a Code
```bash
curl http://localhost:3000/api/vcodes/verify/ABC123
```

## Development Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Compile TypeScript to JavaScript
npm run start        # Start production server
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run database migrations
npm run db:push      # Push schema to database
npm run db:studio    # Open Prisma Studio
```

## Environment Variables

```bash
# Database
DATABASE_URL="file:./dev.db"

# Server
PORT=3000
NODE_ENV=development

# API Configuration
API_PREFIX="/api"
CORS_ORIGIN="*"
LOG_LEVEL="info"
```

## Differences from C# Version

### Improvements
- ✅ **Better Error Handling**: Comprehensive error responses
- ✅ **Input Validation**: Request validation middleware
- ✅ **Modern Architecture**: Clean separation of concerns
- ✅ **Auto Documentation**: Built-in API documentation
- ✅ **Proper DateTime**: Fixed PDate as DateTime instead of string
- ✅ **Logging**: Request logging and error tracking

### Maintained Compatibility
- ✅ **Same Business Logic**: Identical verification flow
- ✅ **Same Data Model**: Compatible database schema
- ✅ **Same API Endpoints**: Equivalent REST endpoints
- ✅ **Same Responses**: Similar JSON response structure

## Technology Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript 5.x
- **Framework**: Express.js
- **Database**: SQLite (Prisma ORM)
- **Validation**: express-validator
- **Security**: Helmet, CORS
- **Logging**: Morgan
- **Development**: Nodemon, ts-node

## License

This project maintains the same license as the original C# implementation.
