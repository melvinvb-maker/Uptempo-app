// Where each artist photo comes from, so the app can credit the source under every photo.
// Rights stay with the photographers and agencies; see the "Over & rechten" page in the app.

// Photos stored in images/acts/, grouped by source (file names without .webp).
const localSources = {
  "Annihilation": ["aalst", "aggression-therapy-live", "angst-voor-aalst-live", "conspirator", "d-stroy", "dark-individual", "dimma", "invicious", "latinity", "luckynoise", "luxo", "maintrex", "maistro", "mengers", "missy", "noise-of-aggression", "screecher", "slopen-de-tent-live", "tayka", "the-dispatcher", "tob-e", "undivided", "victus"],
  "B2S": ["artifact", "blackburn-aeros", "coone", "deetox", "distortion", "e-force", "element", "hardstyle-mafia", "lars", "mind-dimension", "neophyte", "paul-elstak", "prefix-density", "regain", "solutio-the-is", "sub-sonik", "the-darkraver", "the-purge"],
  "BKJN Bookings": ["chaotic-hostility", "da-mouth-of-madness", "dimitri-k", "fnoize", "lekkerfaces", "major-conspiracy", "mc-rg", "mcrobs", "noxiouz", "pinotello", "rosbeek", "satirized", "soulblast", "the-dark-horror", "the-dope-doctor", "vandalism", "yoshiko"],
  "Electrobooking": ["dr-macabre"],
  "Most Wanted": ["korsakoff", "tha-playah"],
  "Noculan Bookings": ["dj-rob-mc-joe", "gizmo", "human-resource", "mc-renegade", "preachers-of-doom", "ska", "stanton", "to-b"],
  "Platinum Agency": ["adaro", "b-freqz", "b-front", "evil-activities", "noisecontrollers", "partyraiser", "rebelion", "warface"],
  "REBiRTH Festival": ["d-block-s-te-fan", "dmrc", "kemal", "kili", "noisecult", "radical-redemption", "unresolved"],
  "RESET (Rebirth Events)": ["dj-francois", "dj-jda", "mc-axys", "noxa", "painbringer", "pat-b", "the-raver", "tommyknocker"],
  "The Bassline Agency": ["alpha-twins", "da-syndrome", "degos-re-done", "digital-punk", "dj-thera", "dv8", "jason-payne", "jones", "luna", "panic", "pavo", "psyko-punkz", "ruffneck", "the-pitcher", "the-viper", "titan", "zany"],
  "The Wishlist Agency": ["adrenalize", "amigo", "complex", "ezg", "flinke-herrie", "galactixx", "gezellige-uptempo", "mc-flo", "mc-livid", "rejecta", "t-m-o"],
};

// Photos loaded from another site: credited by that site.
const hostSources = {
  'mostwanted.dj': 'Most Wanted', 'www.mostwanted.dj': 'Most Wanted',
  'second2none.dj': 'Second 2 None', 'www.rebirth-festival.nl': 'REBiRTH Festival',
  'images.ctfassets.net': 'The Bassline Agency', 'www.b2s.nl': 'B2S',
  'www.independent-artistsagency.com': 'Independent Artists Agency'
};

const byFile = new Map(Object.entries(localSources).flatMap(([source, files]) => files.map(file => [file, source])));

// Every source the app uses photos from, with its website, for the "Over & rechten" page.
export const photoSourceLinks = [
  ['Annihilation', 'https://www.annihilation.nl/bookings'],
  ['B2S', 'https://www.b2s.nl/'],
  ['BKJN Bookings', 'https://www.bkjnbookings.com/artists'],
  ['Electrobooking', 'https://www.electrobooking.com/artists'],
  ['Independent Artists Agency', 'https://www.independent-artistsagency.com/'],
  ['Most Wanted', 'https://mostwanted.dj/en/artists'],
  ['Noculan Bookings', 'https://noculanbookings.com/'],
  ['Platinum Agency', 'https://www.platinum-agency.com/en/acts'],
  ['REBiRTH Festival', 'https://www.rebirth-festival.nl/'],
  ['RESET (Rebirth Events)', 'https://reset.rebirth-events.nl/'],
  ['Second 2 None', 'https://second2none.dj/artists'],
  ['The Bassline Agency', 'https://www.thebassline-agency.com/acts'],
  ['The Wishlist Agency', 'https://www.the-wishlist.nl/acts']
];

export function photoCredit(url) {
  if (!url) return '';
  const file = String(url).match(/images\/acts\/(?:auto\/)?([\w-]+)\.webp/);
  if (file && /images\/acts\/auto\//.test(url)) return 'Officiële festivalsite (line-up)';
  if (file) return byFile.get(file[1]) || (/^annihilation-\d+$/.test(file[1]) ? 'Annihilation' : '');
  try { return hostSources[new URL(url).host] || new URL(url).host.replace(/^www\./, ''); } catch { return ''; }
}
