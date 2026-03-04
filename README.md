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

### Desarrollo

```bash
npm run dev
# o
pnpm dev
```

### Build

```bash
npm run build
# o
pnpm build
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
