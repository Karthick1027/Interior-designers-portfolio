const image = (name, alt, position = 'center') => ({ name, alt, position });

const photos = {
  hero: image('hero', 'Warm villa living room with stone arches, low seating and a view to the courtyard', '58% center'),
  residence: image('residence', 'Garden-facing villa lounge with linen seating and timber joinery'),
  apartment: image('apartment', 'Quiet apartment lounge with pale walls and sculptural seating'),
  kitchen: image('kitchen', 'Oak kitchen joinery and a honed travertine island'),
  office: image('office', 'Walnut meeting table set against glazed office partitions'),
  bedroom: image('bedroom', 'Softly lit bedroom with olive linen and a timber headboard'),
  hospitality: image('hospitality', 'Boutique lounge with curved rust seating and plaster arches'),
  detail: image('detail', 'Hand-thrown ceramics and an olive branch in a stone alcove'),
  apartmentDetail: image('apartment-detail', 'Detail of the apartment’s low sofa and sculptural lamp'),
  kitchenDetail: image('kitchen-detail', 'Detail of the travertine island and oak cabinets'),
  officeDetail: image('office-detail', 'Detail of the office meeting table and pendant lighting'),
  bedroomDetail: image('bedroom-detail', 'Detail of the olive linen bedding and oak headboard'),
  hospitalityDetail: image('hospitality-detail', 'Detail of the rust velvet banquette and brass tables')
};

export const studio = {
  name: 'Aarna Studio',
  logo: 'aarna.',
  descriptor: 'INTERIOR ARCHITECTURE',
  tagline: ['Spaces that tell', 'your story.'],
  location: 'Chennai, India',
  credit: 'SK TECH DIGITAL',
  colors: { ivory: '#F5F2EC', charcoal: '#20201E', stone: '#D8CFC1', olive: '#777968', taupe: '#A99B8A' },
  hero: photos.hero,
  heroMobile: image('hero-portrait', photos.hero.alt, '58% center'),
  aboutImage: photos.residence,
  detailImage: photos.detail,
  description: 'We create thoughtful interiors that bring architecture, aesthetics and everyday living together.',
  about: 'Aarna is an interior architecture and design studio based in Chennai. We shape homes, workplaces and spaces for gathering around the people who use them. Our work is grounded in natural materials, a quiet sense of proportion and the belief that good design makes daily life easier.',
  philosophy: 'We begin with the way a room needs to feel and work. Light, circulation and materials follow, with room for the objects, habits and rituals that make it yours.',
  siteUrl: '',
  contact: {
    // Fill in the live studio details before publishing for client enquiries.
    email: '',
    whatsapp: '',
    endpoint: ''
  },
  socials: {
    Instagram: 'https://www.instagram.com/explore/tags/interiordesign/',
    Pinterest: 'https://www.pinterest.com/search/pins/?q=interior%20architecture',
    Facebook: 'https://www.facebook.com/search/top?q=interior%20design'
  }
};

export const categories = ['Residential', 'Commercial', 'Kitchen', 'Living Room', 'Bedroom', 'Villas', 'Apartments', 'Office', 'Hospitality'];

export const projects = [
  {
    slug: 'the-courtyard-house', title: 'The Courtyard House', location: 'Chennai', year: '2025',
    type: 'Residential Villa', categories: ['Residential', 'Villas', 'Living Room'], image: photos.hero,
    concept: 'A contemporary home arranged around the light and stillness of a traditional courtyard.',
    brief: 'The family wanted a generous gathering space, with quieter rooms at the edges and a view of planting from the main living areas.',
    approach: 'A series of framed openings draws daylight inward and gives the courtyard a presence throughout the home. Sandstone brings continuity between interior and exterior. Walnut and woven textiles soften the rooms used at night.',
    palette: [['Sandstone', '#bba184'], ['Walnut', '#594334'], ['Olive linen', '#76795c']],
    gallery: [photos.residence, photos.detail]
  },
  {
    slug: 'the-slow-apartment', title: 'The Slow Apartment', location: 'Bengaluru', year: '2025',
    type: 'Modern Apartment', categories: ['Residential', 'Apartments', 'Living Room', 'Bedroom'], image: photos.apartment,
    concept: 'A calm city apartment shaped by morning light, pale plaster and everyday rituals.',
    brief: 'Two residents needed room to work from home, host friends and keep the living area clear of clutter.',
    approach: 'Low seating preserves sightlines to the windows. A continuous run of storage houses books, equipment and everyday objects, while soft fabrics dampen street noise.',
    palette: [['Limewash', '#ded4c3'], ['Cream linen', '#ede6d8'], ['Oak', '#927459']],
    gallery: [photos.apartmentDetail]
  },
  {
    slug: 'oak-and-stone', title: 'Oak & Stone', location: 'Coimbatore', year: '2024',
    type: 'Modular Kitchen', categories: ['Residential', 'Kitchen'], image: photos.kitchen,
    concept: 'A tactile kitchen where cooking, conversation and storage share a clear layout.',
    brief: 'The owners cook together and asked for a practical kitchen with room for friends to gather.',
    approach: 'The island holds prep and casual seating, while tall cabinetry keeps small appliances close at hand. Honed stone and oiled oak develop character with use.',
    palette: [['Rift oak', '#73533a'], ['Travertine', '#b7a68f'], ['Bronze', '#66554b']],
    gallery: [photos.kitchenDetail]
  },
  {
    slug: 'stillpoint-office', title: 'Stillpoint Office', location: 'Chennai', year: '2024',
    type: 'Office Interior', categories: ['Commercial', 'Office'], image: photos.office,
    concept: 'A warm workplace designed for both focused hours and collaborative work.',
    brief: 'A small team needed a client-facing meeting room, flexible project tables and a place for quieter calls.',
    approach: 'Glazed partitions borrow daylight from shared areas. Acoustic finishes and a timber-lined meeting room balance that openness with privacy.',
    palette: [['Smoked glass', '#696562'], ['Walnut', '#614631'], ['Limestone', '#c7bda9']],
    gallery: [photos.officeDetail]
  },
  {
    slug: 'the-olive-room', title: 'The Olive Room', location: 'Bengaluru', year: '2025',
    type: 'Bedroom Interior', categories: ['Residential', 'Bedroom'], image: photos.bedroom,
    concept: 'A bedroom that changes quietly as daylight moves across textured plaster.',
    brief: 'The residents asked for a place to read, rest and put the day away.',
    approach: 'A continuous headboard brings lighting, shelving and power within reach. Layered curtains let residents adjust the room from bright morning light to a soft, shaded afternoon.',
    palette: [['Olive', '#777968'], ['Plaster', '#d8cfc1'], ['Dark oak', '#5e4839']],
    gallery: [photos.bedroomDetail]
  },
  {
    slug: 'terrace-social', title: 'Terrace Social', location: 'Puducherry', year: '2024',
    type: 'Hospitality Interior', categories: ['Commercial', 'Hospitality'], image: photos.hospitality,
    concept: 'A small hospitality lounge built around an inviting curve and warm pools of light.',
    brief: 'The venue needed flexible seating for daytime coffee and evening gatherings.',
    approach: 'A continuous banquette makes the most of the narrow plan. Movable tables support different group sizes, while lighting marks the transition from afternoon to evening.',
    palette: [['Rust velvet', '#975943'], ['Warm plaster', '#d5bda5'], ['Brass', '#8e744e']],
    gallery: [photos.hospitalityDetail]
  }
];

export const services = [
  ['Full Home Interior Design', 'A coordinated plan for rooms, lighting, joinery and furnishings across your home.', photos.hero],
  ['Apartment Interiors', 'Tailored storage and carefully scaled furniture for city living.', photos.apartment],
  ['Villa Interiors', 'Materials and layouts that connect expansive interiors with gardens and courtyards.', photos.residence],
  ['Modular Kitchen Design', 'Cabinetry, surfaces and work zones planned around the way you cook.', photos.kitchen],
  ['Living Room Design', 'Seating, lighting and textures for both everyday use and hosting.', photos.residence],
  ['Bedroom Design', 'Restful lighting, tactile fabrics and joinery that keeps the room calm.', photos.bedroom],
  ['Office Interiors', 'Workplaces that give teams room to collaborate, focus and meet clients.', photos.office],
  ['Commercial Interiors', 'Distinctive, durable spaces for hospitality, retail and customer-facing businesses.', photos.hospitality],
  ['Space Planning', 'Clear room layouts built around circulation, daylight and the furniture you use.', photos.apartment],
  ['Renovation & Styling', 'A considered refresh of existing rooms through finishes, furnishings and lighting.', photos.detail]
].map(([title, description, photo]) => ({ title, description, photo }));

export const principles = [
  ['Functionality', 'Every space should work beautifully.'],
  ['Aesthetics', 'Every detail should have a purpose.'],
  ['Personalisation', 'Every design should reflect the people who live in it.']
];

export const process = [
  ['Discovery & Consultation', 'We talk through the brief, visit the site where possible and establish a budget and timeline.'],
  ['Concept & Space Planning', 'We explore the layout, circulation and look of the space together.'],
  ['3D Visualisation & Design', 'We refine the proposal with drawings and views that make it easier to picture.'],
  ['Material & Finish Selection', 'We review samples and settle on the finishes, fittings and installation schedule.'],
  ['Execution & Installation', 'We coordinate design decisions on site and review the details as they come together.'],
  ['Final Handover', 'We walk through the finished space and share the information you need to care for it.']
];

export const metrics = [['24', 'Projects completed'], ['8', 'Years of experience'], ['21', 'Happy clients'], ['4', 'Cities served']];

export const testimonials = [
  { quote: 'They paid attention to how we spend our mornings, how we host and where we go to read. The finished home feels like us.', name: 'Maya R.', project: 'Residential villa' },
  { quote: 'Our kitchen finally has room for both of us to cook. The extra prep space made the biggest day-to-day difference.', name: 'Arjun S.', project: 'Kitchen redesign' },
  { quote: 'The new meeting room feels welcoming, and the team can still concentrate when client meetings are underway.', name: 'Leena V.', project: 'Office interior' }
];

export const articles = [
  { slug: 'modern-minimalist-interiors', category: 'At Home', title: 'A quieter kind of minimalism', image: photos.apartment,
    description: 'How natural textures and useful furniture make a minimalist home feel lived in.',
    sections: [['Make room for daily life', 'Start with the things you reach for each day. Give books, bags and chargers a convenient place so the room stays easy to use.'],
      ['Use texture to add depth', 'Limewash, linen and oiled timber catch light in different ways. Repeat materials across rooms to create continuity without stripping away detail.']] },
  { slug: 'choosing-a-colour-palette', category: 'Materials', title: 'Choosing a colour palette that lasts', image: photos.detail,
    description: 'Build a palette around the light, materials and objects already in your home.',
    sections: [['Start with a fixed finish', 'Flooring and large pieces of furniture give you an anchor. Sample paint beside those materials, on both sunny and shaded walls.'],
      ['Look again at night', 'Set samples in the room for a few days. Lamplight can bring out undertones you barely see in daylight.']] },
  { slug: 'small-space-design', category: 'Space Planning', title: 'Making a small room feel generous', image: photos.bedroom,
    description: 'Simple layout decisions that give compact rooms more flexibility.',
    sections: [['Protect the walkways', 'Map the routes you use most often and place larger pieces around those routes. A clear approach to the window makes a room feel easier to move through.'],
      ['Use the whole wall', 'A shallow shelf or a tall cabinet can add storage without taking over the floor. Mix closed storage with a few open shelves for things you use often.']] },
  { slug: 'luxury-living-room-ideas', category: 'Inspiration', title: 'A living room designed for lingering', image: photos.residence,
    description: 'Seating, light and materials that make a room feel welcoming throughout the day.',
    sections: [['Group seating for conversation', 'Face chairs toward the sofa and keep a surface within reach of every seat. Leave enough space to move through the grouping comfortably.'],
      ['Layer the lighting', 'Use lamps to light faces and reading spots. Put separate lights on separate switches so you can change the mood as the day changes.']] },
  { slug: 'interior-design-trends', category: 'Inspiration', title: 'Design directions worth keeping', image: photos.hospitality,
    description: 'A closer look at the materials and forms gaining ground in contemporary interiors.',
    sections: [['Choose materials that age well', 'Natural timber, brushed metals and durable fabrics can be repaired or refinished. Ask how each surface will look after years of use.'],
      ['Make curves earn their place', 'A rounded seat can free up a tight walkway. A curved banquette gives guests more ways to sit together around a small table.']] }
];

export const instagram = [photos.detail, photos.kitchen, photos.bedroom, photos.hospitality];
