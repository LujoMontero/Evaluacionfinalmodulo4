# 👤 Administrador de Usuarios — Evaluación Final Módulo 4

Aplicación web que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) mediante `XMLHttpRequest` y administra la información de usuarios a través de una clase JavaScript.

Desarrollado como **Evaluación Final del Módulo 4 — Programación Avanzada en JavaScript** del curso Full Stack JavaScript (SENCE).

---

## 🎯 Objetivos de la aplicación

- Consumir una API REST externa usando `XMLHttpRequest` (XHR)
- Aplicar **Programación Orientada a Objetos** mediante una clase `AdministradorUsuarios`
- Almacenar los datos obtenidos dentro de la clase para evitar llamadas innecesarias al servidor
- Exponer métodos que manipulan y presentan la información de distintas formas
- Renderizar los resultados de forma dinámica en el DOM

---

## ⚙️ Métodos implementados

| # | Método | Descripción |
|---|--------|-------------|
| 01 | `listarNombres()` | Lista los nombres de todos los usuarios |
| 02 | `buscarInfoBasica()` | Busca por nombre y muestra `username` y `email` |
| 03 | `buscarDireccion()` | Busca por nombre y muestra la dirección completa (incluye `geo`) |
| 04 | `buscarInfoAvanzada()` | Busca por nombre y muestra `phone`, `website` y `company` (todos los campos) |
| 05 | `listarCompanias()` | Lista todas las compañías con su `catchPhrase` |
| 06 | `listarNombresOrdenados()` | Lista todos los nombres ordenados alfabéticamente |

---

## 🗂️ Estructura del proyecto

```
eval-modulo4/
├── index.html   # Estructura HTML y botones
├── style.css    # Estilos (diseño tipo dashboard)
├── app.js       # Clase AdministradorUsuarios + lógica
```

---

## 🚀 Cómo ejecutar

1. Clona el repositorio:
2. Abre `index.html` directamente en el navegador (no requiere servidor).
3. La aplicación hace la petición XHR automáticamente al cargar.

---

## 🛠️ Tecnologías utilizadas

- **HTML5** — estructura semántica
- **CSS3** — diseño responsivo con variables CSS
- **JavaScript (ES6+)** — Clase, XHR, DOM, arrow functions, spread operator
- **JSONPlaceholder API** — `https://jsonplaceholder.typicode.com/users`

---

## 👤 Autor

**Lujomar Montero**  

GitHub: [@LujoMontero](https://github.com/LujoMontero)
