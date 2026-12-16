# Cómo funciona la API de MotorTeck, sus pruebas y cómo documentarla con Swagger

> *Una guía sencilla y directa para entender qué hace nuestra API, ver cómo se ha probado con datos reales y descubrir cómo añadirle una página visual con Swagger sin complicaciones.*

Cuando creamos una aplicación como **MotorTeck**, necesitamos una forma de que la parte visual (lo que ve el usuario) hable con la base de datos (donde se guarda toda la información del taller). Ese puente intermedio es nuestra **API**.

El problema es que, si no dejamos explicado qué hace cada parte, cualquiera que llegue nuevo al proyecto tiene que ponerse a leer el código archivo por archivo. Para evitar eso, existe **Swagger**: una herramienta muy práctica que convierte pequeñas notas dentro del código en una página web bonita donde puedes ver todas las opciones de la API y probarlas con un clic.

---

## 1. ¿Qué hace la API de MotorTeck?

Nuestra API está hecha con **Express** (una herramienta muy popular para crear servidores) y organiza la información del taller en **4 bloques principales**:

| Bloque | Direcciones | ¿Para qué sirve? |
| :--- | :--- | :--- |
| **Servicios** | `GET` y `POST /api/services` | Ver la lista de servicios del taller y añadir servicios nuevos (nombre, descripción, precio y duración). |
| **Productos** | `GET` y `POST /api/products` | Consultar el catálogo de productos y guardar productos nuevos con su precio, stock, marca y categoría. |
| **Usuarios** | `GET` y `POST /api/users` | Listar los usuarios registrados y dar de alta usuarios nuevos (nombre, correo, teléfono, tipo...). |
| **Vehículos** | `GET` y `POST /api/vehicles` | Ver los vehículos registrados y asociar un coche nuevo (matrícula, marca, modelo, año, kilometraje) a un usuario. |

---

## 2. Pruebas de integración: comprobando que todo funciona

Antes de seguir creciendo, se ha probado que cada bloque de la API guarda bien los datos en la base de datos y los devuelve correctamente al consultarlos. En todos los casos el flujo es el mismo:

1. **Se ejecuta una prueba** que envía un dato nuevo (`POST`) y luego pide la lista (`GET`).
2. **Se comprueba la base de datos** para ver que el registro ha quedado guardado.
3. **Se abre la dirección en el navegador** para confirmar que la API responde con la información correcta.

### Servicios

Prueba de creación y consulta de servicios (por ejemplo, *"Cambio de aceite y filtro"*):

![Código de prueba para servicios](img/servicios-1-codigo.png)

Comprobación en la tabla `services` de la base de datos:

![Tabla services en la base de datos](img/servicios-2-bd.png)

Respuesta visible directamente en el navegador (`localhost:3000/api/services`):

![Respuesta en navegador de /api/services](img/servicios-3-navegador.png)

---

### Productos

Prueba de creación y consulta de productos (por ejemplo, *"Filtro de aceite Bosch"*):

![Código de prueba para productos](img/productos-1-codigo.png)

Comprobación en la tabla `products` de la base de datos:

![Tabla products en la base de datos](img/productos-2-bd.png)

Respuesta visible en el navegador (`localhost:3000/api/products`):

![Respuesta en navegador de /api/products](img/productos-3-navegador.png)

---

### Usuarios

Prueba de creación y consulta de usuarios (por ejemplo, *"Carlos Taller"*):

![Código de prueba para usuarios](img/usuarios-1-codigo.png)

Comprobación en la tabla `users` de la base de datos:

![Tabla users en la base de datos](img/usuarios-2-bd.png)

Respuesta visible en el navegador (`localhost:3000/api/users`):

![Respuesta en navegador de /api/users](img/usuarios-3-navegador.png)

---

### Vehículos

Prueba de creación y consulta de vehículos asociados a un usuario (por ejemplo, un *Honda Prelude* de 1990):

![Código de prueba para vehículos](img/vehiculos-1-codigo.png)

Comprobación en la tabla `vehicles` de la base de datos:

![Tabla vehicles en la base de datos](img/vehiculos-2-bd.png)

Respuesta visible en el navegador (`localhost:3000/api/vehicles`):

![Respuesta en navegador de /api/vehicles](img/vehiculos-3-navegador.png)

---

## 3. ¿Por qué añadir documentación con Swagger?

Imagina que vas a un restaurante y no hay carta: tendrías que entrar a la cocina a preguntar qué hay. **Swagger** es justo esa **carta visual** para nuestra API. Con ella conseguimos:

* Ver de un vistazo qué direcciones existen y qué datos pide cada una.
* Probar la API directamente desde el navegador, sin tener que escribir scripts ni usar programas externos.
* Evitar confusiones entre compañeros cuando alguien conecta la web o la app móvil con el servidor.

---

## 4. Cómo se añade Swagger en 4 pasos sencillos

Si quieres añadir esta documentación visual al proyecto **MotorTeck**, el proceso es muy corto y sigue siempre la misma receta:

### Paso 1: Instalar las dos herramientas necesarias
Solo hace falta añadir dos paquetes al proyecto: uno que lee las notas que escribimos en el código (`swagger-jsdoc`) y otro que dibuja la página web interactiva (`swagger-ui-express`).

```bash
npm install swagger-jsdoc swagger-ui-express
```

### Paso 2: Preparar la portada de la documentación
En el archivo principal del servidor (`server.js`) se añade una pequeña ficha con el título de la API, la versión y una breve descripción, además de indicarle dónde debe buscar nuestras notas:

```javascript
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API MotorTeck',
      version: '1.0.0',
      description: 'Documentación sencilla de servicios, productos, usuarios y vehículos'
    }
  },
  apis: ['./server.js']
};
```

### Paso 3: Escribir pequeñas notas encima de cada ruta
Justo encima de cada dirección (por ejemplo, `/api/services`), se escribe un comentario explicando qué hace. Swagger lo lee automáticamente y lo convierte en un apartado visual:

```javascript
/**
 * @swagger
 * /api/services:
 *   get:
 *     summary: Muestra la lista de todos los servicios
 *     responses:
 *       200:
 *         description: Lista obtenida correctamente
 */
```

### Paso 4: Activar la página web de la documentación
Por último, se crea una dirección nueva (normalmente `/api-docs`) para poder ver todo desde el navegador:

```javascript
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
```

A partir de ese momento, al arrancar el servidor y entrar en `http://localhost:3000/api-docs`, aparecerá la página interactiva lista para consultar y probar.

---

## 5. En resumen

La API de **MotorTeck** ya funciona y está probada con **servicios, productos, usuarios y vehículos**. Añadir Swagger no cambia cómo funciona el servidor por dentro, pero sí hace que cualquiera pueda entenderlo y probarlo en segundos, sin complicaciones.
