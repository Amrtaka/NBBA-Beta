// NBBA Main JavaScript

document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
  }

  // Active nav link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links > li > a').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // Ticker duplication for infinite scroll
  const tickerContent = document.querySelector('.ticker-content');
  if (tickerContent) {
    tickerContent.innerHTML += tickerContent.innerHTML;
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Auto-collapse mobile dropdowns when resized
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && navLinks) {
      navLinks.classList.remove('open');
    }
  });
});

// Division color map
const divisionColors = {
  classic: { main: '#c8962e', dark: '#7a5510', light: '#f5d080' },
  light:   { main: '#5ab0d0', dark: '#1a5570', light: '#aaddee' },
  stone:   { main: '#e05c20', dark: '#7a2800', light: '#f5a878' },
  death:   { main: '#8855cc', dark: '#3a1a66', light: '#ccaaff' },
  jester:  { main: '#44bb44', dark: '#1a551a', light: '#aaeeaa' },
  vile:    { main: '#cc2244', dark: '#660f22', light: '#ff8899' }
};

// Team data
const teams = {
  // Classic Division
  altdorf_falcons:   { name: 'Altdorf Falcons',   race: 'Old World Alliance', division: 'classic', abbr: 'ALT', img: 'images/image13.png', record: '0-0-0' },
  bilbali_bengals:   { name: 'Bilbali Bengals',    race: 'Human',             division: 'classic', abbr: 'BIL', img: 'images/image28.png', record: '0-0-0' },
  clevehand_browns:  { name: 'Clevehand Browns',   race: 'Orc',               division: 'classic', abbr: 'CLV', img: 'images/image30.png', record: '0-0-0' },
  st_lauria_glams:   { name: 'St Lauria Glams',    race: 'Elven Union',       division: 'classic', abbr: 'STL', img: 'images/image51.png', record: '0-0-0' },
  new_norn_giants:   { name: 'New Norn Giants',    race: 'Dwarf',             division: 'classic', abbr: 'NNG', img: 'images/image27.png', record: '0-0-0' },
  // Light Division
  phil_eagles:       { name: 'Phil Ad Elfia Eagles',   race: 'Wood Elf',        division: 'light', abbr: 'PHI', img: 'images/image46.png', record: '0-0-0' },
  tiranoc_titans:    { name: 'Tiranoc Titans',         race: 'High Elf',        division: 'light', abbr: 'TIR', img: 'images/image54.png', record: '0-0-0' },
  amazonia_cardiacs: { name: 'Amazonia Cardiacs',      race: 'Amazon',          division: 'light', abbr: 'AMZ', img: 'images/image38.png', record: '0-0-0' },
  tilean_buccaneers: { name: 'Tilean Bay Buccaneers',  race: 'Imperial Nobility',division: 'light', abbr: 'TLB', img: 'images/image45.png', record: '0-0-0' },
  los_chargers:      { name: 'Los Anguille Chargers',  race: 'Bretonnian',      division: 'light', abbr: 'LAC', img: 'images/image8.png',  record: '0-0-0' },
  // Stone Division
  badland_raiders:   { name: 'Badland Raiders',    race: 'Black Orc',   division: 'stone', abbr: 'BAD', img: 'images/image56.png', record: '0-0-0' },
  hzzz_hexoatls:     { name: 'Hzzz-Town Hexoatls', race: 'Lizardmen',   division: 'stone', abbr: 'HZZ', img: 'images/image11.png', record: '0-0-0' },
  buffalo_kills:     { name: 'Buffalo Kills',      race: 'Chaos Chosen',division: 'stone', abbr: 'BUF', img: 'images/image29.png', record: '0-0-0' },
  new_goreleans:     { name: 'New Goreleans Taints',race: 'Khorne',     division: 'stone', abbr: 'NGT', img: 'images/image50.png', record: '0-0-0' },
  midfjord_vikings:  { name: 'Midfjord Vikings',   race: 'Norse',       division: 'stone', abbr: 'MFV', img: 'images/image29.png', record: '0-0-0' },
  // Death Division
  bonyshore_gravens: { name: 'Bonyshore Gravens',      race: 'Necromantic', division: 'death', abbr: 'BON', img: 'images/image4.png',  record: '0-0-0' },
  delver_bone:       { name: 'Delver Bone Co.',         race: 'Undead',      division: 'death', abbr: 'DBC', img: 'images/image9.png',  record: '0-0-0' },
  san_fangsisco:     { name: 'San Fangsisco Bloody Diners', race: 'Vampire', division: 'death', abbr: 'SFD', img: 'images/image23.png', record: '0-0-0' },
  nehekro_bairns:    { name: 'Ne-Hek-Ro Bairns',       race: 'Tomb Kings',  division: 'death', abbr: 'NHB', img: 'images/image24.png', record: '0-0-0' },
  green_bay_pukers:  { name: 'Green Bay Pukers',        race: 'Nurgle',      division: 'death', abbr: 'GBP', img: 'images/image37.png', record: '0-0-0' },
  // Jester Division
  chloro_planters:   { name: 'Chlorophyllia Planters',  race: 'Gnome',    division: 'jester', abbr: 'CHP', img: 'images/image43.png', record: '0-0-0' },
  gristle_chiefs:    { name: 'Gristle City Chiefs',     race: 'Ogre',     division: 'jester', abbr: 'GCC', img: 'images/image44.png', record: '0-0-0' },
  hobbiton_gour:     { name: 'Hobbiton Gourmanders',    race: 'Halfling', division: 'jester', abbr: 'HBG', img: 'images/image47.png', record: '0-0-0' },
  ustone_oilers:     { name: 'U-Stone Oilers',          race: 'Snotling', division: 'jester', abbr: 'USO', img: 'images/image48.png', record: '0-0-0' },
  deathrok_liers:    { name: 'Deathrok Liers',          race: 'Goblin',   division: 'jester', abbr: 'DTL', img: 'images/image49.png', record: '0-0-0' },
  // Vile Division
  estalia_ratriots:  { name: 'New Estalia Ratriots',    race: 'Skaven',          division: 'vile', abbr: 'NER', img: 'images/image31.png', record: '0-0-0' },
  peak8_stealers:    { name: 'Peak 8 Stealers',         race: 'Underworld',      division: 'vile', abbr: 'P8S', img: 'images/image33.png', record: '0-0-0' },
  maiming_dolphins:  { name: 'Maiming Dolphins',        race: 'Dark Elf',        division: 'vile', abbr: 'MAD', img: 'images/image35.png', record: '0-0-0' },
  darkland_cowboys:  { name: 'Dark Land Cowboys',       race: 'Chaos Dwarf',     division: 'vile', abbr: 'DLC', img: 'images/image36.png', record: '0-0-0' },
  sartosa_shearhawks:{ name: 'Sartosa Shearhawks',      race: 'Chaos Renegades', division: 'vile', abbr: 'SSH', img: 'images/image40.png', record: '0-0-0' }
};
