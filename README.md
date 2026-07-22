# Evaluación: Registro de mascotas

## Requisitos cubiertos
- Backend en Node.js + Express
- Persistencia en archivo JSON
- Endpoints:
  - GET /api/mascotas
  - GET /api/mascotas?nombre=...
  - GET /api/mascotas?rut=...
  - POST /api/mascotas
  - DELETE /api/mascotas?nombre=...
  - DELETE /api/mascotas?rut=...
- Frontend con Handlebars y Axios
- Manejo básico de errores

## Ejecutar
```bash
npm install
npm start
```

Abrir: http://localhost:3000

## Qué falta completar
A continuación se enumera lo que debe quedar terminado para dar el ejercicio por completo. El alumno puede usar esta lista como guía y verificar con `npm run test:api-json`.

1. Validaciones de entrada en `src/controllers/mascotasController.js`:
   - Comprobar que `nombre` no esté vacío ni contenga solo espacios.
   - Validar el formato del `rut` antes de aceptarlo como válido.
   - Evitar duplicados en el registro, por ejemplo igual nombre y rut con mayúsculas/minúsculas distintas.
   - Responder con mensajes claros cuando los datos no son válidos.
   - Actualmente las comprobaciones de rut inválido y duplicados fallan en los test, por lo que esas son las validaciones pendientes más importantes.
2. Manejo de errores en `server.js`:
   - Actualmente el servidor devuelve un JSON genérico en caso de fallo.
   - Falta mejorar esto para que, en peticiones desde el navegador, se muestre una página de error o un mensaje amigable.
3. Pruebas adicionales:
   - Añadir al menos una prueba para eliminar por `nombre`.
   - Añadir pruebas para respuestas de error cuando faltan datos o el `rut` es inválido.

## Cómo sabe el alumno qué falta
- Esta sección del README describe claramente las tareas pendientes.
- El alumno puede revisar los archivos señalados (`src/controllers/mascotasController.js`, `server.js`).
- También puede ejecutar el comando de comprobación:

```bash
npm run test:api-json
```

El comando `npm run test:api-json` está disponible para verificar el estado del backend, pero el resultado depende de los cambios que el alumno haga. No asume que todas las comprobaciones ya pasan; cada ejecución refleja el estado actual del código.

Si el comando devuelve algún fallo, ese es un indicador de lo que todavía falta reforzar.

## Gestión de errores
El servidor usa un manejador global de errores en `server.js` que captura cualquier excepción no controlada y devuelve un JSON con este formato esperado:

```json
{
  "error": {
    "message": "Texto descriptivo del error"
  }
}
```

En los controladores ya hay un ejemplo de formato de error más estructurado para validaciones de datos;
por ejemplo cuando faltan campos obligatorios el backend devuelve:

```json
{
  "error": {
    "message": "Nombre y rut son obligatorios",
    "field": "nombre|rut"
  }
}
```

Esto ayuda a que el alumno entienda que:
- las respuestas de error deben ser consistentes,
- el frontend puede leer `error.message` para mostrar un mensaje al usuario,
- y el campo `error.field` puede indicar qué parte de la entrada fue inválida.

El siguiente paso es usar siempre este mismo formato para todas las validaciones y para los errores generales.
