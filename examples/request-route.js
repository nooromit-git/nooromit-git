const routes = new Map([
  ['project', 'order'],
  ['consultation', 'consult'],
  ['support', 'ticket'],
  ['collaboration', 'collab'],
]);

export function requestUrl(kind) {
  const url = new URL('https://t.me/NooromitProjectsBot');
  if (routes.has(kind)) url.searchParams.set('start', routes.get(kind));
  return url.href;
}

