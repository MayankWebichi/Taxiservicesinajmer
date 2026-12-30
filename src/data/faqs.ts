export interface FAQItem {
  question: string;
  answer: string;
  category: "General" | "Booking" | "Pricing" | "Routes";
}

export const faqs: FAQItem[] = [
  {
    question: "How can I book a taxi in Ajmer?",
    answer: "You can book a taxi in Ajmer in under 30 seconds by calling our 24/7 contact number +91 77373 14538 or messaging us on WhatsApp. Share your pickup location (Railway Station, Dargah, Pushkar, or hotel), destination, and date — no advance payment is required.",
    category: "Booking"
  },
  {
    question: "Is Ola or Uber available in Ajmer?",
    answer: "Ola and Uber have very limited, inconsistent cab availability in Ajmer — especially during early mornings, late nights, Urs festival days, and trips to Pushkar or outstation highways. Pre-booking with a verified local fleet like Taxi Services in Ajmer guarantees an on-time AC yellow-plate cab with zero cancellations or surge pricing.",
    category: "General"
  },
  {
    question: "Which taxi app works in Ajmer?",
    answer: "While national apps like Uber, Ola, MakeMyTrip, and Goibibo list rides in Ajmer, local cabs often cancel short or highway trips or ask for cash return fares. For instant confirmed rides across Ajmer, Pushkar, Dargah, and outstation routes, WhatsApp or direct call (+91 77373 14538) is the fastest and most reliable option.",
    category: "Booking"
  },
  {
    question: "Is Rapido in Ajmer?",
    answer: "Rapido bike-taxis and autos operate only intermittently within central Ajmer city lanes and are not practical for families, heavy luggage, elderly pilgrims, Pushkar hill-pass trips, or airport/outstation transfers. Private AC cabs from Taxi Services in Ajmer offer fixed safe transfers starting at ₹200 locally and ₹700 to Pushkar.",
    category: "General"
  },
  {
    question: "Which is the cheapest taxi service in Ajmer?",
    answer: "Direct local operators are significantly cheaper than app aggregators that add platform commissions. Taxi Services in Ajmer offers budget AC hatchbacks from ₹10/km, sedans from ₹11/km, local Dargah drops from ₹200, Ajmer to Pushkar at ₹700, Kishangarh Airport at ₹800, and Ajmer to Jaipur at ₹1,999 fixed with ₹0 advance.",
    category: "Pricing"
  },
  {
    question: "Is 24/7 taxi service available in Ajmer?",
    answer: "Yes! Our 24 hours / 7 days taxi service in Ajmer operates round the clock, including midnight train pickups at Ajmer Junction (AII), early-morning flights to Kishangarh or Jaipur Airport, and emergency outstation cabs with zero night surge fees.",
    category: "General"
  },
  {
    question: "What is the contact number for taxi service in Ajmer?",
    answer: "The 24/7 direct booking contact number for Taxi Services in Ajmer is +91 77373 14538 (Call & WhatsApp). Speak directly with our local dispatch desk — zero call-center holds.",
    category: "Booking"
  },
  {
    question: "Do you provide one-way taxi service in Ajmer for outstation?",
    answer: "Yes, we specialize in one-way taxi Ajmer rentals where you pay only for the single direction — zero return fare penalty. Popular outstation routes include Ajmer to Jaipur (₹1,999), Delhi IGI Airport (₹5,500), Udaipur (₹4,500), Jodhpur (₹3,500), and Sarwar Sharif (₹1,500 one-way / ₹2,000 return).",
    category: "Routes"
  },
  {
    question: "What is the fixed fare for an Ajmer to Jaipur taxi?",
    answer: "For the 135 km Ajmer to Jaipur route via NH 48, verified fixed fares are: Swift Dzire / Toyota Etios Sedan ₹1,999, Maruti Ertiga ₹3,000, Toyota Innova Crysta ₹4,500, and Tempo Traveller (13–17 Seater) ₹10,500. Highway FASTag tolls (~₹195–₹220) and parking are paid at actuals.",
    category: "Pricing"
  },
  {
    question: "Which vehicles are available in your fleet?",
    answer: "Our 100% air-conditioned commercial fleet includes hatchbacks (Toyota Glanza @ ₹10/km), sedans (Swift Dzire, Toyota Etios @ ₹11/km), 6-seater MPVs (Maruti Ertiga, Toyota Rumion @ ₹13/km, Kia Carens @ ₹14/km), Toyota Innova Crysta (@ ₹18/km), 13–27 seater Tempo Travellers, and Maharaja Force Urbania vans.",
    category: "General"
  },
  {
    question: "What is your cancellation policy?",
    answer: "We offer free cancellation on taxi bookings. Simply message us on WhatsApp or call +91 77373 14538 in advance if your train or flight plans change.",
    category: "Booking"
  },
  {
    question: "Which areas do you serve in Ajmer and Pushkar?",
    answer: "We provide 24/7 doorstep pickup across Ajmer Junction Railway Station (Exit 1 & 2), Dargah Sharif, Vaishali Nagar, Panchsheel Nagar, Pushkar, Kishangarh Airport (KQH), and Sarwar Sharif.",
    category: "General"
  }
];
