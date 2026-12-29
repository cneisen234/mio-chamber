// The addresses behind the site's links to call, get directions and download.

/** Another website opens beside this one. */
export const beside = (href: string) => href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer", prefetch: false };

export const callHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;

/** `place`: what Google Maps is asked for. */
export const directionsHref = (place: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;

/** A trail's GPS file. It stays on the DNR's site: its policy doesn't allow copies on ours. */
export const gpsHref = (file: string) => `https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/ORV/Maps-Trail/${file}.gpx`;
