const BASE = '/api'

export async function apiFetch(endpoint: string, options?: RequestInit) {
  const token = localStorage.getItem('rg_admin_token')
  const headers: HeadersInit = { 'Content-Type': 'application/json', ...(options?.headers || {}) }
  if (token) (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  const res = await fetch(`${BASE}${endpoint}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error || 'Request failed')
  }
  return res.json()
}

export async function uploadFiles(endpoint: string, formData: FormData) {
  const token = localStorage.getItem('rg_admin_token')
  const headers: HeadersInit = {}
  if (token) (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  const res = await fetch(`/api${endpoint}`, { method: 'POST', headers, body: formData })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Upload failed' }))
    throw new Error(err.error || 'Upload failed')
  }
  return res.json()
}
