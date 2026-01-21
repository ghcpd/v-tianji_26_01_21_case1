const BASE = import.meta.env.VITE_API_BASE ?? '/api'
// Some routes live under /v2; see fetchThread, fetchPresence
const V2_BASE = import.meta.env.VITE_API_V2 ?? '/api/v2'

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = path.startsWith('http') ? path : `${BASE}${path}`
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json?.message ?? String(res.status))
  return json as T
}

export async function requestV2<T>(path: string, init?: RequestInit): Promise<T> {
  const url = path.startsWith('http') ? path : `${V2_BASE}${path}`
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json?.error ?? String(res.status))
  return json as T
}
