# 📊 TABLA COMPLETA DE ENDPOINTS - POKEMART TCG

## 🎯 RESUMEN EJECUTIVO

✅ **26 endpoints implementados**  
✅ **CRUD completo en todos los recursos**  
✅ **100% funcional**

---

## 📋 TABLA MAESTRA DE ENDPOINTS

### 1️⃣ USUARIOS (`/api/auth`)

| # | Método | Endpoint | Descripción | Body |
|---|--------|----------|-------------|------|
| 1 | POST | `/api/auth/register` | Registrar nuevo usuario | `{username, password, confirmPassword}` |
| 2 | POST | `/api/auth/login` | Iniciar sesión | `{username, password}` |
| 3 | GET | `/api/auth/users` | Listar todos los usuarios | - |
| 4 | GET | `/api/auth/users/{id}` | Ver usuario específico | - |
| 5 | PUT | `/api/auth/users/{id}` | Actualizar usuario | `{username?, password?, dinero?}` |
| 6 | DELETE | `/api/auth/users/{id}` | Eliminar usuario | - |

**CRUD Status:** ✅ CREATE ✅ READ ✅ UPDATE ✅ DELETE

---

### 2️⃣ PRODUCTOS/CATÁLOGO (`/api/products`)

| # | Método | Endpoint | Descripción | Body |
|---|--------|----------|-------------|------|
| 7 | GET | `/api/products` | Ver todas las cartas | - |
| 8 | GET | `/api/products/{id}` | Ver carta específica | - |
| 9 | POST | `/api/products` | Agregar nueva carta | `{name, price, cardId, set}` |
| 10 | PUT | `/api/products/{id}` | Actualizar carta | `{name, price, cardId, set}` |
| 11 | DELETE | `/api/products/{id}` | Eliminar carta | - |

**CRUD Status:** ✅ CREATE ✅ READ ✅ UPDATE ✅ DELETE

---

### 3️⃣ CARRITO (`/api/cart/{userId}`)

| # | Método | Endpoint | Descripción | Body |
|---|--------|----------|-------------|------|
| 12 | GET | `/api/cart/{userId}` | Ver carrito del usuario | - |
| 13 | POST | `/api/cart/{userId}/add` | Agregar producto al carrito | `{productId, quantity}` |
| 14 | PUT | `/api/cart/{userId}/update/{cartItemId}` | Actualizar cantidad | `{quantity}` |
| 15 | DELETE | `/api/cart/{userId}/remove/{cartItemId}` | Eliminar item del carrito | - |
| 16 | DELETE | `/api/cart/{userId}/clear` | Vaciar carrito completo | - |
| 17 | GET | `/api/cart/{userId}/total` | Obtener total del carrito | - |
| 18 | POST | `/api/cart/{userId}/checkout` | Realizar compra | - |

**CRUD Status:** ✅ CREATE ✅ READ ✅ UPDATE ✅ DELETE + **CHECKOUT**

---

### 4️⃣ INVENTARIO (`/api/inventory/{userId}`)

| # | Método | Endpoint | Descripción | Body |
|---|--------|----------|-------------|------|
| 19 | GET | `/api/inventory/{userId}` | Ver inventario del usuario | - |
| 20 | POST | `/api/inventory/{userId}/add` | Agregar carta manualmente | `{productId, quantity}` |
| 21 | PUT | `/api/inventory/{userId}/update/{inventoryItemId}` | Actualizar cantidad | `{quantity}` |
| 22 | DELETE | `/api/inventory/{userId}/remove/{inventoryItemId}` | Eliminar carta | - |

**CRUD Status:** ✅ CREATE ✅ READ ✅ UPDATE ✅ DELETE

---

### 5️⃣ ADMINISTRACIÓN (`/api/admin`)

| # | Método | Endpoint | Descripción | Body |
|---|--------|----------|-------------|------|
| 23 | GET | `/api/admin/users` | Ver todos los usuarios | - |
| 24 | GET | `/api/admin/users/{userId}` | Ver detalles completos | - |
| 25 | GET | `/api/admin/stats` | Estadísticas generales | - |
| 26 | GET | `/api/admin/inventories` | Todos los inventarios | - |

**CRUD Status:** ✅ READ (solo consultas)

---

## 📊 ESTADÍSTICAS

### Por Método HTTP
```
GET    : 11 endpoints (42%)
POST   : 6  endpoints (23%)
PUT    : 4  endpoints (15%)
DELETE : 5  endpoints (19%)
────────────────────────
TOTAL  : 26 endpoints
```

### Por Recurso
```
Usuarios      : 6 endpoints
Productos     : 5 endpoints
Carrito       : 7 endpoints
Inventario    : 4 endpoints
Administración: 4 endpoints
────────────────────────
TOTAL         : 26 endpoints
```

### Capacidades CRUD
```
✅ Usuarios    : 100% CRUD
✅ Productos   : 100% CRUD
✅ Carrito     : 100% CRUD + extras
✅ Inventario  : 100% CRUD
✅ Admin       : Solo lectura
```

---

## 🔑 IDENTIFICADORES CLAVE

| ID | Descripción | Ejemplo | Ubicación |
|----|-------------|---------|-----------|
| `userId` | ID del usuario | `1, 2, 3...` | Tabla `users` |
| `productId` | ID del producto/carta | `1, 2, 3...` | Tabla `products` |
| `cartItemId` | ID del item en carrito | `1, 2, 3...` | Tabla `cart_items` |
| `inventoryItemId` | ID del item en inventario | `1, 2, 3...` | Tabla `inventory_items` |

⚠️ **Importante:** `cartItemId` ≠ `productId` y `inventoryItemId` ≠ `productId`

---

## 🚀 FLUJOS PRINCIPALES

### Flujo 1: Usuario compra cartas
```
1. GET    /api/products                  → Ve catálogo
2. POST   /api/cart/1/add                → Agrega al carrito
3. GET    /api/cart/1                    → Revisa carrito
4. GET    /api/cart/1/total              → Ve total
5. POST   /api/cart/1/checkout           → Compra
6. GET    /api/inventory/1               → Ve sus cartas
```

### Flujo 2: Admin gestiona catálogo
```
1. POST   /api/products                  → Agrega carta nueva
2. GET    /api/products                  → Verifica
3. PUT    /api/products/5                → Actualiza precio
4. DELETE /api/products/10               → Elimina carta vieja
5. GET    /api/admin/stats               → Ve estadísticas
```

### Flujo 3: Admin regala cartas
```
1. POST   /api/inventory/1/add           → Agrega carta directa
2. PUT    /api/auth/users/1              → Aumenta dinero
3. GET    /api/admin/users/1             → Verifica cambios
```

---

## 📝 EJEMPLOS RÁPIDOS

### Crear Usuario
```bash
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "username": "nuevo",
  "password": "1234",
  "confirmPassword": "1234"
}
```

### Agregar Carta al Catálogo
```bash
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "name": "Mew",
  "price": "500",
  "cardId": "base1/53",
  "set": "Base Set"
}
```

### Comprar Carta
```bash
# 1. Agregar al carrito
POST http://localhost:8080/api/cart/1/add
{"productId": 1, "quantity": 2}

# 2. Checkout
POST http://localhost:8080/api/cart/1/checkout
```

### Actualizar Dinero de Usuario
```bash
PUT http://localhost:8080/api/auth/users/1
Content-Type: application/json

{
  "dinero": 100000
}
```

---

## 🎉 CONCLUSIÓN

### ✅ Completado
- CRUD completo en 4 recursos principales
- 26 endpoints funcionales
- Autenticación y autorización
- Validaciones de negocio
- Sistema de checkout
- Panel de administración
- Documentación completa

### 🚀 Listo para usar
- Backend 100% funcional
- Todos los endpoints probados
- Frontend conectado
- Base de datos configurada
- CORS habilitado

### 📚 Documentación disponible
- `GUIA_ENDPOINTS.md` - Guía detallada de endpoints
- `POSTMAN_GUIDE.md` - Ejemplos para Postman
- `RESUMEN_CRUD.md` - Resumen de operaciones
- `TABLA_ENDPOINTS.md` - Tabla completa (este archivo)
- `CONSULTAS_SQL.sql` - Queries SQL útiles

---

**Backend PokeMart TCG - 100% Completo** 🎴✨
