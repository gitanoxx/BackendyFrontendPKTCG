# 🎮 Instrucciones de Configuración - PokeMart TCG

## 📋 Prerrequisitos

1. **XAMPP** instalado y corriendo
2. **MySQL Workbench** instalado
3. **Java JDK 17 o superior** instalado
4. **Maven** instalado
5. **Node.js** instalado (para el frontend)

---

## 🗄️ Configuración de la Base de Datos

### Paso 1: Iniciar XAMPP
1. Abre XAMPP Control Panel
2. Inicia **Apache** y **MySQL**

### Paso 2: Crear la Base de Datos
1. Abre **MySQL Workbench**
2. Conéctate a `localhost:3306` (usuario: `root`, sin contraseña por defecto)
3. Ejecuta el siguiente script SQL:

```sql
CREATE DATABASE IF NOT EXISTS pokemartdb;
USE pokemartdb;

-- La base de datos se creará automáticamente con las tablas
-- cuando ejecutes el backend por primera vez (Spring Boot lo hace automáticamente)
```

**O** puedes usar el script completo que está en el backend: `BackendPokeMartTCG/database_init.sql`

---

## ⚙️ Configuración del Backend

### Paso 1: Verificar configuración
1. Ve a la carpeta `BackendPokeMartTCG`
2. Abre el archivo `src/main/resources/application.properties`
3. Verifica que la configuración sea:

```properties
spring.application.name=BackendPokeMartTCG

# MySQL Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/pokemartdb?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# Server Configuration
server.port=8080

# CORS Configuration
spring.web.cors.allowed-origins=http://localhost:5173
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allowed-headers=*
```

### Paso 2: Ejecutar el Backend
Opción A - Con Maven desde la terminal:
```bash
cd BackendPokeMartTCG
mvn clean install
mvn spring-boot:run
```

Opción B - Con IDE (IntelliJ IDEA o Eclipse):
1. Abre el proyecto `BackendPokeMartTCG`
2. Ejecuta `BackendPokeMartTCGApplication.java`

El backend estará corriendo en: `http://localhost:8080`

---

## 🎨 Configuración del Frontend

### Paso 1: Instalar dependencias
```bash
cd PokeMartTCG
npm install
```

### Paso 2: Verificar configuración de la API
El archivo `src/config/api.js` ya está configurado para conectarse a `http://localhost:8080/api`

### Paso 3: Ejecutar el Frontend
```bash
npm run dev
```

El frontend estará corriendo en: `http://localhost:5173`

---

## 🧪 Probar con Postman

### Importar la colección
1. Abre Postman
2. Importa el archivo `BackendPokeMartTCG/postman_examples.md`

### Endpoints disponibles:

#### 1. Registro de Usuario
```
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "1234"
}
```

#### 2. Login de Usuario
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "username": "testuser",
  "password": "1234"
}
```

#### 3. Obtener Productos
```
GET http://localhost:8080/api/catalog/products
```

#### 4. Ver Carrito
```
GET http://localhost:8080/api/cart/{userId}
```

#### 5. Agregar al Carrito
```
POST http://localhost:8080/api/cart/{userId}/add
Content-Type: application/json

{
  "productId": 1,
  "quantity": 2
}
```

#### 6. Realizar Compra
```
POST http://localhost:8080/api/cart/{userId}/checkout
```

#### 7. Ver Inventario
```
GET http://localhost:8080/api/inventory/{userId}
```

---

## ✅ Verificar que todo funciona

### 1. Backend
Abre: `http://localhost:8080/api/catalog/products`
Deberías ver un JSON con la lista de productos

### 2. Frontend
Abre: `http://localhost:5173`
Deberías ver la página principal de PokeMart TCG

### 3. Base de Datos
En MySQL Workbench ejecuta:
```sql
USE pokemartdb;
SHOW TABLES;
```
Deberías ver las tablas: `users`, `products`, `cart_items`, `inventory_items`

---

## 🐛 Solución de Problemas

### Error: "Access denied for user 'root'"
- Verifica que MySQL esté corriendo en XAMPP
- Verifica la contraseña en `application.properties`

### Error: "Port 8080 already in use"
- Detén cualquier otra aplicación usando el puerto 8080
- O cambia el puerto en `application.properties`: `server.port=8081`

### Error: "CORS policy"
- Verifica que el frontend esté corriendo en `http://localhost:5173`
- Verifica la configuración CORS en `application.properties`

### Error: "Cannot connect to backend"
- Verifica que el backend esté corriendo
- Verifica que la URL en `src/config/api.js` sea correcta

---

## 📝 Flujo de Trabajo

1. **Iniciar XAMPP** (MySQL)
2. **Iniciar Backend** (`mvn spring-boot:run`)
3. **Iniciar Frontend** (`npm run dev`)
4. **Probar la aplicación**:
   - Registrarte como usuario nuevo
   - Hacer login
   - Ver el catálogo de cartas
   - Agregar cartas al carrito
   - Realizar compra
   - Ver inventario

---

## 🎯 Datos de Prueba

Los productos se insertan automáticamente al iniciar el backend por primera vez.

### Usuario de prueba:
- **Username**: `testuser`
- **Password**: `1234`
- **Dinero inicial**: ₽30000

---

## 📞 Soporte

Si tienes problemas, verifica:
1. ✅ XAMPP está corriendo (MySQL)
2. ✅ Backend está corriendo en puerto 8080
3. ✅ Frontend está corriendo en puerto 5173
4. ✅ Base de datos `pokemartdb` existe
5. ✅ No hay errores en la consola del navegador

---

¡Listo! 🎉 Tu aplicación PokeMart TCG está conectada al backend.
