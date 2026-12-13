// Structured data for Rob as a local real estate agent, shared by every page.
// NAP (name, phone, city) must match the Google Business Profile.
import { BROKER_NAME } from "./links";

export const agentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://www.robrecio.com/#agent",
  name: "Rob Recio",
  alternateName: "Robert Recio",
  description:
    "Mississippi Gulf Coast real estate agent with Real Broker, LLC, helping buyers and sellers in Ocean Springs, Biloxi, Gulfport and across Jackson, Harrison and Hancock counties.",
  url: "https://www.robrecio.com",
  image: "https://www.robrecio.com/rob-hero.jpg",
  telephone: "+1-228-325-1502",
  email: "robrecio@gmail.com",
  identifier: "Mississippi Real Estate Salesperson License #S-62221",
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name: "Mississippi Real Estate Salesperson License #S-62221",
    recognizedBy: { "@type": "GovernmentOrganization", name: "Mississippi Real Estate Commission" },
  },
  // Rob's words (Dec 2026): 21 years living and running businesses on the Coast, since 2005.
  worksFor: {
    "@type": "RealEstateAgent",
    name: BROKER_NAME,
    telephone: "+1-601-270-9606",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ocean Springs",
    addressRegion: "MS",
    postalCode: "39564",
    addressCountry: "US",
  },
  areaServed: [
    "Ocean Springs, MS", "Biloxi, MS", "Gulfport, MS", "D'Iberville, MS", "Gautier, MS",
    "Pascagoula, MS", "Moss Point, MS", "Long Beach, MS", "Pass Christian, MS",
    "Bay St. Louis, MS", "Waveland, MS", "Diamondhead, MS",
    "Jackson County, MS", "Harrison County, MS", "Hancock County, MS",
  ].map((name) => ({ "@type": "Place", name })),
  knowsAbout: [
    "Pascagoula and Moss Point real estate",
    "Mississippi Gulf Coast real estate",
    "Relocating to the Mississippi Gulf Coast",
    "Flood zones and coastal insurance",
    "Buying and selling homes in Ocean Springs, Biloxi and Gulfport",
  ],
  // Only profiles confirmed as Rob's (Dec 13, 2026). Add Realtor.com, Zillow and Homes.com
  // once their profile addresses are confirmed.
  sameAs: [
    "https://www.youtube.com/@msgulfcoastliving",
    "https://msgulfcoast.searchonlinelistings.ca/",
    "https://www.google.com/maps/place/Rob+Recio/data=!4m2!3m1!1s0x0:0x9c04a02923574e96",
  ],
};
