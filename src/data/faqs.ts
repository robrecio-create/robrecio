// Area-page FAQs. Every fact here is already on its area page (with sources there)
// or comes from the MDE 2025-26 accountability grades (released Oct 2026, reported by WLOX Oct 15, 2026).
// Fair housing: describe places, amenities and official data. Never describe who lives somewhere,
// never call an area "safe" or "family", and point to official sources instead of rating areas.
type Faq = { q: string; a: string };

const sources =
  'For schools, check <a href="https://www.mdek12.org/" target="_blank" rel="noopener">mdek12.org</a>; for flood zones, <a href="https://msc.fema.gov" target="_blank" rel="noopener">msc.fema.gov</a>; for crime, the city police department\'s published reports.';

export const faqs: Record<string, Faq[]> = {
  "ocean-springs": [
    { q: "Is Ocean Springs a good place to live?", a: `It depends on what you want day to day. Ocean Springs has a walkable historic downtown, the Walter Anderson Museum of Art, Front Beach and East Beach, the Inner Harbor and Davis Bayou (part of Gulf Islands National Seashore), and no casinos. Homes generally cost more here than in nearby towns, so you get less house for the money. ${sources}` },
    { q: "What school district serves Ocean Springs?", a: "The Ocean Springs School District. It serves every Ocean Springs city address and earned an A in the Mississippi Department of Education's 2025-26 accountability results (released October 2026). Confirm the school assignment for a specific address with the district." },
    { q: "Do I need flood insurance in Ocean Springs?", a: "It depends on the address. The beachfront on Front Beach and East Beach is mostly Zone VE and most of the area south of the CSX tracks is Zone AE, where a federally backed mortgage requires flood insurance. Most of the area north of the tracks is Zone X, where it's optional but still worth quoting. Pull the FEMA map for the exact parcel at msc.fema.gov." },
    { q: "How far is Ocean Springs from Biloxi, Keesler and Mobile?", a: "Roughly 15 minutes to Biloxi, 20 minutes to Keesler Air Force Base and Pascagoula, about an hour to Mobile and about 90 minutes to New Orleans. Drive times are approximate." },
  ],
  "biloxi": [
    { q: "Is Biloxi a good place to live?", a: `It depends on the pace you want. Biloxi is a busy, around-the-clock city with the state's casino row, Keesler Air Force Base, the Biloxi Lighthouse, the Town Green and MGM Park (home of the Shuckers). The peninsula, North Biloxi and the area off I-10 each insure and price differently. ${sources}` },
    { q: "What school district serves Biloxi?", a: "Most Biloxi city addresses are served by the Biloxi Public School District, which earned an A in the 2025-26 Mississippi accountability results (released October 2026). Verify the attendance zone for any specific address with the district." },
    { q: "Do I need flood insurance in Biloxi?", a: "On much of the peninsula, likely yes. The beachfront along US-90 and Point Cadet are Zone VE, and much of the first mile of the peninsula and the Back Bay frontage are Zone AE, where a federally backed mortgage requires flood insurance. Zone X is more common in North Biloxi and the inland north end off I-10. Check the exact parcel at msc.fema.gov." },
    { q: "How far is Biloxi from Ocean Springs, Gulfport and New Orleans?", a: "About 15 minutes to Ocean Springs or Gulfport, about an hour to Mobile and about 90 minutes to New Orleans. Keesler Air Force Base is in the city. Drive times are approximate." },
  ],
  "gulfport": [
    { q: "Is Gulfport a good place to live?", a: `Gulfport is the largest city on the Mississippi Gulf Coast, with the Port of Gulfport, the Naval Construction Battalion Center (the Seabees), Memorial Hospital, Gulfport-Biloxi International Airport, a beachfront along US-90 and a small-craft harbor. It has the widest range of housing on the Coast, from beach-area homes to newer subdivisions north of I-10. ${sources}` },
    { q: "Which school district serves a Gulfport address?", a: "It depends on the address. The Gulfport School District covers the city, generally the southern and central parts, while some northern and unincorporated areas fall under the Harrison County School District. Both earned an A in the 2025-26 Mississippi accountability results (released October 2026). Verify the zone for the specific address." },
    { q: "Do I need flood insurance in Gulfport?", a: "South of I-10, often yes. The beachfront along US-90 is Zone VE and much of South Gulfport, south of the CSX tracks and US-90, is Zone AE, where a federally backed mortgage requires flood insurance. Much of the city north of I-10 is Zone X, where it's optional. Check the parcel at msc.fema.gov." },
    { q: "How far is Gulfport from Biloxi, Ocean Springs and New Orleans?", a: "Biloxi is right next door to the east, Ocean Springs is about 30 minutes east and New Orleans is roughly 75 to 90 minutes west on I-10. The Coast's commercial airport, Gulfport-Biloxi International, is in town. Drive times are approximate." },
  ],
  "diberville": [
    { q: "Is D'Iberville a good place to live?", a: `D'Iberville sits on the north shore of the Back Bay of Biloxi, minutes from I-10 and across the bay from Keesler and the Biloxi peninsula. It has more newer construction than the older beachfront cities, The Promenade shopping center and the retail corridor at the I-10 / I-110 interchange, and the Scarlet Pearl Casino. ${sources}` },
    { q: "What school district serves D'Iberville?", a: "D'Iberville's schools, including D'Iberville Middle and D'Iberville High, are part of the Harrison County School District, which earned an A in the 2025-26 Mississippi accountability results (released October 2026). Verify the attendance zone for any specific address." },
    { q: "Do I need flood insurance in D'Iberville?", a: "It mostly depends on how close the home is to the Back Bay. The Back Bay frontage and low-lying parcels near the water are Zone AE or VE, where a federally backed mortgage requires flood insurance. Much of the higher ground toward I-10 is Zone X, where it's often optional. Check the parcel at msc.fema.gov." },
    { q: "How far is D'Iberville from Biloxi and Ocean Springs?", a: "About 10 to 15 minutes to the Biloxi peninsula and Keesler, about 15 minutes to Ocean Springs and about 20 minutes to Gulfport. Drive times are approximate." },
  ],
  "gautier": [
    { q: "Is Gautier a good place to live?", a: `Gautier is organized around water and woods: the West Pascagoula River, Mary Walker Bayou, Shepard State Park and the Mississippi Sandhill Crane National Wildlife Refuge. It's one of the lower-priced places on the eastern Coast to find homes with water access, and it has a quieter dining and downtown scene than Ocean Springs. ${sources}` },
    { q: "What school district serves Gautier?", a: "The Pascagoula-Gautier School District, which earned a B in the 2025-26 Mississippi accountability results (released October 2026). Verify the attendance zone for any specific address with the district." },
    { q: "Do I need flood insurance in Gautier?", a: "It depends on the parcel. AE zones follow the West Pascagoula River, Mary Walker Bayou and smaller drainages, with wave zones only nearest the Sound. Central and north Gautier have plenty of Zone X parcels where flood insurance is optional. Check the parcel at msc.fema.gov." },
    { q: "What do homes cost in Gautier?", a: "Redfin showed a median sale price of about $227,000 in September 2026. Prices change, so check current listings before relying on a number." },
  ],
  "long-beach": [
    { q: "Is Long Beach, MS a good place to live?", a: `Long Beach is a residential town between Pass Christian and Gulfport with no casinos, a small downtown around the Harper McCaughan Town Green, a small-craft harbor and the University of Southern Mississippi's Gulf Park campus on the beach. ${sources}` },
    { q: "How are the schools in Long Beach?", a: "The Long Beach School District earned an A in the 2025-26 Mississippi accountability results (released October 2026), with a graduation rate of about 96%. Confirm the attendance zone for any specific address with the district." },
    { q: "Do I need flood insurance in Long Beach?", a: "South of the railroad tracks, VE and AE zones dominate, so a federally backed mortgage there requires flood insurance. North of the tracks, Zone X becomes common. Check the parcel at msc.fema.gov." },
    { q: "What do homes cost in Long Beach?", a: "Redfin showed a median sale price of about $286,000 in September 2026. Prices change, so check current listings before relying on a number." },
  ],
  "pass-christian": [
    { q: "Is Pass Christian a good place to live?", a: `Pass Christian is a small, mostly residential town in western Harrison County, with Scenic Drive along the bluff above the beach, a harbor, War Memorial Park and a small downtown. It's about 25 minutes from Gulfport and just over an hour from New Orleans. ${sources}` },
    { q: "How are the schools in Pass Christian?", a: "The Pass Christian Public School District earned an A in the 2025-26 Mississippi accountability results (released October 2026), with a 94.7% graduation rate. Verify the current year at mdek12.org." },
    { q: "Do I need flood insurance in Pass Christian?", a: "South of the tracks, likely yes: VE zones on the front and AE behind them. North of the tracks transitions toward Zone X as the ground rises. Order the elevation certificate and check the parcel at msc.fema.gov before assuming anything." },
    { q: "How far is Pass Christian from Gulfport and New Orleans?", a: "About 10 minutes to Long Beach, 15 minutes over the bridge to Bay St. Louis, 25 minutes to Gulfport and about an hour and five minutes to New Orleans. Drive times are approximate." },
  ],
  "bay-st-louis": [
    { q: "Is Bay St. Louis a good place to live?", a: `Bay St. Louis is the seat of Hancock County, with Old Town's walkable historic downtown along Beach Boulevard, galleries and restaurants, Second Saturday art walks, the Depot District, a harbor and a municipal pier. New Orleans is about 50 minutes west. ${sources}` },
    { q: "How are the schools in Bay St. Louis?", a: "Bay St. Louis and Waveland share the Bay-Waveland School District, which earned an A in the 2025-26 Mississippi accountability results (released October 2026). Verify the attendance zone for any address with the district." },
    { q: "Do I need flood insurance in Bay St. Louis?", a: "Near the water, almost certainly. The beachfront along Beach Boulevard is Zone VE and much of Old Town and the first mile back is Zone AE, where a federally backed mortgage requires flood insurance. Higher, inland and north-of-I-10 areas trend toward Zone X. Check the parcel at msc.fema.gov." },
    { q: "How far is Bay St. Louis from New Orleans and Gulfport?", a: "About 50 minutes to New Orleans and about 30 minutes to Gulfport, with Stennis Space Center nearby. Drive times are approximate." },
  ],
  "waveland": [
    { q: "Is Waveland a good place to live?", a: `Waveland is a small beach town on the far western end of the Coast, next to Bay St. Louis and about an hour from New Orleans. Beach Boulevard runs the length of the waterfront, and Old Town Bay St. Louis's restaurants, galleries and marina are five minutes away. ${sources}` },
    { q: "What school district serves Waveland?", a: "Waveland shares the Bay-Waveland School District with Bay St. Louis. It earned an A in the 2025-26 Mississippi accountability results (released October 2026). Verify the attendance zone for any address with the district." },
    { q: "Do I need flood insurance in Waveland?", a: "South of the railroad, VE and AE zones dominate and most beach-block homes are elevated, post-2005 construction. Zone X ground exists in northern Waveland. Check the parcel at msc.fema.gov." },
    { q: "How far is Waveland from New Orleans?", a: "About an hour. Bay St. Louis is 5 minutes away, Diamondhead 15, Stennis Space Center 20 and Gulfport 30. Drive times are approximate." },
  ],
  "diamondhead": [
    { q: "Is Diamondhead a good place to live?", a: `Diamondhead is a city at I-10's exit 16 on the ridge above the Bay of St. Louis, built around its Property Owners Association amenities: two golf courses, a club, pools, tennis, a community center, a marina and an airpark. Every deed comes with covenants and an annual assessment. ${sources}` },
    { q: "What school district serves Diamondhead?", a: "The Hancock County School District, which earned an A in the 2025-26 Mississippi accountability results (released October 2026). East Hancock Elementary is in Diamondhead. Verify the attendance zone for any address." },
    { q: "Do I need flood insurance in Diamondhead?", a: "Often not on the ridge, where Zone X is common. Streets along the Jourdan River, the marina and the bayous carry AE and some VE zones, where a federally backed mortgage requires flood insurance. Check the parcel at msc.fema.gov." },
    { q: "What do homes cost in Diamondhead?", a: "Market reports in spring 2026 put the median sale price at roughly $247,000 to $268,000. Add the POA assessment to the monthly budget, and check current listings before relying on a number." },
  ],
  "pascagoula": [
    { q: "Is Pascagoula a good place to live?", a: `Pascagoula is the Jackson County seat, on the Mississippi Sound at the mouth of the Pascagoula River. It has Ingalls Shipbuilding and Chevron's Pascagoula Refinery, Singing River Hospital, Pascagoula Beach Park, the Round Island Lighthouse, the LaPointe-Krebs House and a historic downtown along the river. ${sources}` },
    { q: "What school district serves Pascagoula?", a: "The Pascagoula-Gautier School District, which earned a B in the 2025-26 Mississippi accountability results (released October 2026). Verify the attendance zone for any address with the district." },
    { q: "Do I need flood insurance in Pascagoula?", a: "It depends on the address. Flood zones vary near the river and the Sound, and much of the city flooded in Hurricane Katrina in 2005. Check the FEMA map for the exact parcel at msc.fema.gov and get a flood quote before you buy." },
    { q: "What do homes cost in Pascagoula?", a: "Redfin showed a median sale price of about $140,000 for the three months ending September 2026. Prices change, so check current listings before relying on a number." },
    { q: "How far is Pascagoula from Ocean Springs, Biloxi and Mobile?", a: "About 20 to 25 minutes to Ocean Springs, about 35 minutes to Biloxi and about 45 minutes to Mobile, Alabama. Drive times are approximate." },
  ],
  "moss-point": [
    { q: "Is Moss Point a good place to live?", a: `Moss Point is a river city in Jackson County where the Escatawpa River meets the Pascagoula River, with I-10 running through its north end. It has Riverfront Park with a boardwalk, pier and boat launch, several more river launches and parks, a National Register historic district and Trent Lott International Airport. ${sources}` },
    { q: "What school district serves Moss Point?", a: "The Moss Point Separate School District, which earned a C in the 2025-26 Mississippi accountability results (released October 2026), with a 96.2% graduation rate. Moss Point High School earned an A. Verify the attendance zone for any address with the district." },
    { q: "Do I need flood insurance in Moss Point?", a: "It depends on the address. Flooding along the Escatawpa and Pascagoula rivers here is driven mainly by storm surge, and parts of the city flooded in Hurricane Katrina. Check the FEMA map for the exact parcel at msc.fema.gov and get a flood quote before you buy." },
    { q: "What do homes cost in Moss Point?", a: "Redfin showed a median sale price of about $139,000 in September 2026, based on a small number of sales. Prices change, so check current listings before relying on a number." },
  ],
};
