const base = 'https://corehubme.com'
export const orgSchema = {
  '@context': 'https://schema.org', '@type': 'Organization', name: 'CoreHub ME LLC', alternateName: 'CoreHub ME', url: base, logo: base + '/logo.png',
  email: 'info@corehubme.com', telephone: '+971588080298', areaServed: ['SA', 'AE', 'GCC'],
  description: 'Regional business development and commercial representation, connecting international premium brands with the Middle East.',
}
export const breadcrumb = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n[0], item: base + n[1] })) })
