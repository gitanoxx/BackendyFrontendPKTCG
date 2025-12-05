# Backend PokeMart TCG

Backend simple en Spring Boot para la tienda de cartas Pokémon.

## Requisitos

- Java 17 o superior
- Maven 3.6+
- MySQL (a través de XAMPP)
- Postman (para probar los endpoints)

## Configuración

1. **Iniciar XAMPP y MySQL**
   - Abrir XAMPP Control Panel
   - Iniciar Apache y MySQL
   - La base de datos `pokemart_db` se creará automáticamente

2. **Configurar application.properties** (si es necesario)
   ```properties
   spring.datasource.username=root
   spring.datasource.password=
   ```
   Por defecto, usa `root` sin contraseña (configuración estándar de XAMPP)

3. **Ejecutar el proyecto**
   ```bash
   mvn spring-boot:run
   ```
   O desde tu IDE favorito (IntelliJ IDEA, Eclipse, VS Code con extensión Java)

4. **Verificar que funciona**
   - El servidor corre en: `http://localhost:8080`
   - Verifica: `http://localhost:8080/api/products`

## Endpoints API

### Autenticación

**POST** `/api/auth/register`
```json
{
  "username": "usuario123",
  "password": "pass1234",
  "confirmPassword": "pass1234"
}
```

**POST** `/api/auth/login`
```json
{
  "username": "usuario123",
  "password": "pass1234"
}
```

### Productos (Catálogo)

**GET** `/api/products`
- Retorna todas las cartas disponibles

### Carrito

**GET** `/api/cart/{userId}`
- Obtener items del carrito

**POST** `/api/cart/{userId}/add`
```json
{
  "productId": 1,
  "quantity": 1
}
```

**PUT** `/api/cart/{userId}/update/{cartItemId}`
```json
{
  "quantity": 3
}
```

**DELETE** `/api/cart/{userId}/remove/{cartItemId}`
- Eliminar item del carrito

**GET** `/api/cart/{userId}/total`
- Obtener total de items y precio

### Inventario y Compra

**GET** `/api/inventory/{userId}`
- Obtener inventario del usuario

**POST** `/api/inventory/{userId}/checkout`
- Realizar compra (vacía carrito, resta dinero, agrega a inventario)

## Base de Datos

El proyecto crea automáticamente las siguientes tablas:

- `users` - Usuarios registrados
- `products` - Catálogo de cartas
- `cart_items` - Items en el carrito
- `inventory_items` - Inventario de cada usuario

## Probar con Postman

1. Importar las peticiones o crearlas manualmente
2. Primero registrar un usuario
3. Hacer login (guardar el `userId` de la respuesta)
4. Usar ese `userId` para las demás peticiones

## Conectar con el Frontend

El backend ya tiene CORS configurado para:
- `http://localhost:5173` (Vite default)
- `http://localhost:5174`
- `http://localhost:3000` (React default)

Solo necesitas actualizar el frontend para hacer peticiones HTTP a `http://localhost:8080/api/*`

## Notas

- **No tiene seguridad implementada** (como solicitaste)
- Las contraseñas se guardan en texto plano
- Es solo para propósitos educativos
- Los productos se cargan automáticamente al iniciar
