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
const pad = value => String(value).padStart(2, '0');
function updateClockAndCalendar() {
 const now = new Date();
 const hours = now.getHours();
 document.getElementById('hrs').textContent = pad(hours % 12 || 12);
 document.getElementById('min').textContent = pad(now.getMinutes());
 document.getElementById('sec').textContent = pad(now.getSeconds());
 document.getElementById('am-pm').textContent = hours < 12 ? 'AM' : 'PM';
 document.getElementById('date').textContent = pad(now.getDate());
 document.getElementById('day').textContent = now.toLocaleDateString('en', { weekday: 'long' });
 document.getElementById('month').textContent = now.toLocaleDateString('en', { month: 'long' });
 document.getElementById('year').textContent = now.getFullYear();
}
updateClockAndCalendar();
setInterval(updateClockAndCalendar, 1000);
