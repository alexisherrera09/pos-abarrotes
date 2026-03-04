export function useLocalStorage<T>(key: string, defaultValue: T) {
  const get = (): T => {
    const item = localStorage.getItem(key)
    if (item === null) return defaultValue
    try {
      return JSON.parse(item) as T
    } catch {
      return defaultValue
    }
  }

  const set = (value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }

  const remove = (): void => {
    localStorage.removeItem(key)
  }

  return { get, set, remove }
}
