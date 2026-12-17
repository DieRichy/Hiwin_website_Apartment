// Cloudflare Pages middleware: stamps the visitor's country (Cloudflare's IP geolocation) on HTML pages as
// <html data-country="KR">. The contact panel and the contact page use it to show the contact person for the
// visitor's region first; without it (unknown country, local preview) they fall back to the page language.
// Only the two-letter country code is used; nothing is stored or sent anywhere.
export async function onRequest({ request, next }) {
  const response = await next();
  const country = request.cf && request.cf.country;
  const type = response.headers.get('content-type') || '';
  if (!type.includes('text/html') || !/^[A-Z]{2}$/.test(country || '')) return response;
  return new HTMLRewriter()
    .on('html', { element(el) { el.setAttribute('data-country', country); } })
    .transform(response);
}
