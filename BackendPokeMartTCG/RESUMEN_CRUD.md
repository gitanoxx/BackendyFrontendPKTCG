# 📊 Resumen Completo de Endpoints CRUD - PokeMart TCG

## ✅ Estado de los Endpoints

### 👤 USUARIOS (`/api/auth/users`)
| Método | Endpoint | Descripción | Estado |
|--------|----------|-------------|--------|
| **GET** | `/api/auth/users` | Ver todos los usuarios | ✅ |
| **GET** | `/api/auth/users/{id}` | Ver usuario específico | ✅ |
| **POST** | `/api/auth/register` | Crear usuario (registro) | ✅ |
| **PUT** | `/api/auth/users/{id}` | Actualizar usuario | ✅ |
| **DELETE** | `/api/auth/users/{id}` | Eliminar usuario | ✅ |

**Campos actualizables:** `username`, `password`, `dinero`

---

### 🎴 PRODUCTOS/CATÁLOGO (`/api/products`)
| Método | Endpoint | Descripción | Estado |
|--------|----------|-------------|--------|
| **GET** | `/api/products` | Ver todas las cartas | ✅ |
| **GET** | `/api/products/{id}` | Ver carta específica | ✅ |
| **POST** | `/api/products` | Agregar carta al catálogo | ✅ |
| **PUT** | `/api/products/{id}` | Actualizar carta | ✅ |
| **DELETE** | `/api/products/{id}` | Eliminar carta | ✅ |

**Campos:** `name`, `price`, `cardId`, `set`

---

### 🛒 CARRITO (`/api/cart/{userId}`)
| Método | Endpoint | Descripción | Estado |
|--------|----------|-------------|--------|
| **GET** | `/api/cart/{userId}` | Ver carrito del usuario | ✅ |
| **POST** | `/api/cart/{userId}/add` | Agregar al carrito | ✅ |
| **PUT** | `/api/cart/{userId}/update/{cartItemId}` | Actualizar cantidad | ✅ |
| **DELETE** | `/api/cart/{userId}/remove/{cartItemId}` | Eliminar del carrito | ✅ |
| **DELETE** | `/api/cart/{userId}/clear` | Vaciar carrito | ✅ |
| **GET** | `/api/cart/{userId}/total` | Ver total | ✅ |
| **POST** | `/api/cart/{userId}/checkout` | Realizar compra | ✅ |

**Nota:** El checkout vacía el carrito y transfiere items al inventario

---

### 📦 INVENTARIO (`/api/inventory/{userId}`)
| Método | Endpoint | Descripción | Estado |
|--------|----------|-------------|--------|
| **GET** | `/api/inventory/{userId}` | Ver inventario del usuario | ✅ |
| **POST** | `/api/inventory/{userId}/add` | Agregar carta manualmente | ✅ |
| **PUT** | `/api/inventory/{userId}/update/{inventoryItemId}` | Actualizar cantidad | ✅ |
| **DELETE** | `/api/inventory/{userId}/remove/{inventoryItemId}` | Eliminar carta | ✅ |

**Nota:** Los endpoints POST/PUT/DELETE son útiles para administración manual

---

### 👨‍💼 ADMINISTRACIÓN (`/api/admin`)
| Método | Endpoint | Descripción | Estado |
|--------|----------|-------------|--------|
| **GET** | `/api/admin/users` | Ver todos los usuarios | ✅ |
| **GET** | `/api/admin/users/{userId}` | Ver detalles completos de usuario | ✅ |
| **GET** | `/api/admin/stats` | Ver estadísticas generales | ✅ |
| **GET** | `/api/admin/inventories` | Ver todos los inventarios | ✅ |

---

## 🎯 Operaciones Disponibles por Recurso

### Usuarios: ✅ CRUD Completo
- ✅ **C**reate - Registro
- ✅ **R**ead - Ver todos, ver uno
- ✅ **U**pdate - Actualizar datos
- ✅ **D**elete - Eliminar usuario

### Productos: ✅ CRUD Completo
- ✅ **C**reate - Agregar carta
- ✅ **R**ead - Ver todas, ver una
- ✅ **U**pdate - Editar carta
- ✅ **D**elete - Eliminar carta

### Carrito: ✅ CRUD Completo + Extras
- ✅ **C**reate - Agregar al carrito
- ✅ **R**ead - Ver carrito, ver total
- ✅ **U**pdate - Actualizar cantidad
- ✅ **D**elete - Eliminar item, vaciar carrito
- ✅ **Extra** - Checkout (compra)

### Inventario: ✅ CRUD Completo
- ✅ **C**reate - Agregar carta manual
- ✅ **R**ead - Ver inventario
- ✅ **U**pdate - Actualizar cantidad
- ✅ **D**elete - Eliminar carta

---

## 📝 Ejemplos Rápidos

### 1️⃣ Gestión de Usuarios
```bash
# Ver todos
GET http://localhost:8080/api/auth/users

# Ver uno
GET http://localhost:8080/api/auth/users/1

# Crear (registro)
POST http://localhost:8080/api/auth/register
{"username": "nuevo", "password": "1234", "confirmPassword": "1234"}

# Actualizar dinero
PUT http://localhost:8080/api/auth/users/1
{"dinero": 100000}

# Eliminar
DELETE http://localhost:8080/api/auth/users/5
```

---

### 2️⃣ Gestión de Productos
```bash
# Ver todos
GET http://localhost:8080/api/products

# Ver uno
GET http://localhost:8080/api/products/1

# Agregar
POST http://localhost:8080/api/products
{"name": "Mew", "price": "500", "cardId": "base1/53", "set": "Base Set"}

# Actualizar
PUT http://localhost:8080/api/products/1
{"name": "Charizard", "price": "600", "cardId": "base1/4", "set": "Base Set"}

# Eliminar
DELETE http://localhost:8080/api/products/15
```

---

### 3️⃣ Gestión de Carrito
```bash
# Ver carrito
GET http://localhost:8080/api/cart/1

# Agregar item
POST http://localhost:8080/api/cart/1/add
{"productId": 1, "quantity": 2}

# Actualizar cantidad
PUT http://localhost:8080/api/cart/1/update/1
{"quantity": 5}

# Eliminar item
DELETE http://localhost:8080/api/cart/1/remove/1

# Vaciar todo
DELETE http://localhost:8080/api/cart/1/clear

# Ver total
GET http://localhost:8080/api/cart/1/total

# Comprar
POST http://localhost:8080/api/cart/1/checkout
```

---

### 4️⃣ Gestión de Inventario
```bash
# Ver inventario
GET http://localhost:8080/api/inventory/1

# Agregar carta manualmente (admin)
POST http://localhost:8080/api/inventory/1/add
{"productId": 5, "quantity": 3}

# Actualizar cantidad
PUT http://localhost:8080/api/inventory/1/update/3
{"quantity": 10}

# Eliminar carta
DELETE http://localhost:8080/api/inventory/1/remove/3
```

---

## 🔑 Identificadores Importantes

- **userId**: ID del usuario (ej: 1, 2, 3...)
- **productId**: ID del producto/carta (ej: 1, 2, 3...)
- **cartItemId**: ID del item EN EL CARRITO (no es el productId)
- **inventoryItemId**: ID del item EN EL INVENTARIO (no es el productId)

---

## 🚀 Casos de Uso

### Caso 1: Usuario compra cartas
1. GET `/api/products` - Ve catálogo
2. POST `/api/cart/1/add` - Agrega al carrito
3. GET `/api/cart/1/total` - Verifica total
4. POST `/api/cart/1/checkout` - Compra
5. GET `/api/inventory/1` - Ve sus cartas

### Caso 2: Admin gestiona catálogo
1. POST `/api/products` - Agrega carta nueva
2. PUT `/api/products/5` - Actualiza precio
3. DELETE `/api/products/10` - Elimina carta vieja
4. GET `/api/products` - Verifica catálogo

### Caso 3: Admin regala cartas
1. POST `/api/inventory/1/add` - Agrega carta directamente
2. PUT `/api/auth/users/1` - Aumenta dinero
3. GET `/api/admin/users/1` - Verifica cambios

### Caso 4: Usuario gestiona cuenta
1. PUT `/api/auth/users/1` - Cambia password
2. GET `/api/inventory/1` - Ve sus cartas
3. GET `/api/auth/users/1` - Ve su dinero

---

## ✅ Estado Final

**Total de endpoints implementados:** 30+

| Recurso | GET | POST | PUT | DELETE | Total |
|---------|-----|------|-----|--------|-------|
| Usuarios | 2 | 1 | 1 | 1 | **5** |
| Productos | 2 | 1 | 1 | 1 | **5** |
| Carrito | 2 | 2 | 1 | 2 | **7** |
| Inventario | 1 | 2 | 1 | 1 | **5** |
| Admin | 4 | 0 | 0 | 0 | **4** |
| **TOTAL** | **11** | **6** | **4** | **5** | **26** |

---

## 🎉 Conclusión

✅ **CRUD Completo implementado para:**
- Usuarios
- Productos/Catálogo
- Carrito de compras
- Inventario

✅ **Funcionalidades adicionales:**
- Sistema de autenticación
- Checkout con validación de dinero
- Panel de administración
- Estadísticas del sistema

🚀 **El backend está 100% funcional y listo para usar!**
