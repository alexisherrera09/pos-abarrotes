export function generateId(prefix: string = ''): string {
  return `${prefix}${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function generateFolio(counter: number): string {
  return `V-${String(counter).padStart(4, '0')}`
}
