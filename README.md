# Daily Hadith Calendar

A responsive, no-build Islamic calendar with both Gregorian and approximate Hijri dates, four rotating mosque photographs, and original daily reflections. The calendar no longer displays a clock.

## Run locally

Open `index.html` in a modern web browser; no npm installation or build is required. The Hijri date uses the browser's calculated Islamic civil calendar, which may differ from the locally observed moon-sighting date. If the calendar isn't supported, the page explains the limitation rather than showing a Gregorian date as Hijri.

The daily reflection is original devotional writing, not a quotation from the Qur'an or Hadith. Opening or reloading the page selects another background and reflection when browser storage is available; neither depends on network access.

For Hadith lookup, enter your own Hadith API key for local testing and click New Hadith. The key is sent to Hadith API as part of the request and is never stored by this page. Never commit or share credentials. A public deployment needing automatic Hadith retrieval should use a server-side proxy with a server-held key. The old exposed key was removed from the current code and should be revoked or rotated by the owner.

## Photo credits

All background photographs are sourced from Wikimedia Commons under the [CC0 1.0 Universal public-domain dedication](https://creativecommons.org/publicdomain/zero/1.0/). Originals were resized and converted to WebP.

- [Badshahi Mosque 2024](https://commons.wikimedia.org/wiki/File:Badshahi_Mosque_2024.jpg)
- [Wide shot of the Green Dome at the Prophet's Mosque](https://commons.wikimedia.org/wiki/File:Wide_shot_of_the_Green_Dome_at_The_Prophet%27s_Mosque_(Al_Masjid-e-Nabawi).jpg)
- [The blue mosque](https://commons.wikimedia.org/wiki/File:The_blue_mosque....._(18205090758).jpg)
- [Sultan Omar Ali Saifuddien Mosque at night; 2009](https://commons.wikimedia.org/wiki/File:Sultan_Omar_Ali_Saifuddien_Mosque_at_night;_2009.jpg)

Built with HTML, CSS and JavaScript by Muhammad Daniyal.

### Read a Hadith (no personal key)
The separate selected-reading card rotates through three verified source references by the browser's local calendar day. “Another reading” lets a visitor browse the small collection. The button links to the exact collection and reference on Sunnah.com; the calendar does not copy translations, fetch the source on load, or require an API key for this reading path. The original reflection remains separate and is not attributed to scripture. An internet connection is needed to read the linked full text. The personal-key Urdu Hadith API lookup remains optional.
