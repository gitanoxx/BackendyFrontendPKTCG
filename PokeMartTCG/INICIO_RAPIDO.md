# 🚀 Inicio Rápido - PokeMart TCG

## 1️⃣ Iniciar MySQL
```
1. Abre XAMPP Control Panel
2. Click en "Start" para MySQL
```

## 2️⃣ Crear Base de Datos
```sql
-- En MySQL Workbench (localhost:3306)
CREATE DATABASE IF NOT EXISTS pokemartdb;
```

## 3️⃣ Iniciar Backend
```bash
cd BackendPokeMartTCG
mvn spring-boot:run
```
✅ Backend corriendo en: http://localhost:8080

## 4️⃣ Iniciar Frontend
```bash
cd PokeMartTCG
npm install  # Solo la primera vez
npm run dev
```
✅ Frontend corriendo en: http://localhost:5173

## 5️⃣ Probar la App
1. Abre http://localhost:5173
2. Registra un usuario nuevo
3. ¡Disfruta comprando cartas Pokémon!

---

## 🔍 Verificar que funciona

### Backend funcionando:
Abre: http://localhost:8080/api/catalog/products
- Debes ver JSON con productos

### Frontend funcionando:
Abre: http://localhost:5173
- Debes ver la página principal

### Base de datos creada:
```sql
USE pokemartdb;
SHOW TABLES;
```
- Debes ver 4 tablas: users, products, cart_items, inventory_items

---

## 🎮 Funcionalidades

✅ Registro de usuarios
✅ Login
✅ Catálogo de cartas Pokemon
✅ Agregar al carrito
✅ Comprar cartas
✅ Ver inventario
✅ Gestión de dinero

---

## 💰 Datos Iniciales

- Dinero inicial: **₽30,000**
- Productos disponibles: **15 cartas Pokemon**
- Precios: Entre **₽120 - ₽450**

---

## 📱 Rutas de la App

- `/` - Home (Catálogo)
- `/login` - Iniciar sesión
- `/register` - Registrarse
- `/cart` - Ver carrito
- `/inventory` - Ver inventario

---

## 🛑 Detener Todo

```bash
# Backend: Ctrl+C en la terminal

# Frontend: Ctrl+C en la terminal

# XAMPP: Click en "Stop" para MySQL
```

---

¡Eso es todo! 🎉
