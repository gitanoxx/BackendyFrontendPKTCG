# 🏗️ Arquitectura del Proyecto PokeMart TCG

## 📊 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                         NAVEGADOR WEB                            │
│                     http://localhost:5173                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐  │
│  │  LoginPage │  │ HomePage   │  │  CartPage  │  │Inventory │  │
│  │            │  │ (Catalog)  │  │            │  │   Page   │  │
│  └──────┬─────┘  └──────┬─────┘  └──────┬─────┘  └─────┬────┘  │
│         │               │                │              │        │
│         └───────────────┴────────────────┴──────────────┘        │
│                              │                                    │
│         ┌────────────────────┴────────────────────┐              │
│         │                                          │              │
│  ┌──────▼───────┐  ┌───────────────┐  ┌──────────▼────────┐    │
│  │ AuthContext  │  │  CartContext  │  │ InventoryContext  │    │
│  │              │  │               │  │                   │    │
│  │ • login()    │  │ • addToCart() │  │ • loadInventory() │    │
│  │ • register() │  │ • checkout()  │  │                   │    │
│  └──────┬───────┘  └───────┬───────┘  └──────────┬────────┘    │
│         │                   │                      │              │
│         └───────────────────┴──────────────────────┘              │
│                              │                                    │
│                     ┌────────▼────────┐                          │
│                     │   config/api.js │                          │
│                     │   API_ENDPOINTS │                          │
│                     └────────┬────────┘                          │
│                              │                                    │
└──────────────────────────────┼────────────────────────────────────┘
                               │ HTTP/JSON
                               │ (Fetch API)
┌──────────────────────────────▼────────────────────────────────────┐
│                      SPRING BOOT BACKEND                          │
│                     http://localhost:8080                         │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                   REST API LAYER                          │   │
│  │                                                            │   │
│  │  /api/auth/*        /api/catalog/*      /api/cart/*       │   │
│  │  /api/inventory/*                                         │   │
│  └────────┬──────────────────┬────────────────┬──────────────┘   │
│           │                  │                │                   │
│  ┌────────▼────────┐  ┌──────▼──────┐  ┌────▼─────────┐         │
│  │ AuthController  │  │  Catalog    │  │   Cart       │         │
│  │                 │  │  Controller │  │  Controller  │         │
│  │ • login()       │  │             │  │              │         │
│  │ • register()    │  │ • getAll()  │  │ • addItem()  │         │
│  └────────┬────────┘  └──────┬──────┘  └────┬─────────┘         │
│           │                  │                │                   │
│  ┌────────▼────────┐  ┌──────▼──────┐  ┌────▼─────────┐         │
│  │  AuthService    │  │  Catalog    │  │   Cart       │         │
│  │                 │  │  Service    │  │  Service     │         │
│  │ • validate()    │  │             │  │              │         │
│  │ • createUser()  │  │             │  │ • calculate()│         │
│  └────────┬────────┘  └──────┬──────┘  └────┬─────────┘         │
│           │                  │                │                   │
│  ┌────────▼────────┐  ┌──────▼──────┐  ┌────▼─────────┐         │
│  │ UserRepository  │  │  Product    │  │  CartItem    │         │
│  │ (JPA)           │  │  Repository │  │  Repository  │         │
│  └────────┬────────┘  └──────┬──────┘  └────┬─────────┘         │
│           │                  │                │                   │
└───────────┼──────────────────┼────────────────┼───────────────────┘
            │                  │                │
            │ JDBC/JPA         │                │
            │                  │                │
┌───────────▼──────────────────▼────────────────▼───────────────────┐
│                         MYSQL DATABASE                            │
│                        localhost:3306                             │
│                         pokemartdb                                │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐  ┌──────────────┐  │
│  │  users   │  │ products │  │ cart_items │  │inventory_items│ │
│  ├──────────┤  ├──────────┤  ├────────────┤  ├──────────────┤  │
│  │ id       │  │ id       │  │ id         │  │ id           │  │
│  │ username │  │ name     │  │ user_id    │  │ user_id      │  │
│  │ password │  │ price    │  │ product_id │  │ product_id   │  │
│  │ dinero   │  │ card_id  │  │ quantity   │  │ quantity     │  │
│  └──────────┘  │ set_name │  └────────────┘  └──────────────┘  │
│                └──────────┘                                      │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

## 🔄 Flujo de Datos

### 1️⃣ Registro de Usuario
```
Usuario → RegisterPage → AuthContext.register()
  → POST /api/auth/register → AuthController.register()
  → AuthService.registerUser() → UserRepository.save()
  → MySQL (INSERT INTO users) → Respuesta JSON
  → AuthContext actualiza user → Redirige a Home
```

### 2️⃣ Login de Usuario
```
Usuario → LoginPage → AuthContext.login()
  → POST /api/auth/login → AuthController.login()
  → AuthService.login() → UserRepository.findByUsername()
  → MySQL (SELECT FROM users) → Respuesta JSON
  → AuthContext actualiza user → Redirige a Home
```

### 3️⃣ Ver Catálogo
```
HomePage → loadProducts()
  → GET /api/catalog/products → CatalogController.getAllProducts()
  → CatalogService.getAllProducts() → ProductRepository.findAll()
  → MySQL (SELECT FROM products) → Lista JSON
  → HomePage muestra cartas
```

### 4️⃣ Agregar al Carrito
```
Usuario click "Agregar" → CartContext.addToCart()
  → POST /api/cart/{userId}/add → CartController.addItem()
  → CartService.addItemToCart() → CartRepository.save()
  → MySQL (INSERT INTO cart_items) → Respuesta JSON
  → CartContext.loadCart() actualiza estado
```

### 5️⃣ Realizar Compra
```
Usuario click "Comprar" → CartContext.checkout()
  → POST /api/cart/{userId}/checkout → CartController.checkout()
  → CartService.checkout() →
    1. Valida dinero suficiente
    2. UPDATE users SET dinero = dinero - total
    3. INSERT INTO inventory_items (cartas compradas)
    4. DELETE FROM cart_items (vaciar carrito)
  → Respuesta JSON con nuevo balance
  → AuthContext.updateMoney() + InventoryContext.refreshInventory()
  → Redirige a Inventory
```

### 6️⃣ Ver Inventario
```
InventoryPage → InventoryContext.loadInventory()
  → GET /api/inventory/{userId} → InventoryController.getUserInventory()
  → InventoryService.getUserInventory() → InventoryRepository.findByUserId()
  → MySQL (SELECT FROM inventory_items) → Lista JSON
  → InventoryPage muestra cartas compradas
```

---

## 🗂️ Estructura de Carpetas

### Frontend (React + Vite)
```
PokeMartTCG/
├── src/
│   ├── config/
│   │   └── api.js              # Configuración API endpoints
│   ├── contexts/
│   │   ├── AuthContext.jsx     # Gestión de autenticación
│   │   ├── CartContext.jsx     # Gestión de carrito
│   │   └── InventoryContext.jsx # Gestión de inventario
│   ├── pages/
│   │   ├── HomePage/           # Catálogo de productos
│   │   ├── LoginPage/          # Inicio de sesión
│   │   ├── RegisterPage/       # Registro
│   │   ├── CartPage/           # Carrito de compras
│   │   └── InventoryPage/      # Inventario del usuario
│   ├── components/
│   │   ├── Header/             # Encabezado
│   │   └── MiniCart/           # Mini carrito flotante
│   └── services/
│       └── spriteService.js    # Servicio de imágenes Pokemon
└── package.json
```

### Backend (Spring Boot + Maven)
```
BackendPokeMartTCG/
├── src/main/java/com/pokemart/tcg/
│   ├── BackendPokeMartTCGApplication.java  # Clase principal
│   ├── config/
│   │   ├── CorsConfig.java                 # Configuración CORS
│   │   └── DataInitializer.java            # Datos iniciales
│   ├── controller/
│   │   ├── AuthController.java             # Endpoints auth
│   │   ├── CatalogController.java          # Endpoints catálogo
│   │   ├── CartController.java             # Endpoints carrito
│   │   └── InventoryController.java        # Endpoints inventario
│   ├── service/
│   │   ├── AuthService.java                # Lógica autenticación
│   │   ├── CatalogService.java             # Lógica catálogo
│   │   ├── CartService.java                # Lógica carrito
│   │   └── InventoryService.java           # Lógica inventario
│   ├── repository/
│   │   ├── UserRepository.java             # Acceso datos users
│   │   ├── ProductRepository.java          # Acceso datos products
│   │   ├── CartRepository.java             # Acceso datos cart
│   │   └── InventoryRepository.java        # Acceso datos inventory
│   ├── model/
│   │   ├── User.java                       # Entidad Usuario
│   │   ├── Product.java                    # Entidad Producto
│   │   ├── CartItem.java                   # Entidad Item Carrito
│   │   └── InventoryItem.java              # Entidad Item Inventario
│   └── dto/
│       ├── LoginRequest.java               # DTO Login
│       ├── RegisterRequest.java            # DTO Registro
│       ├── AddToCartRequest.java           # DTO Agregar carrito
│       └── CheckoutResponse.java           # DTO Respuesta compra
├── src/main/resources/
│   └── application.properties              # Configuración
└── pom.xml                                 # Dependencias Maven
```

---

## 🔌 Tecnologías Utilizadas

### Frontend
- **React 18** - Librería UI
- **React Router** - Navegación
- **Vite** - Build tool
- **CSS** - Estilos
- **Fetch API** - Peticiones HTTP

### Backend
- **Spring Boot 3.x** - Framework
- **Spring Web** - REST API
- **Spring Data JPA** - ORM
- **MySQL Connector** - Driver BD
- **Maven** - Gestión dependencias

### Base de Datos
- **MySQL 8** - Base de datos relacional
- **XAMPP** - Servidor local

### Herramientas
- **Postman** - Pruebas API
- **MySQL Workbench** - Gestión BD

---

## 📡 APIs REST

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/register` | Registrar usuario |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/catalog/products` | Listar productos |
| GET | `/api/cart/{userId}` | Ver carrito |
| POST | `/api/cart/{userId}/add` | Agregar al carrito |
| PUT | `/api/cart/{userId}/update/{productId}` | Actualizar cantidad |
| DELETE | `/api/cart/{userId}/remove/{productId}` | Eliminar del carrito |
| DELETE | `/api/cart/{userId}/clear` | Vaciar carrito |
| POST | `/api/cart/{userId}/checkout` | Realizar compra |
| GET | `/api/inventory/{userId}` | Ver inventario |

---

## 🔐 Seguridad (Simplificada)

⚠️ **NOTA**: Este proyecto es educativo, no incluye:
- Encriptación de contraseñas
- Tokens JWT
- Validación de sesiones
- Protección CSRF
- Rate limiting
- HTTPS

Para producción, deberías agregar estas funcionalidades.

---

## ✅ Checklist de Implementación

- [x] Backend Spring Boot creado
- [x] Base de datos MySQL configurada
- [x] Modelos y entidades definidas
- [x] Repositorios JPA creados
- [x] Servicios de negocio implementados
- [x] Controllers REST creados
- [x] CORS configurado
- [x] Datos iniciales implementados
- [x] Frontend conectado al backend
- [x] AuthContext modificado
- [x] CartContext modificado
- [x] InventoryContext modificado
- [x] Páginas actualizadas
- [x] Documentación creada

---

¡Todo listo para usar! 🎉
