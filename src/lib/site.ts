// Endereços do app e do site do Instituto.
// - SITE_URL: origem onde o app é publicado (sem caminho).
// - NEXT_PUBLIC_SITE_INSTITUTO: endereço do site do Instituto, onde fica a
//   Política de Privacidade (a mesma para o site e para este app).
export const urlDoApp = (process.env.SITE_URL ?? 'https://lucashsouza1941-eng.github.io').replace(/\/$/, '');
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const indexavel = process.env.NEXT_PUBLIC_INDEXAVEL === 'sim';

export const siteInstituto = (process.env.NEXT_PUBLIC_SITE_INSTITUTO ?? 'https://lucashsouza1941-eng.github.io/site-costa-da-mina').replace(/\/$/, '');
export const politicaDePrivacidade = `${siteInstituto}/privacidade/#cursos`;

/** Caminho para arquivos em /public, respeitando o basePath do deploy. */
export const arquivo = (caminho: string) => `${basePath}/${caminho.replace(/^\//, '')}`;

/** URL absoluta de uma página do app. */
export const urlAbsoluta = (caminho = '/') => `${urlDoApp}${basePath}${caminho.startsWith('/') ? caminho : `/${caminho}`}`;
