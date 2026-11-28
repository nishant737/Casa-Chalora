// Every contact detail on the site comes from here — edit once, updates everywhere.
const site = {
  name: 'Casa Chalora',
  tagline: 'A private villa in the green heart of North Goa',
  location: 'Candolim, North Goa',
  address: ['Casa Chalora, Candolim', 'North Goa – 403515, India'],

  phoneDisplay: '+91 78292 53671',
  // Digits only, with country code — used for tel: and WhatsApp links
  phoneDigits: '917829253671',
  email: 'casachalora@gmail.com',

  instagram: 'https://www.instagram.com/casachaloragoa/?hl=en',
  mapEmbed: 'https://maps.google.com/maps?q=Candolim+Beach+Goa+India&z=14&output=embed',
  mapLink: 'https://maps.google.com/?q=Candolim+North+Goa',

  checkIn: '2:00 PM',
  checkOut: '11:00 AM',
  maxGuests: 9,

  // Booking card
  priceFrom: 19999,          // per night, before taxes
  rating: 4.8,
  petFee: 1500,
  contactHours: '9 AM to 10 PM',
  host: {
    name: 'Joshua',
    note: 'Superhost on Airbnb, replies within an hour',
    // Put a photo in src/assets/images and import it here, e.g.
    // photo: require('./assets/images/joshua.jpg'),
    photo: null,
  },
};

export default site;
