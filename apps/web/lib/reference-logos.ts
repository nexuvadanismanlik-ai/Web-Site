/**
 * Logo files for client references, keyed by a lower-case, ASCII form of the
 * client's name (see `logoKey`). A logo uploaded in the admin panel wins; this
 * map is the fallback for logos supplied as files in `public/references`.
 *
 * Only add a file the client has given us to use. An empty map is fine: the
 * wall then sets each client's name as a wordmark.
 *
 *   arvens: '/references/arvens.svg',
 */
export const REFERENCE_LOGOS: Record<string, string> = {};

export function logoKey(name: string): string {
  return name
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
