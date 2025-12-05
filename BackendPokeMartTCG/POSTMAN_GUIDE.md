# Guía de Pruebas con Postman

## Configuración Inicial

1. Abrir Postman
2. Crear una nueva colección llamada "PokeMart TCG API"
3. Asegurarse de que el backend esté corriendo en `http://localhost:8080`

## 1. Registro de Usuario

**POST** `http://localhost:8080/api/auth/register`

Headers:
```
Content-Type: application/json
```

Body (raw JSON):
```json
{
  "username": "pikachu123",
  "password": "pika1234",
  "confirmPassword": "pika1234"
}
```

Respuesta esperada:
```json
{
  "success": true,
  "message": "Registro exitoso. ¡Bienvenido a PokeMart!",
  "user": {
    "id": 1,
    "username": "pikachu123",
    "dinero": 30000
  }
}
```

**⚠️ IMPORTANTE: Guardar el `id` del usuario para usarlo en las siguientes peticiones**

---

## 2. Login de Usuario

**POST** `http://localhost:8080/api/auth/login`

Headers:
```
Content-Type: application/json
```

Body (raw JSON):
```json
{
  "username": "pikachu123",
  "password": "pika1234"
}
```

Respuesta esperada:
```json
{
  "success": true,
  "message": "¡Bienvenido de vuelta, pikachu123!",
  "user": {
    "id": 1,
    "username": "pikachu123",
    "dinero": 30000
  }
}
```

---

## 3. Obtener Catálogo de Productos

**GET** `http://localhost:8080/api/products`

Sin body, sin autenticación.

Respuesta esperada:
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
  },
  ...
]
```

---

## 4. Agregar Producto al Carrito

**POST** `http://localhost:8080/api/cart/1/add`

(Reemplazar `1` con el ID de tu usuario)

Headers:
```
Content-Type: application/json
```

Body (raw JSON):
```json
{
  "productId": 1,
  "quantity": 2
}
```

Respuesta esperada:
```json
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
```

---

## 5. Ver Carrito

**GET** `http://localhost:8080/api/cart/1`

(Reemplazar `1` con el ID de tu usuario)

Respuesta esperada:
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

## 6. Actualizar Cantidad de un Item

**PUT** `http://localhost:8080/api/cart/1/update/1`

(Reemplazar el primer `1` con tu user ID y el segundo `1` con el cart item ID)

Headers:
```
Content-Type: application/json
```

Body (raw JSON):
```json
{
  "quantity": 5
}
```

Respuesta esperada:
```json
{
  "success": true
}
```

---

## 7. Eliminar Item del Carrito

**DELETE** `http://localhost:8080/api/cart/1/remove/1`

(Reemplazar el primer `1` con tu user ID y el segundo `1` con el cart item ID)

Respuesta esperada:
```json
{
  "success": true
}
```

---

## 8. Ver Total del Carrito

**GET** `http://localhost:8080/api/cart/1/total`

(Reemplazar `1` con el ID de tu usuario)

Respuesta esperada:
```json
{
  "total": 2,
  "price": 700
}
```

---

## 9. Realizar Compra (Checkout)

**POST** `http://localhost:8080/api/inventory/1/checkout`

(Reemplazar `1` con el ID de tu usuario)

Sin body necesario.

Respuesta esperada (éxito):
```json
{
  "success": true,
  "message": "¡Compra exitosa! Las cartas se agregaron a tu inventario",
  "newBalance": 29300
}
```

Respuesta esperada (sin dinero):
```json
{
  "success": false,
  "message": "No tienes suficiente dinero para esta compra",
  "newBalance": 30000
}
```

---

## 10. Ver Inventario

**GET** `http://localhost:8080/api/inventory/1`

(Reemplazar `1` con el ID de tu usuario)

Respuesta esperada:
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

## Flujo Completo de Prueba

1. Registrar usuario
2. Obtener catálogo de productos
3. Agregar varios productos al carrito
4. Ver el carrito
5. Actualizar cantidades
6. Ver total del carrito
7. Realizar checkout
8. Ver inventario
9. Hacer login nuevamente para verificar que el dinero se actualizó

## Errores Comunes

- **404 Not Found**: Verifica que el servidor esté corriendo
- **500 Internal Server Error**: Verifica que MySQL esté corriendo en XAMPP
- **CORS Error**: Ya está configurado, pero verifica que el frontend use el puerto correcto

---

# 🆕 Gestión de Productos (CRUD)

## 11. Ver un Producto Específico

**GET** `http://localhost:8080/api/products/{id}`

Ejemplo:
```
GET http://localhost:8080/api/products/1
```

No requiere body.

Respuesta esperada (200 OK):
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

## 12. Agregar un Producto al Catálogo

**POST** `http://localhost:8080/api/products`

Headers:
```
Content-Type: application/json
```

Body (raw JSON):
```json
{
  "name": "Mew",
  "price": "500",
  "cardId": "base1/53",
  "set": "Base Set"
}
```

O con el símbolo ₽:
```json
{
  "name": "Mew",
  "price": "₽500",
  "cardId": "base1/53",
  "set": "Base Set"
}
```

Respuesta esperada (200 OK):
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

## 13. Actualizar un Producto

**PUT** `http://localhost:8080/api/products/{id}`

Ejemplo:
```
PUT http://localhost:8080/api/products/1
```

Headers:
```
Content-Type: application/json
```

Body (raw JSON):
```json
{
  "name": "Charizard Shiny",
  "price": "600",
  "cardId": "base1/4",
  "set": "Base Set"
}
```

Respuesta esperada (200 OK):
```json
{
  "id": 1,
  "name": "Charizard Shiny",
  "price": "₽600",
  "cardId": "base1/4",
  "set": "Base Set"
}
```

---

## 14. Eliminar un Producto

**DELETE** `http://localhost:8080/api/products/{id}`

Ejemplo:
```
DELETE http://localhost:8080/api/products/15
```

No requiere body.

Respuesta esperada (200 OK):
```json
{
  "success": true
}
```

Si el producto no existe (404 Not Found):
```json
{
  "success": false
}
```

---

---

# 👤 Gestión de Usuarios (CRUD Completo)

## 15. Ver Todos los Usuarios

**GET** `http://localhost:8080/api/auth/users`

No requiere body.

Respuesta esperada (200 OK):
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

---

## 16. Ver Usuario Específico

**GET** `http://localhost:8080/api/auth/users/{id}`

Ejemplo:
```
GET http://localhost:8080/api/auth/users/1
```

No requiere body.

Respuesta esperada (200 OK):
```json
{
  "id": 1,
  "username": "testuser",
  "dinero": 28950
}
```

---

## 17. Actualizar Usuario

**PUT** `http://localhost:8080/api/auth/users/{id}`

Ejemplo:
```
PUT http://localhost:8080/api/auth/users/1
```

Headers:
```
Content-Type: application/json
```

Body (raw JSON) - Puedes actualizar cualquier combinación de campos:
```json
{
  "username": "nuevo_nombre",
  "password": "nueva_contraseña",
  "dinero": 50000
}
```

Para solo actualizar el dinero:
```json
{
  "dinero": 100000
}
```

Respuesta esperada (200 OK):
```json
{
  "id": 1,
  "username": "testuser",
  "dinero": 100000
}
```

---

## 18. Eliminar Usuario

**DELETE** `http://localhost:8080/api/auth/users/{id}`

Ejemplo:
```
DELETE http://localhost:8080/api/auth/users/5
```

No requiere body.

Respuesta esperada (200 OK):
```json
{
  "success": true
}
```

Si el usuario no existe (404 Not Found):
```json
{
  "success": false
}
```

---

# 📦 Gestión de Inventario (CRUD Completo)

## 19. Agregar Carta al Inventario Manualmente

**POST** `http://localhost:8080/api/inventory/{userId}/add`

Ejemplo:
```
POST http://localhost:8080/api/inventory/1/add
```

Headers:
```
Content-Type: application/json
```

Body (raw JSON):
```json
{
  "productId": 5,
  "quantity": 3
}
```

Respuesta esperada (200 OK):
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
  "quantity": 3
}
```

**Nota:** Útil para regalar cartas a usuarios o hacer correcciones administrativas.

---

## 20. Actualizar Cantidad en Inventario

**PUT** `http://localhost:8080/api/inventory/{userId}/update/{inventoryItemId}`

Ejemplo:
```
PUT http://localhost:8080/api/inventory/1/update/3
```

Headers:
```
Content-Type: application/json
```

Body (raw JSON):
```json
{
  "quantity": 10
}
```

Respuesta esperada (200 OK):
```json
{
  "success": true
}
```

**Nota:** Si pones `quantity: 0`, se eliminará automáticamente el item del inventario.

---

## 21. Eliminar Carta del Inventario

**DELETE** `http://localhost:8080/api/inventory/{userId}/remove/{inventoryItemId}`

Ejemplo:
```
DELETE http://localhost:8080/api/inventory/1/remove/3
```

No requiere body.

Respuesta esperada (200 OK):
```json
{
  "success": true
}
```

---

## 📋 Ejemplos de Cartas para Agregar

### Carta 1: Gengar
```json
{
  "name": "Gengar",
  "price": "320",
  "cardId": "fossil-5",
  "set": "Fossil"
}
```

### Carta 2: Dragonite
```json
{
  "name": "Dragonite",
  "price": "380",
  "cardId": "fossil-4",
  "set": "Fossil"
}
```

### Carta 3: Articuno
```json
{
  "name": "Articuno",
  "price": "400",
  "cardId": "fossil-2",
  "set": "Fossil"
}
```

### Carta 4: Zapdos
```json
{
  "name": "Zapdos",
  "price": "410",
  "cardId": "fossil-16",
  "set": "Fossil"
}
```

### Carta 5: Moltres
```json
{
  "name": "Moltres",
  "price": "420",
  "cardId": "fossil-12",
  "set": "Fossil"
}
```

---

## 🔄 Flujo de Prueba de Gestión de Productos

1. **Ver productos actuales**: `GET /api/products`
2. **Agregar carta nueva**: `POST /api/products` (usar body de ejemplo)
3. **Verificar que se agregó**: `GET /api/products`
4. **Ver carta específica**: `GET /api/products/15`
5. **Actualizar precio**: `PUT /api/products/15` (cambiar price)
6. **Eliminar carta**: `DELETE /api/products/15`
7. **Verificar eliminación**: `GET /api/products/15` (debería dar 404)

---

## ⚡ Nota sobre Producto Management

- Los endpoints de productos ahora permiten CRUD completo
- El precio puede incluir o no el símbolo ₽ - el backend lo procesa automáticamente
- Al eliminar un producto, también se eliminan sus referencias en carritos e inventarios
- Los IDs de productos son auto-incrementales
