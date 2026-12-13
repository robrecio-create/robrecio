// Rob's Google reviews, copied word for word from his Google Business Profile
// (Google Maps listing, read Dec 13, 2026). All 5 stars.
// Names: first name and last initial only, until each client OKs their full name.
// Don't edit the quote text. If a review changes on Google, copy it again.
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Rob+Recio/data=!4m2!3m1!1s0x0:0x9c04a02923574e96";
export const GOOGLE_REVIEW_COUNT = 11; // as shown on Google, Dec 13, 2026
export const GOOGLE_RATING = "5.0";

export interface Review {
  name: string;
  quote: string;
  when: string; // when posted, from the Google review notice emails / "x weeks ago" on Google
}

export const reviews: Review[] = [
  {
    name: "Devon M.",
    quote:
      "We're buying a home in Ocean Springs with Rob Recio and couldn't ask for a better real estate agent. He knows the Mississippi Gulf Coast market, helped us understand pricing in Ocean Springs, and always answers fast. If you're looking for a Realtor on the Gulf Coast, call Rob.",
    when: "November 2026",
  },
  {
    name: "Dominique Q.",
    quote:
      "Rob was so easy to work with. He took his time helping us find the perfect home. He walked us through every single step and made the process easy and stress free.",
    when: "November 2026",
  },
  {
    name: "Charleston W.",
    quote:
      "From our first call, Rob made us feel like more than a sale. He's patient, knows the Gulf Coast, Ocean Springs and Biloxi inside and out. If you need a real estate agent you can trust in South Mississippi, Rob's the one.",
    when: "November 2026",
  },
  {
    name: "Ali C.",
    quote:
      "Rob is my trusted Mississippi Realtor. He is trust worthy, smart, and can negotiate very well. I would recommend him to anyone looking to buy or sell in the Mississippi Gulf Coast.",
    when: "September 2026",
  },
  {
    name: "A Google reviewer",
    quote:
      "Rob knows the Mississippi Gulf Coast inside and out and he's someone you can actually trust. Honest, responsive, and easy to work with. Highly recommend for anyone buying or selling here.",
    when: "2026",
  },
];
