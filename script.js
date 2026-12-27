const hadithDisplay = document.getElementById('hadith-display');
const hadithNo = document.getElementById('hadith-no');
const bookName = document.getElementById('book-name');
const keyInput = document.getElementById('hadith-key');
const button = document.getElementById('get-hadith');
const books = ['sahih-bukhari','sahih-muslim','al-tirmidhi','abu-dawood','ibn-e-majah','sunan-nasai','mishkat','musnad-ahmad'];
async function getHadith() {
  const apiKey = keyInput.value.trim();
  if (!apiKey) { hadithDisplay.textContent = 'Enter your API key first.'; return; }
  button.disabled = true;
  hadithDisplay.textContent = 'Loading...';
  hadithNo.textContent = bookName.textContent = '';
  try {
    const params = new URLSearchParams({apiKey, book: books[Math.floor(Math.random()*books.length)], page: String(Math.floor(Math.random()*10)+1)});
    const response = await fetch('https://hadithapi.com/api/hadiths?' + params);
    if (!response.ok) throw new Error('Request failed');
    const result = await response.json();
    const entries = result.hadiths?.data;
    if (!Array.isArray(entries) || !entries.length) throw new Error('No entries');
    const entry = entries[Math.floor(Math.random()*entries.length)];
    if (!entry.hadithUrdu) throw new Error('Missing text');
    hadithDisplay.textContent = entry.hadithUrdu;
    hadithNo.textContent = 'Hadith No: ' + (entry.hadithNumber ?? 'Unknown');
    bookName.textContent = entry.book?.bookName ?? 'Unknown collection';
  } catch { hadithDisplay.textContent = 'Unable to load Hadith. Check your key and connection, then try again.'; }
  finally { button.disabled = false; }
}
button.addEventListener('click', getHadith);

const backgrounds = [
  { path: 'images/badshahi.webp', name: 'Badshahi Mosque, Lahore', source: 'https://commons.wikimedia.org/wiki/File:Badshahi_Mosque_2024.jpg' },
  { path: 'images/madinah.webp', name: 'Al-Masjid an-Nabawi, Madinah', source: 'https://commons.wikimedia.org/wiki/File:Wide_shot_of_the_Green_Dome_at_The_Prophet%27s_Mosque_(Al_Masjid-e-Nabawi).jpg' },
  { path: 'images/istanbul.webp', name: 'Blue Mosque, Istanbul', source: 'https://commons.wikimedia.org/wiki/File:The_blue_mosque....._(18205090758).jpg' },
  { path: 'images/brunei.webp', name: 'Omar Ali Saifuddien Mosque, Brunei', source: 'https://commons.wikimedia.org/wiki/File:Sultan_Omar_Ali_Saifuddien_Mosque_at_night;_2009.jpg' }
];
const reflections = [
  'Let gratitude shape the way you begin this day.',
  'Make room for kindness, even in the smallest of your actions.',
  'Take a quiet moment to remember Allah before you rush into the day.',
  'Meet difficulties with patience, prayer and a hopeful heart.',
  'Let your words bring ease, not hardship, to those around you.',
  'Find beauty in humility and sincerity in the things you do.',
  'Pause to appreciate the blessings you often overlook.',
  'Choose forgiveness where you can, and ask Allah for guidance.',
  'Make your intentions sincere and your actions compassionate.',
  'Carry peace into every conversation you enter today.'
];
// Exclude the last choice when possible to avoid repeat backgrounds on refresh.
function chooseDifferent(items, storageKey) {
  let last = -1;
  try { const stored = localStorage.getItem(storageKey); if (stored !== null) last = Number(stored); } catch { /* Storage can be unavailable. */ }
  const options = items.map((_, i) => i).filter(i => i !== last);
  const index = options.length ? options[Math.floor(Math.random() * options.length)] : 0;
  try { localStorage.setItem(storageKey, String(index)); } catch { /* Random selection still works. */ }
  return items[index];
}
function showReflection() {
  document.getElementById('reflection').textContent = chooseDifferent(reflections, 'hadith-reflection');
}
// Curated source links only. We do not copy a translation, fetch scripture on
// load, ask for a visitor's key, or promote original reflections as quotations.
const readings = [
  { topic: 'Good speech and hospitality', reference: 'Sahih al-Bukhari 6018', url: 'https://sunnah.com/bukhari:6018' },
  { topic: 'The importance of intentions', reference: 'Sahih al-Bukhari 1', url: 'https://sunnah.com/bukhari:1' },
  { topic: 'Helping others and seeking knowledge', reference: 'Sahih Muslim 2699a', url: 'https://sunnah.com/muslim:2699a' }
];
let readingDay = null;
let readingIndex = 0;
function renderReading() {
  const reading = readings[readingIndex];
  document.getElementById('reading-topic').textContent = reading.topic;
  document.getElementById('reading-reference').textContent = reading.reference;
  document.getElementById('reading-link').href = reading.url;
}
function updateReading(now) {
  // Use the visitor's local calendar day, not the time zone of a UTC timestamp.
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  if (day === readingDay) return;
  readingDay = day;
  readingIndex = ((day % readings.length) + readings.length) % readings.length;
  renderReading();
}
function nextReading() {
  readingIndex = (readingIndex + 1) % readings.length;
  renderReading();
}
function updateCalendar(now = new Date()) {
  updateReading(now);
  document.getElementById('date').textContent = String(now.getDate()).padStart(2,'0');
  document.getElementById('day').textContent = now.toLocaleDateString('en', { weekday:'long' });
  document.getElementById('month').textContent = now.toLocaleDateString('en', { month:'long' });
  document.getElementById('year').textContent = now.getFullYear();
  const hijri = document.getElementById('hijri-date');
  const note = document.getElementById('hijri-note');
  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-civil', { day:'numeric', month:'long', year:'numeric' });
    if (formatter.resolvedOptions().calendar !== 'islamic-civil') throw new Error('Islamic calendar unavailable');
    hijri.textContent = formatter.format(now);
    note.textContent = 'Calculated estimate · local moon-sighting may differ.';
  } catch {
    hijri.textContent = 'Hijri date unavailable';
    note.textContent = 'Your browser does not support Hijri calculation. Check your local Islamic calendar.';
  }
}
function startCalendar() {
  const background = chooseDifferent(backgrounds, 'hadith-background');
  document.body.style.setProperty('--scene', 'url("' + background.path + '")');
  const imageSource = document.getElementById('image-source');
  imageSource.href = background.source;
  imageSource.textContent = 'Background: ' + background.name;
  showReflection();
  document.getElementById('new-reflection').addEventListener('click', showReflection);
  const nextReadingButton = document.getElementById('another-reading');
  nextReadingButton.hidden = false;
  nextReadingButton.addEventListener('click', nextReading);
  updateCalendar();
  setInterval(updateCalendar, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateCalendar(); });
}
startCalendar();
