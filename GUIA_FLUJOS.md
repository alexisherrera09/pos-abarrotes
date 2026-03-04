# 🧪 Guía de Pruebas - Flujos del Sistema POS

## 🔐 Credenciales de Acceso

### ⚠️ IMPORTANTE: Sucursal Correcta

Cada usuario solo puede iniciar sesión en su sucursal asignada (excepto admin que puede usar cualquiera).

### Usuarios Disponibles:

| Usuario | Contraseña | Rol | **Sucursal para Login** | Acceso |
|---------|------------|-----|-------------------------|--------|
| `admin` | `admin123` | Administrador | **Cualquier sucursal** | ✅ Todo el sistema |
| `pedro.s` | `pedro123` | Cajero | **Sucursal Centro** ⚠️ | ✅ POS, Clientes (solo ver) |
| `laura.m` | `laura123` | Supervisor | **Sucursal Norte** ⚠️ | ✅ POS, Inventario, Clientes, Reportes |

---

## 📋 FLUJO 1: Venta Simple

**Usuario:** `pedro.s` / `pedro123`  
**Sucursal:** Sucursal Centro

### Pasos:

1. **Iniciar sesión**
   - Usuario: `pedro.s`
   - Contraseña: `pedro123`
   - Sucursal: Seleccionar "Sucursal Centro"
   - Clic en "ENTRAR"

2. **Buscar producto**
   - En el campo de búsqueda, escribir: `coca`
   - Aparecerá "Coca-Cola 600ml"
   - Clic en el producto

3. **Verificar carrito**
   - Debe aparecer en el panel derecho
   - Total: $18.00
   - Toast: "Coca-Cola agregada"

4. **Agregar otro producto**
   - Clic en categoría "Dulces y Botanas"
   - Clic en "Sabritas Original 45g"
   - Carrito debe mostrar: 2 productos, Total: $40.00

5. **Cobrar**
   - Clic en botón "COBRAR"
   - Se abre Modal de Pago

6. **Procesar pago**
   - Seleccionar método: "Efectivo" 💵
   - En "Efectivo recibido", ingresar: `50`
   - Sistema calcula cambio: $10.00
   - Clic en "✓ Completar Venta"

7. **Confirmación**
   - Modal muestra: "Folio: V-0001, Cambio: $10.00"
   - Clic en "Nueva Venta"
   - Carrito se limpia

**✅ Resultado esperado:** Venta registrada, inventario actualizado, folio generado

---

## 📋 FLUJO 2: Venta con Producto a Granel

**Usuario:** `pedro.s` / `pedro123`  
**Sucursal:** Sucursal Centro

### Pasos:

1. **Iniciar sesión** (mismo que Flujo 1)

2. **Buscar producto a granel**
   - Buscar: `frijol` o navegar a categoría "Abarrotes"
   - Clic en "Frijol Negro" ($42/kg)

3. **Modal de Granel se abre automáticamente**
   - Título: "FRIJOL NEGRO - $42.00/kg"
   - Campo cantidad: Ingresar `1.5` o clic en botón [1.5]
   - Sistema calcula: 1.5 × $42 = $63.00
   - Clic en "Agregar al carrito"

4. **Verificar en carrito**
   - Debe mostrar: "Frijol Negro - 1.5 kg - $63.00"

5. **Completar venta**
   - Clic en "COBRAR"
   - Seleccionar "Efectivo"
   - Ingresar efectivo recibido: `70`
   - Cambio: $7.00
   - Completar venta

**✅ Resultado esperado:** Producto a granel agregado correctamente, stock actualizado en kg

---

## 📋 FLUJO 3: Venta con Cliente y Crédito (Fiado)

**Usuario:** `pedro.s` / `pedro123`  
**Sucursal:** Sucursal Centro

### Pasos:

1. **Iniciar sesión** (mismo que Flujo 1)

2. **Seleccionar cliente**
   - En el panel del carrito, buscar cliente: `maria`
   - Seleccionar "María García"
   - Ver información:
     - 👤 María García
     - 🏷️ Puntos: 230
     - 💳 Crédito disponible: $350.00
     - (Límite: $500 - Saldo: $150)

3. **Agregar productos** (total aproximado $150)
   - Agregar varios productos hasta llegar a ~$150
   - Ejemplo: Coca-Cola ($18) + Leche Lala ($28.50) + Pan Bimbo ($52) + Aceite ($45) = $143.50

4. **Cobrar con pago mixto**
   - Clic en "COBRAR"
   - Seleccionar método: "Mixto" 🔄
   - Ingresar:
     - Efectivo: `50`
     - Crédito: `93.50` (o el resto)
   - Sistema valida que suma = total
   - Clic en "✓ Completar Venta"

5. **Verificar resultado**
   - Venta registrada
   - Saldo de María García actualizado: $243.50 (150 + 93.50)
   - Puntos ganados: 5 puntos (por $50 pagados en efectivo)

**✅ Resultado esperado:** Venta con crédito registrada, saldo del cliente actualizado, puntos otorgados

---

## 📋 FLUJO 4: Aplicar Descuentos

**Usuario:** `pedro.s` / `pedro123`  
**Sucursal:** Sucursal Centro

### A) Descuento por Producto:

1. **Agregar producto al carrito**
   - Agregar "Coca-Cola 600ml" ($18.00)

2. **Aplicar descuento al item**
   - En el item del carrito, clic en "% Descuento"
   - Se abre prompt (modal mejorado pendiente)
   - Ingresar: `10`
   - Sistema recalcula: $18 - 10% = $16.20
   - Carrito muestra badge "-10%" en el item

### B) Descuento General:

1. **Tener productos en carrito**
   - Agregar varios productos (ej: $100 total)

2. **Aplicar descuento general**
   - En sección de totales, campo "Desc. general"
   - Ingresar: `5`
   - Sistema aplica 5% al subtotal
   - Total se recalcula automáticamente

**✅ Resultado esperado:** Descuentos aplicados correctamente, totales recalculados

---

## 📋 FLUJO 5: Gestión de Inventario

**Usuario:** `laura.m` / `laura123` o `admin` / `admin123`  
**Sucursal:** Sucursal Norte (laura) o cualquier (admin)

### Crear Producto:

1. **Acceder a Inventario**
   - Menú lateral → "Inventario" 📦
   - Tab "PRODUCTOS" (por defecto)

2. **Crear nuevo producto**
   - Clic en "+ Nuevo Producto"
   - Llenar formulario:
     - Nombre: "Agua Bonafont 1.5L"
     - Código: `7501234567902`
     - Categoría: "Bebidas"
     - Costo: `12.00`
     - Precio: `16.00`
     - Stock inicial: `30`
     - Stock mínimo: `10`
     - Unidad: "Pieza (pza)"
   - Clic en "Guardar Producto"

3. **Verificar**
   - Producto aparece en la tabla
   - Toast: éxito

### Ajustar Stock:

1. **Seleccionar producto**
   - En la tabla, clic en "Ajustar" de cualquier producto

2. **Modal de ajuste**
   - Tipo: Seleccionar "Entrada (compra/reabasto)"
   - Cantidad: `24`
   - Motivo: "Pedido semanal proveedor"
   - Nuevo stock se calcula automáticamente
   - Clic en "Guardar Ajuste"

3. **Verificar movimiento**
   - Tab "MOVIMIENTOS"
   - Debe aparecer el movimiento registrado

### Gestionar Categorías:

1. **Tab "CATEGORÍAS"**
   - Clic en tab "CATEGORÍAS"
   - Ver lista de categorías

2. **Crear nueva categoría**
   - Clic en "+ Nueva Categoría"
   - Nombre: "Carnes"
   - Seleccionar color
   - Guardar

3. **Editar categoría**
   - Clic en cualquier categoría existente
   - Modificar y guardar

**✅ Resultado esperado:** CRUD completo de productos y categorías, movimientos registrados

---

## 📋 FLUJO 6: Gestión de Clientes

**Usuario:** `laura.m` / `laura123` o `admin` / `admin123`  
**Sucursal:** Cualquiera

### Crear Cliente:

1. **Acceder a Clientes**
   - Menú lateral → "Clientes" 👥

2. **Nuevo cliente**
   - Clic en "+ Nuevo Cliente"
   - Llenar:
     - Nombre: "Roberto Hernández"
     - Teléfono: `5555678901`
     - Email: `roberto@email.com` (opcional)
     - Dirección: `Calle Nueva #100` (opcional)
     - [✓] Habilitar crédito
     - Límite: `600`
   - Clic en "Guardar Cliente"

### Registrar Abono:

1. **Seleccionar cliente con saldo**
   - Buscar "María García"
   - Clic en su tarjeta

2. **Modal de detalle**
   - Ver información del cliente
   - Clic en "Registrar Abono"

3. **Modal de abono**
   - Monto: `100`
   - Método: "Efectivo"
   - Nuevo saldo: $50.00
   - Clic en "Registrar Abono"

4. **Verificar**
   - Saldo actualizado en la vista de clientes

**✅ Resultado esperado:** Cliente creado, abono registrado, saldo actualizado

---

## 📋 FLUJO 7: Ver Reportes

**Usuario:** `laura.m` / `laura123` o `admin` / `admin123`  
**Sucursal:** Cualquiera

### Pasos:

1. **Acceder a Reportes**
   - Menú lateral → "Reportes" 📊

2. **Seleccionar período**
   - Clic en "Hoy", "Esta semana", "Este mes" o "Personalizado"

3. **Ver estadísticas**
   - Ventas totales
   - Transacciones
   - Ticket promedio
   - Utilidad

4. **Ver gráficas**
   - Top 5 Productos
   - Ventas por Categoría
   - Formas de Pago

5. **Historial de ventas**
   - Tabla con todas las ventas del período
   - Botones: Exportar, Imprimir

**✅ Resultado esperado:** Reportes completos con datos reales

---

## 📋 FLUJO 8: Gestión de Usuarios y Sucursales

**Usuario:** `admin` / `admin123`  
**Sucursal:** Cualquiera

### Crear Usuario:

1. **Acceder a Usuarios**
   - Menú lateral → "Usuarios" 👤

2. **Tab "USUARIOS"**
   - Clic en "+ Nuevo Usuario"
   - Llenar:
     - Nombre: "Carlos Ramírez"
     - Username: `carlos.r`
     - Email: `carlos@tienda.com`
     - Contraseña: `carlos123`
     - Rol: "Cajero"
     - Sucursal: "Sucursal Centro"
     - [✓] Usuario activo
   - Guardar

### Crear Sucursal:

1. **Tab "SUCURSALES"**
   - Clic en tab "SUCURSALES"
   - Clic en "+ Nueva Sucursal"
   - Llenar:
     - Nombre: "Sucursal Sur"
     - Dirección: "Av. Sur #789"
     - Teléfono: `555-333-3333`
     - [✓] Sucursal activa
   - Guardar

**✅ Resultado esperado:** Usuario y sucursal creados, disponibles para login

---

## 📋 FLUJO 9: Configuración del Sistema

**Usuario:** `admin` / `admin123`  
**Sucursal:** Cualquiera

### Pasos:

1. **Acceder a Configuración**
   - Menú lateral → "Configuración" ⚙️

2. **Configurar Negocio**
   - Nombre: "Mi Abarrotes"
   - RFC: "XAXX010101000"
   - Dirección y teléfono

3. **Configurar Tickets**
   - Encabezado: "¡Bienvenido!"
   - Pie: "¡Gracias por su compra!"
   - [✓] Auto-print
   - Ancho: 80mm

4. **Configurar Inventario**
   - [✓] Alertas de stock bajo
   - [ ] Permitir stock negativo
   - [ ] Código requerido

5. **Configurar Puntos**
   - [✓] Activar sistema
   - Puntos por $10: `1`
   - Valor del punto: `0.10`

6. **Respaldos**
   - Crear respaldo
   - Descargar respaldo
   - Restaurar respaldo

7. **Guardar cambios**
   - Clic en "💾 GUARDAR CAMBIOS"

**✅ Resultado esperado:** Configuración guardada y aplicada

---

## 🎯 Datos de Prueba Disponibles

### Productos:
- **Bebidas:** Coca-Cola, Pepsi, Agua Ciel
- **Dulces:** Sabritas, Doritos
- **Lácteos:** Leche Lala, Huevo
- **Abarrotes:** Pan Bimbo, Aceite, Frijol (granel), Arroz (granel)
- **Limpieza:** Fabuloso
- **Carnes:** Jamón FUD
- **Agotado:** Maruchan (para probar estado)

### Clientes:
- **María García** - Con crédito ($500 límite, $150 saldo)
- **Juan Pérez** - Con crédito ($1000 límite, $0 saldo)
- **Ana López** - Con crédito ($300 límite, $300 saldo - al límite)
- **Carlos Ruiz** - Sin crédito

---

## ⚠️ Notas Importantes

1. **Primera vez:** Los datos se cargan automáticamente al iniciar
2. **LocalStorage:** Todos los datos se guardan en el navegador
3. **Sucursales:** Cada usuario solo ve productos de su sucursal (excepto admin)
4. **Roles:** Verificar permisos según el rol del usuario
5. **Stock:** Los movimientos se registran automáticamente

---

## 🐛 Solución de Problemas

### No puedo iniciar sesión:
- **⚠️ VERIFICAR LA SUCURSAL CORRECTA:**
  - `pedro.s` → Debe usar **"Sucursal Centro"**
  - `laura.m` → Debe usar **"Sucursal Norte"**
  - `admin` → Puede usar cualquier sucursal
- Verificar credenciales exactas (case-sensitive)
- Si los datos no se cargaron, limpiar localStorage:
  - Abrir DevTools (F12)
  - Console → Ejecutar: `localStorage.clear()`
  - Recargar la página

### No veo productos:
- Verificar que estás en la sucursal correcta
- Verificar que los productos estén activos
- Revisar filtros de búsqueda

### Error al guardar:
- Verificar que todos los campos requeridos estén llenos
- Verificar validaciones (código único, etc.)

---

¡Listo para probar! 🚀
