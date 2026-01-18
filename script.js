const hadithDisplay = document.getElementById('hadith-display');
const hadithNo = document.getElementById('hadith-no');
const bookName = document.getElementById('book-name');

async function getHadith() {
  // Tab to edit
  const apiKey = '$2y$10$XHGmkh6Y2zQyyFtVMyvOZuu6VzP1t02T2nXx6NW1WBHszwDcNWJC';
  
  
  
  const books = [
    'sahih-bukhari', 
    'sahih-muslim', 
    'al-tirmidhi', 
    'abu-dawood', 
    'ibn-e-majah', 
    'sunan-nasai',
    'mishkat',
    'musnad-ahmad'
  ];
  
  const randomBook = books[Math.floor(Math.random() * books.length)];
  
  const randomPage = Math.floor(Math.random() * 10) + 1;
  
  const apiUrl = `https://hadithapi.com/api/hadiths?apiKey=${apiKey}&book=${randomBook}&page=${randomPage}`;

  await fetch(apiUrl)
  .then(response => response.json())
  .then(result => {
    let randomhadith = Math.floor(Math.random() * result.hadiths.data.length)
    console.log(result.hadiths.data[randomhadith].hadithUrdu);
    
    hadithDisplay.innerText = result.hadiths.data[randomhadith].hadithUrdu;
    
    hadithNo.innerText = 'Hadith No: '+result.hadiths.data[randomhadith].hadithNumber;
    
    bookName.innerText = result.hadiths.data[randomhadith].book.bookName;
  })
  .catch(error => {
    console.log(error);
  })
}

getHadith();

//clock js code

const hrs = document.getElementById('hrs')
const min = document.getElementById('min')
const sec = document.getElementById('sec')

setInterval(() => {
  
  
  let currentTime = new Date();
  let rawHours = currentTime.getHours();

// Convert to 12-hour format and handle the 0 (midnight) case
let hours12 = (rawHours % 12) || 12;

// Apply your padding logic to the new hours12 variable
hrs.innerHTML = (hours12 < 10 ? '0' : '') + hours12;

  min.innerHTML = (currentTime.getMinutes() < 10 ? '0' : '') + currentTime.getMinutes();
  sec.innerHTML = (currentTime.getSeconds() < 10 ? '0' : '') + currentTime.getSeconds();
  
  if (currentTime.getHours() < 12) {
  document.getElementById('am-pm').innerText = 'AM';
} else if (currentTime >= 12) {
  document.getElementById('am-pm').innerText = 'PM';
}
}, 1000);

//Calender js Code



const date = document.getElementById('date');
const day = document.getElementById('day');
const month = document.getElementById('month');
const year = document.getElementById('year');

const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthsName = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const today = new Date();

console.log(today);

date.innerHTML = (today.getDate() < 10 ? '0' : '') + today.getDate();
day.innerHTML = weekDays[today.getDay()];
month.innerHTML = monthsName[today.getMonth()];
year.innerHTML = today.getFullYear();


