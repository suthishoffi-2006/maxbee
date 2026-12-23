export const factoryLocation = {
  name: 'Our Factory, Coimbatore',
  addressLines: [
    '264/5, Kurukkampalayam Road, Ganeshapuram,',
    'MGC Palayam Post, Coimbatore – 641107',
    'Tamil Nadu, India',
  ],
  address: '264/5, Kurukkampalayam Road, Ganeshapuram, MGC Palayam Post, Coimbatore 641107, Tamil Nadu, India',
  bangaloreAddressLines: [
    'No 212 Ground Floor,',
    '1st Main Road,',
    '7th Cross, Chamrajpet,',
    'Bangalore - 560018',
  ],
  bangaloreAddress: 'No 212 Ground Floor, 1st Main Road, 7th Cross, Chamrajpet, Bangalore - 560018',
  coimbatorePhones: [
    { label: 'Mobile', value: '9245104596', href: 'tel:9245104596' },
    { label: 'Factory', value: '0422-2654185', href: 'tel:+914222654185' },
  ],
  bangalorePhones: [
    { label: 'Mobile', value: '9245104596', href: 'tel:9245104596' },
    { label: 'Mobile', value: '9448573564', href: 'tel:9448573564' },
  ],
  email: 'maxbeepumps@gmail.com',
  businessHours: 'Mon – Sat: 9:00 AM – 6:00 PM',
} as const;

export const whatsappBusinessNumber = '919488353564';

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${whatsappBusinessNumber}?text=${encodeURIComponent(message)}`;
}

export function createMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${factoryLocation.email}${query ? `?${query}` : ''}`;
}

export function createGmailComposeUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: factoryLocation.email,
  });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function openMailboxCompose(
  event: { preventDefault: () => void },
  subject?: string,
  body?: string,
): void {
  const popup = window.open(
    createGmailComposeUrl(subject, body),
    '_blank',
    'noopener,noreferrer',
  );
  if (popup) {
    event.preventDefault();
  }
}

// Coordinates come from the Google Maps listing whose displayed address matches the factory.
const factoryMapLatitude = 11.1649397;
const factoryMapLongitude = 77.0569817;
export const factoryMapCoordinates = `${factoryMapLatitude},${factoryMapLongitude}`;

export const factoryMapPlaceUrl =
  `https://www.google.com/maps/place/Maxbe+Industries/@${factoryMapCoordinates},17z/data=!3m1!4b1!4m6!3m5!1s0x3ba8fb09a0da959d:0x8a2011673a116068!8m2!3d${factoryMapLatitude}!4d${factoryMapLongitude}!16s%2Fg%2F11h_fsz7j3`;
export const factoryMapEmbedUrl =
  `https://www.google.com/maps?q=${encodeURIComponent(factoryMapCoordinates)}&z=17&output=embed`;
export const factoryDirectionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(factoryMapCoordinates)}&travelmode=driving`;

const bangaloreMapQuery = factoryLocation.bangaloreAddress;
const bangaloreEmbedQuery =
  '1st Main Road, 7th Cross, Chamrajpet, Bangalore 560018';
export const bangaloreMapPlaceUrl =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bangaloreMapQuery)}`;
export const bangaloreMapEmbedUrl =
  `https://www.google.com/maps?q=${encodeURIComponent(bangaloreEmbedQuery)}&t=m&z=17&output=embed`;
export const bangaloreDirectionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(bangaloreMapQuery)}&travelmode=driving`;

export function directionsFromLocation(latitude: number, longitude: number): string {
  const params = new URLSearchParams({
    api: '1',
    origin: `${latitude},${longitude}`,
    destination: factoryMapCoordinates,
    travelmode: 'driving',
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
