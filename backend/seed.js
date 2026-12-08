require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const connectDB = require('./config/database');
const Destination = require('./models/Destination');
const Package = require('./models/Package');
const Review = require('./models/Review');

const destinations = [
  {
    name: 'Ooty',
    state: 'Tamil Nadu',
    location: 'Nilgiris District, Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Ooty, fondly known as the "Queen of Hill Stations," is a serene escape nestled in the Nilgiri Mountains of Tamil Nadu. Blanketed in lush tea gardens, dense forests, and rolling grasslands, Ooty offers a perfect retreat from the summer heat. The famous Nilgiri Mountain Railway — a UNESCO World Heritage Site — winds through misty valleys making the journey as memorable as the destination itself.',
    shortDescription: 'The Queen of Hill Stations, famous for tea gardens and the UNESCO-listed Nilgiri Mountain Railway.',
    category: 'Hill Station',
    estimatedBudget: { min: 8000, max: 20000, currency: 'INR' },
    bestTimeToVisit: 'March to June, September to November',
    attractions: ['Ooty Lake', 'Botanical Gardens', 'Nilgiri Mountain Railway', 'Doddabetta Peak', 'Rose Garden', 'Mudumalai Wildlife Sanctuary'],
    travelTips: [
      'Book the Nilgiri Mountain Railway well in advance as seats fill up quickly.',
      'Carry warm clothing even in summer as evenings can get chilly.',
      'Visit the Government Botanical Garden for a peaceful morning walk.',
      'Try the famous Ooty homemade chocolate and eucalyptus oil products.',
    ],
    featured: true,
    rating: 4.5,
    reviewCount: 2140,
  },
  {
    name: 'Kodaikanal',
    state: 'Tamil Nadu',
    location: 'Dindigul District, Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1546961342-ea5f71bc07ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Kodaikanal, the "Princess of Hill Stations," is a magical retreat perched 2,133 metres above sea level. Its star-shaped lake, shola forests, and cascading waterfalls create an enchanting landscape. The town blends colonial charm with natural beauty — from the pine-covered Coaker\'s Walk to the mysterious Pillar Rocks and the mystical Berijam Lake.',
    shortDescription: 'The Princess of Hill Stations with a star-shaped lake, pine forests, and spectacular valleys.',
    category: 'Hill Station',
    estimatedBudget: { min: 6000, max: 15000, currency: 'INR' },
    bestTimeToVisit: 'April to June, September to November',
    attractions: ['Kodaikanal Lake', 'Coaker\'s Walk', 'Pillar Rocks', 'Bryant Park', 'Silver Cascade Falls', 'Berijam Lake'],
    travelTips: [
      'Hire a bicycle to explore the lake circuit at a leisurely pace.',
      'The Kurinji flower blooms only once in 12 years — check if it\'s flowering season.',
      'Early morning mist at Coaker\'s Walk is a magical experience.',
      'Avoid peak summer holidays as accommodation rates triple.',
    ],
    featured: true,
    rating: 4.4,
    reviewCount: 1876,
  },
  {
    name: 'Goa',
    state: 'Goa',
    location: 'North and South Goa',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500534314209-a157bc2e7e38?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Goa — India\'s smallest state — is a legendary destination that seamlessly blends Portuguese heritage with Indian warmth. Its sun-drenched beaches, vibrant nightlife, and spice-infused cuisine attract millions of visitors year-round. From the tranquil shores of Palolem to the bustling promenades of Baga and Calangute, Goa offers something for every kind of traveller.',
    shortDescription: 'India\'s beach paradise with Portuguese heritage, vibrant nightlife, and golden sandy shores.',
    category: 'Beach',
    estimatedBudget: { min: 10000, max: 25000, currency: 'INR' },
    bestTimeToVisit: 'November to February',
    attractions: ['Baga Beach', 'Calangute Beach', 'Basilica of Bom Jesus', 'Fort Aguada', 'Dudhsagar Falls', 'Anjuna Flea Market'],
    travelTips: [
      'Book accommodation at least 2 months in advance for December visits.',
      'Rent a scooter to explore beaches at your own pace.',
      'Try authentic Goan seafood at local shacks rather than tourist restaurants.',
      'Visit Dudhsagar Falls during or just after the monsoon for best views.',
    ],
    featured: true,
    rating: 4.6,
    reviewCount: 5312,
  },
  {
    name: 'Munnar',
    state: 'Kerala',
    location: 'Idukki District, Kerala',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Munnar is a breathtaking hill station in Kerala\'s Western Ghats, famous for its endless stretches of emerald tea plantations that cascade down mountain slopes. At an altitude of 1,600 metres, the air is crisp and the landscape is a living painting of greens. The Eravikulam National Park, home to the endangered Nilgiri Tahr, and the mystical Neelakurinji flowers make Munnar truly extraordinary.',
    shortDescription: 'Kerala\'s crown jewel with sprawling tea estates, misty valleys, and rare wildlife.',
    category: 'Hill Station',
    estimatedBudget: { min: 8000, max: 18000, currency: 'INR' },
    bestTimeToVisit: 'September to May',
    attractions: ['Tea Museum', 'Eravikulam National Park', 'Mattupetty Dam', 'Top Station', 'Attukal Waterfalls', 'Chinnar Wildlife Sanctuary'],
    travelTips: [
      'Visit the Tea Museum to understand the entire tea-making process.',
      'Book Eravikulam National Park entry tickets online in advance.',
      'The road from Cochin to Munnar is scenic but winding — avoid night driving.',
      'Fresh tea directly from the plantation makes for a great souvenir.',
    ],
    featured: true,
    rating: 4.7,
    reviewCount: 3024,
  },
  {
    name: 'Jaipur',
    state: 'Rajasthan',
    location: 'Jaipur District, Rajasthan',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed68e5f?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1477587458883-47145ed68e5f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1587295656906-b5fd0548bb6a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Jaipur, the magnificent Pink City, is Rajasthan\'s vibrant capital and a living testament to royal grandeur. Its rose-coloured sandstone forts and palaces, bustling bazaars filled with gems and textiles, and rich Rajputana culture captivate every visitor. The Hawa Mahal, Amber Fort, and City Palace stand as eternal symbols of its regal heritage and architectural brilliance.',
    shortDescription: 'The Pink City of Rajasthan, dazzling with royal forts, palaces, and vibrant bazaars.',
    category: 'Historical',
    estimatedBudget: { min: 8000, max: 22000, currency: 'INR' },
    bestTimeToVisit: 'October to March',
    attractions: ['Hawa Mahal', 'Amber Fort', 'City Palace', 'Jantar Mantar', 'Nahargarh Fort', 'Jal Mahal'],
    travelTips: [
      'The Jaipur City Pass covers major attractions at a discounted rate.',
      'Visit Hawa Mahal at sunrise for the best golden light photographs.',
      'Bargain at Johari Bazaar for gems and Bapu Bazaar for textiles.',
      'Hire a local guide at Amber Fort for insightful historical context.',
    ],
    featured: true,
    rating: 4.5,
    reviewCount: 4218,
  },
  {
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    location: 'Varanasi District, Uttar Pradesh',
    image: 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Varanasi, one of the world\'s oldest living cities, is the spiritual soul of India. Situated on the banks of the sacred Ganges River, this ancient city has been a centre of learning, philosophy, and devotion for over 3,000 years. The evening Ganga Aarti at Dashashwamedh Ghat is a mesmerising spectacle of fire and prayer that leaves every visitor deeply moved.',
    shortDescription: 'One of the world\'s oldest cities and India\'s spiritual heart, famous for Ganga Aarti and ancient ghats.',
    category: 'Religious',
    estimatedBudget: { min: 5000, max: 12000, currency: 'INR' },
    bestTimeToVisit: 'October to March',
    attractions: ['Dashashwamedh Ghat', 'Kashi Vishwanath Temple', 'Sarnath', 'Manikarnika Ghat', 'Ramnagar Fort', 'Assi Ghat'],
    travelTips: [
      'Take a sunrise boat ride on the Ganges for a truly spiritual experience.',
      'Attend the Ganga Aarti ceremony at Dashashwamedh Ghat every evening.',
      'Respect local customs: dress modestly near temples and ghats.',
      'Try the famous Banarasi paan and thandai as local delicacies.',
    ],
    featured: false,
    rating: 4.6,
    reviewCount: 2890,
  },
  {
    name: 'Ladakh',
    state: 'Ladakh',
    location: 'Leh District, Union Territory of Ladakh',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Ladakh, often called "The Land of High Passes," is a surreal landscape of rugged mountains, ancient Buddhist monasteries, and deep blue high-altitude lakes. At over 3,500 metres above sea level, the air is thin but the experiences are profound. Pangong Lake, whose colour changes from blue to green to red, Nubra Valley with its sand dunes and double-humped camels, and the ancient Hemis Monastery define this extraordinary destination.',
    shortDescription: 'The Land of High Passes with surreal landscapes, ancient monasteries, and stunning high-altitude lakes.',
    category: 'Adventure',
    estimatedBudget: { min: 20000, max: 45000, currency: 'INR' },
    bestTimeToVisit: 'June to September',
    attractions: ['Pangong Lake', 'Nubra Valley', 'Hemis Monastery', 'Khardung La Pass', 'Leh Palace', 'Magnetic Hill'],
    travelTips: [
      'Acclimatise for 2 days in Leh before venturing to high-altitude spots.',
      'An Inner Line Permit is required for Nubra Valley and Pangong Lake.',
      'Carry portable oxygen and altitude sickness medication.',
      'Book accommodation and permits well in advance for summer months.',
    ],
    featured: true,
    rating: 4.8,
    reviewCount: 1956,
  },
  {
    name: 'Alleppey',
    state: 'Kerala',
    location: 'Alappuzha District, Kerala',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Alleppey, the "Venice of the East," is Kerala\'s most iconic destination, famous for its intricate network of backwaters, canals, and lagoons. A stay on a traditional Kerala houseboat drifting through paddy fields and coconut groves is an experience unlike any other. The annual Nehru Trophy Boat Race, held on Punnamada Lake, is one of India\'s most spectacular sporting events.',
    shortDescription: 'The Venice of the East, famous for luxurious houseboat stays amid serene backwaters and paddy fields.',
    category: 'Nature',
    estimatedBudget: { min: 8000, max: 22000, currency: 'INR' },
    bestTimeToVisit: 'August to March',
    attractions: ['Vembanad Lake', 'Alappuzha Beach', 'Nehru Trophy Boat Race', 'Kuttanad Backwaters', 'Marari Beach', 'Krishnapuram Palace'],
    travelTips: [
      'Book a houseboat at least a week in advance during peak season.',
      'An overnight houseboat experience is far more rewarding than a day trip.',
      'The monsoon season (June–August) offers a lush, dramatic backwater experience.',
      'Compare houseboat packages carefully — verify KTDC certification for quality.',
    ],
    featured: true,
    rating: 4.6,
    reviewCount: 2234,
  },
  {
    name: 'Hampi',
    state: 'Karnataka',
    location: 'Vijayanagara District, Karnataka',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Hampi, a UNESCO World Heritage Site, is a hauntingly beautiful landscape of boulder-strewn hills and the magnificent ruins of the Vijayanagara Empire — once the richest city in the world. Scattered across 4,187 hectares, over 500 monuments including magnificent temples, royal enclosures, and stepped tanks tell the story of a civilisation at its zenith. Hampi is a photographer\'s and historian\'s paradise.',
    shortDescription: 'A UNESCO World Heritage Site with magnificent ruins of the Vijayanagara Empire among surreal boulders.',
    category: 'Historical',
    estimatedBudget: { min: 5000, max: 12000, currency: 'INR' },
    bestTimeToVisit: 'October to February',
    attractions: ['Virupaksha Temple', 'Vittala Temple', 'Hampi Bazaar', 'Royal Enclosure', 'Lotus Mahal', 'Elephant Stables'],
    travelTips: [
      'Rent a bicycle to cover the sprawling ruins at your own pace.',
      'The Vitthala Temple\'s stone chariot and musical pillars are must-see.',
      'Hire a local guide for rich historical context — it transforms the experience.',
      'Sunrise at Hemakuta Hill offers a magical golden view over the ruins.',
    ],
    featured: false,
    rating: 4.7,
    reviewCount: 1678,
  },
  {
    name: 'Coorg',
    state: 'Karnataka',
    location: 'Kodagu District, Karnataka',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1546961342-ea5f71bc07ea?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Coorg, fondly called the "Scotland of India," is a lush hill station in Karnataka draped in coffee and spice plantations. The Kodava culture, known for its warrior traditions and unique cuisine, adds a distinctive character to this misty retreat. Abbey Falls, Raja\'s Seat, and the golden temples of Bhagamandala make Coorg a complete package of nature, culture, and adventure.',
    shortDescription: 'Scotland of India — a misty paradise of coffee estates, waterfalls, and unique Kodava culture.',
    category: 'Nature',
    estimatedBudget: { min: 7000, max: 18000, currency: 'INR' },
    bestTimeToVisit: 'October to May',
    attractions: ['Abbey Falls', 'Raja\'s Seat', 'Talacauvery', 'Dubare Elephant Camp', 'Namdroling Monastery', 'Brahmagiri Peak'],
    travelTips: [
      'Stay at a coffee plantation homestay for a truly authentic Coorg experience.',
      'Try the local pork curry and rice puttu — a Kodava speciality.',
      'The Dubare Elephant Camp allows interactive experiences with elephants.',
      'Roads can be foggy in winter mornings — drive carefully.',
    ],
    featured: false,
    rating: 4.5,
    reviewCount: 1890,
  },
  {
    name: 'Rishikesh',
    state: 'Uttarakhand',
    location: 'Dehradun District, Uttarakhand',
    image: 'https://images.unsplash.com/photo-1569315952309-ab97b4f3e3bb?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1569315952309-ab97b4f3e3bb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Rishikesh, the "Yoga Capital of the World," sits at the foothills of the Himalayas where the sacred Ganges emerges from the mountains. This spiritual and adventure hub offers the perfect contrast — from early-morning yoga on the ghats to white-water rafting through dramatic gorges. The iconic Laxman Jhula suspension bridge and the vibrant ashram culture make Rishikesh a soul-stirring destination.',
    shortDescription: 'Yoga Capital of the World — a spiritual haven at the Himalayan foothills offering adventure and inner peace.',
    category: 'Adventure',
    estimatedBudget: { min: 5000, max: 15000, currency: 'INR' },
    bestTimeToVisit: 'September to November, February to May',
    attractions: ['Laxman Jhula', 'Ram Jhula', 'Triveni Ghat', 'Neelkanth Mahadev Temple', 'Beatles Ashram', 'Rajaji National Park'],
    travelTips: [
      'Book white-water rafting tours at least a day in advance during peak season.',
      'The evening Ganga Aarti at Triveni Ghat is a spiritual highlight.',
      'Many ashrams offer week-long yoga and meditation retreats.',
      'Avoid the monsoon season for rafting as the river becomes dangerous.',
    ],
    featured: true,
    rating: 4.5,
    reviewCount: 2560,
  },
  {
    name: 'Udaipur',
    state: 'Rajasthan',
    location: 'Udaipur District, Rajasthan',
    image: 'https://images.unsplash.com/photo-1587295656906-b5fd0548bb6a?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587295656906-b5fd0548bb6a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1477587458883-47145ed68e5f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=1200&q=80',
    ],
    description: 'Udaipur, the "City of Lakes," is Rajasthan\'s most romantic destination. With its shimmering lakes reflecting the majestic Aravalli Hills, white marble palaces, and narrow bazaars, Udaipur feels like a fairy-tale made real. The Lake Palace, seemingly floating on Pichola Lake, and the grand City Palace complex are masterpieces of Rajput architecture that have captivated travellers for centuries.',
    shortDescription: 'The City of Lakes — Rajasthan\'s most romantic destination with floating palaces and shimmering waters.',
    category: 'Historical',
    estimatedBudget: { min: 10000, max: 28000, currency: 'INR' },
    bestTimeToVisit: 'September to March',
    attractions: ['City Palace', 'Lake Pichola', 'Lake Palace', 'Jag Mandir', 'Sajjangarh (Monsoon Palace)', 'Bagore-ki-Haveli'],
    travelTips: [
      'A boat ride on Lake Pichola at sunset is absolutely unmissable.',
      'The evening cultural show at Bagore-ki-Haveli is excellent.',
      'Book the Lake Palace hotel restaurant for a special dinner experience.',
      'Walk the old city lanes near Jagdish Temple for authentic Rajasthani bazaars.',
    ],
    featured: false,
    rating: 4.7,
    reviewCount: 3102,
  },
];

const packages = [
  {
    name: 'Kerala Backwaters Escape',
    destination: 'Alleppey, Kerala',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    duration: '5 Days / 4 Nights',
    estimatedCost: 18500,
    includes: ['Houseboat stay', 'All meals', 'Airport transfers', 'Sightseeing'],
    highlights: ['Overnight houseboat on backwaters', 'Cochin city tour', 'Spice garden visit', 'Kathakali dance show'],
    featured: true,
  },
  {
    name: 'Rajasthan Royal Heritage',
    destination: 'Jaipur & Udaipur, Rajasthan',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed68e5f?auto=format&fit=crop&w=800&q=80',
    duration: '7 Days / 6 Nights',
    estimatedCost: 28000,
    includes: ['Heritage hotel stay', 'Breakfast & dinner', 'AC vehicle', 'Guide charges'],
    highlights: ['Amber Fort tour', 'Lake Pichola boat ride', 'Mehrangarh Fort', 'Desert safari'],
    featured: true,
  },
  {
    name: 'Goa Sun & Sand Getaway',
    destination: 'North & South Goa',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    duration: '4 Days / 3 Nights',
    estimatedCost: 14500,
    includes: ['Beach resort stay', 'Breakfast', 'Airport transfers', 'Water sports'],
    highlights: ['Calangute beach day', 'Old Goa churches', 'Dudhsagar Falls trip', 'Night market visit'],
    featured: true,
  },
  {
    name: 'Himalayan Adventure — Ladakh',
    destination: 'Leh, Ladakh',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
    duration: '8 Days / 7 Nights',
    estimatedCost: 42000,
    includes: ['Hotel & guesthouse stay', 'All meals', 'Inner Line Permit', 'Jeep safaris'],
    highlights: ['Pangong Lake sunrise', 'Khardung La Pass drive', 'Nubra Valley camel ride', 'Hemis Monastery'],
    featured: true,
  },
  {
    name: 'Tamil Nadu Hill Stations',
    destination: 'Ooty & Kodaikanal, Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    duration: '6 Days / 5 Nights',
    estimatedCost: 16500,
    includes: ['Hill resort stay', 'Breakfast', 'Toy train tickets', 'Sightseeing tours'],
    highlights: ['Nilgiri Mountain Railway', 'Botanical Gardens', 'Kodaikanal Lake boating', 'Tea factory visit'],
    featured: true,
  },
];

const reviews = [
  {
    userName: 'Priya Sharma',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    rating: 5,
    comment: 'TripMate made planning our Kerala trip so effortless! The houseboat recommendations were spot-on, and the budget estimates were very accurate. Highly recommend this platform for all travel planning.',
    destination: 'Alleppey, Kerala',
    featured: true,
  },
  {
    userName: 'Rahul Verma',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    rating: 5,
    comment: 'Planned our Ladakh road trip using TripMate and it was phenomenal. The travel tips about acclimatisation and permits saved us a lot of hassle. The website is clean, fast, and very informative.',
    destination: 'Ladakh',
    featured: true,
  },
  {
    userName: 'Ananya Krishnan',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80',
    rating: 4,
    comment: 'Found so many hidden gems in Tamil Nadu through TripMate that I never knew existed. The destination cards with budget estimates are super helpful for planning. Would love more Northeastern India content!',
    destination: 'Ooty, Tamil Nadu',
    featured: true,
  },
  {
    userName: 'Arjun Mehta',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    rating: 5,
    comment: 'The Rajasthan Heritage package was everything I dreamed of. TripMate\'s curated itinerary and hotel suggestions were perfect. The filter and search features make it super easy to discover destinations.',
    destination: 'Jaipur, Rajasthan',
    featured: true,
  },
  {
    userName: 'Meera Nair',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    rating: 5,
    comment: 'Used TripMate for our Goa trip and it was fantastic. The travel tips section is incredibly detailed and helped us avoid tourist traps. The website design is stunning — feels very premium!',
    destination: 'Goa',
    featured: true,
  },
  {
    userName: 'Karthik Rajan',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80',
    rating: 4,
    comment: 'TripMate is my go-to travel planning site now. Discovered Hampi through it and the experience was life-changing. The historical destinations section is very well curated with great details.',
    destination: 'Hampi, Karnataka',
    featured: true,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Destination.deleteMany({});
    await Package.deleteMany({});
    await Review.deleteMany({});
    console.log('Existing data cleared.');

    // Insert new data
    await Destination.insertMany(destinations);
    console.log(`${destinations.length} destinations seeded.`);

    await Package.insertMany(packages);
    console.log(`${packages.length} packages seeded.`);

    await Review.insertMany(reviews);
    console.log(`${reviews.length} reviews seeded.`);

    console.log('\nDatabase seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
