import type { Branch, User, Category, Product, Customer, AppSettings } from '@/types'

export const seedBranches: Branch[] = [
  { id: 'branch-001', name: 'Sucursal Centro', address: 'Av. Juárez #123, Centro', phone: '555-111-1111', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'branch-002', name: 'Sucursal Norte', address: 'Blvd. Industrial #456, Norte', phone: '555-222-2222', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
]

export const seedUsers: User[] = [
  { id: 'user-001', name: 'Administrador', username: 'admin', email: 'admin@tienda.com', password: 'admin123', role: 'admin', branchId: 'all', isActive: true, createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  { id: 'user-002', name: 'Pedro Sánchez', username: 'pedro.s', email: 'pedro@tienda.com', password: 'pedro123', role: 'cashier', branchId: 'branch-001', isActive: true, createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  { id: 'user-003', name: 'Laura Martínez', username: 'laura.m', email: 'laura@tienda.com', password: 'laura123', role: 'supervisor', branchId: 'branch-002', isActive: true, createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
]

export const seedCategories: Category[] = [
  { id: 'cat-001', name: 'Abarrotes', color: '#3B82F6', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'cat-002', name: 'Bebidas', color: '#10B981', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'cat-003', name: 'Lácteos', color: '#F59E0B', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'cat-004', name: 'Carnes Frías', color: '#EF4444', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'cat-005', name: 'Pan y Tortillas', color: '#8B5CF6', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'cat-006', name: 'Limpieza', color: '#EC4899', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
  { id: 'cat-007', name: 'Dulces y Botanas', color: '#F97316', isActive: true, createdAt: '2024-01-01T00:00:00.000Z' },
]

export const seedProducts: Product[] = [
  // Bebidas
  { id: 'prod-001', code: '7501234567890', name: 'Coca-Cola 600ml', categoryId: 'cat-002', price: 18.00, cost: 14.50, stock: 48, minStock: 12, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  { id: 'prod-002', code: '7501234567891', name: 'Pepsi 600ml', categoryId: 'cat-002', price: 17.00, cost: 14.00, stock: 36, minStock: 12, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  { id: 'prod-003', code: '7501234567892', name: 'Agua Ciel 1L', categoryId: 'cat-002', price: 15.00, cost: 10.00, stock: 60, minStock: 20, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  // Dulces y Botanas
  { id: 'prod-004', code: '7501234567893', name: 'Sabritas Original 45g', categoryId: 'cat-007', price: 22.00, cost: 17.00, stock: 36, minStock: 10, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  { id: 'prod-005', code: '7501234567894', name: 'Doritos Nacho 62g', categoryId: 'cat-007', price: 25.00, cost: 19.00, stock: 24, minStock: 8, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  // Lácteos
  { id: 'prod-006', code: '7501234567895', name: 'Leche Lala 1L', categoryId: 'cat-003', price: 28.50, cost: 24.00, stock: 24, minStock: 8, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  { id: 'prod-007', code: '7501234567896', name: 'Huevo 12pzas', categoryId: 'cat-003', price: 58.00, cost: 48.00, stock: 5, minStock: 10, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  // Abarrotes
  { id: 'prod-008', code: '7501234567897', name: 'Pan Bimbo Grande', categoryId: 'cat-005', price: 52.00, cost: 42.00, stock: 15, minStock: 5, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  { id: 'prod-009', code: '7501234567898', name: 'Aceite 1-2-3 1L', categoryId: 'cat-001', price: 45.00, cost: 38.00, stock: 20, minStock: 6, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  // Granel
  { id: 'prod-010', code: 'GRANEL-001', name: 'Frijol Negro', categoryId: 'cat-001', price: 42.00, cost: 32.00, stock: 25, minStock: 5, unit: 'kg', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  { id: 'prod-011', code: 'GRANEL-002', name: 'Arroz Morelos', categoryId: 'cat-001', price: 28.00, cost: 22.00, stock: 30, minStock: 8, unit: 'kg', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  // Limpieza
  { id: 'prod-012', code: '7501234567899', name: 'Fabuloso 1L', categoryId: 'cat-006', price: 32.00, cost: 26.00, stock: 18, minStock: 5, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  // Carnes Frías
  { id: 'prod-013', code: '7501234567900', name: 'Jamón FUD 200g', categoryId: 'cat-004', price: 38.00, cost: 30.00, stock: 8, minStock: 4, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
  // Agotado (para pruebas)
  { id: 'prod-014', code: '7501234567901', name: 'Maruchan Camarón', categoryId: 'cat-001', price: 12.00, cost: 9.00, stock: 0, minStock: 10, unit: 'pza', isActive: true, branchId: 'branch-001', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-01T00:00:00.000Z' },
]

export const seedCustomers: Customer[] = [
  { id: 'cust-001', name: 'María García', phone: '5551234567', email: 'maria@email.com', address: 'Calle 5 #123', creditLimit: 500, balance: 150, points: 230, isActive: true, createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-15T00:00:00.000Z' },
  { id: 'cust-002', name: 'Juan Pérez', phone: '5552345678', email: 'juan@email.com', address: 'Av. Principal #456', creditLimit: 1000, balance: 0, points: 450, isActive: true, createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-10T00:00:00.000Z' },
  { id: 'cust-003', name: 'Ana López', phone: '5553456789', email: 'ana@email.com', address: 'Col. Centro #789', creditLimit: 300, balance: 300, points: 120, isActive: true, notes: 'Paga a fin de mes', createdAt: '2024-01-01T00:00:00.000Z', updatedAt: '2024-01-12T00:00:00.000Z' },
  { id: 'cust-004', name: 'Carlos Ruiz', phone: '5554567890', address: 'Zona Norte #321', creditLimit: 0, balance: 0, points: 80, isActive: true, createdAt: '2024-01-05T00:00:00.000Z', updatedAt: '2024-01-05T00:00:00.000Z' },
]

export const defaultSettings: AppSettings = {
  business: { name: 'Mi Tienda de Abarrotes', rfc: 'XAXX010101000', address: 'Calle Principal #123, Centro', phone: '555-123-4567' },
  ticket: { header: '¡Bienvenido!', footer: '¡Gracias por su compra!', autoPrint: true, paperWidth: '80mm' },
  inventory: { lowStockAlerts: true, allowNegativeStock: false, requireBarcode: false },
  loyalty: { enabled: true, pointsPerAmount: 10, amountPerPoint: 1, pointValue: 0.10 }
}

/** Si faltan sucursales o usuarios (storage a medias), repone el demo para que el login funcione. */
export function ensureLoginDemoData(): void {
  const PREFIX = 'pos_'
  const parseList = <T,>(suffix: string): T[] => {
    try {
      const raw = localStorage.getItem(PREFIX + suffix)
      if (!raw) return []
      const p = JSON.parse(raw)
      return Array.isArray(p) ? p : []
    } catch {
      return []
    }
  }
  if (parseList<Branch>('branches').length === 0) {
    localStorage.setItem(PREFIX + 'branches', JSON.stringify(seedBranches))
  }
  if (parseList<User>('users').length === 0) {
    localStorage.setItem(PREFIX + 'users', JSON.stringify(seedUsers))
  }
}

// Función de inicialización
export function initializeData() {
  const PREFIX = 'pos_'
  if (!localStorage.getItem(PREFIX + 'initialized')) {
    localStorage.setItem(PREFIX + 'branches', JSON.stringify(seedBranches))
    localStorage.setItem(PREFIX + 'users', JSON.stringify(seedUsers))
    localStorage.setItem(PREFIX + 'categories', JSON.stringify(seedCategories))
    localStorage.setItem(PREFIX + 'products', JSON.stringify(seedProducts))
    localStorage.setItem(PREFIX + 'customers', JSON.stringify(seedCustomers))
    localStorage.setItem(PREFIX + 'settings', JSON.stringify(defaultSettings))
    localStorage.setItem(PREFIX + 'sales', JSON.stringify([]))
    localStorage.setItem(PREFIX + 'saleCounter', '0')
    localStorage.setItem(PREFIX + 'initialized', 'true')
    console.log('✅ Datos iniciales cargados')
    ensureLoginDemoData()
    return true
  }
  ensureLoginDemoData()
  return false
}
