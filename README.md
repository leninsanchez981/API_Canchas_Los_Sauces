
# API Canchas Los Sauces

API REST desarrollada con NestJS y TypeScript para gestionar canchas deportivas y sus reservas en el complejo deportivo Canchas Los Sauces.

## 1. Objetivo

Desarrollar un servicio backend que permita consultar canchas deportivas, filtrar por deporte, registrar reservas, consultar reservas existentes, modificar horarios y cancelar reservas.

## 2. Tecnologías utilizadas

- Node.js
- NestJS
- TypeScript
- Vitest
- Postman

## 3. Características

- Listar todas las canchas disponibles.
- Filtrar canchas por deporte.
- Consultar una cancha por su identificador.
- Consultar reservas por cancha y fecha.
- Registrar nuevas reservas.
- Consultar una reserva por su identificador.
- Cambiar la hora de inicio de una reserva.
- Cancelar reservas.
- Validar datos y evitar horarios ocupados.

**Almacenamiento:** los datos se mantienen en arreglos en memoria. No se utiliza una base de datos. Al reiniciar el servidor, los datos vuelven a sus valores iniciales.

## 4. Requisitos

- Node.js y npm instalados.
- Git (opcional, para clonar el repositorio).

## 5. Instalación y ejecución

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta:

```bash
cd API_Canchas_Los_Sauces
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor en modo desarrollo:

```bash
npm run start:dev
```

La API estará disponible en:

```text
http://localhost:3000
```

## 6. Datos iniciales

Al iniciar la aplicación se cargan las siguientes canchas:

| ID | Nombre | Deporte | Precio por hora |
|---|---|---|---:|
| 1 | Cancha sintética 1 | Fútbol | $25 |
| 2 | Cancha sintética 2 | Fútbol | $25 |
| 3 | Coliseo | Vóley | $15 |

También existe una reserva inicial:

| ID | Cancha | Cliente | Fecha | Horario |
|---|---|---|---|---|
| 1 | 1 | Liga barrial Sauces | 2026-11-28 | 18:00 a 20:00 |

## 7. Tabla de diseño de endpoints

| N.º | Operación | Método y ruta | Código exitoso |
|---|---|---|---|
| 1 | Listar canchas de fútbol | GET /canchas?deporte=futbol | 200 OK |
| 2 | Consultar cancha 2 | GET /canchas/2 | 200 OK |
| 3 | Consultar reservas de cancha 1 en una fecha | GET /canchas/1/reservas?fecha=2026-11-28 | 200 OK |
| 4 | Registrar una reserva | POST /canchas/1/reservas | 201 Created |
| 5 | Consultar una reserva | GET /reservas/:id | 200 OK |
| 6 | Cambiar la hora de inicio | PATCH /reservas/:id | 200 OK |
| 7 | Cancelar una reserva | DELETE /reservas/:id | 204 No Content |

## 8. Parámetros y cuerpos de las peticiones

### Filtrar canchas

```http
GET /canchas?deporte=futbol
```

El parámetro `deporte` permite filtrar las canchas por fútbol, vóley o básquet.

### Consultar reservas por fecha

```http
GET /canchas/1/reservas?fecha=2026-11-28
```

El parámetro `fecha` permite consultar las reservas de una cancha en una fecha específica.

### Registrar una reserva

```http
POST /canchas/1/reservas
Content-Type: application/json
```

Cuerpo JSON:

```json
{
  "cliente": "Pedro Sarango",
  "fecha": "2026-11-28",
  "horaInicio": 20,
  "duracion": 1
}
```

La respuesta exitosa utiliza el código `201 Created` y la cabecera `Location` para indicar la ubicación de la reserva creada.

### Cambiar la hora de inicio

```http
PATCH /reservas/2
Content-Type: application/json
```

Cuerpo JSON:

```json
{
  "horaInicio": 21
}
```

### Cancelar una reserva

```http
DELETE /reservas/2
```

La respuesta exitosa es `204 No Content`, sin cuerpo de respuesta.

## 9. Códigos de respuesta HTTP

| Código | Descripción |
|---|---|
| 200 | Solicitud procesada correctamente. |
| 201 | Reserva creada correctamente. |
| 204 | Reserva cancelada correctamente, sin contenido. |
| 400 | Solicitud incorrecta, por ejemplo, un identificador no numérico. |
| 404 | Cancha o reserva no encontrada. |
| 409 | Conflicto porque el horario solicitado ya está ocupado. |

## 10. Validaciones

La API realiza las siguientes validaciones:

- Los identificadores deben ser numéricos.
- La cancha solicitada debe existir.
- El nombre del cliente no puede estar vacío.
- La fecha debe tener el formato AAAA-MM-DD.
- La hora de inicio debe ser un número entero válido.
- La duración debe ser un número entero positivo.
- La reserva no puede superar las 24:00.
- No se permiten reservas que se superpongan en la misma cancha y fecha.

## 11. Pruebas

Las operaciones de la API se comprueban mediante Postman.

También se ejecutan pruebas automatizadas con Vitest:

```bash
npm test
```

Para comprobar la compilación del proyecto:

```bash
npm run build
```

## 12. Estructura del proyecto

```text
API_Canchas_Los_Sauces/
├── src/
│   ├── canchas/
│   │   ├── canchas.controller.ts
│   │   ├── canchas.module.ts
│   │   └── canchas.service.ts
│   ├── reservas/
│   │   ├── reservas.controller.ts
│   │   ├── reservas.module.ts
│   │   └── reservas.service.ts
│   ├── interfaces/
│   │   ├── cancha.interface.ts
│   │   └── reserva.interface.ts
│   ├── app.module.ts
│   └── main.ts
├── test/
├── package.json
├── package-lock.json
└── README.md
```

## 13. Autor

Proyecto académico desarrollado para la asignatura Aplicaciones Servidor.
