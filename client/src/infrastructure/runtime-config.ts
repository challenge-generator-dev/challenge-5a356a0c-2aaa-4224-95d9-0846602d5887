export const DEFAULT_API_BASE_URL = 'http://localhost:3000/api';
export const API_BASE_URL_ENV_KEY = 'VITE_API_BASE_URL';

export interface RuntimeConfig {
  readonly apiBaseUrl: string;
  readonly ordersUrl: string;
  readonly healthUrl: string;
}

/**
 * Normaliza la URL pública de la API sin aceptar credenciales embebidas.
 * Una configuración inválida vuelve al valor local para que la aplicación
 * pueda arrancar y mostrar un error de conectividad recuperable.
 */
export function normalizeApiBaseUrl(rawValue: unknown): string {
  if (typeof rawValue !== 'string') {
    return DEFAULT_API_BASE_URL;
  }

  const candidate = rawValue.trim();
  if (!candidate) {
    return DEFAULT_API_BASE_URL;
  }

  if (candidate.startsWith('/') && !candidate.startsWith('//')) {
    return candidate.replace(/\/+$/, '') || DEFAULT_API_BASE_URL;
  }

  try {
    const url = new URL(candidate);
    const isHttp = url.protocol === 'http:' || url.protocol === 'https:';

    if (!isHttp || url.username.length > 0 || url.password.length > 0) {
      return DEFAULT_API_BASE_URL;
    }

    url.search = '';
    url.hash = '';

    return url.toString().replace(/\/+$/, '') || DEFAULT_API_BASE_URL;
  } catch {
    return DEFAULT_API_BASE_URL;
  }
}

export function joinApiUrl(baseUrl: string, path: string): string {
  const normalizedBase = normalizeApiBaseUrl(baseUrl);
  const candidatePath = path.trim();

  if (!candidatePath) {
    return normalizedBase;
  }

  return `${normalizedBase}/${candidatePath.replace(/^\/+/, '')}`;
}

export function createRuntimeConfig(rawBaseUrl?: unknown): RuntimeConfig {
  const apiBaseUrl = normalizeApiBaseUrl(rawBaseUrl);

  return Object.freeze({
    apiBaseUrl,
    ordersUrl: joinApiUrl(apiBaseUrl, '/orders'),
    healthUrl: joinApiUrl(apiBaseUrl, '/health'),
  });
}

// VITE_API_BASE_URL es configuración pública de navegador: nunca debe
// contener tokens, claves de AWS ni credenciales de ningún tipo.
export const runtimeConfig: RuntimeConfig = createRuntimeConfig(
  import.meta.env?.VITE_API_BASE_URL,
);

export function resolveApiUrl(
  path: string,
  baseUrl: string = runtimeConfig.apiBaseUrl,
): string {
  return joinApiUrl(baseUrl, path);
}