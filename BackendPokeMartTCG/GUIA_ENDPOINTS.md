# 📊 Guía Completa de Endpoints - PokeMart TCG Backend

## 🔐 Autenticación y Usuarios

### 1. Registrar Usuario
```http
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "1234",
  "confirmPassword": "1234"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Registro exitoso. ¡Bienvenido a PokeMart!",
  "user": {
    "id": 1,
    "username": "testuser",
    "dinero": 30000
  }
}
```

---

### 2. Login
```http
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "username": "testuser",
  "password": "1234"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "¡Bienvenido de vuelta, testuser!",
  "user": {
    "id": 1,
    "username": "testuser",
    "dinero": 30000
  }
}
```

---

### 2.1. Ver Todos los Usuarios
```http
GET http://localhost:8080/api/auth/users
```

**Respuesta:**
```json
[
  {
    "id": 1,
    "username": "testuser",
    "dinero": 30000
  },
  {
    "id": 2,
    "username": "otrouser",
    "dinero": 25000
  }
]
```

**En el navegador:** `http://localhost:8080/api/auth/users`

---

### 2.2. Ver Usuario Específico
```http
GET http://localhost:8080/api/auth/users/{id}
```

**Ejemplo:**
```http
GET http://localhost:8080/api/auth/users/1
```

**Respuesta:**
```json
{
  "id": 1,
  "username": "testuser",
  "dinero": 30000
}
```

**En el navegador:** `http://localhost:8080/api/auth/users/1`

---

### 2.3. Actualizar Usuario
```http
PUT http://localhost:8080/api/auth/users/{id}
Content-Type: application/json

{
  "username": "nuevo_nombre",
  "password": "nueva_pass",
  "dinero": 50000
}
```

**Ejemplo:**
```http
PUT http://localhost:8080/api/auth/users/1
Content-Type: application/json

{
  "dinero": 50000
}
```

**Respuesta:**
```json
{
  "id": 1,
  "username": "testuser",
  "dinero": 50000
}
```

**Nota:** Puedes actualizar solo los campos que necesites (username, password, dinero)

---

### 2.4. Eliminar Usuario
```http
DELETE http://localhost:8080/api/auth/users/{id}
```

**Ejemplo:**
```http
DELETE http://localhost:8080/api/auth/users/5
```

**Respuesta:**
```json
{
  "success": true
}
```

---

## 🛍️ Catálogo de Productos

### 3. Ver Todos los Productos
```http
GET http://localhost:8080/api/products
```

**Respuesta:**
```json
[
  {
    "id": 1,
    "name": "Charizard",
    "price": "₽350",
    "cardId": "base1/4",
    "set": "Base Set"
  },
  {
    "id": 2,
    "name": "Blastoise",
    "price": "₽280",
    "cardId": "base1/2",
    "set": "Base Set"
  }
  // ... más productos
]
```

**En el navegador:** Solo pega la URL en la barra de direcciones

---

### 3.1. Ver un Producto Específico
```http
GET http://localhost:8080/api/products/{id}
```

**Ejemplo:**
```http
GET http://localhost:8080/api/products/1
```

**Respuesta:**
```json
{
  "id": 1,
  "name": "Charizard",
  "price": "₽350",
  "cardId": "base1/4",
  "set": "Base Set"
}
```

---

### 3.2. Agregar un Producto al Catálogo
```http
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "name": "Mew",
  "price": "₽500",
  "cardId": "base1/53",
  "set": "Base Set"
}
```

**Nota:** El precio puede incluir el símbolo ₽ o solo el número (ej: "500")

**Respuesta:**
```json
{
  "id": 15,
  "name": "Mew",
  "price": "₽500",
  "cardId": "base1/53",
  "set": "Base Set"
}
```

---

### 3.3. Actualizar un Producto
```http
PUT http://localhost:8080/api/products/{id}
Content-Type: application/json

{
  "name": "Charizard Shiny",
  "price": "₽600",
  "cardId": "base1/4",
  "set": "Base Set"
}
```

**Ejemplo:**
```http
PUT http://localhost:8080/api/products/1
Content-Type: application/json

{
  "name": "Charizard",
  "price": "₽400",
  "cardId": "base1/4",
  "set": "Base Set"
}
```

**Respuesta:**
```json
{
  "id": 1,
  "name": "Charizard",
  "price": "₽400",
  "cardId": "base1/4",
  "set": "Base Set"
}
```

---

### 3.4. Eliminar un Producto
```http
DELETE http://localhost:8080/api/products/{id}
```

**Ejemplo:**
```http
DELETE http://localhost:8080/api/products/15
```

**Respuesta:**
```json
{
  "success": true
}
```

---

## 🛒 Carrito de Compras

### 4. Ver Carrito de un Usuario
```http
GET http://localhost:8080/api/cart/{userId}
```

**Ejemplo:**
```http
GET http://localhost:8080/api/cart/1
```

**Respuesta:**
```json
[
  {
    "id": 1,
    "product": {
      "id": 1,
      "name": "Charizard",
      "price": "₽350",
      "cardId": "base1/4",
      "set": "Base Set"
    },
    "quantity": 2
  }
]
```

---

### 5. Agregar al Carrito
```http
POST http://localhost:8080/api/cart/{userId}/add
Content-Type: application/json

{
  "productId": 1,
  "quantity": 1
}
```

**Ejemplo:**
```http
POST http://localhost:8080/api/cart/1/add
Content-Type: application/json

{
  "productId": 1,
  "quantity": 2
}
```

---

### 6. Actualizar Cantidad en Carrito
```http
PUT http://localhost:8080/api/cart/{userId}/update/{cartItemId}
Content-Type: application/json

{
  "quantity": 5
}
```

**Ejemplo:**
```http
PUT http://localhost:8080/api/cart/1/update/1
Content-Type: application/json

{
  "quantity": 5
}
```

---

### 7. Eliminar del Carrito
```http
DELETE http://localhost:8080/api/cart/{userId}/remove/{cartItemId}
```

**Ejemplo:**
```http
DELETE http://localhost:8080/api/cart/1/remove/1
```

---

### 8. Vaciar Carrito
```http
DELETE http://localhost:8080/api/cart/{userId}/clear
```

**Ejemplo:**
```http
DELETE http://localhost:8080/api/cart/1/clear
```

---

### 9. Obtener Total del Carrito
```http
GET http://localhost:8080/api/cart/{userId}/total
```

**Ejemplo:**
```http
GET http://localhost:8080/api/cart/1/total
```

**Respuesta:**
```json
{
  "total": 3,
  "price": 1050
}
```

---

### 10. Realizar Compra (Checkout)
```http
POST http://localhost:8080/api/cart/{userId}/checkout
```

**Ejemplo:**
```http
POST http://localhost:8080/api/cart/1/checkout
```

**Respuesta:**
```json
{
  "success": true,
  "message": "¡Compra exitosa! Las cartas se agregaron a tu inventario",
  "newBalance": 28950
}
```

---

## 📦 Inventario

### 11. Ver Inventario de un Usuario
```http
GET http://localhost:8080/api/inventory/{userId}
```

**Ejemplo:**
```http
GET http://localhost:8080/api/inventory/1
```

**Respuesta:**
```json
[
  {
    "id": 1,
    "product": {
      "id": 1,
      "name": "Charizard",
      "price": "₽350",
      "cardId": "base1/4",
      "set": "Base Set"
    },
    "quantity": 2
  }
]
```

**En el navegador:** `http://localhost:8080/api/inventory/1`

---

### 11.1. Agregar Carta al Inventario Manualmente
```http
POST http://localhost:8080/api/inventory/{userId}/add
Content-Type: application/json

{
  "productId": 1,
  "quantity": 3
}
```

**Ejemplo:**
```http
POST http://localhost:8080/api/inventory/1/add
Content-Type: application/json

{
  "productId": 5,
  "quantity": 2
}
```

**Respuesta:**
```json
{
  "id": 10,
  "product": {
    "id": 5,
    "name": "Pikachu",
    "price": "₽120",
    "cardId": "base1/58",
    "set": "Base Set"
  },
  "quantity": 2
}
```

**Nota:** Útil para dar cartas de regalo a usuarios o corregir inventarios

---

### 11.2. Actualizar Cantidad en Inventario
```http
PUT http://localhost:8080/api/inventory/{userId}/update/{inventoryItemId}
Content-Type: application/json

{
  "quantity": 10
}
```

**Ejemplo:**
```http
PUT http://localhost:8080/api/inventory/1/update/3
Content-Type: application/json

{
  "quantity": 5
}
```

**Respuesta:**
```json
{
  "success": true
}
```

**Nota:** Si pones quantity = 0, se eliminará el item del inventario

---

### 11.3. Eliminar Carta del Inventario
```http
DELETE http://localhost:8080/api/inventory/{userId}/remove/{inventoryItemId}
```

**Ejemplo:**
```http
DELETE http://localhost:8080/api/inventory/1/remove/3
```

**Respuesta:**
```json
{
  "success": true
}
```

---

## 👨‍💼 Administración

### 12. Ver Todos los Usuarios
```http
GET http://localhost:8080/api/admin/users
```

**Respuesta:**
```json
[
  {
    "id": 1,
    "username": "testuser",
    "dinero": 28950
  },
  {
    "id": 2,
    "username": "otrouser",
    "dinero": 30000
  }
]
```

**En el navegador:** `http://localhost:8080/api/admin/users`

---

### 13. Ver Detalles de un Usuario Específico
```http
GET http://localhost:8080/api/admin/users/{userId}
```

**Ejemplo:**
```http
GET http://localhost:8080/api/admin/users/1
```

**Respuesta:**
```json
{
  "id": 1,
  "username": "testuser",
  "dinero": 28950,
  "totalCards": 5,
  "inventory": [
    {
      "id": 1,
      "product": {
        "id": 1,
        "name": "Charizard",
        "price": "₽350",
        "cardId": "base1/4",
        "set": "Base Set"
      },
      "quantity": 2
    }
  ]
}
```

**En el navegador:** `http://localhost:8080/api/admin/users/1`

---

### 14. Ver Estadísticas Generales
```http
GET http://localhost:8080/api/admin/stats
```

**Respuesta:**
```json
{
  "totalUsers": 3,
  "totalMoneyInCirculation": 87500,
  "totalCardsSold": 25,
  "averageMoneyPerUser": 29166
}
```

**En el navegador:** `http://localhost:8080/api/admin/stats`

---

### 15. Ver Todos los Inventarios
```http
GET http://localhost:8080/api/admin/inventories
```

**Respuesta:**
```json
{
  "user_1": {
    "username": "testuser",
    "dinero": 28950,
    "totalCards": 5,
    "inventory": [...]
  },
  "user_2": {
    "username": "otrouser",
    "dinero": 29500,
    "totalCards": 3,
    "inventory": [...]
  }
}
```

**En el navegador:** `http://localhost:8080/api/admin/inventories`

---

## 🔍 Consultas Rápidas en el Navegador

Solo abre estas URLs en tu navegador (Chrome, Firefox, etc.):

### Ver todos los productos:
```
http://localhost:8080/api/products
```

### Ver todos los usuarios:
```
http://localhost:8080/api/admin/users
```

### Ver inventario de usuario con ID 1:
```
http://localhost:8080/api/inventory/1
```

### Ver carrito de usuario con ID 1:
```
http://localhost:8080/api/cart/1
```

### Ver estadísticas generales:
```
http://localhost:8080/api/admin/stats
```

### Ver todos los inventarios:
```
http://localhost:8080/api/admin/inventories
```

### Ver detalles completos del usuario 1:
```
http://localhost:8080/api/admin/users/1
```

---

## 📝 Ejemplos de Uso en Postman

### Crear una colección en Postman:

1. **Abre Postman**
2. **Crea una nueva colección** llamada "PokeMart TCG"
3. **Agrega las siguientes peticiones:**

#### Carpeta: Authentication
- POST - Register
- POST - Login

#### Carpeta: Products
- GET - Get All Products

#### Carpeta: Cart
- GET - Get Cart
- POST - Add to Cart
- PUT - Update Quantity
- DELETE - Remove from Cart
- DELETE - Clear Cart
- GET - Get Cart Total
- POST - Checkout

#### Carpeta: Inventory
- GET - Get Inventory

#### Carpeta: Admin
- GET - All Users
- GET - User Details
- GET - Stats
- GET - All Inventories

---

## 🧪 Flujo de Prueba Completo

### 1. Registrar usuario
```http
POST http://localhost:8080/api/auth/register
{
  "username": "testuser",
  "password": "1234",
  "confirmPassword": "1234"
}
```

### 2. Ver productos disponibles
```http
GET http://localhost:8080/api/products
```

### 3. Agregar productos al carrito (usar el ID del usuario que obtuviste al registrar)
```http
POST http://localhost:8080/api/cart/1/add
{
  "productId": 1,
  "quantity": 2
}
```

### 4. Ver el carrito
```http
GET http://localhost:8080/api/cart/1
```

### 5. Realizar compra
```http
POST http://localhost:8080/api/cart/1/checkout
```

### 6. Ver el inventario
```http
GET http://localhost:8080/api/inventory/1
```

### 7. Ver estadísticas
```http
GET http://localhost:8080/api/admin/stats
```

---

## 💡 Notas Importantes

- **{userId}** = ID del usuario (ej: 1, 2, 3)
- **{cartItemId}** = ID del item del carrito (ej: 1, 2, 3)
- **{productId}** = ID del producto (ej: 1, 2, 3)

- Todos los endpoints aceptan CORS desde localhost:5173, 5174 y 3000
- Los endpoints GET se pueden probar directamente en el navegador
- Los endpoints POST, PUT, DELETE requieren Postman o herramientas similares
- El backend debe estar corriendo en el puerto 8080

---

## ✅ Verificar que el Backend Funciona

Abre en tu navegador:
```
http://localhost:8080/api/products
```

Si ves un JSON con productos, ¡todo está funcionando correctamente! 🎉

---

## 📊 Consultas Útiles para Verificar Datos

### Ver cuántos usuarios hay:
```
http://localhost:8080/api/admin/users
```

### Ver quién tiene más dinero:
```
http://localhost:8080/api/admin/users
```
(Revisa el campo "dinero")

### Ver quién tiene más cartas:
```
http://localhost:8080/api/admin/inventories
```
(Revisa el campo "totalCards")

### Ver estadísticas del negocio:
```
http://localhost:8080/api/admin/stats
```

---

¡Todo listo para probar! 🚀
