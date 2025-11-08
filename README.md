# 🖨️ PrintConnect

![PrintConnect Banner](img/logo-large-svg.svg)

**PrintConnect** es una aplicación web inteligente para la gestión y administración de impresiones. Permite a los usuarios controlar, programar y optimizar todas sus tareas de impresión desde una interfaz moderna y fácil de usar.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.2-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Demo](#-demo)
- [Tecnologías](#-tecnologías)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Funcionalidades](#-funcionalidades)
- [Arquitectura](#-arquitectura)
- [Capturas de Pantalla](#-capturas-de-pantalla)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)
- [Autores](#-autores)

---

## ✨ Características

- 🔐 **Sistema de Autenticación Completo**
  - Registro de usuarios con validación
  - Inicio de sesión seguro
  - Gestión de sesiones con expiración (24 horas)
  - Cierre de sesión

- 👤 **Gestión de Perfil**
  - Vista de perfil de usuario
  - Edición de nombre
  - Cambio de contraseña
  - Eliminación de cuenta
  - Avatar con iniciales automáticas

- 🎨 **Interfaz Moderna**
  - Dark Mode / Light Mode
  - Diseño responsive (móvil, tablet, desktop)
  - Animaciones suaves
  - Loading screen personalizado
  - Sistema de notificaciones toast

- 📱 **Páginas Funcionales**
  - Página principal
  - Acerca de nosotros
  - Contacto
  - Descargas (protegida)
  - Perfil de usuario
  - Panel de administración

- 💾 **Persistencia Local**
  - Almacenamiento en localStorage
  - Backup y restauración de datos
  - Validación de integridad
  - Limpieza automática de datos corruptos

- 🔔 **Notificaciones Dinámicas**
  - Mensajes de éxito, error, advertencia e información
  - Auto-cierre configurable
  - Barra de progreso visual

---

## 🎮 Demo

**URL de Demostración:** [https://tu-usuario.github.io/PrintConnect](https://tu-usuario.github.io/PrintConnect)

### Credenciales de Prueba
```
Email: demo@printconnect.com
Contraseña: demo123
```

---

## 🛠️ Tecnologías

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con variables CSS
- **JavaScript ES6+** - Lógica de aplicación
- **Bootstrap 5.3.2** - Framework de diseño responsive
- **Font Awesome 6.4.0** - Iconos

### Arquitectura
- **Programación Orientada a Objetos (POO)**
- **Patrón Repository** - Para gestión de datos
- **Patrón Service** - Para lógica de negocio
- **Separación de capas** - Models, Services, UI

---

## 📂 Estructura del Proyecto

```
PrintConnect-main/
│
├── css/
│   └── styles.css              # Estilos principales + Dark Mode
│
├── img/                        # Imágenes y logos
│   ├── logo-svg.svg
│   └── logo-large-svg.svg
│
├── js/
│   ├── models/                 # Modelos de datos
│   │   ├── User.js            # Clase Usuario
│   │   └── UserRepository.js  # Repositorio de usuarios
│   │
│   └── services/              # Servicios de la aplicación
│       ├── AuthService.js     # Autenticación
│       ├── UIService.js       # Interfaz de usuario
│       ├── StorageUtils.js    # Utilidades de almacenamiento
│       ├── ThemeManager.js    # Gestor de tema (Dark/Light)
│       ├── ProfileService.js  # Gestión de perfil
│       └── main.js            # Archivo principal
│
├── index.html                 # Página principal
├── acerca.html                # Acerca de nosotros
├── contacto.html              # Contacto
├── descargas.html             # Descargas (protegida)
├── perfil.html                # Perfil de usuario (protegida)
├── login.html                 # Inicio de sesión
├── registro.html              # Registro
├── admin.html                 # Panel de administración
│
└── README.md                  # Este archivo
```

---

## 🚀 Instalación

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (VS Code recomendado)
- Live Server o servidor local (opcional)

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/PrintConnect.git
cd PrintConnect
```

2. **Abrir con Live Server (Recomendado)**
   - Si usas VS Code, instala la extensión "Live Server"
   - Click derecho en `index.html` → "Open with Live Server"

3. **O abrir directamente en el navegador**
```bash
# En la carpeta del proyecto
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

**Nota:** Para funcionalidad completa, se recomienda usar un servidor local (Live Server, http-server, etc.) en lugar de abrir los archivos directamente con `file://`.

---

## 💻 Uso

### Registro de Usuario

1. Ir a la página principal
2. Click en "Registrarse"
3. Completar el formulario:
   - Nombre completo
   - Email
   - Contraseña (mínimo 6 caracteres)
   - Confirmar contraseña
4. Aceptar términos y condiciones
5. Click en "Crear Cuenta"

### Inicio de Sesión

1. Click en "Iniciar Sesión"
2. Ingresar email y contraseña
3. (Opcional) Marcar "Recordarme"
4. Click en "Iniciar Sesión"

### Gestión de Perfil

1. Una vez logueado, click en tu avatar (esquina superior derecha)
2. Seleccionar "Mi Perfil"
3. Opciones disponibles:
   - **Editar Nombre**: Cambiar tu nombre de usuario
   - **Cambiar Contraseña**: Actualizar tu contraseña
   - **Eliminar Cuenta**: Borrar permanentemente tu cuenta

### Dark Mode

- Click en el toggle de tema (esquina superior derecha)
- El tema se guarda automáticamente en localStorage

---

## 🎯 Funcionalidades

### Sistema de Autenticación

```javascript
// Registro
authService.register(name, email, password, passwordConfirm);

// Login
authService.login(email, password);

// Logout
authService.logout();

// Verificar sesión
authService.isLoggedIn();

// Obtener usuario actual
authService.getCurrentUser();
```

### Gestión de Perfil

```javascript
// Obtener datos del perfil
profileService.getProfileData();

// Actualizar nombre
profileService.updateName(newName);

// Eliminar cuenta
profileService.deleteAccount();
```

### Almacenamiento

```javascript
// Crear backup
StorageUtils.downloadBackup();

// Validar integridad
StorageUtils.validateStorageIntegrity();

// Limpiar datos corruptos
StorageUtils.cleanupStorage();
```

### Notificaciones

```javascript
// Mostrar notificación
uiService.showNotification(message, type, duration);

// Tipos: 'success', 'error', 'warning', 'info'
```

---

## 🏗️ Arquitectura

### Patrón de Capas

```
┌─────────────────────────────────────┐
│         UI Layer (HTML/CSS)         │
│  - Páginas HTML                     │
│  - Estilos CSS                      │
│  - Componentes visuales             │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│       Service Layer (JS)            │
│  - UIService                        │
│  - AuthService                      │
│  - ProfileService                   │
│  - ThemeManager                     │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│      Repository Layer (JS)          │
│  - UserRepository                   │
│  - StorageUtils                     │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│     Data Layer (localStorage)       │
│  - printconnect_users               │
│  - printconnect_current_user        │
│  - printconnect_session             │
└─────────────────────────────────────┘
```

### Clases Principales

#### User.js
```javascript
class User {
    constructor(name, email, password)
    validate()
    checkPassword(password)
    toJSON()
    static fromJSON(json)
}
```

#### UserRepository.js
```javascript
class UserRepository {
    loadUsers()
    saveUsers()
    addUser(user)
    findByEmail(email)
    updateUser(email, data)
    deleteUser(email)
}
```

#### AuthService.js
```javascript
class AuthService {
    register(name, email, password, passwordConfirm)
    login(email, password)
    logout()
    isLoggedIn()
    getCurrentUser()
    changePassword(current, new, confirm)
}
```

#### ProfileService.js
```javascript
class ProfileService {
    getProfileData()
    updateName(newName)
    deleteAccount()
    getInitials(name)
}




