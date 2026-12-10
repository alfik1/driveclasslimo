/** English text of every inner page. Headings use the search phrases from the SEO strategy. */
import type { PagesContent } from "../types";

const pages: PagesContent = {
  landing: {
    riyadh: {
      title: "Riyadh Chauffeur Service",
      intro:
        "Chauffeur Service Riyadh from Drive Class Limo: a private driver and luxury car for airport, business, VIP and city travel.",
      imageAlt: "GMC car for luxury chauffeur service in Riyadh",
      lead: [
        "Drive Class Limo provides premium chauffeur and limousine services in Riyadh. Book one transfer, a day of meetings or regular rides for your company.",
        "Tell us where and when to collect you. We confirm the vehicle and price before the trip, so you know what to expect.",
      ],
      details: [
        "Pickup address or airport terminal",
        "Drop-off address or list of stops",
        "Date, time and flight number if you are flying",
        "Number of passengers and bags",
      ],
      servicesTitle: "Chauffeur and limousine services in Riyadh",
      services: [
        {
          title: "Chauffeur Service Riyadh",
          text: "A professional driver and car for single transfers or a planned day across the city.",
        },
        {
          title: "Private Chauffeur Riyadh",
          text: "Your own chauffeur for meetings, family visits, shopping and appointments.",
        },
        {
          title: "Luxury Chauffeur Riyadh",
          text: "Premium sedans and SUVs for guests who want extra comfort and privacy.",
        },
        {
          title: "Limousine Service Riyadh",
          text: "Limousine travel for business, special occasions and important arrivals.",
        },
        {
          title: "Car with Driver Riyadh",
          text: "Book a car with a driver and travel without parking or navigating yourself.",
        },
        {
          title: "Private Driver Riyadh",
          text: "A private driver for the route and schedule you choose.",
        },
        {
          title: "Executive Car Service Riyadh",
          text: "Executive transport between offices, hotels, venues and the airport.",
          page: "corporate",
        },
        {
          title: "VIP Transport Riyadh",
          text: "VIP transportation with pickup times and stops agreed in advance.",
          page: "vip",
        },
        {
          title: "Airport Transfer Riyadh",
          text: "Pickup and drop-off at King Khalid International Airport (RUH).",
          page: "airport",
        },
        {
          title: "Riyadh Airport Chauffeur",
          text: "Share your flight details and agree a meeting point with your chauffeur.",
          page: "airport",
        },
        {
          title: "Corporate Transportation Riyadh",
          text: "Planned rides for employees, visiting clients and delegations.",
          page: "corporate",
        },
      ],
      extra: {
        title: "GCC road transfers from Riyadh",
        items: [
          { title: "Riyadh to Doha Chauffeur", text: "Private road transfer from Riyadh to Qatar.", page: "qatar" },
          { title: "Riyadh to Manama Chauffeur", text: "Travel from Riyadh to Bahrain by private car.", page: "bahrain" },
          { title: "Riyadh to Dubai Private Transfer", text: "Door-to-door road travel to the UAE.", page: "uae" },
        ],
      },
      faqs: [
        {
          question: "Who provides the best luxury chauffeur service in Riyadh?",
          answer:
            "Drive Class Limo provides luxury chauffeur service in Riyadh. The best choice depends on your trip, so compare the vehicle offered, the confirmed price and how easy the company is to reach. Send us your route and date for a quote.",
        },
        {
          question: "Can I book a car with a driver for several stops in Riyadh?",
          answer:
            "Yes. List your stops and expected finishing time in the request, and we confirm the vehicle and price for that schedule.",
        },
        {
          question: "How do I book a private driver in Riyadh?",
          answer:
            "Use the online booking form or send a WhatsApp message with your pickup, drop-off, date, time and number of passengers.",
        },
      ],
    },
    dammam: {
      title: "Dammam Chauffeur Service",
      intro:
        "Chauffeur Service Dammam from Drive Class Limo: private driver, limousine and airport transfers in Dammam, Al Khobar and Dhahran.",
      imageAlt: "GMC car for private chauffeur service in Dammam",
      lead: [
        "Drive Class Limo arranges chauffeur travel in Dammam and across the Eastern Province, for residents, families, business guests and visitors.",
        "Dammam is also a convenient starting point for road trips to Bahrain and Qatar. Ask for a one-way or return transfer.",
      ],
      details: [
        "Pickup address or airport",
        "Drop-off address or destination city",
        "Date, time and flight number if you are flying",
        "Number of passengers and bags",
      ],
      servicesTitle: "Chauffeur and limousine services in Dammam",
      services: [
        {
          title: "Chauffeur Service Dammam",
          text: "A professional driver and car for transfers and full schedules in Dammam.",
        },
        { title: "Private Chauffeur Dammam", text: "Your own chauffeur for work, family and personal travel." },
        {
          title: "Luxury Car with Driver Dammam",
          text: "Premium sedans and SUVs booked together with a driver.",
        },
        { title: "Limousine Service Dammam", text: "Limousine travel for arrivals, meetings and occasions." },
        { title: "Private Driver Dammam", text: "A private driver for the stops and timing you choose." },
        {
          title: "Airport Transfer Dammam",
          text: "Pickup and drop-off at King Fahd International Airport (DMM).",
          page: "airport",
        },
        {
          title: "Dammam Airport Chauffeur",
          text: "Share your flight details and agree a meeting point with your chauffeur.",
          page: "airport",
        },
        {
          title: "Executive Transport Dammam",
          text: "Executive rides between offices, industrial sites, hotels and the airport.",
          page: "corporate",
        },
        { title: "VIP Chauffeur Dammam", text: "VIP travel with a planned schedule and chosen vehicle.", page: "vip" },
        {
          title: "Corporate Transportation Dammam",
          text: "Regular or one-off rides for company teams and guests.",
          page: "corporate",
        },
      ],
      extra: {
        title: "Al Khobar, Dhahran and cross-border routes",
        items: [
          { title: "Chauffeur Service Khobar", text: "Private rides for homes, offices and hotels in Al Khobar.", page: "khobar" },
          { title: "Chauffeur Service Dhahran", text: "Chauffeur travel for business and family trips in Dhahran.", page: "khobar" },
          { title: "Dammam to Bahrain Private Transfer", text: "Travel privately over the King Fahd Causeway.", page: "bahrain" },
          { title: "Dammam to Doha Transfer", text: "Private road transfer from Dammam to Qatar.", page: "qatar" },
        ],
      },
      faqs: [
        {
          question: "Where can I hire a private driver in Dammam?",
          answer:
            "You can hire a private driver in Dammam from Drive Class Limo through the online booking form, WhatsApp or phone. Share your pickup, destination, date and time to get a price.",
        },
        {
          question: "Do you serve Al Khobar and Dhahran too?",
          answer: "Yes. Chauffeur bookings in Dammam can start or end in Al Khobar and Dhahran.",
        },
        {
          question: "Can I book a Dammam airport pickup in advance?",
          answer:
            "Yes. Send your flight number, arrival time and destination, and agree the meeting point before you fly.",
        },
      ],
    },
    khobar: {
      title: "Al Khobar Chauffeur Service",
      intro:
        "Chauffeur Service Khobar and Dhahran: a private car with driver for business, family, airport and cross-border travel.",
      imageAlt: "GMC cars for chauffeur service in Al Khobar",
      lead: [
        "Drive Class Limo provides chauffeur and limousine travel in Al Khobar and Dhahran, with pickups from homes, hotels and offices.",
        "Dammam airport and the King Fahd Causeway to Bahrain are both within reach, so one booking can cover your whole journey.",
      ],
      details: [
        "Pickup address in Al Khobar or Dhahran",
        "Destination or list of stops",
        "Date, time and flight number if you are flying",
        "Number of passengers and bags",
      ],
      servicesTitle: "Chauffeur services in Al Khobar and Dhahran",
      services: [
        { title: "Chauffeur Service Khobar", text: "A driver and car for transfers and planned schedules in Al Khobar." },
        { title: "Chauffeur Service Dhahran", text: "Private rides to offices, campuses, hotels and homes in Dhahran." },
        { title: "Private Driver Al Khobar", text: "A private driver for shopping, visits and appointments." },
        { title: "Limousine Service Al Khobar", text: "Limousine travel for special arrivals and occasions." },
        {
          title: "Dammam Airport Chauffeur from Khobar",
          text: "Transfers between Al Khobar, Dhahran and King Fahd International Airport.",
          page: "airport",
        },
        {
          title: "Al Khobar to Bahrain Transfer",
          text: "Cross-border travel over the King Fahd Causeway by private car.",
          page: "bahrain",
        },
      ],
      faqs: [
        {
          question: "Can I book a chauffeur from Al Khobar to Dammam airport?",
          answer: "Yes. Send your pickup address and flight time, and we confirm the pickup time, vehicle and price.",
        },
        {
          question: "Is a chauffeur available in Dhahran?",
          answer: "You can request chauffeur service in Dhahran for single transfers, business schedules and airport rides.",
        },
        {
          question: "Can I travel from Al Khobar to Bahrain by private car?",
          answer:
            "You can request a private transfer. All passengers need valid travel documents, and we confirm the route and requirements before booking.",
        },
      ],
    },
    airport: {
      title: "Airport Transfers",
      intro:
        "Airport Transfer Riyadh and Airport Transfer Dammam with a chauffeur booked around your flight.",
      imageAlt: "GMC car for airport transfers in Riyadh and Dammam",
      lead: [
        "Drive Class Limo arranges private airport pickup and drop-off for King Khalid International Airport in Riyadh and King Fahd International Airport in Dammam.",
        "Send your flight number when you book and agree where your driver will meet you.",
      ],
      details: [
        "Airport and terminal",
        "Flight number and arrival or departure time",
        "Hotel, home or office address",
        "Number of passengers and bags",
      ],
      servicesTitle: "Airport chauffeur services",
      services: [
        { title: "Airport Transfer Riyadh", text: "Private rides to and from Riyadh airport (RUH).", page: "riyadh" },
        { title: "Riyadh Airport Chauffeur", text: "A chauffeur for arrivals, departures and onward meetings." },
        { title: "Airport Transfer Dammam", text: "Private rides to and from Dammam airport (DMM).", page: "dammam" },
        { title: "Dammam Airport Chauffeur", text: "Airport travel for Dammam, Al Khobar and Dhahran." },
        { title: "Executive airport transfers", text: "Planned pickups for business travellers and company guests.", page: "corporate" },
        { title: "VIP airport transportation", text: "A chosen vehicle and agreed meeting plan for VIP arrivals.", page: "vip" },
      ],
      faqs: [
        {
          question: "Which company provides executive airport transfers in Riyadh?",
          answer:
            "Drive Class Limo provides executive airport transfers in Riyadh. Send your flight number, time, destination and passenger count to receive a price.",
        },
        {
          question: "What happens if my flight time changes?",
          answer: "Send us the new time on WhatsApp or by phone as soon as you know it, so the pickup can be rearranged.",
        },
        {
          question: "Which vehicle should I choose for airport luggage?",
          answer: "A sedan suits one to three travellers with light luggage. Choose an SUV or van for larger groups or many bags.",
        },
      ],
    },
    corporate: {
      title: "Corporate Chauffeur Service",
      intro:
        "Corporate Transportation Riyadh and Dammam: executive travel for your team, clients and delegations.",
      imageAlt: "GMC cars for corporate chauffeur service",
      lead: [
        "Drive Class Limo supports companies with planned chauffeur transport in Riyadh, Dammam, Al Khobar and Dhahran.",
        "Send one schedule for your visitors or staff and we confirm the vehicles, pickup times and price.",
      ],
      details: [
        "Company name and contact person",
        "Schedule of dates, times and addresses",
        "Number of travellers in each trip",
        "Vehicle preference and special requirements",
      ],
      servicesTitle: "Executive transportation for business",
      services: [
        { title: "Corporate Transportation Riyadh", text: "Staff and guest transport for offices and events in Riyadh.", page: "riyadh" },
        { title: "Corporate Transportation Dammam", text: "Business travel across Dammam and the Eastern Province.", page: "dammam" },
        { title: "Executive Car Service Riyadh", text: "Executive cars between meetings, hotels and the airport." },
        { title: "Executive Transport Dammam", text: "Planned executive rides to offices and industrial sites." },
        { title: "Airport pickup for company guests", text: "Arrivals coordinated from flight details you share.", page: "airport" },
        { title: "Business travel across the GCC", text: "Cross-border road transfers for teams and executives.", page: "gcc" },
      ],
      faqs: [
        {
          question: "Can one contact book rides for our whole company?",
          answer: "Yes. Send the schedule from one contact person, and list each traveller, time and address.",
        },
        {
          question: "Can we arrange regular transport?",
          answer: "Tell us the days, times and routes you need. We confirm what can be provided and the price for that plan.",
        },
        {
          question: "Do you transport delegations?",
          answer: "Share the group size and programme, and we propose suitable vehicles for the delegation.",
        },
      ],
    },
    vip: {
      title: "VIP Transportation",
      intro:
        "VIP Transport Riyadh and VIP Chauffeur Dammam: private, planned travel for important guests.",
      imageAlt: "GMC car for VIP transportation",
      lead: [
        "Drive Class Limo arranges VIP transportation for senior guests, families and special occasions.",
        "The vehicle, pickup times and stops are agreed before the day, so the journey runs to your plan.",
      ],
      details: [
        "Programme with times and addresses",
        "Preferred vehicle",
        "Number of guests and vehicles",
        "Privacy, greeting or luggage requirements",
      ],
      servicesTitle: "VIP chauffeur services",
      services: [
        { title: "VIP Transport Riyadh", text: "VIP travel between airport, hotel, venue and residence in Riyadh.", page: "riyadh" },
        { title: "VIP Chauffeur Dammam", text: "A private chauffeur for VIP guests in Dammam and nearby cities.", page: "dammam" },
        { title: "Luxury Chauffeur Riyadh", text: "Premium vehicles with a driver for a comfortable journey." },
        { title: "VIP airport arrivals", text: "An agreed meeting plan based on the flight details.", page: "airport" },
        { title: "Events and occasions", text: "One car or several cars for conferences, official visits and private events." },
        { title: "Luxury International Road Transfer", text: "Private cross-border travel between GCC countries.", page: "gcc" },
      ],
      faqs: [
        {
          question: "Can I request a particular vehicle?",
          answer: "Yes. Name your preferred vehicle in the request and we confirm availability before you book.",
        },
        {
          question: "How early should I book VIP transport?",
          answer: "Send your programme as early as you can, especially for several vehicles or busy event dates.",
        },
        {
          question: "Can the schedule change during the day?",
          answer: "Tell your contact about changes as early as possible. We confirm whether the new plan affects timing or price.",
        },
      ],
    },
    gcc: {
      title: "GCC Cross-Border Transfers",
      intro:
        "GCC Cross Border Chauffeur Service from Saudi Arabia to Qatar, Bahrain, the UAE, Kuwait and Oman.",
      imageAlt: "GMC cars for GCC cross-border limousine service",
      lead: [
        "Travel between Gulf countries by private road transfer, from your door to your destination, without changing vehicles at an airport.",
        "Border rules and permits differ for each route. We confirm route availability, vehicle and price before your booking is accepted.",
      ],
      details: [
        "Pickup and destination addresses",
        "Travel date, time and one-way or return",
        "Nationality and visa status of each passenger",
        "Number of passengers and bags",
      ],
      servicesTitle: "International chauffeur services",
      services: [
        { title: "GCC Cross Border Chauffeur Service", text: "A private car and driver for road travel between Gulf countries." },
        { title: "Cross Border Limousine Service", text: "Limousine comfort on international road journeys." },
        { title: "International Chauffeur Service", text: "One booking from a Saudi pickup to an address abroad." },
        { title: "GCC Intercity Chauffeur Service", text: "Transfers between major Saudi and Gulf cities." },
        { title: "Luxury International Road Transfer", text: "Premium vehicles for long-distance private travel." },
      ],
      extra: {
        title: "Cross-border routes",
        items: [
          { title: "Saudi to Qatar Private Transfer", text: "Riyadh to Doha Limousine and Dammam to Doha Limousine.", page: "qatar" },
          { title: "Saudi to Bahrain Chauffeur", text: "Riyadh to Manama Chauffeur and Dammam to Manama Transfer.", page: "bahrain" },
          { title: "Saudi to UAE Chauffeur", text: "Riyadh to Dubai and Riyadh to Abu Dhabi Transfer.", page: "uae" },
          { title: "Saudi to Kuwait Chauffeur", text: "Riyadh to Kuwait City Chauffeur.", page: "kuwait" },
          { title: "Saudi to Oman Private Transfer", text: "Riyadh to Muscat Chauffeur.", page: "oman" },
        ],
      },
      faqs: [
        {
          question: "Which company offers GCC cross-border transportation?",
          answer:
            "Drive Class Limo takes requests for GCC cross-border transportation from Saudi Arabia to Qatar, Bahrain, the UAE, Kuwait and Oman. Each route is confirmed before booking.",
        },
        {
          question: "What documents do passengers need?",
          answer:
            "Each passenger needs the passport or accepted ID, and any visa or permit required by the destination country. Check the current official rules before travel.",
        },
        {
          question: "Can I book a return journey?",
          answer: "Yes. Add the return date and time to your request so both directions can be quoted.",
        },
      ],
    },
    qatar: {
      title: "Saudi Arabia to Qatar",
      intro: "Saudi to Qatar Private Transfer: travel from Riyadh or Dammam to Doha by private car with a driver.",
      imageAlt: "GMC car for Saudi to Qatar private transfer",
      lead: [
        "Request a private road transfer from Saudi Arabia to Qatar. The usual land route crosses at Salwa on the Saudi side and Abu Samra on the Qatari side.",
        "We confirm route availability, vehicle, price and pickup time before your trip.",
      ],
      details: [
        "Pickup address in Saudi Arabia",
        "Destination address in Qatar",
        "Date, time and one-way or return",
        "Passports and entry permission for all passengers",
      ],
      servicesTitle: "Riyadh and Dammam to Doha",
      services: [
        { title: "Riyadh to Doha Chauffeur", text: "A private chauffeur from your Riyadh address to Doha." },
        { title: "Riyadh to Doha Limousine", text: "Long-distance limousine travel with room to relax or work." },
        { title: "Dammam to Doha Transfer", text: "Private transfer from the Eastern Province to Qatar." },
        { title: "Dammam to Doha Limousine", text: "Limousine pickup in Dammam, Al Khobar or Dhahran." },
      ],
      extra: {
        title: "Before you travel",
        items: [
          { title: "Border crossing", text: "Allow time for passport and vehicle checks at Salwa and Abu Samra." },
          { title: "Entry rules", text: "Confirm visa or entry requirements for every nationality with official Qatari sources." },
          { title: "Stops", text: "Tell us in advance if you need prayer, meal or rest stops." },
        ],
      },
      faqs: [
        {
          question: "Can I hire a private car from Riyadh to Doha?",
          answer:
            "Yes, you can request a private car with driver from Riyadh to Doha from Drive Class Limo. We confirm availability, price and travel requirements before booking.",
        },
        {
          question: "Can the pickup be at Riyadh airport?",
          answer: "Include your flight number and arrival time in the request and we confirm whether the pickup can start at the airport.",
        },
      ],
    },
    bahrain: {
      title: "Saudi Arabia to Bahrain",
      intro: "Saudi to Bahrain Chauffeur: private road travel to Manama over the King Fahd Causeway.",
      imageAlt: "GMC car for Saudi to Bahrain chauffeur transfer",
      lead: [
        "The King Fahd Causeway links the Al Khobar area with Bahrain, which makes a private car a direct way to travel between the two countries.",
        "Request pickup in Dammam, Al Khobar, Dhahran or Riyadh. We confirm the route, vehicle and price before your trip.",
      ],
      details: [
        "Pickup address in Saudi Arabia",
        "Destination address in Bahrain",
        "Date, time and one-way or return",
        "Passports and entry permission for all passengers",
      ],
      servicesTitle: "Dammam and Riyadh to Manama",
      services: [
        { title: "Dammam to Bahrain Private Transfer", text: "Door-to-door travel from Dammam to your address in Bahrain." },
        { title: "Dammam to Manama Transfer", text: "A private car and driver from Dammam to Manama." },
        { title: "Riyadh to Manama Chauffeur", text: "Long-distance chauffeur travel from Riyadh to Bahrain." },
        { title: "Al Khobar to Bahrain chauffeur", text: "Pickup close to the causeway in Al Khobar and Dhahran." },
      ],
      extra: {
        title: "Before you travel",
        items: [
          { title: "Causeway checks", text: "Allow time for border checks, which can be busy at weekends and holidays." },
          { title: "Entry rules", text: "Confirm visa requirements for every nationality with official Bahraini sources." },
          { title: "Return trip", text: "Add your return time to the request so it can be quoted with the outbound ride." },
        ],
      },
      faqs: [
        {
          question: "How can I travel privately from Dammam to Bahrain?",
          answer:
            "Book a private car with driver and travel by road over the King Fahd Causeway. Send Drive Class Limo your pickup, destination, date and passenger details, and carry valid travel documents.",
        },
        {
          question: "Do passengers need to leave the car at the border?",
          answer: "Border procedures are set by the authorities and can change. Follow the officers' instructions and keep documents ready.",
        },
      ],
    },
    uae: {
      title: "Saudi Arabia to UAE",
      intro: "Saudi to UAE Chauffeur: private road transfer to Dubai and Abu Dhabi.",
      imageAlt: "GMC cars for Saudi to UAE chauffeur transfer",
      lead: [
        "Request a long-distance private transfer from Saudi Arabia to the United Arab Emirates. The main land route crosses at Al Batha on the Saudi side and Al Ghuwaifat on the UAE side.",
        "This is a long road journey. We confirm availability, stops, vehicle and price before booking.",
      ],
      details: [
        "Pickup address in Saudi Arabia",
        "Destination address in the UAE",
        "Date, time and one-way or return",
        "Passports and visas for all passengers",
      ],
      servicesTitle: "Riyadh to Dubai and Abu Dhabi",
      services: [
        { title: "Riyadh to Dubai Private Transfer", text: "A private car and driver from Riyadh to your address in Dubai." },
        { title: "Riyadh to Abu Dhabi Transfer", text: "Door-to-door road travel from Riyadh to Abu Dhabi." },
        { title: "Saudi to UAE Chauffeur", text: "Chauffeur travel from Riyadh or the Eastern Province." },
      ],
      extra: {
        title: "Before you travel",
        items: [
          { title: "Journey planning", text: "Agree rest, meal and prayer stops before departure." },
          { title: "Entry rules", text: "Confirm visa requirements for every nationality with official UAE sources." },
          { title: "Vehicle choice", text: "An SUV gives more space for a long journey with luggage." },
        ],
      },
      faqs: [
        {
          question: "Can I travel from Riyadh to Dubai by private car?",
          answer: "You can request the transfer. We confirm route availability, price and requirements before you book.",
        },
        {
          question: "Is the price for the car or per passenger?",
          answer: "Ask for the quote with your passenger count. Your confirmation states what the price covers.",
        },
      ],
    },
    kuwait: {
      title: "Saudi Arabia to Kuwait",
      intro: "Saudi to Kuwait Chauffeur: private road transfer from Riyadh or Dammam to Kuwait City.",
      imageAlt: "GMC car for Saudi to Kuwait chauffeur transfer",
      lead: [
        "Request a private car with driver from Saudi Arabia to Kuwait. Road travel from the Eastern Province commonly uses the Al Khafji crossing.",
        "We confirm route availability, vehicle, price and pickup time before your trip.",
      ],
      details: [
        "Pickup address in Saudi Arabia",
        "Destination address in Kuwait",
        "Date, time and one-way or return",
        "Passports and visas for all passengers",
      ],
      servicesTitle: "Riyadh and Dammam to Kuwait City",
      services: [
        { title: "Riyadh to Kuwait City Chauffeur", text: "A private chauffeur from Riyadh to Kuwait City." },
        { title: "Saudi to Kuwait Chauffeur", text: "Door-to-door cross-border travel by private car." },
        { title: "Dammam to Kuwait transfer", text: "Pickup in Dammam, Al Khobar or Dhahran for Kuwait." },
      ],
      extra: {
        title: "Before you travel",
        items: [
          { title: "Border checks", text: "Allow time for passport and vehicle checks at the crossing." },
          { title: "Entry rules", text: "Confirm visa requirements for every nationality with official Kuwaiti sources." },
          { title: "Stops", text: "Tell us in advance if you need prayer, meal or rest stops." },
        ],
      },
      faqs: [
        {
          question: "Can I book a car from Riyadh to Kuwait City?",
          answer: "You can request the transfer with your date and passenger details. We confirm availability and price first.",
        },
        {
          question: "How far ahead should I send the request?",
          answer: "As early as possible, so documents and the route can be checked before departure.",
        },
      ],
    },
    oman: {
      title: "Saudi Arabia to Oman",
      intro: "Saudi to Oman Private Transfer: long-distance chauffeur travel from Riyadh to Muscat.",
      imageAlt: "GMC car for Saudi to Oman private transfer",
      lead: [
        "Request a private road transfer from Saudi Arabia to Oman. A direct highway crosses the Rub' al Khali (Empty Quarter) between the two countries.",
        "This is a very long journey. We confirm availability, route, stops, vehicle and price before booking.",
      ],
      details: [
        "Pickup address in Saudi Arabia",
        "Destination address in Oman",
        "Date, time and one-way or return",
        "Passports and visas for all passengers",
      ],
      servicesTitle: "Riyadh to Muscat",
      services: [
        { title: "Riyadh to Muscat Chauffeur", text: "A private chauffeur from Riyadh to your address in Muscat." },
        { title: "Saudi to Oman Private Transfer", text: "Door-to-door cross-border travel with one vehicle." },
        { title: "Long-distance GCC travel", text: "Luxury SUV travel with planned rest stops." },
      ],
      extra: {
        title: "Before you travel",
        items: [
          { title: "Desert highway", text: "Services are far apart on the route, so stops are planned in advance." },
          { title: "Entry rules", text: "Confirm visa requirements for every nationality with official Omani sources." },
          { title: "Timing", text: "Share your preferred departure time and any arrival deadline." },
        ],
      },
      faqs: [
        {
          question: "Can I travel from Riyadh to Muscat by private car?",
          answer: "You can request the transfer. We confirm route availability, price and travel requirements before you book.",
        },
        {
          question: "Which vehicle suits this journey?",
          answer: "A luxury SUV offers more space for a long road trip. We confirm the vehicle with your quote.",
        },
      ],
    },
  },
  fleet: {
    title: "Our Fleet",
    intro: "Sedans, SUVs and vans for chauffeur service in Riyadh, Dammam and across the GCC.",
    detailsTitle: "Choosing your vehicle",
    details: [
      { title: "Passengers", text: "Count every traveller, including children who need their own seat." },
      { title: "Luggage", text: "Tell us about large cases and bulky items so the car has enough space." },
      { title: "Journey", text: "For long cross-border trips, a larger vehicle adds room and comfort." },
    ],
    faqs: [
      {
        question: "Does every vehicle come with a driver?",
        answer: "Yes. Vehicles are booked as a chauffeur service, not as a car rental without a driver.",
      },
      {
        question: "Is the exact car model guaranteed?",
        answer: "Ask for the model you prefer. Your booking confirmation states the vehicle for your trip.",
      },
    ],
  },
  booking: {
    title: "Online Booking",
    intro: "Book a chauffeur in Riyadh, Dammam, Al Khobar or across the GCC. Send your reservation on WhatsApp or by email.",
    stepsTitle: "How booking works",
    steps: [
      { title: "Send your trip", text: "Choose the service and car, then add pickup, drop-off, date and time." },
      { title: "Receive your price", text: "We check availability and reply with the vehicle and price." },
      { title: "Confirm", text: "Your booking is set once you accept and we confirm it." },
    ],
    faqs: [
      {
        question: "Is my booking confirmed when I send the form?",
        answer: "No. The form sends your request. The booking is set after we confirm vehicle and price.",
      },
      {
        question: "Can I change or cancel a booking?",
        answer: "Contact us on WhatsApp or by phone. Your confirmation explains the terms for your trip.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    intro: "Quick answers about booking a chauffeur, airport transfers, VIP and corporate travel, and GCC cross-border road transfers.",
    jumpLabel: "Jump to a topic",
    groups: [
      {
        id: "booking",
        title: "Booking and prices",
        items: [
          {
            question: "How do I book a chauffeur with Drive Class Limo?",
            answer:
              "Open the booking panel, choose your service and car, then add pickup, drop-off, date, time and passengers. Send it on WhatsApp or by email, or call us.",
          },
          {
            question: "Is my booking confirmed when I send the request?",
            answer:
              "No. Your request tells us what you need. The booking is set after we confirm the vehicle and price with you.",
          },
          {
            question: "When do I get the price?",
            answer: "We reply with the vehicle and price before the trip, so you know what to expect before you ride.",
          },
          {
            question: "Can I change or cancel a booking?",
            answer: "Contact us on WhatsApp or by phone as early as possible. Your confirmation explains the terms for your trip.",
          },
        ],
      },
      {
        id: "airport",
        title: "Airport transfers",
        items: [
          {
            question: "Which airports do you serve?",
            answer: "We take airport transfer requests for Riyadh and Dammam, including trips to and from Al Khobar and Dhahran.",
          },
          {
            question: "Will the driver know if my flight is late?",
            answer: "Send your flight number with your request. We use it to plan your pickup time.",
          },
          {
            question: "What should I send for an airport pickup?",
            answer: "Send the airport or terminal, your drop-off address, date, time, flight number, passengers and bags.",
          },
        ],
      },
      {
        id: "chauffeur",
        title: "Chauffeurs and cars",
        items: [
          {
            question: "Does every vehicle come with a driver?",
            answer: "Yes. Vehicles are booked as a chauffeur service, not as a car rental without a driver.",
          },
          {
            question: "Which cars can I choose from?",
            answer:
              "Standard, business and luxury sedans, luxury SUVs, GMC vehicles, minivans and luxury minivans. Open our fleet page to see photos of each one.",
          },
          {
            question: "Can I hire a private driver for a full day?",
            answer: "Yes. Tell us your plan for the day and we confirm the car and price. This works well for meetings, shopping and family visits.",
          },
          {
            question: "Is the exact car model guaranteed?",
            answer: "Ask for the model you prefer. Your booking confirmation states the vehicle for your trip.",
          },
        ],
      },
      {
        id: "business",
        title: "Corporate and VIP travel",
        items: [
          {
            question: "Can one contact book rides for our whole company?",
            answer: "Yes. Send the schedule from one contact person and list each traveller, time and address.",
          },
          {
            question: "Do you take VIP and delegation bookings?",
            answer: "Yes. For VIP guests and groups we recommend our luxury SUVs and luxury minivans. Tell us the number of guests and bags.",
          },
          {
            question: "Can the plan change after I book?",
            answer: "Tell your contact about changes as early as possible. We confirm whether the new plan affects timing or price.",
          },
        ],
      },
      {
        id: "gcc",
        title: "GCC cross-border transfers",
        items: [
          {
            question: "Which countries can I travel to from Saudi Arabia?",
            answer: "We take requests for road transfers from Saudi Arabia to Qatar, Bahrain, the UAE, Kuwait and Oman.",
          },
          {
            question: "Do I need documents for a cross-border trip?",
            answer: "All passengers need valid travel documents. We confirm the route and requirements before the booking is accepted.",
          },
          {
            question: "Is it one car for the whole journey?",
            answer: "Yes. We plan one vehicle from your Saudi pickup to your destination, so you do not change cars on the way.",
          },
          {
            question: "Is every GCC route always available?",
            answer: "Border rules and permits differ for each route. We confirm availability, vehicle and price before your booking is accepted.",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contact Us",
    intro: "Ask for a price or arrange a chauffeur in Riyadh, Dammam or across the GCC.",
  },
};

export default pages;
