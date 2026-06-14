const cache: { [key: string]: any } = {}

export function setCache(key: string, value: any, ttl: number = 60000) {
  cache[key] = {
    value,
    expiry: Date.now() + ttl
  }
}

export function getCache(key: string): any | null {
  const item = cache[key]
  if (!item) return null

  if (Date.now() > item.expiry) {
    delete cache[key]
    return null
  }

  return item.value
}

