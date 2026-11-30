# MotorTeck-2DAW — Avance del backend y base de datos

## Entorno y estructura del proyecto
* Proyecto ubicado en `MotorTeck-2DAW` (`C:\Users\jrica\Desktop\DAW2-Proyecto\MotorTeck-2DAW`), trabajando con Node.js (CommonJS) y Express en el puerto `3000`.
* Conexión configurada mediante `db.js` (pool de `mysql2/promise`) y variables de entorno en `.env` contra la base de datos MySQL `motorteck` en XAMPP.
* Pruebas ejecutadas desde código con `pruebas.js` usando `fetch` contra `http://localhost:3000/api` (ejecutado con `node pruebas.js` desde una terminal en la carpeta del proyecto, manteniendo `node server.js` activo en otra terminal y reiniciándolo con `Ctrl + C` + `node server.js` tras cambios en el servidor).

## Avances realizados
* **Limpieza y pruebas en `services`:** Eliminé datos de prueba previos en `services` y validé operaciones `POST` y `GET` en `/api/services` desde `pruebas.js`.
* **Preparación para `products`:** Revisé la estructura de `products` (`id`, `name`, `description`, `price`, `stock`, `image_url`, `brand_id`, `category_id`) y comprobé que `brand_id` y `category_id` son claves foráneas obligatorias (`NOT NULL`) hacia `brands` y `categories`.
* **Orden de poblado en las 13 tablas de `motorteck`:** Identifiqué que primero hay que cargar datos en las tablas base/independientes (como `brands`, `categories`, `user_types` o `services`) antes de insertar en tablas dependientes que exijan claves foráneas no nulas (como `products`, `users`, `vehicles`, `appointments`, `orders`, `order_items`, `service_reports` o `service_report_items`).

## Próximos pasos
* Insertar al menos un registro base en `brands` y otro en `categories`.
* Añadir las rutas `GET` y `POST` de `/api/products` en `server.js` y probar la inserción y consulta desde `pruebas.js`.
* Continuar probando el resto de tablas de `motorteck` siguiendo el orden de sus dependencias.
