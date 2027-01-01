// Shared by the public calculator (script.js) and Owner Studio (admin.js).
// Only put confirmed fares here. A route that is missing shows "Ask for a quote".
const FARE_PICKUPS = ['cmb-airport', 'colombo-city', 'negombo', 'kandy', 'galle', 'mirissa', 'ella', 'sigiriya', 'jaffna'];
const FARE_PLACES = {
  'cmb-airport': 'Colombo Airport', 'colombo-city': 'Colombo City', negombo: 'Negombo', kandy: 'Kandy',
  galle: 'Galle', mirissa: 'Mirissa', ella: 'Ella', sigiriya: 'Sigiriya', jaffna: 'Jaffna',
  'nuwara-eliya': 'Nuwara Eliya', yala: 'Yala', trincomalee: 'Trincomalee', arugambay: 'Arugam Bay'
};

// Base pricing in USD for standard Sedan
const ROUTE_DATA = {
  // From Colombo Airport (CMB)
  'cmb-airport': {
    'galle': { min: 65, max: 85, time: '2 hrs 15 mins', dist: '155 km', via: 'via E01 Southern Expressway' },
    'mirissa': { min: 75, max: 95, time: '2 hrs 35 mins', dist: '175 km', via: 'via E01 Southern Expressway' },
    'kandy': { min: 55, max: 70, time: '3 hrs 00 mins', dist: '115 km', via: 'via Central Expressway & A1' },
    'nuwara-eliya': { min: 75, max: 95, time: '4 hrs 30 mins', dist: '165 km', via: 'via Gampola & Hatton' },
    'ella': { min: 95, max: 120, time: '5 hrs 00 mins', dist: '215 km', via: 'via E01 & Wellawaya' },
    'sigiriya': { min: 70, max: 90, time: '3 hrs 30 mins', dist: '150 km', via: 'via Kurunegala & Dambulla' },
    'yala': { min: 110, max: 135, time: '4 hrs 15 mins', dist: '245 km', via: 'via E01 Expressway' },
    'trincomalee': { min: 105, max: 130, time: '5 hrs 15 mins', dist: '240 km', via: 'via Habarana & Kantale' },
    'arugambay': { min: 135, max: 165, time: '6 hrs 30 mins', dist: '320 km', via: 'via Monaragala' },
    'colombo-city': { min: 25, max: 35, time: '45 mins', dist: '35 km', via: 'via Katunayake Expressway' },
    'jaffna': { min: 160, max: 195, time: '6 hrs 45 mins', dist: '380 km', via: 'via A9 Highway' }
  },

  // From Colombo City
  'colombo-city': {
    'galle': { min: 55, max: 75, time: '1 hr 55 mins', dist: '125 km', via: 'via E01 Southern Expressway' },
    'mirissa': { min: 65, max: 85, time: '2 hrs 15 mins', dist: '150 km', via: 'via E01 Southern Expressway' },
    'kandy': { min: 50, max: 68, time: '3 hrs 15 mins', dist: '120 km', via: 'via A1 Highway' },
    'nuwara-eliya': { min: 75, max: 95, time: '4 hrs 45 mins', dist: '170 km', via: 'via Avissawella & Hatton' },
    'ella': { min: 95, max: 120, time: '5 hrs 15 mins', dist: '220 km', via: 'via E01 Expressway' },
    'sigiriya': { min: 75, max: 95, time: '4 hrs 00 mins', dist: '175 km', via: 'via Kurunegala' },
    'yala': { min: 105, max: 130, time: '4 hrs 30 mins', dist: '260 km', via: 'via E01 Expressway' },
    'cmb-airport': { min: 25, max: 35, time: '45 mins', dist: '35 km', via: 'via Katunayake Expressway' },
    'jaffna': { min: 165, max: 200, time: '7 hrs 15 mins', dist: '395 km', via: 'via A9 Highway' }
  },

  // From Negombo
  'negombo': {
    'galle': { min: 68, max: 88, time: '2 hrs 25 mins', dist: '165 km', via: 'via Expressway' },
    'mirissa': { min: 78, max: 98, time: '2 hrs 45 mins', dist: '185 km', via: 'via Expressway' },
    'kandy': { min: 55, max: 70, time: '3 hrs 00 mins', dist: '110 km', via: 'via Giriulla' },
    'sigiriya': { min: 70, max: 90, time: '3 hrs 20 mins', dist: '145 km', via: 'via Kurunegala' },
    'ella': { min: 98, max: 125, time: '5 hrs 15 mins', dist: '225 km', via: 'via Expressway' },
    'cmb-airport': { min: 15, max: 20, time: '20 mins', dist: '12 km', via: 'via Airport Road' }
  },

  // From Kandy
  'kandy': {
    'nuwara-eliya': { min: 45, max: 60, time: '2 hrs 30 mins', dist: '75 km', via: 'via Ramboda Falls scenic pass' },
    'ella': { min: 65, max: 85, time: '4 hrs 15 mins', dist: '140 km', via: 'via Nuwara Eliya & Welimada' },
    'sigiriya': { min: 45, max: 60, time: '2 hrs 15 mins', dist: '90 km', via: 'via Matale & Dambulla' },
    'galle': { min: 85, max: 110, time: '4 hrs 30 mins', dist: '220 km', via: 'via Central Highway' },
    'cmb-airport': { min: 55, max: 70, time: '3 hrs 00 mins', dist: '115 km', via: 'via Central Expressway' },
    'colombo-city': { min: 50, max: 68, time: '3 hrs 15 mins', dist: '120 km', via: 'via A1 Highway' },
    'trincomalee': { min: 75, max: 95, time: '4 hrs 00 mins', dist: '180 km', via: 'via Dambulla & Habarana' },
    'yala': { min: 95, max: 120, time: '5 hrs 00 mins', dist: '210 km', via: 'via Mahiyanganaya' }
  },

  // From Galle
  'galle': {
    'mirissa': { min: 20, max: 28, time: '40 mins', dist: '32 km', via: 'via Coastal Matara Road' },
    'ella': { min: 75, max: 95, time: '3 hrs 30 mins', dist: '180 km', via: 'via Southern Highway & Wellawaya' },
    'yala': { min: 65, max: 85, time: '2 hrs 45 mins', dist: '150 km', via: 'via E01 Southern Expressway' },
    'cmb-airport': { min: 65, max: 85, time: '2 hrs 15 mins', dist: '155 km', via: 'via E01 Southern Expressway' },
    'colombo-city': { min: 55, max: 75, time: '1 hr 55 mins', dist: '125 km', via: 'via E01 Southern Expressway' },
    'kandy': { min: 85, max: 110, time: '4 hrs 30 mins', dist: '220 km', via: 'via Expressway' }
  },

  // From Mirissa
  'mirissa': {
    'ella': { min: 70, max: 90, time: '3 hrs 15 mins', dist: '160 km', via: 'via Wellawaya' },
    'yala': { min: 55, max: 75, time: '2 hrs 15 mins', dist: '125 km', via: 'via Expressway & Hambantota' },
    'cmb-airport': { min: 75, max: 95, time: '2 hrs 35 mins', dist: '175 km', via: 'via E01 Southern Expressway' },
    'colombo-city': { min: 65, max: 85, time: '2 hrs 15 mins', dist: '150 km', via: 'via E01 Southern Expressway' }
  },

  // From Ella
  'ella': {
    'yala': { min: 55, max: 70, time: '2 hrs 15 mins', dist: '105 km', via: 'via Wellawaya & Thanamalwila' },
    'kandy': { min: 65, max: 85, time: '4 hrs 15 mins', dist: '140 km', via: 'via Nuwara Eliya' },
    'nuwara-eliya': { min: 38, max: 50, time: '1 hr 45 mins', dist: '55 km', via: 'via Welimada Pass' },
    'galle': { min: 75, max: 95, time: '3 hrs 30 mins', dist: '180 km', via: 'via Southern Highway' },
    'cmb-airport': { min: 95, max: 120, time: '5 hrs 00 mins', dist: '215 km', via: 'via Expressway' }
  },

  // From Sigiriya
  'sigiriya': {
    'kandy': { min: 45, max: 60, time: '2 hrs 15 mins', dist: '90 km', via: 'via Dambulla & Matale' },
    'trincomalee': { min: 50, max: 65, time: '2 hrs 00 mins', dist: '100 km', via: 'via Habarana & Kantale' },
    'nuwara-eliya': { min: 75, max: 95, time: '4 hrs 30 mins', dist: '165 km', via: 'via Kandy' },
    'cmb-airport': { min: 70, max: 90, time: '3 hrs 30 mins', dist: '150 km', via: 'via Kurunegala' },
    'galle': { min: 110, max: 135, time: '5 hrs 15 mins', dist: '280 km', via: 'via Expressway' }
  },

  // From Jaffna
  'jaffna': {
    'cmb-airport': { min: 160, max: 195, time: '6 hrs 45 mins', dist: '380 km', via: 'via A9 Highway' },
    'colombo-city': { min: 165, max: 200, time: '7 hrs 15 mins', dist: '395 km', via: 'via A9 Highway' },
    'kandy': { min: 135, max: 165, time: '6 hrs 00 mins', dist: '320 km', via: 'via Dambulla & A9' }
  }
};
