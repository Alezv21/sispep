# 🧠 SISPEP  
Sistema de Información para el Proceso de Seguimiento y Evolución del Paciente en Psicología

Aplicación de escritorio desarrollada con Tauri + React + TypeScript + SQLite.

---

# 🚀 Tecnologías utilizadas

- ⚛️ React
- 🔷 TypeScript
- 🦀 Tauri
- 🎨 TailwindCSS
- 🗄️ SQLite
- 🔌 Tauri Plugin SQL
- 🌐 React Router DOM
- 🎯 Lucide React

---

# 📥 Clonar proyecto

```bash
git clone URL_DEL_REPOSITORIO
cd tauri-app
```

---

# 📦 Requisitos previos

## 🟢 Instalar Node.js

Descargar:

https://nodejs.org/

Verificar:

```bash
node -v
npm -v
```

---

## 🦀 Instalar Rust + Cargo

Descargar:

https://rustup.rs/

Verificar:

```bash
rustc --version
cargo --version
```

---

## 🛠️ Instalar Visual Studio Build Tools (Windows)

Descargar:

https://visualstudio.microsoft.com/visual-cpp-build-tools/

Durante instalación marcar:

```txt
Desktop Development with C++
```

---

# 📦 Instalar dependencias

Desde la raíz:

```bash
npm install
```

---

# ▶️ Ejecutar proyecto

Desde la raíz:

```bash
npm run tauri dev
```

Esto abrirá la aplicación de escritorio.

---

# 🏗️ Generar build

```bash
npm run tauri build
```

Los ejecutables aparecerán en:

```txt
src-tauri/target/release/
```

o:

```txt
src-tauri/target/release/bundle/
```

---

# 🔐 Configuración SQL

Verificar:

```txt
src-tauri/capabilities/default.json
```

Debe contener:

```json
{
  "$schema": "../gen/schemas/desktop-schema.json",
  "identifier": "default",
  "windows": ["main"],
  "permissions": [
    "core:default",
    "opener:default",
    "sql:default",
    "sql:allow-load",
    "sql:allow-execute",
    "sql:allow-select"
  ]
}
```

---

# 🦀 Verificar plugin SQL

Verificar:

```txt
src-tauri/src/lib.rs
```

Debe existir:

```rust
.plugin(tauri_plugin_sql::Builder::default().build())
```

---

# 📁 Estructura del proyecto

```txt
📦 tauri-app
┣ 📂 src
┃ ┣ 📂 components
┃ ┃ ┗ 📄 Layout.tsx
┃ ┣ 📂 pages
┃ ┃ ┣ 📄 DashboardPage.tsx
┃ ┃ ┣ 📄 PacientesPage.tsx
┃ ┃ ┣ 📄 SesionesPacientePage.tsx
┃ ┃ ┣ 📄 SesionesPage.tsx
┃ ┃ ┣ 📄 TestsPage.tsx
┃ ┃ ┗ 📄 ReportesPage.tsx
┃ ┣ 📂 services
┃ ┃ ┗ 📄 database.ts
┃ ┣ 📂 types
┃ ┃ ┣ 📄 paciente.ts
┃ ┃ ┗ 📄 sesion.ts
┃ ┣ 📄 App.tsx
┃ ┣ 📄 main.tsx
┃ ┗ 📄 index.css
┃
┣ 📂 src-tauri
┃ ┣ 📂 capabilities
┃ ┃ ┗ 📄 default.json
┃ ┣ 📂 src
┃ ┃ ┗ 📄 lib.rs
┃ ┣ 📄 Cargo.toml
┃ ┗ 📄 tauri.conf.json
┃
┣ 📄 package.json
┣ 📄 vite.config.ts
┗ 📄 README.md
```

---

# ✅ Funcionalidades actuales

### 📊 Dashboard

- Total pacientes
- Total sesiones
- Última sesión

### 👥 Pacientes

- Crear
- Editar
- Eliminar
- Buscar
- Historial de sesiones

### 🧠 Sesiones

- Crear
- Editar
- Eliminar
- Historial terapéutico

### 💾 Persistencia

- SQLite local
- Persistencia completa
