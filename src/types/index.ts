// ============ ENUMS Y TIPOS BÁSICOS ============
export type ProductUnit = 'pza' | 'kg' | 'g' | 'l' | 'ml'
export type PaymentMethod = 'cash' | 'card' | 'transfer' | 'credit' | 'mixed'
export type SaleStatus = 'completed' | 'pending' | 'cancelled'
export type UserRole = 'admin' | 'supervisor' | 'cashier'
export type StockMovementType = 'in' | 'out' | 'adjustment' | 'sale'

// ============ SUCURSAL ============
export interface Branch {
  id: string
  name: string
  address: string
  phone?: string
  isActive: boolean
  createdAt: string
}

// ============ USUARIO ============
export interface User {
  id: string
  name: string
  username: string
  email: string
  password: string
  role: UserRole
  branchId: string | 'all'
  isActive: boolean
  lastLogin?: string
  createdAt: string
  updatedAt: string
}

// ============ CATEGORÍA ============
export interface Category {
  id: string
  name: string
  color: string  // hex color
  isActive: boolean
  createdAt: string
}

// ============ PRODUCTO ============
export interface Product {
  id: string
  code: string
  name: string
  description?: string
  categoryId: string
  price: number
  cost: number
  stock: number
  minStock: number
  unit: ProductUnit
  image?: string
  isActive: boolean
  branchId: string
  createdAt: string
  updatedAt: string
}

// ============ CLIENTE ============
export interface Customer {
  id: string
  name: string
  phone: string
  email?: string
  address?: string
  creditLimit: number
  balance: number  // lo que debe
  points: number
  isActive: boolean
  notes?: string
  createdAt: string
  updatedAt: string
}

// ============ CARRITO ============
export interface CartItem {
  productId: string
  product: Product
  quantity: number
  discount: number  // porcentaje
  subtotal: number
}

export interface Cart {
  items: CartItem[]
  customerId?: string
  generalDiscount: number
  subtotal: number
  discountAmount: number
  total: number
}

// ============ VENTA ============
export interface Payment {
  method: PaymentMethod
  amount: number
  reference?: string
}

export interface Sale {
  id: string
  folio: string
  items: CartItem[]
  customerId?: string
  customerName: string
  payments: Payment[]
  subtotal: number
  discount: number
  total: number
  cashReceived?: number
  change?: number
  status: SaleStatus
  userId: string
  userName: string
  branchId: string
  branchName: string
  pointsEarned: number
  createdAt: string
}

// ============ MOVIMIENTO DE STOCK ============
export interface StockMovement {
  id: string
  productId: string
  productName: string
  type: StockMovementType
  quantity: number
  previousStock: number
  newStock: number
  reason?: string
  relatedSaleId?: string
  userId: string
  userName: string
  branchId: string
  createdAt: string
}

// ============ ABONO DE CLIENTE ============
export interface CustomerPayment {
  id: string
  customerId: string
  customerName: string
  amount: number
  method: 'cash' | 'card' | 'transfer'
  previousBalance: number
  newBalance: number
  userId: string
  userName: string
  branchId: string
  createdAt: string
}

// ============ CONFIGURACIÓN ============
export interface AppSettings {
  business: {
    name: string
    rfc: string
    address: string
    phone: string
    logo?: string
  }
  ticket: {
    header: string
    footer: string
    autoPrint: boolean
    paperWidth: '58mm' | '80mm'
  }
  inventory: {
    lowStockAlerts: boolean
    allowNegativeStock: boolean
    requireBarcode: boolean
  }
  loyalty: {
    enabled: boolean
    pointsPerAmount: number
    amountPerPoint: number
    pointValue: number
  }
}

// ============ SESIÓN ============
export interface Session {
  userId: string
  user: User
  branchId: string
  branch: Branch
  loginAt: string
}
