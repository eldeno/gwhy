// Acrescenta o `base` do site aos links internos (necessário no GitHub Pages).
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
