# 🏪 Sistema POS Abarrotes

Sistema de punto de venta completo para tiendas de abarrotes en México.

## 🚀 Inicio Rápido

### Instalación

```bash
cd pos-abarrotes
npm install
# o
pnpm install
```

### Configuración de Variables de Entorno

El proyecto usa diferentes archivos `.env` para diferentes ambientes:

- **`.env`** - Ambiente de desarrollo local (usado por `npm run serve` o `npm run dev`)
- **`.env.local`** - Overrides locales (tiene precedencia sobre `.env`)
- **`.env.qa`** - Ambiente QA
- **`.env.production`** - Ambiente de producción

Cada archivo debe contener:
```
VITE_API_BASE=<api_url>
VITE_APP_VERSION=<version>
```

Ejemplo `.env` para desarrollo local:
```
VITE_API_BASE=http://localhost:5000
VITE_APP_VERSION=v1.0.0
```

### Desarrollo

```bash
npm run dev
# o
npm run serve
# o
pnpm dev
```

Esto iniciará el servidor de desarrollo en `http://localhost:5173`.

**Nota:** El servidor de desarrollo siempre usa archivos locales (`.env` y `.env.local`) independientemente del modo.

### Build para Producción

El proceso de build requiere especificar un ambiente. Debes proporcionar el ambiente como argumento.

#### Build para QA

```bash
npm run build qa
```

Este comando:
- Carga variables de entorno desde `.env.qa`
- Construye la aplicación para el ambiente QA
- Usa la URL base de API configurada en `.env.qa`
- Genera archivos en la carpeta `dist/`

#### Build para Producción

```bash
npm run build production
```

Este comando:
- Carga variables de entorno desde `.env.production`
- Construye la aplicación para producción
- Usa la URL base de API configurada en `.env.production`
- Genera archivos en la carpeta `dist/`

**Ambientes válidos:**
- `qa` - Para builds de QA
- `production` - Para builds de producción

**Nota:** Si `npm run build production` no funciona en tu versión de npm, puedes usar el separador `--`:
```bash
npm run build -- production
npm run build -- qa
```

## 📋 Características

- ✅ **Punto de Venta (POS)**: Venta rápida con múltiples métodos de pago
- ✅ **Inventario**: Gestión completa de productos y stock
- ✅ **Clientes**: Gestión de clientes con sistema de crédito (fiado) y puntos
- ✅ **Reportes**: Análisis de ventas, productos más vendidos, formas de pago
- ✅ **Usuarios y Sucursales**: Gestión multi-sucursal con roles
- ✅ **Configuración**: Personalización del sistema

## 🔐 Credenciales de Prueba

- **Admin**: `admin` / `admin123` (acceso completo)
- **Cajero**: `pedro.s` / `pedro123` (solo POS y clientes)
- **Supervisor**: `laura.m` / `laura123` (POS, inventario, clientes, reportes)

## 🛠️ Stack Tecnológico

- Vue 3.4+ (Composition API)
- TypeScript
- Pinia (State Management)
- Vue Router 4
- Tailwind CSS 3.4+
- Lucide Vue Next (Iconos)
- Vite 5+
- LocalStorage (Persistencia)

## 📁 Estructura del Proyecto

```
pos-abarrotes/
├── src/
│   ├── components/     # Componentes Vue
│   ├── views/         # Vistas principales
│   ├── stores/        # Stores de Pinia
│   ├── composables/   # Composables reutilizables
│   ├── utils/         # Utilidades
│   ├── types/         # Tipos TypeScript
│   └── data/          # Datos semilla
```

## 📝 Notas

- Los datos se almacenan en LocalStorage
- Al iniciar por primera vez, se cargan datos de prueba automáticamente
- El sistema está diseñado para funcionar offline

## 🎯 Funcionalidades Principales

### POS
- Búsqueda rápida de productos
- Filtrado por categorías
- Productos a granel (kg, l, etc.)
- Múltiples métodos de pago (efectivo, tarjeta, transferencia, crédito, mixto)
- Descuentos por producto y generales
- Sistema de puntos para clientes

### Inventario
- CRUD completo de productos
- Control de stock con alertas
- Ajustes de inventario
- Categorías de productos

### Clientes
- Gestión de clientes
- Sistema de crédito (fiado)
- Registro de abonos
- Sistema de puntos de lealtad

### Reportes
- Ventas por período
- Top productos
- Ventas por categoría
- Formas de pago
- Historial de ventas

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

Copyright (c) 2026 Ing. Alexis Salvador Herrera Garcia, DTM

Se concede permiso, de forma gratuita, a cualquier persona que obtenga una copia
de este software y archivos de documentación asociados, para usar, copiar, modificar,
fusionar, publicar, distribuir, sublicenciar y/o vender copias del software, y para
permitir a las personas a quienes se les proporcione el software hacer lo mismo,
sujeto a las siguientes condiciones:

El aviso de copyright anterior y este aviso de permiso se incluirán en todas
las copias o partes sustanciales del software.

EL SOFTWARE SE PROPORCIONA "TAL CUAL", SIN GARANTÍA DE NINGÚN TIPO.
