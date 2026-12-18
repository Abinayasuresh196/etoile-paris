// All copy and media for ÉTOILE lives here so components stay presentational.
// Image keys map to /public/images/<key>-800.webp and <key>-1600.webp.

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'discover', label: 'Discover' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'journal', label: 'Journal' },
]

// Every section the page scrolls through (used by the progress rail)
export const CHAPTERS = [
  { id: 'home', label: 'Arrive' },
  { id: 'discover', label: 'Discover' },
  { id: 'destinations', label: 'Icons' },
  { id: 'experiences', label: 'Live' },
  { id: 'itinerary', label: 'Plan' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'journal', label: 'Journal' },
  { id: 'begin', label: 'Begin' },
]

export const DESTINATIONS = [
  {
    key: 'eiffel',
    name: 'Eiffel Tower',
    place: '7th arr. · Champ de Mars',
    blurb: 'Three hundred and thirty metres of wrought-iron lace, finished in 1889. Go at dusk and stay for the hourly sparkle.',
    tip: 'Book the summit online — walk-up queues are long.',
    pos: '22% 40%',
    ratio: 'aspect-[3/4.3] lg:aspect-[4/5]',
    span: 'lg:col-span-7',
    offset: '',
  },
  {
    key: 'louvre',
    name: 'Louvre Museum',
    place: '1st arr. · Rive Droite',
    blurb: 'A palace turned into the world’s great museum, entered through a glass pyramid. Choose three works, not three hundred.',
    tip: 'Closed on Tuesdays. Reserve a timed entry.',
    pos: '55% 55%',
    ratio: 'aspect-[3/4.3] lg:aspect-[3/4]',
    span: 'lg:col-span-5',
    offset: 'lg:mt-40',
  },
  {
    key: 'arc',
    name: 'Arc de Triomphe',
    place: '8th arr. · Place Charles de Gaulle',
    blurb: 'Twelve avenues meet beneath Napoleon’s arch. Climb the 284 steps for the straightest view down the Champs-Élysées.',
    tip: 'The eternal flame is relit every evening.',
    pos: '35% 50%',
    ratio: 'aspect-[3/4.3] lg:aspect-[4/5]',
    span: 'lg:col-span-5 lg:col-start-2',
    offset: 'lg:mt-6',
  },
  {
    key: 'montmartre',
    name: 'Montmartre',
    place: '18th arr. · The Hill',
    blurb: 'Ivy-covered corners, steep stairs and a white basilica above it all. Arrive before nine for the quiet version.',
    tip: 'Rue de l’Abreuvoir is the prettiest street.',
    pos: '70% 55%',
    ratio: 'aspect-[3/4.3] lg:aspect-[5/4]',
    span: 'lg:col-span-6',
    offset: 'lg:mt-28',
  },
]

export const EXPERIENCES = [
  {
    key: 'cafe',
    index: '01',
    label: 'Café culture',
    title: 'Sit. Linger. Watch.',
    body: 'Order un café, take the terrace chair that faces the street and stay as long as you like. In Paris the bill only arrives when you ask for it.',
    chip: 'Terrasse',
    pos: '50% 55%',
  },
  {
    key: 'seine',
    index: '02',
    label: 'Seine River cruise',
    title: 'Paris from the water.',
    body: 'More than thirty bridges, one slow river. Board at golden hour and let the quays, lamps and stone arches drift past.',
    chip: 'Golden hour',
    pos: '60% 50%',
  },
  {
    key: 'orsay',
    index: '03',
    label: 'Art & architecture',
    title: 'A station became a museum.',
    body: 'Behind the giant clock of the former Gare d’Orsay hangs a world-class collection of Impressionist masterpieces. Look through the glass to the river.',
    chip: 'Musée d’Orsay',
    pos: '55% 50%',
  },
  {
    key: 'lafayette',
    index: '04',
    label: 'Fashion & shopping',
    title: 'Look up, then shop.',
    body: 'The stained-glass dome of Galeries Lafayette is worth the visit alone. Browse the floors, then take the free rooftop terrace for the skyline.',
    chip: 'Haussmann',
    pos: '50% 45%',
  },
]

export const ITINERARY = [
  {
    day: '01',
    title: 'The Paris Classics',
    short: 'Icons & light',
    cover: 'eiffel',
    pos: '22% 40%',
    summary: 'The postcard Paris, in the right order: tower at breakfast, avenues at golden hour, sparkle at night.',
    stops: [
      { time: '08:30', title: 'Trocadéro at sunrise', note: 'The classic Eiffel view, before the crowds arrive.', where: 'Trocadéro' },
      { time: '10:00', title: 'Eiffel Tower', note: 'Pre-booked summit slot. Descend to the lawns of the Champ de Mars.', where: 'Champ de Mars' },
      { time: '13:00', title: 'Lunch on Rue Cler', note: 'Market street: bread, cheese, fruit, a picnic if the sun is out.', where: '7th arr.' },
      { time: '16:30', title: 'Arc de Triomphe', note: 'Climb to the terrace, then walk the Champs-Élysées downhill.', where: 'Étoile' },
      { time: '21:00', title: 'Tower sparkle', note: 'For five minutes at the top of each evening hour the tower glitters.', where: 'Pont de Bir-Hakeim' },
    ],
  },
  {
    day: '02',
    title: 'Art, Culture & Romance',
    short: 'Museums & river',
    cover: 'louvre',
    pos: '55% 55%',
    summary: 'Two great museums, one gentle afternoon, and a night spent on the water.',
    stops: [
      { time: '09:00', title: 'The Louvre', note: 'Timed entry. Pick three wings, see the Mona Lisa early, then wander.', where: 'Palais du Louvre' },
      { time: '13:00', title: 'Tuileries picnic', note: 'Green chairs, a pond and the Louvre behind you.', where: 'Jardin des Tuileries' },
      { time: '14:30', title: 'Musée d’Orsay', note: 'Monet, Van Gogh and the view through the great clock.', where: 'Rive Gauche' },
      { time: '18:00', title: 'Pont des Arts to Île de la Cité', note: 'Cross at dusk, then see Notre-Dame, reopened in December 2024.', where: 'Seine' },
      { time: '20:30', title: 'Seine dinner cruise', note: 'Bridges lit gold, the tower on the horizon.', where: 'Quai de Seine' },
    ],
  },
  {
    key: 'hidden',
    day: '03',
    title: 'Hidden Paris',
    short: 'Villages & passages',
    cover: 'montmartre',
    pos: '70% 55%',
    summary: 'The side of Paris that locals keep: quiet hill lanes, glass-roofed passages and a rooftop sunset.',
    stops: [
      { time: '08:30', title: 'Montmartre lanes', note: 'La Maison Rose, vineyards, Place du Tertre before the painters set up.', where: 'Montmartre' },
      { time: '10:30', title: 'Sacré-Cœur', note: 'Free to enter. The steps give you the best free view in Paris.', where: 'Butte Montmartre' },
      { time: '13:00', title: 'Covered passages', note: 'Galerie Vivienne and Passage des Panoramas: tiled floors and tea rooms.', where: '2nd arr.' },
      { time: '16:00', title: 'Galeries Lafayette dome', note: 'Stained glass overhead, then up to the rooftop terrace.', where: 'Boulevard Haussmann' },
      { time: '19:30', title: 'Canal Saint-Martin', note: 'Footbridges, picnics on the quay and a last aperitif.', where: '10th arr.' },
    ],
  },
]

// Gallery: different aspect ratios inside an asymmetric grid.
// `area` classes place tiles on the 12-column desktop grid.
export const GALLERY = [
  { key: 'seine', caption: 'Pont de Bir-Hakeim, blue hour', area: 'col-span-2 lg:col-start-1 lg:col-span-5 lg:row-start-1 lg:row-span-2', pos: '60% 50%' },
  { key: 'sacrecoeur', caption: 'Sacré-Cœur after dusk', area: 'row-span-2 lg:col-start-6 lg:col-span-3 lg:row-start-1 lg:row-span-3', pos: '45% 40%' },
  { key: 'garnier', caption: 'Gilded Apollo, Palais Garnier', area: 'lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-1', pos: '75% 30%' },
  { key: 'cafe', caption: 'A terrace table, after the rain', area: 'lg:col-start-4 lg:col-span-2 lg:row-start-3 lg:row-span-1', pos: '50% 50%' },
  { key: 'pontdesarts', caption: 'Pont des Arts toward the Institut', area: 'col-span-2 lg:col-start-9 lg:col-span-4 lg:row-start-2 lg:row-span-2', pos: '50% 40%' },
  { key: 'arc', caption: 'Arc de Triomphe, lit for the evening', area: 'row-span-2 lg:col-start-1 lg:col-span-3 lg:row-start-3 lg:row-span-2', pos: '30% 50%' },
  { key: 'lafayette', caption: 'The dome of Galeries Lafayette', area: 'row-span-2 lg:col-start-9 lg:col-span-4 lg:row-start-4 lg:row-span-1', pos: '50% 50%' },
  { key: 'eiffel-seine', caption: 'The tower from the Pont Mirabeau', area: 'col-span-2 lg:col-start-4 lg:col-span-5 lg:row-start-4 lg:row-span-1', pos: '50% 55%' },
]

export const JOURNAL = {
  featured: {
    kicker: 'Practical tip · first-time visitors',
    title: 'Book three things before you fly. Leave the rest to chance.',
    body: 'The Eiffel Tower summit, a timed entry for the Louvre and a Seine cruise are the three that sell out. Everything else in Paris rewards wandering without a ticket.',
    list: ['Eiffel summit', 'Louvre timed entry', 'Seine cruise'],
  },
  notes: [
    {
      kicker: 'Etiquette',
      title: 'Say bonjour first.',
      body: 'Greet every shopkeeper and waiter before you ask for anything. It changes the whole interaction.',
    },
    {
      kicker: 'Planning',
      title: 'Mind the closing days.',
      body: 'The Louvre is closed on Tuesdays and the Musée d’Orsay on Mondays. Build the days around that.',
    },
    {
      kicker: 'Timing',
      title: 'April to June, or September.',
      body: 'Long light, open terraces and thinner queues. Winter is quieter, with warmer cafés.',
    },
  ],
}

// Photo credits (all from Wikimedia Commons). Licence and author as shown on each file page.
export const CREDITS = [
  { key: 'hero', title: 'Eiffel Tower and Pont Alexandre III at night', author: 'Getfunky Paris', licence: 'CC BY 2.0', file: 'Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg' },
  { key: 'eiffel-seine', title: 'Paris by night, Eiffel Tower 3 of 3', author: 'Mariano.gaio', licence: 'CC BY-SA 3.0', file: 'Paris_by_night,_Eiffel_Tower_3_of_3.JPG' },
  { key: 'louvre', title: 'Cour Napoléon & Louvre Pyramid at night', author: 'kuhnmi', licence: 'CC BY 2.0', file: 'Cour_Napol%C3%A9on_%26_Louvre_Pyramid_at_night_(38827946474).jpg' },
  { key: 'cafe', title: 'Table de terrasse parisienne', author: 'Roman Bonnefoy (Romanceor)', licence: 'CC BY-SA 4.0', file: 'Table_de_terrasse_parisienne.jpg' },
  { key: 'lafayette', title: 'Coupole des Galeries Lafayette', author: 'MrsEllacott', licence: 'CC BY-SA 3.0', file: 'Coupole_des_Galeries_Lafayette,_boulevard_Haussmann_%C3%A0_Paris.jpg' },
  { key: 'orsay', title: 'Musée d’Orsay, big clock seen from the interior', author: 'Roman Eisele', licence: 'CC BY-SA 4.0', file: 'Paris_-_Mus%C3%A9e_d%27Orsay_-_big_clock_seen_from_the_interior.jpg' },
  { key: 'arc', title: 'Arc de Triomphe de l’Étoile at night', author: 'Wilfredor', licence: 'see file page', file: 'Arc_de_Triomphe_de_l%27%C3%89toile_at_night.jpg' },
  { key: 'montmartre', title: 'La Maison Rose in Montmartre', author: 'Pedro Szekely', licence: 'CC BY-SA 2.0', file: 'La_Maison_Rose_in_Montmartre,_2_May_2018.jpg' },
  { key: 'seine', title: 'Pont de Bir-Hakeim at night', author: 'Pierre Blaché', licence: 'see file page', file: 'Pont_de_Bir-Hakeim_at_night,_Paris_3_February_2019.jpg' },
  { key: 'pontdesarts', title: 'Pont des Arts 2, Paris 2012', author: 'Bastiaan', licence: 'CC BY-SA 2.0', file: 'Pont_des_Arts_2,_Paris_2012.jpg' },
  { key: 'sacrecoeur', title: 'Basilique du Sacré-Cœur, Paris', author: 'Anna-Lena', licence: 'CC BY-SA 3.0', file: 'Basilique_du_Sacr%C3%A9-C%C5%93ur,_Paris.jpg' },
  { key: 'garnier', title: 'Golden statue on the roof of Palais Garnier', author: 'Philippe Alès', licence: 'CC BY-SA 3.0', file: 'Golden_statue_on_the_roof_of_Palais_Garnier.jpg' },
].map((c) => ({ ...c, url: `https://commons.wikimedia.org/wiki/File:${c.file}` }))

export const imgSrc = (key, w = 1600) => `/images/${key}-${w}.webp`
export const imgSet = (key) => `${imgSrc(key, 800)} 800w, ${imgSrc(key, 1600)} 1600w`
