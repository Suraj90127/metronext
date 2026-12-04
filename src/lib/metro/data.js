// AUTO-GENERATED Delhi NCR metro network data. Regenerate with the data build script; do not edit by hand.
// Operational Delhi NCR metro network as of 4 Dec 2026 (DMRC incl. Airport Express, Noida Metro Aqua Line, Rapid Metro Gurugram). Sources: DMRC press releases, news reports of the 8 Mar 2026 Pink/Magenta openings and 2026 station renamings, Wikipedia station and line articles.
const data = {
 "version": "2026-12-04",
 "note": "Operational Delhi NCR metro network as of 4 Dec 2026 (DMRC incl. Airport Express, Noida Metro Aqua Line, Rapid Metro Gurugram). Sources: DMRC press releases, news reports of the 8 Mar 2026 Pink/Magenta openings and 2026 station renamings, Wikipedia station and line articles.",
 "lines": {
  "red": {
   "name": "Red Line",
   "code": "L1",
   "color": "#E21B23",
   "text": "#ffffff",
   "system": "DMRC"
  },
  "yellow": {
   "name": "Yellow Line",
   "code": "L2",
   "color": "#FFCB05",
   "text": "#1f2937",
   "system": "DMRC"
  },
  "blue": {
   "name": "Blue Line",
   "code": "L3/L4",
   "color": "#1E63B5",
   "text": "#ffffff",
   "system": "DMRC"
  },
  "green": {
   "name": "Green Line",
   "code": "L5",
   "color": "#2E9B48",
   "text": "#ffffff",
   "system": "DMRC"
  },
  "violet": {
   "name": "Violet Line",
   "code": "L6",
   "color": "#7B2D8E",
   "text": "#ffffff",
   "system": "DMRC"
  },
  "pink": {
   "name": "Pink Line",
   "code": "L7",
   "color": "#EC77A8",
   "text": "#1f2937",
   "system": "DMRC"
  },
  "magenta": {
   "name": "Magenta Line",
   "code": "L8",
   "color": "#B5137A",
   "text": "#ffffff",
   "system": "DMRC"
  },
  "grey": {
   "name": "Grey Line",
   "code": "L9",
   "color": "#8C8C8C",
   "text": "#ffffff",
   "system": "DMRC"
  },
  "airport": {
   "name": "Airport Express (Orange Line)",
   "code": "AE",
   "color": "#F08A24",
   "text": "#1f2937",
   "system": "DMRC-AE"
  },
  "aqua": {
   "name": "Aqua Line (Noida Metro)",
   "code": "NMRC",
   "color": "#19B5C9",
   "text": "#1f2937",
   "system": "NMRC"
  },
  "rapid": {
   "name": "Rapid Metro Gurugram",
   "code": "RMG",
   "color": "#1D3C78",
   "text": "#ffffff",
   "system": "RAPID"
  }
 },
 "services": [
  {
   "id": "red",
   "line": "red",
   "group": "red",
   "circular": false,
   "oneWay": false,
   "stations": [
    "shaheed-sthal-new-bus-adda",
    "hindon-river",
    "arthala",
    "mohan-nagar",
    "shyam-park",
    "major-mohit-sharma-rajendra-nagar",
    "raj-bagh",
    "shaheed-nagar",
    "dilshad-garden",
    "jhilmil",
    "mansarovar-park",
    "shahdara",
    "welcome",
    "seelampur",
    "shastri-park",
    "kashmere-gate",
    "tis-hazari",
    "pulbangash",
    "pratap-nagar",
    "shastri-nagar",
    "inderlok",
    "kanhaiya-nagar",
    "keshav-puram",
    "netaji-subhash-place",
    "kohat-enclave",
    "madhuban-chowk",
    "rohini",
    "dr-baba-saheb-ambedkar-hospital",
    "rithala"
   ]
  },
  {
   "id": "yellow",
   "line": "yellow",
   "group": "yellow",
   "circular": false,
   "oneWay": false,
   "stations": [
    "samaypur-badli",
    "rohini-sector-18-19",
    "haiderpur-badli-mor",
    "jahangirpuri",
    "adarsh-nagar",
    "azadpur",
    "model-town",
    "guru-tegh-bahadur-nagar",
    "vishwavidyalaya",
    "vidhan-sabha",
    "civil-lines",
    "kashmere-gate",
    "chandni-chowk",
    "chawri-bazar",
    "new-delhi",
    "rajiv-chowk",
    "patel-chowk",
    "central-secretariat",
    "seva-teerth",
    "lok-kalyan-marg",
    "jor-bagh",
    "dilli-haat-ina",
    "aiims",
    "green-park",
    "hauz-khas",
    "malviya-nagar",
    "saket",
    "qutab-minar",
    "chhatarpur",
    "sultanpur",
    "ghitorni",
    "arjan-garh",
    "guru-dronacharya",
    "sikanderpur",
    "mg-road",
    "iffco-chowk",
    "millennium-city-centre-gurugram"
   ]
  },
  {
   "id": "blue-noida",
   "line": "blue",
   "group": "blue",
   "circular": false,
   "oneWay": false,
   "stations": [
    "dwarka-sector-21",
    "dwarka-sector-8",
    "dwarka-sector-9",
    "dwarka-sector-10",
    "dwarka-sector-11",
    "dwarka-sector-12",
    "dwarka-sector-13",
    "dwarka-sector-14",
    "dwarka-kakrola",
    "dwarka-mor",
    "nawada",
    "uttam-nagar-west",
    "uttam-nagar-east",
    "janakpuri-west",
    "janakpuri-east",
    "tilak-nagar",
    "subhash-nagar",
    "tagore-garden",
    "rajouri-garden",
    "ramesh-nagar",
    "moti-nagar",
    "kirti-nagar",
    "shadipur",
    "patel-nagar",
    "rajendra-place",
    "karol-bagh",
    "jhandewalan",
    "ramakrishna-ashram-marg",
    "rajiv-chowk",
    "barakhamba-road",
    "mandi-house",
    "supreme-court",
    "indraprastha",
    "yamuna-bank",
    "akshardham",
    "mayur-vihar-i",
    "mayur-vihar-extension",
    "new-ashok-nagar",
    "noida-sector-15",
    "noida-sector-16",
    "noida-sector-18",
    "botanical-garden",
    "golf-course",
    "noida-city-centre",
    "noida-sector-34",
    "noida-sector-52",
    "noida-sector-61",
    "noida-sector-59",
    "noida-sector-62",
    "noida-electronic-city"
   ]
  },
  {
   "id": "blue-vaishali",
   "line": "blue",
   "group": "blue",
   "circular": false,
   "oneWay": false,
   "stations": [
    "dwarka-sector-21",
    "dwarka-sector-8",
    "dwarka-sector-9",
    "dwarka-sector-10",
    "dwarka-sector-11",
    "dwarka-sector-12",
    "dwarka-sector-13",
    "dwarka-sector-14",
    "dwarka-kakrola",
    "dwarka-mor",
    "nawada",
    "uttam-nagar-west",
    "uttam-nagar-east",
    "janakpuri-west",
    "janakpuri-east",
    "tilak-nagar",
    "subhash-nagar",
    "tagore-garden",
    "rajouri-garden",
    "ramesh-nagar",
    "moti-nagar",
    "kirti-nagar",
    "shadipur",
    "patel-nagar",
    "rajendra-place",
    "karol-bagh",
    "jhandewalan",
    "ramakrishna-ashram-marg",
    "rajiv-chowk",
    "barakhamba-road",
    "mandi-house",
    "supreme-court",
    "indraprastha",
    "yamuna-bank",
    "laxmi-nagar",
    "nirman-vihar",
    "preet-vihar",
    "karkarduma",
    "anand-vihar",
    "kaushambi",
    "vaishali"
   ]
  },
  {
   "id": "green-inderlok",
   "line": "green",
   "group": "green",
   "circular": false,
   "oneWay": false,
   "stations": [
    "inderlok",
    "ashok-park-main",
    "punjabi-bagh-east",
    "punjabi-bagh-west",
    "shivaji-park",
    "madipur",
    "paschim-vihar-east",
    "paschim-vihar-west",
    "peeragarhi",
    "udyog-nagar",
    "maharaja-surajmal-stadium",
    "nangloi",
    "nangloi-railway-station",
    "rajdhani-park",
    "mundka",
    "mundka-industrial-area",
    "ghevra",
    "tikri-kalan",
    "tikri-border",
    "pandit-shree-ram-sharma",
    "bahadurgarh-city",
    "brigadier-hoshiyar-singh"
   ]
  },
  {
   "id": "green-kirti",
   "line": "green",
   "group": "green",
   "circular": false,
   "oneWay": false,
   "stations": [
    "kirti-nagar",
    "satguru-ram-singh-marg",
    "ashok-park-main",
    "punjabi-bagh-east",
    "punjabi-bagh-west",
    "shivaji-park",
    "madipur",
    "paschim-vihar-east",
    "paschim-vihar-west",
    "peeragarhi",
    "udyog-nagar",
    "maharaja-surajmal-stadium",
    "nangloi",
    "nangloi-railway-station",
    "rajdhani-park",
    "mundka",
    "mundka-industrial-area",
    "ghevra",
    "tikri-kalan",
    "tikri-border",
    "pandit-shree-ram-sharma",
    "bahadurgarh-city",
    "brigadier-hoshiyar-singh"
   ]
  },
  {
   "id": "violet",
   "line": "violet",
   "group": "violet",
   "circular": false,
   "oneWay": false,
   "stations": [
    "kashmere-gate",
    "lal-qila",
    "jama-masjid",
    "delhi-gate",
    "ito",
    "mandi-house",
    "janpath",
    "central-secretariat",
    "khan-market",
    "jawaharlal-nehru-stadium",
    "jangpura",
    "lajpat-nagar",
    "moolchand",
    "kailash-colony",
    "nehru-place",
    "kalkaji-mandir",
    "govindpuri",
    "harkesh-nagar-okhla",
    "jasola-apollo",
    "sarita-vihar",
    "mohan-estate",
    "tughlakabad-station",
    "badarpur-border",
    "sarai",
    "nhpc-chowk",
    "mewla-maharajpur",
    "sector-28",
    "badkal-mor",
    "old-faridabad",
    "neelam-chowk-ajronda",
    "bata-chowk",
    "escorts-mujesar",
    "sant-surdas-sihi",
    "raja-nahar-singh-ballabhgarh"
   ]
  },
  {
   "id": "pink-ring",
   "line": "pink",
   "group": "pink-ring",
   "circular": true,
   "oneWay": false,
   "stations": [
    "majlis-park",
    "burari",
    "jharoda-majra",
    "jagatpur-wazirabad",
    "nanaksar-sonia-vihar",
    "khajuri-khas",
    "bhajanpura",
    "yamuna-vihar",
    "maujpur-babarpur",
    "jaffrabad",
    "welcome",
    "east-azad-nagar",
    "krishna-nagar",
    "karkarduma-court",
    "karkarduma",
    "anand-vihar",
    "ip-extension",
    "mandawali-west-vinod-nagar",
    "east-vinod-nagar-mayur-vihar-ii",
    "trilokpuri-sanjay-lake",
    "shree-ram-mandir-mayur-vihar",
    "mayur-vihar-i",
    "sarai-kale-khan-nizamuddin",
    "ashram",
    "vinobapuri",
    "lajpat-nagar",
    "south-extension",
    "dilli-haat-ina",
    "sarojini-nagar",
    "bhikaji-cama-place",
    "sir-m-vishweshwaraiah-moti-bagh",
    "durgabai-deshmukh-south-campus",
    "delhi-cantt",
    "naraina-vihar",
    "mayapuri",
    "rajouri-garden",
    "esi-basaidarapur",
    "punjabi-bagh-west",
    "shakurpur",
    "netaji-subhash-place",
    "shalimar-bagh",
    "azadpur"
   ]
  },
  {
   "id": "pink-shiv-vihar",
   "line": "pink",
   "group": "pink-shiv-vihar",
   "circular": false,
   "oneWay": false,
   "stations": [
    "maujpur-babarpur",
    "gokulpuri",
    "johri-enclave",
    "shiv-vihar"
   ]
  },
  {
   "id": "magenta-main",
   "line": "magenta",
   "group": "magenta-main",
   "circular": false,
   "oneWay": false,
   "stations": [
    "krishna-park-extension",
    "janakpuri-west",
    "dabri-mor-janakpuri-south",
    "dashrathpuri",
    "palam",
    "sadar-bazar-cantonment",
    "terminal-1-igi-airport",
    "shankar-vihar",
    "vasant-vihar",
    "munirka",
    "rk-puram",
    "iit",
    "hauz-khas",
    "panchsheel-park",
    "chirag-delhi",
    "greater-kailash",
    "nehru-enclave",
    "kalkaji-mandir",
    "okhla-nsic",
    "sukhdev-vihar",
    "jamia-millia-islamia",
    "okhla-vihar",
    "jasola-vihar-shaheen-bagh",
    "kalindi-kunj",
    "okhla-bird-sanctuary",
    "botanical-garden"
   ]
  },
  {
   "id": "magenta-north",
   "line": "magenta",
   "group": "magenta-north",
   "circular": false,
   "oneWay": false,
   "stations": [
    "deepali-chowk",
    "madhuban-chowk-magenta",
    "uttari-pitampura-prashant-vihar",
    "haiderpur-village",
    "haiderpur-badli-mor",
    "bhalaswa",
    "majlis-park"
   ]
  },
  {
   "id": "grey",
   "line": "grey",
   "group": "grey",
   "circular": false,
   "oneWay": false,
   "stations": [
    "dwarka-kakrola",
    "nangli",
    "najafgarh",
    "dhansa-bus-stand"
   ]
  },
  {
   "id": "airport",
   "line": "airport",
   "group": "airport",
   "circular": false,
   "oneWay": false,
   "stations": [
    "new-delhi",
    "shivaji-stadium",
    "dhaula-kuan",
    "delhi-aerocity",
    "igi-airport-t3",
    "dwarka-sector-21",
    "yashobhoomi-dwarka-sector-25"
   ]
  },
  {
   "id": "aqua",
   "line": "aqua",
   "group": "aqua",
   "circular": false,
   "oneWay": false,
   "stations": [
    "noida-sector-51",
    "noida-sector-50",
    "noida-sector-76",
    "noida-sector-101",
    "noida-sector-81",
    "nsez",
    "noida-sector-83",
    "noida-sector-137",
    "noida-sector-142",
    "noida-sector-143",
    "noida-sector-144",
    "noida-sector-145",
    "noida-sector-146",
    "noida-sector-147",
    "noida-sector-148",
    "knowledge-park-ii",
    "pari-chowk",
    "alpha-1",
    "delta-1",
    "gnida-office",
    "depot-station"
   ]
  },
  {
   "id": "rapid-south",
   "line": "rapid",
   "group": "rapid-south",
   "circular": false,
   "oneWay": false,
   "stations": [
    "sikanderpur",
    "dlf-phase-1",
    "sector-42-43",
    "sector-53-54",
    "sector-54-chowk",
    "sector-55-56"
   ]
  },
  {
   "id": "rapid-loop",
   "line": "rapid",
   "group": "rapid-loop",
   "circular": true,
   "oneWay": true,
   "stations": [
    "sikanderpur",
    "dlf-phase-2",
    "belvedere-towers",
    "cyber-city",
    "moulsari-avenue",
    "dlf-phase-3"
   ]
  }
 ],
 "stations": {
  "shaheed-sthal-new-bus-adda": {
   "id": "shaheed-sthal-new-bus-adda",
   "name": "Shaheed Sthal (New Bus Adda)",
   "hindi": "शहीद स्थल (न्यू बस अड्डा)",
   "aliases": [
    "Shaheed Sthal",
    "New Bus Adda"
   ],
   "lines": [
    "red"
   ],
   "lat": 28.67062,
   "lng": 77.41545,
   "platforms": {
    "red": {
     "+": "1"
    }
   }
  },
  "hindon-river": {
   "id": "hindon-river",
   "name": "Hindon River",
   "hindi": "हिंडन रिवर",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.67341,
   "lng": 77.40637,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "arthala": {
   "id": "arthala",
   "name": "Arthala",
   "hindi": "अर्थला",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.67693,
   "lng": 77.39177,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "mohan-nagar": {
   "id": "mohan-nagar",
   "name": "Mohan Nagar",
   "hindi": "मोहन नगर",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.67848,
   "lng": 77.38393,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "shyam-park": {
   "id": "shyam-park",
   "name": "Shyam Park",
   "hindi": "श्याम पार्क",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.67823,
   "lng": 77.3709,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "major-mohit-sharma-rajendra-nagar": {
   "id": "major-mohit-sharma-rajendra-nagar",
   "name": "Major Mohit Sharma Rajendra Nagar",
   "hindi": "मे‌‌जर मोहित शर्मा राजेन्द्र नगर",
   "aliases": [
    "Major Mohit Sharma",
    "Rajendra Nagar"
   ],
   "lines": [
    "red"
   ],
   "lat": 28.67763,
   "lng": 77.35827,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "raj-bagh": {
   "id": "raj-bagh",
   "name": "Raj Bagh",
   "hindi": "राज बाग़",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.67703,
   "lng": 77.34658,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "shaheed-nagar": {
   "id": "shaheed-nagar",
   "name": "Shaheed Nagar",
   "hindi": "शहीद नगर",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.67663,
   "lng": 77.33376,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dilshad-garden": {
   "id": "dilshad-garden",
   "name": "Dilshad Garden",
   "hindi": "दिलशाद गार्डन",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.67589,
   "lng": 77.32149,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jhilmil": {
   "id": "jhilmil",
   "name": "Jhilmil",
   "hindi": "झिलमिल",
   "aliases": [
    "Jhil Mil"
   ],
   "lines": [
    "red"
   ],
   "lat": 28.6757,
   "lng": 77.3125,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "mansarovar-park": {
   "id": "mansarovar-park",
   "name": "Mansarovar Park",
   "hindi": "मानसरोवर पार्क",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.6754,
   "lng": 77.3016,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "shahdara": {
   "id": "shahdara",
   "name": "Shahdara",
   "hindi": "शाहदरा",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.6735,
   "lng": 77.2899,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "welcome": {
   "id": "welcome",
   "name": "Welcome",
   "hindi": "वेलकम",
   "aliases": [],
   "lines": [
    "red",
    "pink"
   ],
   "lat": 28.6721,
   "lng": 77.2779,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "seelampur": {
   "id": "seelampur",
   "name": "Seelampur",
   "hindi": "सीलमपुर",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.6698,
   "lng": 77.2667,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "shastri-park": {
   "id": "shastri-park",
   "name": "Shastri Park",
   "hindi": "शास्त्री पार्क",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.6682,
   "lng": 77.2501,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "kashmere-gate": {
   "id": "kashmere-gate",
   "name": "Kashmere Gate",
   "hindi": "कश्मीरी गेट",
   "aliases": [],
   "lines": [
    "red",
    "yellow",
    "violet"
   ],
   "lat": 28.6675,
   "lng": 77.228,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    },
    "red": {
     "+": "3",
     "-": "4"
    },
    "violet": {
     "+": "5"
    }
   }
  },
  "tis-hazari": {
   "id": "tis-hazari",
   "name": "Tis Hazari",
   "hindi": "तीस हज़ारी",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.6672,
   "lng": 77.2165,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "pulbangash": {
   "id": "pulbangash",
   "name": "Pulbangash",
   "hindi": "पुलबंगश",
   "aliases": [
    "Pul Bangash"
   ],
   "lines": [
    "red"
   ],
   "lat": 28.6663,
   "lng": 77.207,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "pratap-nagar": {
   "id": "pratap-nagar",
   "name": "Pratap Nagar",
   "hindi": "प्रताप नगर",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.6667,
   "lng": 77.1988,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "shastri-nagar": {
   "id": "shastri-nagar",
   "name": "Shastri Nagar",
   "hindi": "शास्त्री नगर",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.6701,
   "lng": 77.1818,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "inderlok": {
   "id": "inderlok",
   "name": "Inderlok",
   "hindi": "इंद्रलोक",
   "aliases": [],
   "lines": [
    "red",
    "green"
   ],
   "lat": 28.6734,
   "lng": 77.1703,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    },
    "green": {
     "+": "3/4"
    }
   }
  },
  "kanhaiya-nagar": {
   "id": "kanhaiya-nagar",
   "name": "Kanhaiya Nagar",
   "hindi": "कन्हैया नगर",
   "aliases": [
    "Kanhiya Nagar"
   ],
   "lines": [
    "red"
   ],
   "lat": 28.6824,
   "lng": 77.1648,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "keshav-puram": {
   "id": "keshav-puram",
   "name": "Keshav Puram",
   "hindi": "केशव पुरम",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.6889,
   "lng": 77.1618,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "netaji-subhash-place": {
   "id": "netaji-subhash-place",
   "name": "Netaji Subhash Place",
   "hindi": "नेताजी सुभाष प्लेस",
   "aliases": [],
   "lines": [
    "red",
    "pink"
   ],
   "lat": 28.6959,
   "lng": 77.1525,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "kohat-enclave": {
   "id": "kohat-enclave",
   "name": "Kohat Enclave",
   "hindi": "कोहाट एन्क्लेव",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.698,
   "lng": 77.1408,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "madhuban-chowk": {
   "id": "madhuban-chowk",
   "name": "Madhuban Chowk",
   "hindi": "मधुबन चौक",
   "aliases": [
    "Pitampura",
    "Pitam Pura"
   ],
   "lines": [
    "red"
   ],
   "lat": 28.7032,
   "lng": 77.1324,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "rohini": {
   "id": "rohini",
   "name": "Rohini",
   "hindi": "रोहिणी",
   "aliases": [
    "Rohini East"
   ],
   "lines": [
    "red"
   ],
   "lat": 28.7077,
   "lng": 77.1259,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dr-baba-saheb-ambedkar-hospital": {
   "id": "dr-baba-saheb-ambedkar-hospital",
   "name": "Dr. Baba Saheb Ambedkar Hospital",
   "hindi": "डॉ. बाबा साहेब अम्बेडकर अस्पताल",
   "aliases": [
    "Rohini West",
    "Ambedkar Hospital",
    "BSA Hospital"
   ],
   "lines": [
    "red"
   ],
   "lat": 28.715,
   "lng": 77.1154,
   "platforms": {
    "red": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "rithala": {
   "id": "rithala",
   "name": "Rithala",
   "hindi": "रिठाला",
   "aliases": [],
   "lines": [
    "red"
   ],
   "lat": 28.7209,
   "lng": 77.107,
   "platforms": {
    "red": {
     "-": "2"
    }
   }
  },
  "samaypur-badli": {
   "id": "samaypur-badli",
   "name": "Samaypur Badli",
   "hindi": "समयपुर बादली",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.74504,
   "lng": 77.13767,
   "platforms": {
    "yellow": {
     "+": "1"
    }
   }
  },
  "rohini-sector-18-19": {
   "id": "rohini-sector-18-19",
   "name": "Rohini Sector 18, 19",
   "hindi": "रोहिणी सेक्टर 18, 19",
   "aliases": [
    "Rohini Sector 18,19",
    "Rohini Sector 18"
   ],
   "lines": [
    "yellow"
   ],
   "lat": 28.73832,
   "lng": 77.13988,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "haiderpur-badli-mor": {
   "id": "haiderpur-badli-mor",
   "name": "Haiderpur Badli Mor",
   "hindi": "हैदरपुर बादली मोड़",
   "aliases": [],
   "lines": [
    "yellow",
    "magenta"
   ],
   "lat": 28.72992,
   "lng": 77.14913,
   "platforms": {
    "yellow": {
     "-": "1",
     "+": "2"
    },
    "magenta-north": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "jahangirpuri": {
   "id": "jahangirpuri",
   "name": "Jahangirpuri",
   "hindi": "जहांगीरपुरी",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.7258,
   "lng": 77.1628,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "adarsh-nagar": {
   "id": "adarsh-nagar",
   "name": "Adarsh Nagar",
   "hindi": "आदर्श नगर",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.71654,
   "lng": 77.17045,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "azadpur": {
   "id": "azadpur",
   "name": "Azadpur",
   "hindi": "आज़ादपुर",
   "aliases": [],
   "lines": [
    "yellow",
    "pink"
   ],
   "lat": 28.7073,
   "lng": 77.18,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "model-town": {
   "id": "model-town",
   "name": "Model Town",
   "hindi": "मॉडल टाउन",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.7028,
   "lng": 77.1939,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "guru-tegh-bahadur-nagar": {
   "id": "guru-tegh-bahadur-nagar",
   "name": "Guru Tegh Bahadur Nagar",
   "hindi": "गुरु तेग बहादुर नगर",
   "aliases": [
    "GTB Nagar"
   ],
   "lines": [
    "yellow"
   ],
   "lat": 28.6982,
   "lng": 77.207,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "vishwavidyalaya": {
   "id": "vishwavidyalaya",
   "name": "Vishwavidyalaya",
   "hindi": "विश्वविद्यालय",
   "aliases": [
    "Vishwa Vidyalaya",
    "Delhi University",
    "DU North Campus"
   ],
   "lines": [
    "yellow"
   ]
  },
  "vidhan-sabha": {
   "id": "vidhan-sabha",
   "name": "Vidhan Sabha",
   "hindi": "विधान सभा",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.6879,
   "lng": 77.2218,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "civil-lines": {
   "id": "civil-lines",
   "name": "Civil Lines",
   "hindi": "सिविल लाइन्स",
   "aliases": [],
   "lines": [
    "yellow"
   ]
  },
  "chandni-chowk": {
   "id": "chandni-chowk",
   "name": "Chandni Chowk",
   "hindi": "चाँदनी चौक",
   "aliases": [],
   "lines": [
    "yellow"
   ]
  },
  "chawri-bazar": {
   "id": "chawri-bazar",
   "name": "Chawri Bazar",
   "hindi": "चावड़ी बाज़ार",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.6496,
   "lng": 77.2262,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "new-delhi": {
   "id": "new-delhi",
   "name": "New Delhi",
   "hindi": "नई दिल्ली",
   "aliases": [
    "New Delhi Railway Station",
    "NDLS"
   ],
   "lines": [
    "yellow",
    "airport"
   ],
   "lat": 28.6422,
   "lng": 77.2215,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    },
    "airport": {
     "+": "1"
    }
   }
  },
  "rajiv-chowk": {
   "id": "rajiv-chowk",
   "name": "Rajiv Chowk",
   "hindi": "राजीव चौक",
   "aliases": [],
   "lines": [
    "yellow",
    "blue"
   ],
   "lat": 28.6328,
   "lng": 77.2196,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    },
    "blue": {
     "+": "3",
     "-": "4"
    }
   }
  },
  "patel-chowk": {
   "id": "patel-chowk",
   "name": "Patel Chowk",
   "hindi": "पटेल चौक",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.6232,
   "lng": 77.2118,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "central-secretariat": {
   "id": "central-secretariat",
   "name": "Central Secretariat",
   "hindi": "केन्द्रीय सचिवालय",
   "aliases": [],
   "lines": [
    "yellow",
    "violet"
   ],
   "lat": 28.615,
   "lng": 77.2118,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    },
    "violet": {
     "+": "3",
     "-": "4"
    }
   }
  },
  "seva-teerth": {
   "id": "seva-teerth",
   "name": "Seva Teerth",
   "hindi": "सेवा तीर्थ",
   "aliases": [
    "Udyog Bhawan"
   ],
   "lines": [
    "yellow"
   ],
   "lat": 28.61106,
   "lng": 77.21196,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "lok-kalyan-marg": {
   "id": "lok-kalyan-marg",
   "name": "Lok Kalyan Marg",
   "hindi": "लोक कल्याण मार्ग",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.59766,
   "lng": 77.21118,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jor-bagh": {
   "id": "jor-bagh",
   "name": "Jor Bagh",
   "hindi": "जोर बाग़",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.5861,
   "lng": 77.212,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dilli-haat-ina": {
   "id": "dilli-haat-ina",
   "name": "Dilli Haat - INA",
   "hindi": "दिल्ली हाट - आईएनए",
   "aliases": [
    "INA",
    "Dilli Haat"
   ],
   "lines": [
    "yellow",
    "pink"
   ],
   "lat": 28.5752,
   "lng": 77.2073,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "aiims": {
   "id": "aiims",
   "name": "AIIMS",
   "hindi": "एम्स",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.5669,
   "lng": 77.20804,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "green-park": {
   "id": "green-park",
   "name": "Green Park",
   "hindi": "ग्रीन पार्क",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.55804,
   "lng": 77.20703,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "hauz-khas": {
   "id": "hauz-khas",
   "name": "Hauz Khas",
   "hindi": "हौज़ ख़ास",
   "aliases": [],
   "lines": [
    "yellow",
    "magenta"
   ],
   "lat": 28.54344,
   "lng": 77.20634,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    },
    "magenta-main": {
     "+": "3",
     "-": "4"
    }
   }
  },
  "malviya-nagar": {
   "id": "malviya-nagar",
   "name": "Malviya Nagar",
   "hindi": "मालवीय नगर",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.5287,
   "lng": 77.2033,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "saket": {
   "id": "saket",
   "name": "Saket",
   "hindi": "साकेत",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.52049,
   "lng": 77.20154,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "qutab-minar": {
   "id": "qutab-minar",
   "name": "Qutab Minar",
   "hindi": "क़ुतुब मीनार",
   "aliases": [
    "Qutub Minar"
   ],
   "lines": [
    "yellow"
   ],
   "lat": 28.51295,
   "lng": 77.18632,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "chhatarpur": {
   "id": "chhatarpur",
   "name": "Chhatarpur",
   "hindi": "छत्तरपुर",
   "aliases": [
    "Chhattarpur"
   ],
   "lines": [
    "yellow"
   ],
   "lat": 28.5066,
   "lng": 77.1749,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "sultanpur": {
   "id": "sultanpur",
   "name": "Sultanpur",
   "hindi": "सुल्तानपुर",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.49919,
   "lng": 77.16139,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "ghitorni": {
   "id": "ghitorni",
   "name": "Ghitorni",
   "hindi": "घिटोरनी",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.49378,
   "lng": 77.14915,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "arjan-garh": {
   "id": "arjan-garh",
   "name": "Arjan Garh",
   "hindi": "अरजन गढ़",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.4808,
   "lng": 77.1258,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "guru-dronacharya": {
   "id": "guru-dronacharya",
   "name": "Guru Dronacharya",
   "hindi": "गुरु द्रोणाचार्य",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.4819,
   "lng": 77.1025,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "sikanderpur": {
   "id": "sikanderpur",
   "name": "Sikanderpur",
   "hindi": "सिकन्दरपुर",
   "aliases": [
    "Sikandarpur"
   ],
   "lines": [
    "yellow",
    "rapid"
   ],
   "lat": 28.4814,
   "lng": 77.0931,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    },
    "rapid-south": {
     "+": "1"
    }
   }
  },
  "mg-road": {
   "id": "mg-road",
   "name": "MG Road",
   "hindi": "एम जी रोड",
   "aliases": [],
   "lines": [
    "yellow"
   ]
  },
  "iffco-chowk": {
   "id": "iffco-chowk",
   "name": "IFFCO Chowk",
   "hindi": "इफको चौक",
   "aliases": [],
   "lines": [
    "yellow"
   ],
   "lat": 28.47209,
   "lng": 77.07255,
   "platforms": {
    "yellow": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "millennium-city-centre-gurugram": {
   "id": "millennium-city-centre-gurugram",
   "name": "Millennium City Centre Gurugram",
   "hindi": "मिलेनियम सिटी सेंटर गुरुग्राम",
   "aliases": [
    "HUDA City Centre",
    "Huda City Centre",
    "Gurgaon",
    "Gurugram"
   ],
   "lines": [
    "yellow"
   ],
   "lat": 28.45927,
   "lng": 77.07242,
   "platforms": {
    "yellow": {
     "-": "2"
    }
   }
  },
  "dwarka-sector-21": {
   "id": "dwarka-sector-21",
   "name": "Dwarka Sector 21",
   "hindi": "द्वारका सेक्टर 21",
   "aliases": [],
   "lines": [
    "blue",
    "airport"
   ],
   "lat": 28.55235,
   "lng": 77.05807,
   "platforms": {
    "blue": {
     "+": "2"
    },
    "airport": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "dwarka-sector-8": {
   "id": "dwarka-sector-8",
   "name": "Dwarka Sector 8",
   "hindi": "द्वारका सेक्टर 8",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.56562,
   "lng": 77.06703,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dwarka-sector-9": {
   "id": "dwarka-sector-9",
   "name": "Dwarka Sector 9",
   "hindi": "द्वारका सेक्टर 9",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.5743,
   "lng": 77.0652,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dwarka-sector-10": {
   "id": "dwarka-sector-10",
   "name": "Dwarka Sector 10",
   "hindi": "द्वारका सेक्टर 10",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.5811,
   "lng": 77.05742,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dwarka-sector-11": {
   "id": "dwarka-sector-11",
   "name": "Dwarka Sector 11",
   "hindi": "द्वारका सेक्टर 11",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.5865,
   "lng": 77.0494,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dwarka-sector-12": {
   "id": "dwarka-sector-12",
   "name": "Dwarka Sector 12",
   "hindi": "द्वारका सेक्टर 12",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.5923,
   "lng": 77.04068,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dwarka-sector-13": {
   "id": "dwarka-sector-13",
   "name": "Dwarka Sector 13",
   "hindi": "द्वारका सेक्टर 13",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.59712,
   "lng": 77.03337,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dwarka-sector-14": {
   "id": "dwarka-sector-14",
   "name": "Dwarka Sector 14",
   "hindi": "द्वारका सेक्टर 14",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6023,
   "lng": 77.026,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dwarka-kakrola": {
   "id": "dwarka-kakrola",
   "name": "Dwarka-Kakrola",
   "hindi": "द्वारका-ककरोला",
   "aliases": [
    "Dwarka",
    "Kakrola"
   ],
   "lines": [
    "blue",
    "grey"
   ],
   "lat": 28.615,
   "lng": 77.0228,
   "platforms": {
    "grey": {
     "+": "4"
    },
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dwarka-mor": {
   "id": "dwarka-mor",
   "name": "Dwarka Mor",
   "hindi": "द्वारका मोड़",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6193,
   "lng": 77.0334,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "nawada": {
   "id": "nawada",
   "name": "Nawada",
   "hindi": "नवादा",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6202,
   "lng": 77.0451,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "uttam-nagar-west": {
   "id": "uttam-nagar-west",
   "name": "Uttam Nagar West",
   "hindi": "उत्तम नगर पश्चिम",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.62173,
   "lng": 77.0557,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "uttam-nagar-east": {
   "id": "uttam-nagar-east",
   "name": "Uttam Nagar East",
   "hindi": "उत्तम नगर पूर्व",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.62479,
   "lng": 77.06521,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "janakpuri-west": {
   "id": "janakpuri-west",
   "name": "Janakpuri West",
   "hindi": "जनकपुरी पश्चिम",
   "aliases": [],
   "lines": [
    "blue",
    "magenta"
   ],
   "lat": 28.6295,
   "lng": 77.0782,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    },
    "magenta-main": {
     "+": "3",
     "-": "4"
    }
   }
  },
  "janakpuri-east": {
   "id": "janakpuri-east",
   "name": "Janakpuri East",
   "hindi": "जनकपुरी पूर्व",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.63301,
   "lng": 77.08659,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "tilak-nagar": {
   "id": "tilak-nagar",
   "name": "Tilak Nagar",
   "hindi": "तिलक नगर",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6366,
   "lng": 77.0964,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "subhash-nagar": {
   "id": "subhash-nagar",
   "name": "Subhash Nagar",
   "hindi": "सुभाष नगर",
   "aliases": [],
   "lines": [
    "blue"
   ]
  },
  "tagore-garden": {
   "id": "tagore-garden",
   "name": "Tagore Garden",
   "hindi": "टैगोर गार्डन",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6437,
   "lng": 77.1129,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "rajouri-garden": {
   "id": "rajouri-garden",
   "name": "Rajouri Garden",
   "hindi": "राजौरी गार्डन",
   "aliases": [],
   "lines": [
    "blue",
    "pink"
   ],
   "lat": 28.649,
   "lng": 77.1226,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "ramesh-nagar": {
   "id": "ramesh-nagar",
   "name": "Ramesh Nagar",
   "hindi": "रमेश नगर",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.653,
   "lng": 77.1315,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "moti-nagar": {
   "id": "moti-nagar",
   "name": "Moti Nagar",
   "hindi": "मोती नगर",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6581,
   "lng": 77.1426,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "kirti-nagar": {
   "id": "kirti-nagar",
   "name": "Kirti Nagar",
   "hindi": "कीर्ति नगर",
   "aliases": [],
   "lines": [
    "blue",
    "green"
   ],
   "lat": 28.6551,
   "lng": 77.1515,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    },
    "green": {
     "+": "3"
    }
   }
  },
  "shadipur": {
   "id": "shadipur",
   "name": "Shadipur",
   "hindi": "शादीपुर",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.65166,
   "lng": 77.15825,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "patel-nagar": {
   "id": "patel-nagar",
   "name": "Patel Nagar",
   "hindi": "पटेल नगर",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.645,
   "lng": 77.1693,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "rajendra-place": {
   "id": "rajendra-place",
   "name": "Rajendra Place",
   "hindi": "राजेंद्र प्लेस",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6422,
   "lng": 77.1783,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "karol-bagh": {
   "id": "karol-bagh",
   "name": "Karol Bagh",
   "hindi": "क़रोल बाग़",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6439,
   "lng": 77.1885,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jhandewalan": {
   "id": "jhandewalan",
   "name": "Jhandewalan",
   "hindi": "झंडेवालान",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6444,
   "lng": 77.1998,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "ramakrishna-ashram-marg": {
   "id": "ramakrishna-ashram-marg",
   "name": "Ramakrishna Ashram Marg",
   "hindi": "रामकृष्ण आश्रम मार्ग",
   "aliases": [
    "RK Ashram Marg",
    "R K Ashram"
   ],
   "lines": [
    "blue"
   ],
   "lat": 28.6393,
   "lng": 77.2085,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "barakhamba-road": {
   "id": "barakhamba-road",
   "name": "Barakhamba Road",
   "hindi": "बाराखम्बा रोड़",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.62998,
   "lng": 77.22453,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "mandi-house": {
   "id": "mandi-house",
   "name": "Mandi House",
   "hindi": "मण्डी हाउस",
   "aliases": [],
   "lines": [
    "blue",
    "violet"
   ],
   "lat": 28.6258,
   "lng": 77.2347,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    },
    "violet": {
     "+": "3",
     "-": "4"
    }
   }
  },
  "supreme-court": {
   "id": "supreme-court",
   "name": "Supreme Court",
   "hindi": "सुप्रीम कोर्ट",
   "aliases": [
    "Pragati Maidan"
   ],
   "lines": [
    "blue"
   ],
   "lat": 28.6235,
   "lng": 77.2425,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "indraprastha": {
   "id": "indraprastha",
   "name": "Indraprastha",
   "hindi": "इंद्रप्रस्थ",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6205,
   "lng": 77.25,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "yamuna-bank": {
   "id": "yamuna-bank",
   "name": "Yamuna Bank",
   "hindi": "यमुना बैंक",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.62328,
   "lng": 77.26793,
   "platforms": {
    "blue": {
     "+": "1/3",
     "-": "2/4"
    }
   }
  },
  "akshardham": {
   "id": "akshardham",
   "name": "Akshardham",
   "hindi": "अक्षरधाम",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.61791,
   "lng": 77.27942,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "mayur-vihar-i": {
   "id": "mayur-vihar-i",
   "name": "Mayur Vihar-I",
   "hindi": "मयूर विहार-I",
   "aliases": [
    "Mayur Vihar Phase-1",
    "Mayur Vihar Phase 1",
    "Mayur Vihar - I"
   ],
   "lines": [
    "blue",
    "pink"
   ],
   "lat": 28.60413,
   "lng": 77.28953,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "mayur-vihar-extension": {
   "id": "mayur-vihar-extension",
   "name": "Mayur Vihar Extension",
   "hindi": "मयूर विहार एक्सटेंशन",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.59421,
   "lng": 77.29466,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "new-ashok-nagar": {
   "id": "new-ashok-nagar",
   "name": "New Ashok Nagar",
   "hindi": "न्यू अशोक नगर",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.58916,
   "lng": 77.30207,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-sector-15": {
   "id": "noida-sector-15",
   "name": "Noida Sector 15",
   "hindi": "नोएडा सेक्टर 15",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.58516,
   "lng": 77.31158,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-sector-16": {
   "id": "noida-sector-16",
   "name": "Noida Sector 16",
   "hindi": "नोएडा सेक्टर 16",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.5784,
   "lng": 77.31763,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-sector-18": {
   "id": "noida-sector-18",
   "name": "Noida Sector 18",
   "hindi": "नोएडा सेक्टर 18",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.57081,
   "lng": 77.32612,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "botanical-garden": {
   "id": "botanical-garden",
   "name": "Botanical Garden",
   "hindi": "बॉटेनिकल गार्डन",
   "aliases": [],
   "lines": [
    "blue",
    "magenta"
   ],
   "lat": 28.5642,
   "lng": 77.3348,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    },
    "magenta-main": {
     "-": "4"
    }
   }
  },
  "golf-course": {
   "id": "golf-course",
   "name": "Golf Course",
   "hindi": "गोल्फ़ कोर्स",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.56718,
   "lng": 77.34603,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-city-centre": {
   "id": "noida-city-centre",
   "name": "Noida City Centre",
   "hindi": "नोएडा सिटी सेंटर",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.5747,
   "lng": 77.3561,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-sector-34": {
   "id": "noida-sector-34",
   "name": "Noida Sector 34",
   "hindi": "नोएडा सेक्टर 34",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.5802,
   "lng": 77.36344,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-sector-52": {
   "id": "noida-sector-52",
   "name": "Noida Sector 52",
   "hindi": "नोएडा सेक्टर 52",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.5867,
   "lng": 77.37284,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-sector-61": {
   "id": "noida-sector-61",
   "name": "Noida Sector 61",
   "hindi": "नोएडा सेक्टर 61",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.59763,
   "lng": 77.3723,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-sector-59": {
   "id": "noida-sector-59",
   "name": "Noida Sector 59",
   "hindi": "नोएडा सेक्टर 59",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.60649,
   "lng": 77.37273,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-sector-62": {
   "id": "noida-sector-62",
   "name": "Noida Sector 62",
   "hindi": "नोएडा सेक्टर 62",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.61699,
   "lng": 77.37361,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "noida-electronic-city": {
   "id": "noida-electronic-city",
   "name": "Noida Electronic City",
   "hindi": "नोएडा इलेक्ट्रॉनिक सिटी",
   "aliases": [
    "Electronic City"
   ],
   "lines": [
    "blue"
   ],
   "lat": 28.62794,
   "lng": 77.37493,
   "platforms": {
    "blue": {
     "-": "2"
    }
   }
  },
  "laxmi-nagar": {
   "id": "laxmi-nagar",
   "name": "Laxmi Nagar",
   "hindi": "लक्ष्मी नगर",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6306,
   "lng": 77.2776,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "nirman-vihar": {
   "id": "nirman-vihar",
   "name": "Nirman Vihar",
   "hindi": "निर्माण विहार",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.63653,
   "lng": 77.2868,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "preet-vihar": {
   "id": "preet-vihar",
   "name": "Preet Vihar",
   "hindi": "प्रीत विहार",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.6415,
   "lng": 77.2951,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "karkarduma": {
   "id": "karkarduma",
   "name": "Karkarduma",
   "hindi": "कड़कड़डूमा",
   "aliases": [],
   "lines": [
    "blue",
    "pink"
   ],
   "lat": 28.64854,
   "lng": 77.30556,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "anand-vihar": {
   "id": "anand-vihar",
   "name": "Anand Vihar",
   "hindi": "आनंद विहार",
   "aliases": [
    "Anand Vihar ISBT"
   ],
   "lines": [
    "blue",
    "pink"
   ],
   "lat": 28.64689,
   "lng": 77.31588,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "kaushambi": {
   "id": "kaushambi",
   "name": "Kaushambi",
   "hindi": "कौशाम्बी",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.64552,
   "lng": 77.3243,
   "platforms": {
    "blue": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "vaishali": {
   "id": "vaishali",
   "name": "Vaishali",
   "hindi": "वैशाली",
   "aliases": [],
   "lines": [
    "blue"
   ],
   "lat": 28.64995,
   "lng": 77.33971,
   "platforms": {
    "blue": {
     "-": "2"
    }
   }
  },
  "ashok-park-main": {
   "id": "ashok-park-main",
   "name": "Ashok Park Main",
   "hindi": "अशोक पार्क मेन",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6716,
   "lng": 77.155,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "punjabi-bagh-east": {
   "id": "punjabi-bagh-east",
   "name": "Punjabi Bagh East",
   "hindi": "पंजाबी बाग़ पूर्व",
   "aliases": [
    "Punjabi Bagh"
   ],
   "lines": [
    "green"
   ],
   "lat": 28.67293,
   "lng": 77.14606,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "punjabi-bagh-west": {
   "id": "punjabi-bagh-west",
   "name": "Punjabi Bagh West",
   "hindi": "पंजाबी बाग़ पश्चिम",
   "aliases": [],
   "lines": [
    "green",
    "pink"
   ],
   "lat": 28.67283,
   "lng": 77.13926,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    },
    "green": {
     "+": "3",
     "-": "4"
    }
   }
  },
  "shivaji-park": {
   "id": "shivaji-park",
   "name": "Shivaji Park",
   "hindi": "शिवाजी पार्क",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6749,
   "lng": 77.1303,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "madipur": {
   "id": "madipur",
   "name": "Madipur",
   "hindi": "मादीपुर",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6764,
   "lng": 77.1196,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "paschim-vihar-east": {
   "id": "paschim-vihar-east",
   "name": "Paschim Vihar East",
   "hindi": "पश्चिम विहार पूर्व",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.67733,
   "lng": 77.11244,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "paschim-vihar-west": {
   "id": "paschim-vihar-west",
   "name": "Paschim Vihar West",
   "hindi": "पश्चिम विहार पश्चिम",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6786,
   "lng": 77.1021,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "peeragarhi": {
   "id": "peeragarhi",
   "name": "Peeragarhi",
   "hindi": "पीरागढ़ी",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6797,
   "lng": 77.0926,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "udyog-nagar": {
   "id": "udyog-nagar",
   "name": "Udyog Nagar",
   "hindi": "उद्योग नगर",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.681,
   "lng": 77.0808,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "maharaja-surajmal-stadium": {
   "id": "maharaja-surajmal-stadium",
   "name": "Maharaja Surajmal Stadium",
   "hindi": "महाराजा सूरजमल स्टेडियम",
   "aliases": [
    "Surajmal Stadium"
   ],
   "lines": [
    "green"
   ],
   "lat": 28.6818,
   "lng": 77.074,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "nangloi": {
   "id": "nangloi",
   "name": "Nangloi",
   "hindi": "नांगलोई",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6824,
   "lng": 77.0647,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "nangloi-railway-station": {
   "id": "nangloi-railway-station",
   "name": "Nangloi Railway Station",
   "hindi": "नांगलोई रेलवे स्टेशन",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6821,
   "lng": 77.0561,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "rajdhani-park": {
   "id": "rajdhani-park",
   "name": "Rajdhani Park",
   "hindi": "राजधानी पार्क",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6822,
   "lng": 77.0438,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "mundka": {
   "id": "mundka",
   "name": "Mundka",
   "hindi": "मुण्डका",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.6824,
   "lng": 77.0306,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "mundka-industrial-area": {
   "id": "mundka-industrial-area",
   "name": "Mundka Industrial Area",
   "hindi": "मुण्डका इंडस्ट्रियल एरिया",
   "aliases": [
    "MIA"
   ],
   "lines": [
    "green"
   ]
  },
  "ghevra": {
   "id": "ghevra",
   "name": "Ghevra",
   "hindi": "घेवरा",
   "aliases": [
    "Ghevra Metro Station"
   ],
   "lines": [
    "green"
   ],
   "lat": 28.68529,
   "lng": 76.99577,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "tikri-kalan": {
   "id": "tikri-kalan",
   "name": "Tikri Kalan",
   "hindi": "टीकरी कलाँ",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.68685,
   "lng": 76.97734,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "tikri-border": {
   "id": "tikri-border",
   "name": "Tikri Border",
   "hindi": "टीकरी बॉर्डर",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.68803,
   "lng": 76.96405,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "pandit-shree-ram-sharma": {
   "id": "pandit-shree-ram-sharma",
   "name": "Pandit Shree Ram Sharma",
   "hindi": "पंडित श्री राम शर्मा",
   "aliases": [
    "Modern Industrial Estate"
   ],
   "lines": [
    "green"
   ],
   "lat": 28.68924,
   "lng": 76.95146,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "bahadurgarh-city": {
   "id": "bahadurgarh-city",
   "name": "Bahadurgarh City",
   "hindi": "बहादुरगढ़ सिटी",
   "aliases": [
    "Bahadurgarh Bus Stand"
   ],
   "lines": [
    "green"
   ],
   "lat": 28.69072,
   "lng": 76.9351,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "brigadier-hoshiyar-singh": {
   "id": "brigadier-hoshiyar-singh",
   "name": "Brigadier Hoshiyar Singh",
   "hindi": "ब्रिगेडियर होशियार सिंह",
   "aliases": [
    "Brigadier Hoshiar Singh",
    "Bahadurgarh City Park"
   ],
   "lines": [
    "green"
   ],
   "lat": 28.69734,
   "lng": 76.91924,
   "platforms": {
    "green": {
     "-": "2"
    }
   }
  },
  "satguru-ram-singh-marg": {
   "id": "satguru-ram-singh-marg",
   "name": "Satguru Ram Singh Marg",
   "hindi": "सतगुरु राम सिंह मार्ग",
   "aliases": [],
   "lines": [
    "green"
   ],
   "lat": 28.66205,
   "lng": 77.15764,
   "platforms": {
    "green": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "lal-qila": {
   "id": "lal-qila",
   "name": "Lal Qila",
   "hindi": "लाल क़िला",
   "aliases": [
    "Lal Quila",
    "Red Fort"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.65666,
   "lng": 77.23669,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jama-masjid": {
   "id": "jama-masjid",
   "name": "Jama Masjid",
   "hindi": "जामा मस्जिद",
   "aliases": [],
   "lines": [
    "violet"
   ]
  },
  "delhi-gate": {
   "id": "delhi-gate",
   "name": "Delhi Gate",
   "hindi": "दिल्ली गेट",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.64007,
   "lng": 77.24038,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "ito": {
   "id": "ito",
   "name": "ITO",
   "hindi": "आईटीओ",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.62937,
   "lng": 77.24132,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "janpath": {
   "id": "janpath",
   "name": "Janpath",
   "hindi": "जनपथ",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.62506,
   "lng": 77.21918,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "khan-market": {
   "id": "khan-market",
   "name": "Khan Market",
   "hindi": "ख़ान मार्किट",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.60246,
   "lng": 77.22788,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jawaharlal-nehru-stadium": {
   "id": "jawaharlal-nehru-stadium",
   "name": "Jawaharlal Nehru Stadium",
   "hindi": "जवाहर लाल नेहरू स्टेडियम",
   "aliases": [
    "JLN Stadium"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.59038,
   "lng": 77.23305,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jangpura": {
   "id": "jangpura",
   "name": "Jangpura",
   "hindi": "जंगपुरा",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.58331,
   "lng": 77.23966,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "lajpat-nagar": {
   "id": "lajpat-nagar",
   "name": "Lajpat Nagar",
   "hindi": "लाजपत नगर",
   "aliases": [],
   "lines": [
    "violet",
    "pink"
   ],
   "lat": 28.57057,
   "lng": 77.23646,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    },
    "pink-ring": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "moolchand": {
   "id": "moolchand",
   "name": "Moolchand",
   "hindi": "मूलचन्द",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.56399,
   "lng": 77.23424,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "kailash-colony": {
   "id": "kailash-colony",
   "name": "Kailash Colony",
   "hindi": "कैलाश कॉलोनी",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.55539,
   "lng": 77.24195,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "nehru-place": {
   "id": "nehru-place",
   "name": "Nehru Place",
   "hindi": "नेहरू प्लेस",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.5514,
   "lng": 77.25177,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "kalkaji-mandir": {
   "id": "kalkaji-mandir",
   "name": "Kalkaji Mandir",
   "hindi": "कालकाजी मंदिर",
   "aliases": [],
   "lines": [
    "violet",
    "magenta"
   ],
   "lat": 28.5496,
   "lng": 77.2591,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    },
    "magenta-main": {
     "+": "3",
     "-": "4"
    }
   }
  },
  "govindpuri": {
   "id": "govindpuri",
   "name": "Govindpuri",
   "hindi": "गोविन्दपुरी",
   "aliases": [
    "Govind Puri"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.54461,
   "lng": 77.26429,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "harkesh-nagar-okhla": {
   "id": "harkesh-nagar-okhla",
   "name": "Harkesh Nagar Okhla",
   "hindi": "हरकेश नगर ओखला",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.54292,
   "lng": 77.27514,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jasola-apollo": {
   "id": "jasola-apollo",
   "name": "Jasola Apollo",
   "hindi": "जसोला अपोलो",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.53813,
   "lng": 77.28326,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "sarita-vihar": {
   "id": "sarita-vihar",
   "name": "Sarita Vihar",
   "hindi": "सरिता विहार",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.52859,
   "lng": 77.28839,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "mohan-estate": {
   "id": "mohan-estate",
   "name": "Mohan Estate",
   "hindi": "मोहन एस्टेट",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.51962,
   "lng": 77.29463,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "tughlakabad-station": {
   "id": "tughlakabad-station",
   "name": "Tughlakabad Station",
   "hindi": "तुग़लकाबाद स्टेशन",
   "aliases": [
    "Tughlakabad"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.50257,
   "lng": 77.2994,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "badarpur-border": {
   "id": "badarpur-border",
   "name": "Badarpur Border",
   "hindi": "बदरपुर बॉर्डर",
   "aliases": [
    "Badarpur"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.49358,
   "lng": 77.30306,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "sarai": {
   "id": "sarai",
   "name": "Sarai",
   "hindi": "सराय",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.47768,
   "lng": 77.305,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "nhpc-chowk": {
   "id": "nhpc-chowk",
   "name": "NHPC Chowk",
   "hindi": "एनएचपीसी चौक",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.45766,
   "lng": 77.30742,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "mewla-maharajpur": {
   "id": "mewla-maharajpur",
   "name": "Mewla Maharajpur",
   "hindi": "मेवला महाराजपुर",
   "aliases": [
    "Mewala Maharajpur"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.4485,
   "lng": 77.30813,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "sector-28": {
   "id": "sector-28",
   "name": "Sector 28",
   "hindi": "सेक्टर 28",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.43832,
   "lng": 77.3091,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "badkal-mor": {
   "id": "badkal-mor",
   "name": "Badkal Mor",
   "hindi": "बड़कल मोड़",
   "aliases": [
    "Badkhal Mor"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.42278,
   "lng": 77.31028,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "old-faridabad": {
   "id": "old-faridabad",
   "name": "Old Faridabad",
   "hindi": "ओल्ड फ़रीदाबाद",
   "aliases": [
    "Faridabad Old"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.4108,
   "lng": 77.3114,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "neelam-chowk-ajronda": {
   "id": "neelam-chowk-ajronda",
   "name": "Neelam Chowk Ajronda",
   "hindi": "नीलम चौक अजरौन्दा",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.3978,
   "lng": 77.3124,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "bata-chowk": {
   "id": "bata-chowk",
   "name": "Bata Chowk",
   "hindi": "बाटा चौक",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.39,
   "lng": 77.31,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "escorts-mujesar": {
   "id": "escorts-mujesar",
   "name": "Escorts Mujesar",
   "hindi": "एस्कॉर्ट्स मुजेसर",
   "aliases": [],
   "lines": [
    "violet"
   ],
   "lat": 28.37008,
   "lng": 77.31495,
   "platforms": {
    "violet": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "sant-surdas-sihi": {
   "id": "sant-surdas-sihi",
   "name": "Sant Surdas (Sihi)",
   "hindi": "संत सूरदास (सिही)",
   "aliases": [
    "Sant Surdas",
    "Sihi"
   ],
   "lines": [
    "violet"
   ]
  },
  "raja-nahar-singh-ballabhgarh": {
   "id": "raja-nahar-singh-ballabhgarh",
   "name": "Raja Nahar Singh (Ballabhgarh)",
   "hindi": "राजा नाहर सिंह (बल्लभगढ़)",
   "aliases": [
    "Raja Nahar Singh",
    "Ballabhgarh"
   ],
   "lines": [
    "violet"
   ],
   "lat": 28.3398,
   "lng": 77.31645,
   "platforms": {
    "violet": {
     "-": "2"
    }
   }
  },
  "majlis-park": {
   "id": "majlis-park",
   "name": "Majlis Park",
   "hindi": "मजलिस पार्क",
   "aliases": [],
   "lines": [
    "pink",
    "magenta"
   ],
   "lat": 28.7242,
   "lng": 77.182,
   "platforms": {
    "pink-ring": {
     "-": "1/3",
     "+": "2/4"
    },
    "magenta-north": {
     "-": "5"
    }
   }
  },
  "burari": {
   "id": "burari",
   "name": "Burari",
   "hindi": "बुराड़ी",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "jharoda-majra": {
   "id": "jharoda-majra",
   "name": "Jharoda Majra",
   "hindi": "झड़ौदा माजरा",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "jagatpur-wazirabad": {
   "id": "jagatpur-wazirabad",
   "name": "Jagatpur - Wazirabad",
   "hindi": "जगतपुर - वज़ीराबाद",
   "aliases": [
    "Jagatpur",
    "Wazirabad"
   ],
   "lines": [
    "pink"
   ],
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "nanaksar-sonia-vihar": {
   "id": "nanaksar-sonia-vihar",
   "name": "Nanaksar - Sonia Vihar",
   "hindi": "नानकसर - सोनिया विहार",
   "aliases": [
    "Sonia Vihar"
   ],
   "lines": [
    "pink"
   ],
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "khajuri-khas": {
   "id": "khajuri-khas",
   "name": "Khajuri Khas",
   "hindi": "खजूरी ख़ास",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "bhajanpura": {
   "id": "bhajanpura",
   "name": "Bhajanpura",
   "hindi": "भजनपुरा",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "yamuna-vihar": {
   "id": "yamuna-vihar",
   "name": "Yamuna Vihar",
   "hindi": "यमुना विहार",
   "aliases": [],
   "lines": [
    "pink"
   ]
  },
  "maujpur-babarpur": {
   "id": "maujpur-babarpur",
   "name": "Maujpur - Babarpur",
   "hindi": "मौजपुर - बाबरपुर",
   "aliases": [
    "Maujpur",
    "Babarpur"
   ],
   "lines": [
    "pink"
   ],
   "lat": 28.69207,
   "lng": 77.27958,
   "platforms": {
    "pink-ring": {
     "+": "1",
     "-": "2"
    },
    "pink-shiv-vihar": {
     "+": "3"
    }
   }
  },
  "jaffrabad": {
   "id": "jaffrabad",
   "name": "Jaffrabad",
   "hindi": "जाफ़राबाद",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.68276,
   "lng": 77.27475,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "east-azad-nagar": {
   "id": "east-azad-nagar",
   "name": "East Azad Nagar",
   "hindi": "ईस्ट आज़ाद नगर",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.6647,
   "lng": 77.285,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "krishna-nagar": {
   "id": "krishna-nagar",
   "name": "Krishna Nagar",
   "hindi": "कृष्णा नगर",
   "aliases": [],
   "lines": [
    "pink"
   ]
  },
  "karkarduma-court": {
   "id": "karkarduma-court",
   "name": "Karkarduma Court",
   "hindi": "कड़कड़डूमा कोर्ट",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.65368,
   "lng": 77.29579,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "ip-extension": {
   "id": "ip-extension",
   "name": "IP Extension",
   "hindi": "इन्द्रप्रस्थ एक्सटेंशन",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.6319,
   "lng": 77.3109,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "mandawali-west-vinod-nagar": {
   "id": "mandawali-west-vinod-nagar",
   "name": "Mandawali - West Vinod Nagar",
   "hindi": "मण्डावली - वेस्ट विनोद नगर",
   "aliases": [
    "Mandawali"
   ],
   "lines": [
    "pink"
   ],
   "lat": 28.62498,
   "lng": 77.30458,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "east-vinod-nagar-mayur-vihar-ii": {
   "id": "east-vinod-nagar-mayur-vihar-ii",
   "name": "East Vinod Nagar - Mayur Vihar-II",
   "hindi": "ईस्ट विनोद नगर - मयूर विहार-II",
   "aliases": [
    "Mayur Vihar Phase 2",
    "East Vinod Nagar"
   ],
   "lines": [
    "pink"
   ],
   "lat": 28.62004,
   "lng": 77.30527,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "trilokpuri-sanjay-lake": {
   "id": "trilokpuri-sanjay-lake",
   "name": "Trilokpuri - Sanjay Lake",
   "hindi": "त्रिलोकपुरी–संजय लेक",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.61368,
   "lng": 77.30885,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "shree-ram-mandir-mayur-vihar": {
   "id": "shree-ram-mandir-mayur-vihar",
   "name": "Shree Ram Mandir Mayur Vihar",
   "hindi": "श्री राम मंदिर मयूर विहार",
   "aliases": [
    "Mayur Vihar Pocket 1",
    "Mayur Vihar Pocket-I"
   ],
   "lines": [
    "pink"
   ]
  },
  "sarai-kale-khan-nizamuddin": {
   "id": "sarai-kale-khan-nizamuddin",
   "name": "Sarai Kale Khan - Nizamuddin",
   "hindi": "सराय काले ख़ान - निज़ामुद्दीन",
   "aliases": [
    "Hazrat Nizamuddin",
    "Sarai Kale Khan"
   ],
   "lines": [
    "pink"
   ],
   "lat": 28.58936,
   "lng": 77.25713,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "ashram": {
   "id": "ashram",
   "name": "Ashram",
   "hindi": "आश्रम",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.57221,
   "lng": 77.25847,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "vinobapuri": {
   "id": "vinobapuri",
   "name": "Vinobapuri",
   "hindi": "विनोबापुरी",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.56594,
   "lng": 77.2505,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "south-extension": {
   "id": "south-extension",
   "name": "South Extension",
   "hindi": "साउथ एक्सटेंशन",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.56861,
   "lng": 77.22027,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "sarojini-nagar": {
   "id": "sarojini-nagar",
   "name": "Sarojini Nagar",
   "hindi": "सरोजिनी नगर",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.57581,
   "lng": 77.19857,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "bhikaji-cama-place": {
   "id": "bhikaji-cama-place",
   "name": "Bhikaji Cama Place",
   "hindi": "भीकाजी कामा प्लेस",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.57021,
   "lng": 77.18789,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "sir-m-vishweshwaraiah-moti-bagh": {
   "id": "sir-m-vishweshwaraiah-moti-bagh",
   "name": "Sir M. Vishweshwaraiah Moti Bagh",
   "hindi": "सर एम. विश्वेश्वरय्या मोती बाग",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.5785,
   "lng": 77.17573,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "durgabai-deshmukh-south-campus": {
   "id": "durgabai-deshmukh-south-campus",
   "name": "Durgabai Deshmukh South Campus",
   "hindi": "दुर्गाबाई देशमुख साउथ कैम्पस",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.5894,
   "lng": 77.1695,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "delhi-cantt": {
   "id": "delhi-cantt",
   "name": "Delhi Cantt",
   "hindi": "दिल्ली कैंट",
   "aliases": [
    "Delhi Cantonment"
   ],
   "lines": [
    "pink"
   ],
   "lat": 28.60871,
   "lng": 77.14042,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "naraina-vihar": {
   "id": "naraina-vihar",
   "name": "Naraina Vihar",
   "hindi": "नारायणा विहार",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.62412,
   "lng": 77.13649,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "mayapuri": {
   "id": "mayapuri",
   "name": "Mayapuri",
   "hindi": "मायापुरी",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.6371,
   "lng": 77.12974,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "esi-basaidarapur": {
   "id": "esi-basaidarapur",
   "name": "ESI - Basaidarapur",
   "hindi": "ईएसआई - बसईदारापुर",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.65827,
   "lng": 77.12739,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "shakurpur": {
   "id": "shakurpur",
   "name": "Shakurpur",
   "hindi": "शकूरपुर",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.68578,
   "lng": 77.14963,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "shalimar-bagh": {
   "id": "shalimar-bagh",
   "name": "Shalimar Bagh",
   "hindi": "शालीमार बाग़",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.70182,
   "lng": 77.16519,
   "platforms": {
    "pink-ring": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "gokulpuri": {
   "id": "gokulpuri",
   "name": "Gokulpuri",
   "hindi": "गोकुलपुरी",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.7025,
   "lng": 77.2861,
   "platforms": {
    "pink-shiv-vihar": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "johri-enclave": {
   "id": "johri-enclave",
   "name": "Johri Enclave",
   "hindi": "जोहरी एन्क्लेव",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.71317,
   "lng": 77.29011,
   "platforms": {
    "pink-shiv-vihar": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "shiv-vihar": {
   "id": "shiv-vihar",
   "name": "Shiv Vihar",
   "hindi": "शिव विहार",
   "aliases": [],
   "lines": [
    "pink"
   ],
   "lat": 28.72161,
   "lng": 77.28949,
   "platforms": {
    "pink-shiv-vihar": {
     "-": "2"
    }
   }
  },
  "krishna-park-extension": {
   "id": "krishna-park-extension",
   "name": "Krishna Park Extension",
   "hindi": "कृष्णा पार्क एक्सटेंशन",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "platforms": {
    "magenta-main": {
     "+": "1"
    }
   }
  },
  "dabri-mor-janakpuri-south": {
   "id": "dabri-mor-janakpuri-south",
   "name": "Dabri Mor - Janakpuri South",
   "hindi": "डाबरी मोड़–जनकपुरी साउथ",
   "aliases": [
    "Dabri Mor"
   ],
   "lines": [
    "magenta"
   ],
   "lat": 28.61591,
   "lng": 77.08526,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dashrathpuri": {
   "id": "dashrathpuri",
   "name": "Dashrathpuri",
   "hindi": "दशरथपुरी",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.6019,
   "lng": 77.0824,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "palam": {
   "id": "palam",
   "name": "Palam",
   "hindi": "पालम",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.59,
   "lng": 77.08,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "sadar-bazar-cantonment": {
   "id": "sadar-bazar-cantonment",
   "name": "Sadar Bazar Cantonment",
   "hindi": "सदर बाज़ार छावनी",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.5771,
   "lng": 77.1113,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "terminal-1-igi-airport": {
   "id": "terminal-1-igi-airport",
   "name": "Terminal 1-IGI Airport",
   "hindi": "टर्मिनल 1 - आईजीआई एयरपोर्ट",
   "aliases": [
    "IGI Terminal 1",
    "T1 Airport",
    "Domestic Airport"
   ],
   "lines": [
    "magenta"
   ],
   "lat": 28.5648,
   "lng": 77.1227,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "shankar-vihar": {
   "id": "shankar-vihar",
   "name": "Shankar Vihar",
   "hindi": "शंकर विहार",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.56078,
   "lng": 77.14049,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "vasant-vihar": {
   "id": "vasant-vihar",
   "name": "Vasant Vihar",
   "hindi": "वसन्त विहार",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.55783,
   "lng": 77.16099,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "munirka": {
   "id": "munirka",
   "name": "Munirka",
   "hindi": "मुनिरका",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.5579,
   "lng": 77.17398,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "rk-puram": {
   "id": "rk-puram",
   "name": "R.K. Puram",
   "hindi": "आर के पुरम",
   "aliases": [
    "RK Puram"
   ],
   "lines": [
    "magenta"
   ],
   "lat": 28.55049,
   "lng": 77.18494,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "iit": {
   "id": "iit",
   "name": "IIT",
   "hindi": "आईआईटी",
   "aliases": [
    "IIT Delhi"
   ],
   "lines": [
    "magenta"
   ],
   "lat": 28.5472,
   "lng": 77.1938,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "panchsheel-park": {
   "id": "panchsheel-park",
   "name": "Panchsheel Park",
   "hindi": "पंचशील पार्क",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.54234,
   "lng": 77.22051,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "chirag-delhi": {
   "id": "chirag-delhi",
   "name": "Chirag Delhi",
   "hindi": "चिराग दिल्ली",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.54,
   "lng": 77.23,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "greater-kailash": {
   "id": "greater-kailash",
   "name": "Greater Kailash",
   "hindi": "ग्रेटर कैलाश",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.54183,
   "lng": 77.23825,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "nehru-enclave": {
   "id": "nehru-enclave",
   "name": "Nehru Enclave",
   "hindi": "नेहरू एन्क्लेव",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.54585,
   "lng": 77.25117,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "okhla-nsic": {
   "id": "okhla-nsic",
   "name": "Okhla NSIC",
   "hindi": "ओखला एनएसआईसी",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.5546,
   "lng": 77.2647,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "sukhdev-vihar": {
   "id": "sukhdev-vihar",
   "name": "Sukhdev Vihar",
   "hindi": "सुखदेव विहार",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.55977,
   "lng": 77.27513,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jamia-millia-islamia": {
   "id": "jamia-millia-islamia",
   "name": "Jamia Millia Islamia",
   "hindi": "जामिया मिल्लिया इस्लामिया",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.56288,
   "lng": 77.28623,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "okhla-vihar": {
   "id": "okhla-vihar",
   "name": "Okhla Vihar",
   "hindi": "ओखला विहार",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.56128,
   "lng": 77.29191,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "jasola-vihar-shaheen-bagh": {
   "id": "jasola-vihar-shaheen-bagh",
   "name": "Jasola Vihar Shaheen Bagh",
   "hindi": "जसोला विहार शाहीन बाग़",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.54589,
   "lng": 77.29664,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "kalindi-kunj": {
   "id": "kalindi-kunj",
   "name": "Kalindi Kunj",
   "hindi": "कालिन्दी कुंज",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.54281,
   "lng": 77.31017,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "okhla-bird-sanctuary": {
   "id": "okhla-bird-sanctuary",
   "name": "Okhla Bird Sanctuary",
   "hindi": "ओखला बर्ड सैंक्चुअरी",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "lat": 28.55286,
   "lng": 77.32165,
   "platforms": {
    "magenta-main": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "deepali-chowk": {
   "id": "deepali-chowk",
   "name": "Deepali Chowk",
   "hindi": "दीपाली चौक",
   "aliases": [],
   "lines": [
    "magenta"
   ],
   "platforms": {
    "magenta-north": {
     "+": "2"
    }
   }
  },
  "madhuban-chowk-magenta": {
   "id": "madhuban-chowk-magenta",
   "name": "Madhuban Chowk",
   "hindi": "मधुबन चौक",
   "aliases": [
    "Pitampura",
    "Pitam Pura"
   ],
   "lines": [
    "magenta"
   ],
   "lat": 28.7032,
   "lng": 77.1324,
   "platforms": {
    "magenta-north": {
     "-": "3",
     "+": "4"
    }
   }
  },
  "uttari-pitampura-prashant-vihar": {
   "id": "uttari-pitampura-prashant-vihar",
   "name": "Uttari Pitampura-Prashant Vihar",
   "hindi": "उत्तरी पीतमपुरा - प्रशांत विहार",
   "aliases": [
    "Prashant Vihar",
    "Uttari Pitampura"
   ],
   "lines": [
    "magenta"
   ]
  },
  "haiderpur-village": {
   "id": "haiderpur-village",
   "name": "Haiderpur Village",
   "hindi": "हैदरपुर गांव",
   "aliases": [
    "North Pitampura"
   ],
   "lines": [
    "magenta"
   ]
  },
  "bhalaswa": {
   "id": "bhalaswa",
   "name": "Bhalaswa",
   "hindi": "भलस्वा",
   "aliases": [
    "Bhalswa"
   ],
   "lines": [
    "magenta"
   ]
  },
  "nangli": {
   "id": "nangli",
   "name": "Nangli",
   "hindi": "नंगली",
   "aliases": [],
   "lines": [
    "grey"
   ],
   "lat": 28.61724,
   "lng": 77.0104,
   "platforms": {
    "grey": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "najafgarh": {
   "id": "najafgarh",
   "name": "Najafgarh",
   "hindi": "नजफ़गढ़",
   "aliases": [],
   "lines": [
    "grey"
   ],
   "lat": 28.61255,
   "lng": 76.98651,
   "platforms": {
    "grey": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dhansa-bus-stand": {
   "id": "dhansa-bus-stand",
   "name": "Dhansa Bus Stand",
   "hindi": "ढांसा बस स्टैंड",
   "aliases": [],
   "lines": [
    "grey"
   ],
   "lat": 28.61191,
   "lng": 76.97848,
   "platforms": {
    "grey": {
     "-": "2"
    }
   }
  },
  "shivaji-stadium": {
   "id": "shivaji-stadium",
   "name": "Shivaji Stadium",
   "hindi": "शिवाजी स्टेडियम",
   "aliases": [],
   "lines": [
    "airport"
   ],
   "lat": 28.62877,
   "lng": 77.21141,
   "platforms": {
    "airport": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "dhaula-kuan": {
   "id": "dhaula-kuan",
   "name": "Dhaula Kuan",
   "hindi": "धौला कुआँ",
   "aliases": [],
   "lines": [
    "airport"
   ],
   "lat": 28.59185,
   "lng": 77.16169,
   "platforms": {
    "airport": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "delhi-aerocity": {
   "id": "delhi-aerocity",
   "name": "Delhi Aerocity",
   "hindi": "दिल्ली एरोसिटी",
   "aliases": [],
   "lines": [
    "airport"
   ],
   "lat": 28.54905,
   "lng": 77.12079,
   "platforms": {
    "airport": {
     "+": "1",
     "-": "2"
    }
   }
  },
  "igi-airport-t3": {
   "id": "igi-airport-t3",
   "name": "IGI Airport (T3)",
   "hindi": "आईजीआई एयरपोर्ट (टी3)",
   "aliases": [
    "IGI Airport",
    "Terminal 3",
    "Airport T3",
    "Indira Gandhi International Airport"
   ],
   "lines": [
    "airport"
   ],
   "lat": 28.5571,
   "lng": 77.0867,
   "platforms": {
    "airport": {
     "+": "2",
     "-": "3"
    }
   }
  },
  "yashobhoomi-dwarka-sector-25": {
   "id": "yashobhoomi-dwarka-sector-25",
   "name": "Yashobhoomi Dwarka Sector 25",
   "hindi": "यशोभूमि द्वारका सेक्टर 25",
   "aliases": [
    "Yashobhoomi",
    "Dwarka Sector 25",
    "IICC"
   ],
   "lines": [
    "airport"
   ],
   "lat": 28.55212,
   "lng": 77.04347,
   "platforms": {
    "airport": {
     "-": "2"
    }
   }
  },
  "noida-sector-51": {
   "id": "noida-sector-51",
   "name": "Noida Sector 51",
   "hindi": "नोएडा सेक्टर 51",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.5857,
   "lng": 77.3753,
   "platforms": {
    "aqua": {
     "+": "2"
    }
   }
  },
  "noida-sector-50": {
   "id": "noida-sector-50",
   "name": "Noida Sector 50",
   "hindi": "नोएडा सेक्टर 50",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.57452,
   "lng": 77.37721,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-76": {
   "id": "noida-sector-76",
   "name": "Noida Sector 76",
   "hindi": "नोएडा सेक्टर 76",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.5653,
   "lng": 77.3797,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-101": {
   "id": "noida-sector-101",
   "name": "Noida Sector 101",
   "hindi": "नोएडा सेक्टर 101",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.5564,
   "lng": 77.3848,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-81": {
   "id": "noida-sector-81",
   "name": "Noida Sector 81",
   "hindi": "नोएडा सेक्टर 81",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.54948,
   "lng": 77.38999,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "nsez": {
   "id": "nsez",
   "name": "NSEZ",
   "hindi": "एन॰एस॰ई॰ज़ेड॰",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.5323,
   "lng": 77.3948,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-83": {
   "id": "noida-sector-83",
   "name": "Noida Sector 83",
   "hindi": "नोएडा सेक्टर 83",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.52221,
   "lng": 77.39655,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-137": {
   "id": "noida-sector-137",
   "name": "Noida Sector 137",
   "hindi": "नोएडा सेक्टर 137",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.51087,
   "lng": 77.40345,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-142": {
   "id": "noida-sector-142",
   "name": "Noida Sector 142",
   "hindi": "नोएडा सेक्टर 142",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.49908,
   "lng": 77.41261,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-143": {
   "id": "noida-sector-143",
   "name": "Noida Sector 143",
   "hindi": "नोएडा सेक्टर 143",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.49446,
   "lng": 77.42218,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-144": {
   "id": "noida-sector-144",
   "name": "Noida Sector 144",
   "hindi": "नोएडा सेक्टर 144",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.48648,
   "lng": 77.43288,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-145": {
   "id": "noida-sector-145",
   "name": "Noida Sector 145",
   "hindi": "नोएडा सेक्टर 145",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.479,
   "lng": 77.4425,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-146": {
   "id": "noida-sector-146",
   "name": "Noida Sector 146",
   "hindi": "नोएडा सेक्टर 146",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.46888,
   "lng": 77.45496,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-147": {
   "id": "noida-sector-147",
   "name": "Noida Sector 147",
   "hindi": "नोएडा सेक्टर 147",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.4595,
   "lng": 77.46591,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "noida-sector-148": {
   "id": "noida-sector-148",
   "name": "Noida Sector 148",
   "hindi": "नोएडा सेक्टर 148",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.4481,
   "lng": 77.4766,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "knowledge-park-ii": {
   "id": "knowledge-park-ii",
   "name": "Knowledge Park II",
   "hindi": "नॉलेज पार्क II",
   "aliases": [
    "Knowledge Park 2"
   ],
   "lines": [
    "aqua"
   ],
   "lat": 28.45696,
   "lng": 77.50019,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "pari-chowk": {
   "id": "pari-chowk",
   "name": "Pari Chowk",
   "hindi": "परी चौक",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.46328,
   "lng": 77.5082,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "alpha-1": {
   "id": "alpha-1",
   "name": "Alpha 1",
   "hindi": "अल्फा 1",
   "aliases": [
    "Alpha-1"
   ],
   "lines": [
    "aqua"
   ],
   "lat": 28.47095,
   "lng": 77.51259,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "delta-1": {
   "id": "delta-1",
   "name": "Delta 1",
   "hindi": "डेल्टा 1",
   "aliases": [
    "Delta-1"
   ],
   "lines": [
    "aqua"
   ],
   "lat": 28.47845,
   "lng": 77.5257,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "gnida-office": {
   "id": "gnida-office",
   "name": "GNIDA Office",
   "hindi": "ग्रेनो ऑफिस",
   "aliases": [],
   "lines": [
    "aqua"
   ],
   "lat": 28.4846,
   "lng": 77.5365,
   "platforms": {
    "aqua": {
     "-": "1",
     "+": "2"
    }
   }
  },
  "depot-station": {
   "id": "depot-station",
   "name": "Depot Station",
   "hindi": "डिपो स्टेशन",
   "aliases": [
    "Greater Noida Depot"
   ],
   "lines": [
    "aqua"
   ]
  },
  "dlf-phase-1": {
   "id": "dlf-phase-1",
   "name": "DLF Phase 1",
   "hindi": "डीएलएफ फेज 1",
   "aliases": [],
   "lines": [
    "rapid"
   ],
   "lat": 28.47141,
   "lng": 77.09393,
   "platforms": {
    "rapid-south": {
     "+": "1"
    }
   }
  },
  "sector-42-43": {
   "id": "sector-42-43",
   "name": "Sector 42-43",
   "hindi": "सेक्टर 42-43",
   "aliases": [
    "Gurugram Sector 42-43"
   ],
   "lines": [
    "rapid"
   ],
   "lat": 28.45739,
   "lng": 77.0969,
   "platforms": {
    "rapid-south": {
     "+": "1"
    }
   }
  },
  "sector-53-54": {
   "id": "sector-53-54",
   "name": "Sector 53-54",
   "hindi": "सेक्टर 53-54",
   "aliases": [
    "Gurugram Sector 53-54"
   ],
   "lines": [
    "rapid"
   ],
   "lat": 28.44637,
   "lng": 77.10044,
   "platforms": {
    "rapid-south": {
     "+": "1"
    }
   }
  },
  "sector-54-chowk": {
   "id": "sector-54-chowk",
   "name": "Sector 54 Chowk",
   "hindi": "सेक्टर 54 चौक",
   "aliases": [
    "Gurugram Sector 54 Chowk"
   ],
   "lines": [
    "rapid"
   ],
   "lat": 28.43292,
   "lng": 77.10492,
   "platforms": {
    "rapid-south": {
     "+": "1"
    }
   }
  },
  "sector-55-56": {
   "id": "sector-55-56",
   "name": "Sector 55-56",
   "hindi": "सेक्टर 55-56",
   "aliases": [
    "Gurugram Sector 55-56"
   ],
   "lines": [
    "rapid"
   ],
   "lat": 28.42328,
   "lng": 77.10522
  },
  "dlf-phase-2": {
   "id": "dlf-phase-2",
   "name": "DLF Phase 2",
   "hindi": "डीएलएफ फेज 2",
   "aliases": [],
   "lines": [
    "rapid"
   ],
   "lat": 28.48753,
   "lng": 77.09295
  },
  "belvedere-towers": {
   "id": "belvedere-towers",
   "name": "Belvedere Towers",
   "hindi": "बेल्वेडियर टावर्स",
   "aliases": [],
   "lines": [
    "rapid"
   ],
   "lat": 28.49166,
   "lng": 77.08814
  },
  "cyber-city": {
   "id": "cyber-city",
   "name": "Cyber City",
   "hindi": "साइबर सिटी",
   "aliases": [],
   "lines": [
    "rapid"
   ],
   "lat": 28.49796,
   "lng": 77.08917
  },
  "moulsari-avenue": {
   "id": "moulsari-avenue",
   "name": "Moulsari Avenue",
   "hindi": "मौलसरी एवेन्यू",
   "aliases": [],
   "lines": [
    "rapid"
   ],
   "lat": 28.5007,
   "lng": 77.0946
  },
  "dlf-phase-3": {
   "id": "dlf-phase-3",
   "name": "DLF Phase 3",
   "hindi": "डीएलएफ फेज 3",
   "aliases": [],
   "lines": [
    "rapid"
   ],
   "lat": 28.49351,
   "lng": 77.09368
  }
 },
 "walkways": [
  {
   "a": "dhaula-kuan",
   "b": "durgabai-deshmukh-south-campus",
   "minutes": 10,
   "note": "Connected by a skywalk with travelators (exit and re-enter)."
  },
  {
   "a": "noida-sector-52",
   "b": "noida-sector-51",
   "minutes": 6,
   "note": "Covered walkway between Blue Line and Aqua Line stations; buy a separate Noida Metro (NMRC) ticket."
  }
 ],
 "transferMinutes": {
  "sikanderpur": 6,
  "new-delhi": 8,
  "dwarka-sector-21": 5,
  "kashmere-gate": 5,
  "rajiv-chowk": 4,
  "inderlok": 5,
  "netaji-subhash-place": 7,
  "lajpat-nagar": 6,
  "anand-vihar": 6,
  "karkarduma": 6,
  "mayur-vihar-i": 6,
  "welcome": 6,
  "rajouri-garden": 6,
  "azadpur": 6,
  "punjabi-bagh-west": 7,
  "botanical-garden": 6,
  "janakpuri-west": 6,
  "hauz-khas": 5,
  "kalkaji-mandir": 5,
  "central-secretariat": 4,
  "mandi-house": 4,
  "kirti-nagar": 4,
  "dilli-haat-ina": 5,
  "majlis-park": 5,
  "haiderpur-badli-mor": 5,
  "dwarka-kakrola": 5,
  "yamuna-bank": 2,
  "ashok-park-main": 2,
  "maujpur-babarpur": 3
 }
};
export default data;
