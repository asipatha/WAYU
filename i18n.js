const SI = {
  Home: 'මුල් පිටුව', Destinations: 'ස්ථාන', Tours: 'චාරිකා', Gallery: 'ගැලරිය', Map: 'සිතියම', Stays: 'නවාතැන්', Blog: 'කතා', 'About Us': 'අප ගැන',
  'Where to?': 'කොහෙටද?', 'Any destination': 'ඕනෑම තැනක්', 'Check in': 'පැමිණෙන දිනය', 'Check out': 'පිටවන දිනය', Travelers: 'සංචාරකයින්', Traveler: 'සංචාරක', Search: 'සොයන්න',
  'Popular Destinations': 'ජනප්‍රිය ස්ථාන', 'Saved Destinations': 'සුරැකි ස්ථාන', 'View All Destinations': 'සියලු ස්ථාන', 'Show Popular': 'ජනප්‍රිය ඒවා', 'No destinations here yet.': 'තවම මෙහි ස්ථාන නැත.',
  Adventure: 'වික්‍රමාන්විත', Camping: 'කඳවුරු', Nature: 'සොබාදහම', Culture: 'සංස්කෘතිය', Honeymoon: 'මධුසමය', Family: 'පවුල',
  'Follow Us': 'අප හා එක්වන්න', Company: 'ආයතනය', Support: 'සහාය', 'Top Destinations': 'ප්‍රමුඛ ස්ථාන', Newsletter: 'පුවත් ලිපිය', Subscribe: 'එක්වන්න',
  'Subscribe for travel inspiration and exclusive deals.': 'සංචාරක අදහස් සහ දීමනා ලබාගන්න.', 'Enter your email': 'ඔබේ email ලිපිනය',
  'Book Now': 'වෙන් කරන්න', 'Send Enquiry': 'විමසීම යවන්න', 'Your name': 'ඔබේ නම', 'Phone number': 'දුරකථන අංකය', 'Email (optional)': 'Email (අවශ්‍ය නම්)', Message: 'පණිවිඩය', 'Place or package': 'ස්ථානය හෝ පැකේජය',
  'Sending…': 'යවමින්…', 'Thank you! We will contact you soon.': 'ස්තූතියි! අපි ඉක්මනින් සම්බන්ධ වෙන්නම්.', 'Could not send. Please try WhatsApp or call us.': 'යැවීමට නොහැකි විය. WhatsApp හෝ දුරකථනයෙන් උත්සාහ කරන්න.',
  'Contact details are not set up yet.': 'සම්බන්ධ කරගැනීමේ විස්තර තවම එක් කර නැත.',
  'How to get there': 'යන හැටි', 'Best time to visit': 'යාමට හොඳම කාලය', Weather: 'කාලගුණය', 'Weather is not available right now.': 'කාලගුණ විස්තර දැනට නොමැත.', rain: 'වැසි',
  Location: 'පිහිටීම', 'Open in Google Maps': 'Google Maps හි බලන්න', 'More places': 'තවත් තැන්', From: 'මිල', 'Back to home': 'මුල් පිටුවට',
  'Places to Stay & Guides': 'නවාතැන් සහ මාර්ගෝපදේශකයින්', 'Do you run a homestay, camp site or guide service? Contact us to be listed.': 'ඔබට Homestay, කඳවුරු භූමියක් හෝ guide සේවාවක් තිබේද? ලැයිස්තුවට එක්වීමට අප අමතන්න.', 'Contact Us': 'අමතන්න',
  Reviews: 'අදහස්', 'No reviews yet. Be the first to share your visit.': 'තවම අදහස් නැත. පළමුවැනියා වන්න.', 'Write a review': 'අදහසක් ලියන්න', 'Your review': 'ඔබේ අදහස', Rating: 'ඇගයීම', 'Send review': 'යවන්න', 'Reviews appear after we check them.': 'පරීක්ෂා කිරීමෙන් පසු අදහස් පළ වේ.',
}
let lang = 'en'
export const setLang = (l) => { lang = l }
export const t = (s) => (lang === 'si' && SI[s]) || s
