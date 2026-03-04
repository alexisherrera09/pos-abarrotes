export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '')
  return cleaned.length === 10
}

export function validateRequired(value: string | number | undefined | null): boolean {
  if (typeof value === 'string') {
    return value.trim().length > 0
  }
  return value !== undefined && value !== null
}

export function validateMinLength(value: string, min: number): boolean {
  return value.trim().length >= min
}

export function validateMin(value: number, min: number): boolean {
  return value >= min
}

export function validateMax(value: number, max: number): boolean {
  return value <= max
}
