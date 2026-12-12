/* ==========================================================================
   ShubhInvite — 50 Themes Catalog (Including 5 Signature Luxury Styles)
   & Shared LocalStorage State Manager
   ========================================================================== */

window.RAZORPAY_CONFIG = {
  enabled: false,
  key_id: "rzp_test_REPLACE_WITH_YOUR_KEY",
  brandName: "ShubhInvite Digital Invitations",
  currency: "INR"
};

window.SHUBH_THEMES = [{"slug": "01-navy-gold-mandala", "name": "Royal Navy Gold Mandala", "category": "Signature Royal", "price": 499, "badge": "Signature", "tags": ["Midnight Navy", "Gold Lace Mandala", "Calligraphy"], "bg1": "#0D1B33", "bg2": "#071020", "innerBg": "#0A162B", "rsvpBg": "#081224", "accent": "#D4AE5E", "accentLight": "#F7E2A8", "inkDark": "#F7F2E7", "inkLight": "#F7F2E7", "isDarkCover": true, "isDarkInner": true, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "cards", "font": "script", "blessing": "SAVE THE DATE \u2022 TOGETHER WITH THEIR FAMILIES"}, {"slug": "02-obsidian-vintage-foil", "name": "Obsidian Rose-Gold Foil", "category": "Signature Royal", "price": 499, "badge": "Signature", "tags": ["Velvet Black", "Rose-Gold Botanical", "Laurel Crest"], "bg1": "#111318", "bg2": "#07080B", "innerBg": "#0E1015", "rsvpBg": "#0A0B0F", "accent": "#D4A373", "accentLight": "#F5D9B8", "inkDark": "#F7EFE6", "inkLight": "#F7EFE6", "isDarkCover": true, "isDarkInner": true, "isDarkRsvp": true, "frame": "vintage_foil", "anim": "vintage-foil", "layout": "timeline", "font": "script", "blessing": "|| Om Shri Ganeshaya Namah ||"}, {"slug": "03-udaipur-palace-peacock", "name": "Udaipur Palace & Peacocks", "category": "Signature Royal", "price": 499, "badge": "Signature", "tags": ["Golden Palace Arch", "Hanging Lanterns", "Royal Peacocks"], "bg1": "#FDF1DC", "bg2": "#F5D7B2", "innerBg": "#FFF8EC", "rsvpBg": "#F9E7CC", "accent": "#A62639", "accentLight": "#C8933A", "inkDark": "#4A1520", "inkLight": "#4A1520", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "palace_peacock", "anim": "palace-gate", "layout": "cards", "font": "playfair", "blessing": "|| Shri Ganeshaya Namah ||"}, {"slug": "04-enchanted-watercolor-meadow", "name": "Enchanted Meadow Watercolor", "category": "Signature Royal", "price": 499, "badge": "Signature", "tags": ["Sage Watercolor", "Flying Doves", "Botanical Meadow"], "bg1": "#F2F4EA", "bg2": "#E0E7D5", "innerBg": "#F8F9F3", "rsvpBg": "#EAEFE2", "accent": "#5A7350", "accentLight": "#B59049", "inkDark": "#2E3B29", "inkLight": "#2E3B29", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "watercolor_meadow", "anim": "watercolor-drift", "layout": "grid", "font": "script", "blessing": "Celebrate With Us As We Tie The Knot"}, {"slug": "05-fairylight-peach-arch", "name": "Fairy-Light Peach Mughal Arch", "category": "Signature Royal", "price": 499, "badge": "Signature", "tags": ["Glowing Arch", "Fairy Lights", "Blush Roses"], "bg1": "#FCE6D4", "bg2": "#EFC3A4", "innerBg": "#FFF5EC", "rsvpBg": "#F7DEC9", "accent": "#A86538", "accentLight": "#D99559", "inkDark": "#4D2618", "inkLight": "#4D2618", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "fairylight_arch", "anim": "fairylight-glow", "layout": "timeline", "font": "script", "blessing": "Bismillah-ir-Rahman-ir-Rahim \u2022 Together With Their Families"}, {"slug": "06-royal-jaipur-palace", "name": "Royal Jaipur Palace", "category": "Royal Hindu", "price": 499, "badge": "Popular", "tags": ["Maroon & Gold", "Jharokha Arch", "Palace Gate"], "bg1": "#5A1224", "bg2": "#350712", "innerBg": "#FBF4E6", "rsvpBg": "#460D1B", "accent": "#C89B42", "accentLight": "#F6E0A5", "inkDark": "#3A121B", "inkLight": "#FDF6E9", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "jharokha", "anim": "palace-gate", "layout": "cards", "font": "cinzel", "blessing": "|| Shri Ganeshaya Namah ||"}, {"slug": "07-jodhpur-marwar-crimson", "name": "Jodhpur Marwar Crimson", "category": "Royal Hindu", "price": 499, "badge": "", "tags": ["Deep Crimson", "Palace Gold", "Marwar"], "bg1": "#7C1022", "bg2": "#480611", "innerBg": "#FDF7EE", "rsvpBg": "#5B0A18", "accent": "#D8A94B", "accentLight": "#FBE7AD", "inkDark": "#420B15", "inkLight": "#FFF8EE", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "timeline", "font": "cinzel", "blessing": "|| Shri Ganeshaya Namah ||"}, {"slug": "08-udaipur-sunset-courtyard", "name": "Udaipur Sunset Courtyard", "category": "Royal Hindu", "price": 499, "badge": "New", "tags": ["Sunset Gold", "Palace Pillars", "Destination"], "bg1": "#FCEBD2", "bg2": "#EFCAA0", "innerBg": "#FFF8EE", "rsvpBg": "#F7DFC0", "accent": "#9A2232", "accentLight": "#C58F32", "inkDark": "#4A151D", "inkLight": "#4A151D", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "palace_peacock", "anim": "palace-gate", "layout": "grid", "font": "playfair", "blessing": "|| Om Shri Ganeshaya Namah ||"}, {"slug": "09-bikaner-sandstone-royal", "name": "Bikaner Sandstone Royal", "category": "Royal Hindu", "price": 399, "badge": "", "tags": ["Sandstone", "Terracotta Gold", "Heritage"], "bg1": "#6E2E1E", "bg2": "#41170E", "innerBg": "#FAF1E4", "rsvpBg": "#552114", "accent": "#DBA550", "accentLight": "#F7DFAC", "inkDark": "#3F1B12", "inkLight": "#FDF6EC", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "jharokha", "anim": "palace-gate", "layout": "cards", "font": "yeseva", "blessing": "|| Shri Ganeshaya Namah ||"}, {"slug": "10-mysore-palace-grandeur", "name": "Mysore Palace Grandeur", "category": "Royal Hindu", "price": 499, "badge": "", "tags": ["Royal Wine", "Amber Gold", "Palace"], "bg1": "#4E1431", "bg2": "#2A0819", "innerBg": "#FCF6EC", "rsvpBg": "#3C0E25", "accent": "#D4A13E", "accentLight": "#F6DC92", "inkDark": "#3A1025", "inkLight": "#FDF7EE", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "cards", "font": "cinzel", "blessing": "|| Shubhamastu \u2022 Shri Ganeshaya Namah ||"}, {"slug": "11-banaras-brocade-zari", "name": "Banaras Brocade Zari", "category": "Royal Hindu", "price": 499, "badge": "", "tags": ["Vermilion Red", "Silk Zari", "Varanasi"], "bg1": "#8C181C", "bg2": "#540B0E", "innerBg": "#FDF5E6", "rsvpBg": "#6B1114", "accent": "#DDA73B", "accentLight": "#FCE39A", "inkDark": "#4A0E10", "inkLight": "#FFF8EC", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "paithani", "anim": "palace-gate", "layout": "timeline", "font": "yeseva", "blessing": "|| Mangalam Bhagwan Vishnu ||"}, {"slug": "12-ayodhya-saffron-mangal", "name": "Ayodhya Saffron Mangal", "category": "Royal Hindu", "price": 399, "badge": "", "tags": ["Saffron Gold", "Marigold", "Auspicious"], "bg1": "#B24812", "bg2": "#742806", "innerBg": "#FFF8EC", "rsvpBg": "#8D340B", "accent": "#F2C14E", "accentLight": "#FFE7A3", "inkDark": "#4B1E08", "inkLight": "#FFF9F0", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "temple", "anim": "palace-gate", "layout": "cards", "font": "yeseva", "blessing": "|| Shri Sita Ramaya Namah ||"}, {"slug": "13-tirumala-temple-gold", "name": "Tirumala Temple Gold", "category": "South Indian", "price": 499, "badge": "Popular", "tags": ["Kanjeevaram Green", "Gopuram", "Muhurtham"], "bg1": "#0D3B2E", "bg2": "#062119", "innerBg": "#FFF9EC", "rsvpBg": "#0A3025", "accent": "#D4A017", "accentLight": "#FAE094", "inkDark": "#123328", "inkLight": "#FFF8E6", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "temple", "anim": "palace-gate", "layout": "timeline", "font": "yeseva", "blessing": "|| Sri Venkatesaya Namah \u2022 Shubhamastu ||"}, {"slug": "14-madurai-meenakshi-silk", "name": "Madurai Meenakshi Silk", "category": "South Indian", "price": 499, "badge": "", "tags": ["Peacock Teal", "Temple Zari", "Tamil"], "bg1": "#0B4650", "bg2": "#05282E", "innerBg": "#FBF8F0", "rsvpBg": "#09363E", "accent": "#D9A735", "accentLight": "#F8E19E", "inkDark": "#0B353C", "inkLight": "#FAF7EE", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "temple", "anim": "mandala-spin", "layout": "cards", "font": "yeseva", "blessing": "|| Sri Meenakshi Sundareswarar Thunai ||"}, {"slug": "15-kerala-kasavu-ivory", "name": "Kerala Kasavu Ivory", "category": "South Indian", "price": 399, "badge": "", "tags": ["Kasavu Cream", "Pure Gold", "Malayali"], "bg1": "#FCF7EC", "bg2": "#F3E8D0", "innerBg": "#FFFDF7", "rsvpBg": "#F7EEDB", "accent": "#B9881E", "accentLight": "#D4A33A", "inkDark": "#1B3B2B", "inkLight": "#1B3B2B", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "temple", "anim": "watercolor-drift", "layout": "timeline", "font": "playfair", "blessing": "|| Om Namo Narayanaya \u2022 Mangalyam ||"}, {"slug": "16-chettinad-heritage-red", "name": "Chettinad Heritage Red", "category": "South Indian", "price": 399, "badge": "", "tags": ["Kumkum Red", "Ochre Gold", "Chettinad"], "bg1": "#7A151B", "bg2": "#4B090D", "innerBg": "#FDF6EA", "rsvpBg": "#610F14", "accent": "#D69E2E", "accentLight": "#F9DF96", "inkDark": "#4A1014", "inkLight": "#FDF6EC", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "palace_peacock", "anim": "palace-gate", "layout": "cards", "font": "yeseva", "blessing": "|| Subham \u2022 Sri Murugan Thunai ||"}, {"slug": "17-hyderabad-deccan-pearl", "name": "Hyderabad Deccan Pearl", "category": "South Indian", "price": 499, "badge": "New", "tags": ["Deccan Ivory", "Emerald", "Telugu Royal"], "bg1": "#FAF6EE", "bg2": "#EFE5D1", "innerBg": "#FCF9F2", "rsvpBg": "#123A30", "accent": "#B78B36", "accentLight": "#EAD18E", "inkDark": "#15362D", "inkLight": "#FAF6EE", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": true, "frame": "fairylight_arch", "anim": "fairylight-glow", "layout": "grid", "font": "playfair", "blessing": "|| Sri Ganeshaya Namah \u2022 Shubha Vivaha ||"}, {"slug": "18-tanjore-gold-foil", "name": "Tanjore Gold Foil", "category": "South Indian", "price": 499, "badge": "", "tags": ["Royal Indigo", "24K Gold", "Classical"], "bg1": "#1D244B", "bg2": "#0F132B", "innerBg": "#FDF8EC", "rsvpBg": "#161C3B", "accent": "#DDA938", "accentLight": "#FCE399", "inkDark": "#1A2040", "inkLight": "#FFF8E8", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "cards", "font": "cinzel", "blessing": "|| Sri Saraswathi & Ganeshaya Namah ||"}, {"slug": "19-shaahi-anand-karaj", "name": "Shaahi Anand Karaj", "category": "Punjabi & Sikh", "price": 499, "badge": "Popular", "tags": ["Royal Navy", "Gurudwara Dome", "Sikh"], "bg1": "#16294B", "bg2": "#0B1528", "innerBg": "#F8F3E9", "rsvpBg": "#11203B", "accent": "#D9A84E", "accentLight": "#FAE4A6", "inkDark": "#12203A", "inkLight": "#F7EFE1", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "sikh", "anim": "palace-gate", "layout": "cards", "font": "cinzel", "blessing": "|| Ik Onkar Satnam ||"}, {"slug": "20-amritsar-golden-darbar", "name": "Amritsar Golden Darbar", "category": "Punjabi & Sikh", "price": 499, "badge": "", "tags": ["Ivory & Gold", "Darbar Dome", "Anand Karaj"], "bg1": "#FCF7EC", "bg2": "#F0E2C4", "innerBg": "#FFFBF2", "rsvpBg": "#243554", "accent": "#C38D24", "accentLight": "#F4D582", "inkDark": "#212D45", "inkLight": "#FDF7EB", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": true, "frame": "sikh", "anim": "fairylight-glow", "layout": "timeline", "font": "cinzel", "blessing": "|| Ik Onkar \u2022 Waheguru Ji Ka Khalsa ||"}, {"slug": "21-patiala-shahi-velvet", "name": "Patiala Shahi Velvet", "category": "Punjabi & Sikh", "price": 499, "badge": "", "tags": ["Burgundy Velvet", "Rose Gold", "Punjabi"], "bg1": "#5B162C", "bg2": "#340917", "innerBg": "#FCF4F2", "rsvpBg": "#461021", "accent": "#D8A26A", "accentLight": "#F8DFB8", "inkDark": "#441222", "inkLight": "#FDF5F3", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "vintage_foil", "anim": "vintage-foil", "layout": "cards", "font": "cinzel", "blessing": "|| Ik Onkar Satnam ||"}, {"slug": "22-pastel-phulkari-bloom", "name": "Pastel Phulkari Bloom", "category": "Punjabi & Sikh", "price": 299, "badge": "", "tags": ["Blush Peach", "Rani Pink", "Day Anand Karaj"], "bg1": "#FDF2EC", "bg2": "#F6DFD4", "innerBg": "#FFF9F5", "rsvpBg": "#F8E7DE", "accent": "#C44569", "accentLight": "#D98C4A", "inkDark": "#4A1E2B", "inkLight": "#4A1E2B", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "fairylight_arch", "anim": "fairylight-glow", "layout": "grid", "font": "script", "blessing": "|| Ik Onkar \u2022 Anand Karaj ||"}, {"slug": "23-ludhiana-royal-emerald", "name": "Royal Emerald Baraat", "category": "Punjabi & Sikh", "price": 499, "badge": "", "tags": ["Bottle Green", "Antique Gold", "Grand"], "bg1": "#0E3C2F", "bg2": "#07221A", "innerBg": "#F7F5EE", "rsvpBg": "#0A2D23", "accent": "#D5A74B", "accentLight": "#F6E09F", "inkDark": "#0F3127", "inkLight": "#F9F6EE", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "cards", "font": "cinzel", "blessing": "|| Ik Onkar Satnam ||"}, {"slug": "24-nikaah-emerald-mughal", "name": "Nikaah Emerald Mughal", "category": "Nikaah & Walima", "price": 499, "badge": "Popular", "tags": ["Mughal Emerald", "Star Lattice", "Nikaah"], "bg1": "#0D3A2F", "bg2": "#06211A", "innerBg": "#0B3228", "rsvpBg": "#07241D", "accent": "#C9A45C", "accentLight": "#F6E0A5", "inkDark": "#F4F7F2", "inkLight": "#F4F7F2", "isDarkCover": true, "isDarkInner": true, "isDarkRsvp": true, "frame": "mughal", "anim": "palace-gate", "layout": "cards", "font": "cinzel", "blessing": "Bismillah-ir-Rahman-ir-Rahim"}, {"slug": "25-lahore-walima-chandelier", "name": "Walima Fairy-Light Chandelier", "category": "Nikaah & Walima", "price": 499, "badge": "New", "tags": ["Warm Rose-Peach", "Edison Bulbs", "Walima"], "bg1": "#FBE3D0", "bg2": "#EAB998", "innerBg": "#FFF5ED", "rsvpBg": "#F5D9C3", "accent": "#9E5A31", "accentLight": "#D69054", "inkDark": "#4A2416", "inkLight": "#4A2416", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "fairylight_arch", "anim": "fairylight-glow", "layout": "timeline", "font": "script", "blessing": "Bismillah-ir-Rahman-ir-Rahim"}, {"slug": "26-lucknow-nawabi-ivory", "name": "Lucknow Nawabi Ivory", "category": "Nikaah & Walima", "price": 399, "badge": "", "tags": ["Alabaster Ivory", "Gold Lattice", "Awadhi"], "bg1": "#FAF6EE", "bg2": "#EFE5D2", "innerBg": "#FFFDF8", "rsvpBg": "#F4ECDC", "accent": "#B3883B", "accentLight": "#D2A957", "inkDark": "#1B3B34", "inkLight": "#1B3B34", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "mughal", "anim": "fairylight-glow", "layout": "timeline", "font": "playfair", "blessing": "Bismillah-ir-Rahman-ir-Rahim"}, {"slug": "27-charminar-velvet-walima", "name": "Charminar Velvet Walima", "category": "Nikaah & Walima", "price": 499, "badge": "", "tags": ["Midnight Teal", "Champagne Gold", "Walima"], "bg1": "#0E2E3B", "bg2": "#061921", "innerBg": "#0A2530", "rsvpBg": "#071C25", "accent": "#D4B062", "accentLight": "#F5E2AA", "inkDark": "#F4F7F8", "inkLight": "#F4F7F8", "isDarkCover": true, "isDarkInner": true, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "cards", "font": "cinzel", "blessing": "In the Name of Allah, the Most Gracious"}, {"slug": "28-kashmir-chinar-nikaah", "name": "Kashmir Chinar Nikaah", "category": "Nikaah & Walima", "price": 399, "badge": "", "tags": ["Deep Wine", "Copper Gold", "Kashmiri"], "bg1": "#4E1324", "bg2": "#2A0812", "innerBg": "#FCF6F2", "rsvpBg": "#3B0D1B", "accent": "#CE9B56", "accentLight": "#F4D9A8", "inkDark": "#3F1220", "inkLight": "#FCF5F0", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "vintage_foil", "anim": "vintage-foil", "layout": "cards", "font": "playfair", "blessing": "Bismillah-ir-Rahman-ir-Rahim"}, {"slug": "29-pearl-crescent-walima", "name": "Pearl Crescent Walima", "category": "Nikaah & Walima", "price": 299, "badge": "", "tags": ["Soft Sage", "Ivory Pearl", "Minimal Nikaah"], "bg1": "#EEF3EE", "bg2": "#DDE7DE", "innerBg": "#F7FAF7", "rsvpBg": "#E6EFE7", "accent": "#9E7E3E", "accentLight": "#C2A159", "inkDark": "#1F3B31", "inkLight": "#1F3B31", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "mughal", "anim": "watercolor-drift", "layout": "grid", "font": "script", "blessing": "Bismillah-ir-Rahman-ir-Rahim"}, {"slug": "30-bangla-alpana-sindoor", "name": "Bangla Alpana & Sindoor", "category": "Bengali & East", "price": 399, "badge": "Popular", "tags": ["Sindoor Red", "Alpana Art", "Subho Bibaho"], "bg1": "#FDF5E6", "bg2": "#F6E5C8", "innerBg": "#FFFBF2", "rsvpBg": "#F8EBD4", "accent": "#A61C1C", "accentLight": "#C5892F", "inkDark": "#401313", "inkLight": "#401313", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "alpana", "anim": "mandala-spin", "layout": "timeline", "font": "playfair", "blessing": "|| Sri Sri Prajapataye Namah \u2022 Subho Bibaho ||"}, {"slug": "31-shantiniketan-terracotta", "name": "Shantiniketan Terracotta", "category": "Bengali & East", "price": 299, "badge": "", "tags": ["Clay Terracotta", "Warm Sand", "Artistic"], "bg1": "#FBF1E6", "bg2": "#F0DCC8", "innerBg": "#FDF7F0", "rsvpBg": "#F4E5D5", "accent": "#A84323", "accentLight": "#C9853B", "inkDark": "#441E12", "inkLight": "#441E12", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "alpana", "anim": "watercolor-drift", "layout": "grid", "font": "playfair", "blessing": "|| Subho Bibaho \u2022 Mangalam ||"}, {"slug": "32-kolkata-jamdani-ivory", "name": "Kolkata Jamdani Ivory", "category": "Bengali & East", "price": 399, "badge": "", "tags": ["Jamdani White", "Crimson", "Heritage"], "bg1": "#FFFDF9", "bg2": "#F6EFE3", "innerBg": "#FFFFFF", "rsvpBg": "#8D181B", "accent": "#9E1B1E", "accentLight": "#F5D990", "inkDark": "#3A1112", "inkLight": "#FDF6EC", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": true, "frame": "palace_peacock", "anim": "palace-gate", "layout": "cards", "font": "playfair", "blessing": "|| Sri Sri Prajapataye Namah ||"}, {"slug": "33-assam-muga-silk-gold", "name": "Assam Muga Silk Gold", "category": "Bengali & East", "price": 399, "badge": "", "tags": ["Muga Gold", "Ruby Red", "Assamese Biya"], "bg1": "#FAF0D7", "bg2": "#EEDCB2", "innerBg": "#FDF7E8", "rsvpBg": "#7D151F", "accent": "#A61E2B", "accentLight": "#F4D484", "inkDark": "#3F171A", "inkLight": "#FDF6E9", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": true, "frame": "alpana", "anim": "palace-gate", "layout": "cards", "font": "yeseva", "blessing": "|| Shubho Bibaho \u2022 Asirbad ||"}, {"slug": "34-peshwai-paithani-silk", "name": "Peshwai Paithani Silk", "category": "Marathi & Gujarati", "price": 499, "badge": "Popular", "tags": ["Paithani Purple", "Peacock Teal", "Lagna"], "bg1": "#4B154D", "bg2": "#280829", "innerBg": "#FCF7EE", "rsvpBg": "#0E5A5A", "accent": "#D9A53B", "accentLight": "#FAE29B", "inkDark": "#361037", "inkLight": "#FCF7EE", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "paithani", "anim": "palace-gate", "layout": "cards", "font": "yeseva", "blessing": "|| Shri Ganeshaya Namah \u2022 Shubhamangal ||"}, {"slug": "35-pune-heritage-saffron", "name": "Pune Heritage Saffron", "category": "Marathi & Gujarati", "price": 399, "badge": "", "tags": ["Marigold Saffron", "Maroon", "Marathi"], "bg1": "#A63D12", "bg2": "#6B2106", "innerBg": "#FFF8EE", "rsvpBg": "#5A1224", "accent": "#E8B647", "accentLight": "#FCE49D", "inkDark": "#4A1B0A", "inkLight": "#FFF8EE", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "paithani", "anim": "palace-gate", "layout": "timeline", "font": "yeseva", "blessing": "|| Shri Ganeshaya Namah \u2022 Shubhamangal Savdhan ||"}, {"slug": "36-kolhapuri-shahi-zari", "name": "Kolhapuri Shahi Zari", "category": "Marathi & Gujarati", "price": 399, "badge": "", "tags": ["Royal Magenta", "Emerald", "Zari Border"], "bg1": "#7A1044", "bg2": "#460626", "innerBg": "#FDF6F2", "rsvpBg": "#0E4A3E", "accent": "#DDA73B", "accentLight": "#FBE39B", "inkDark": "#4A0E2B", "inkLight": "#FDF6F2", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "cards", "font": "yeseva", "blessing": "|| Shri Mahalaxmi Prasanna ||"}, {"slug": "37-gujarati-bandhani-festive", "name": "Gujarati Bandhani Festive", "category": "Marathi & Gujarati", "price": 499, "badge": "New", "tags": ["Rani Pink", "Marigold", "Kankotri"], "bg1": "#9E1648", "bg2": "#610A2B", "innerBg": "#FFF8EE", "rsvpBg": "#7D1038", "accent": "#EBB43B", "accentLight": "#FDE69E", "inkDark": "#4E0F26", "inkLight": "#FFF8F0", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "jharokha", "anim": "palace-gate", "layout": "cards", "font": "yeseva", "blessing": "|| Shri Ganeshaya Namah \u2022 Shubh Vivah ||"}, {"slug": "38-kutch-mirror-indigo", "name": "Kutch Mirror & Indigo", "category": "Marathi & Gujarati", "price": 399, "badge": "", "tags": ["Indigo Craft", "Gold Mandala", "Gujarati"], "bg1": "#1A325C", "bg2": "#0E1C36", "innerBg": "#FBF6EE", "rsvpBg": "#14274A", "accent": "#E09F3E", "accentLight": "#F9DF9F", "inkDark": "#172B4D", "inkLight": "#FBF6EE", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "grid", "font": "playfair", "blessing": "|| Shri Ganeshaya Namah ||"}, {"slug": "39-udaipur-ivory-lotus", "name": "Udaipur Ivory Lotus", "category": "Floral & Pastel", "price": 499, "badge": "Popular", "tags": ["Ivory & Pichwai", "Lotus Art", "Luxury Pastel"], "bg1": "#FBF8F3", "bg2": "#F2E9DA", "innerBg": "#FDFBF7", "rsvpBg": "#F5EDE0", "accent": "#B88A44", "accentLight": "#D17C83", "inkDark": "#1E3B37", "inkLight": "#1E3B37", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "pichwai", "anim": "watercolor-drift", "layout": "grid", "font": "playfair", "blessing": "Om Shri Ganeshaya Namah"}, {"slug": "40-rose-garden-botanical", "name": "Rose Garden Botanical", "category": "Floral & Pastel", "price": 299, "badge": "Popular", "tags": ["Blush Rose", "Eucalyptus", "Day Wedding"], "bg1": "#FCF4F4", "bg2": "#F5E4E6", "innerBg": "#FFF9F9", "rsvpBg": "#F8ECEE", "accent": "#B76E79", "accentLight": "#4A6B5D", "inkDark": "#362C2E", "inkLight": "#362C2E", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "watercolor_meadow", "anim": "watercolor-drift", "layout": "grid", "font": "script", "blessing": "Together with their families"}, {"slug": "41-goa-beach-sunset", "name": "Goa Beach Sunset", "category": "Floral & Pastel", "price": 399, "badge": "New", "tags": ["Warm Sand", "Coral", "Beach Wedding"], "bg1": "#FDF4EB", "bg2": "#F5DFCC", "innerBg": "#FFF9F3", "rsvpBg": "#F8E8D9", "accent": "#C96649", "accentLight": "#2C6E73", "inkDark": "#2D3B3C", "inkLight": "#2D3B3C", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "fairylight_arch", "anim": "fairylight-glow", "layout": "timeline", "font": "script", "blessing": "By the Sea, Forever Begins"}, {"slug": "42-lavender-meadow-mist", "name": "Lavender Meadow Mist", "category": "Floral & Pastel", "price": 299, "badge": "", "tags": ["Soft Lilac", "Royal Plum", "Garden"], "bg1": "#F6F2FA", "bg2": "#E7DEF2", "innerBg": "#FBF9FD", "rsvpBg": "#EFE8F7", "accent": "#7A5299", "accentLight": "#B58D4C", "inkDark": "#312242", "inkLight": "#312242", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "watercolor_meadow", "anim": "watercolor-drift", "layout": "grid", "font": "script", "blessing": "A Celebration of Eternal Love"}, {"slug": "43-shimla-pine-ivory", "name": "Shimla Pine & Ivory", "category": "Floral & Pastel", "price": 399, "badge": "", "tags": ["Pine Green", "Misty Ivory", "Mountain Bliss"], "bg1": "#F4F7F3", "bg2": "#E3ECE1", "innerBg": "#FAFBF9", "rsvpBg": "#1F3B2E", "accent": "#3B6650", "accentLight": "#D9B972", "inkDark": "#1E362A", "inkLight": "#F4F7F3", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": true, "frame": "watercolor_meadow", "anim": "watercolor-drift", "layout": "timeline", "font": "playfair", "blessing": "In the Hills of Forever"}, {"slug": "44-midnight-floral-gold", "name": "Midnight Gold Botanical", "category": "Modern & Art Deco", "price": 499, "badge": "Popular", "tags": ["Deep Navy", "Gold Florals", "Cocktail"], "bg1": "#0A1438", "bg2": "#050A20", "innerBg": "#08102C", "rsvpBg": "#060C24", "accent": "#DFB858", "accentLight": "#F8E3A3", "inkDark": "#F7F4EC", "inkLight": "#F7F4EC", "isDarkCover": true, "isDarkInner": true, "isDarkRsvp": true, "frame": "vintage_foil", "anim": "vintage-foil", "layout": "timeline", "font": "cinzel", "blessing": "Written in the Stars"}, {"slug": "45-art-deco-velvet-gold", "name": "Art Deco Velvet Gold", "category": "Modern & Art Deco", "price": 499, "badge": "", "tags": ["Black & Gold", "1920s Gatsby", "Reception"], "bg1": "#1D1B1A", "bg2": "#0E0D0C", "innerBg": "#161413", "rsvpBg": "#11100F", "accent": "#D4AF37", "accentLight": "#F5DC84", "inkDark": "#F6EFE2", "inkLight": "#F6EFE2", "isDarkCover": true, "isDarkInner": true, "isDarkRsvp": true, "frame": "artdeco", "anim": "vintage-foil", "layout": "cards", "font": "deco", "blessing": "A Celebration of Love"}, {"slug": "46-modern-editorial-minimal", "name": "Modern Editorial Minimal", "category": "Modern & Art Deco", "price": 299, "badge": "New", "tags": ["Vogue Style", "Alabaster & Ink", "Typography"], "bg1": "#F7F5F0", "bg2": "#EFECE4", "innerBg": "#FBF9F5", "rsvpBg": "#F3F0E8", "accent": "#A85A3A", "accentLight": "#1A1A1A", "inkDark": "#1A1A1A", "inkLight": "#1A1A1A", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "editorial", "anim": "watercolor-drift", "layout": "grid", "font": "editorial", "blessing": "THE WEDDING ISSUE \u2022 VOL. 01"}, {"slug": "47-emerald-gatsby-gala", "name": "Emerald Gatsby Gala", "category": "Modern & Art Deco", "price": 499, "badge": "", "tags": ["Forest Black", "24K Gold", "Evening Gala"], "bg1": "#0D241E", "bg2": "#05110E", "innerBg": "#091B16", "rsvpBg": "#061310", "accent": "#DDB451", "accentLight": "#F8DF95", "inkDark": "#F5F2E9", "inkLight": "#F5F2E9", "isDarkCover": true, "isDarkInner": true, "isDarkRsvp": true, "frame": "vintage_foil", "anim": "vintage-foil", "layout": "cards", "font": "deco", "blessing": "An Evening of Elegance"}, {"slug": "48-chapel-lace-pearl", "name": "Chapel Lace & Pearl", "category": "Christian & Interfaith", "price": 399, "badge": "Popular", "tags": ["Pearl Ivory", "Dusty Blue", "Holy Matrimony"], "bg1": "#FDFDFC", "bg2": "#F2F4F7", "innerBg": "#FFFFFF", "rsvpBg": "#F6F8FB", "accent": "#3D5A80", "accentLight": "#C4A46B", "inkDark": "#2B4464", "inkLight": "#2B4464", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "chapel", "anim": "watercolor-drift", "layout": "timeline", "font": "script", "blessing": "What God has joined together, let no one separate"}, {"slug": "49-goan-cathedral-gold", "name": "Goan Cathedral Gold", "category": "Christian & Interfaith", "price": 399, "badge": "", "tags": ["Warm Cream", "Olive Sage", "Goan Wedding"], "bg1": "#FBF8F1", "bg2": "#F0E7D6", "innerBg": "#FFFDF9", "rsvpBg": "#F5EFE2", "accent": "#B68E45", "accentLight": "#5A725B", "inkDark": "#2E3B30", "inkLight": "#2E3B30", "isDarkCover": false, "isDarkInner": false, "isDarkRsvp": false, "frame": "watercolor_meadow", "anim": "watercolor-drift", "layout": "cards", "font": "playfair", "blessing": "With Gratitude & Blessings from Above"}, {"slug": "50-velvet-evening-matrimony", "name": "Velvet Evening Matrimony", "category": "Christian & Interfaith", "price": 499, "badge": "", "tags": ["Deep Navy", "Gold Mandala", "Formal"], "bg1": "#15223B", "bg2": "#0A1221", "innerBg": "#F7F8FA", "rsvpBg": "#101B30", "accent": "#C9B07A", "accentLight": "#EDE0BE", "inkDark": "#182640", "inkLight": "#F7F8FA", "isDarkCover": true, "isDarkInner": false, "isDarkRsvp": true, "frame": "mandala_navy", "anim": "mandala-spin", "layout": "cards", "font": "playfair", "blessing": "Two Hearts, One Sacred Promise"}];

window.SHUBH_DEFAULT_DATA = {
  selectedTheme: "01-navy-gold-mandala",
  videoAnimStyle: "auto",
  videoMusicMode: "festive",
  slugUrl: "ananya-weds-vikram",
  blessing: "|| Shri Ganeshaya Namah ||",
  hostLine: "With the divine blessings of Smt. & Shri Rajeshwar Sharma",
  inviteLine: "Cordially invite you to celebrate the auspicious wedding of",
  brideName: "Ananya",
  brideSurname: "Sharma",
  brideParents: "Daughter of Smt. Meera & Shri Rajeshwar Sharma",
  groomName: "Vikramaditya",
  groomSurname: "Kapoor",
  groomParents: "Son of Smt. Sunita & Shri Arvind Kapoor",
  weddingDate: "Saturday, 12 December 2026",
  weddingDateISO: "2026-12-12T19:30:00",
  weddingTime: "7:30 PM Onwards",
  venueName: "Taj Falaknuma Palace",
  venueAddress: "Engine Bowli, Falaknuma, Hyderabad, Telangana",
  city: "Hyderabad",
  dressCode: "Royal Indian Ethnic & Festive Pastels",
  rsvpTitle: "RSVP & Best Compliments",
  rsvpPhone: "+91 98480 12345  |  +91 98490 67890",
  rsvpNote: "Kindly grace the occasion with your presence and blessings. No boxed gifts, please.",
  hashtag: "#AnanyaWedsVikram",
  photoDataUrl: "",
  photoShape: "arch",
  photoZoom: 100,
  photoPosY: 35,
  story: [
    { year: "2021", title: "We First Met", desc: "A rainy evening over filter coffee in Jubilee Hills turned into hours of conversation." },
    { year: "2023", title: "First Trip Together", desc: "Watching the sunrise over Udaipur's lakes and knowing we wanted every sunrise together." },
    { year: "2026", title: "The Proposal", desc: "Surrounded by marigold lights and family blessings, she said yes to forever." }
  ],
  events: [
    { name: "Mehendi & Haldi", date: "11 Dec 2026", time: "11:00 AM", venue: "Durbar Lawn, Falaknuma", attire: "Sunlit Yellows & Florals" },
    { name: "Sangeet Gala", date: "11 Dec 2026", time: "7:30 PM", venue: "Gol Bungalow Courtyard", attire: "Indo-Western Shimmer" },
    { name: "Baraat & Pheras", date: "12 Dec 2026", time: "6:30 PM", venue: "Royal Palace Pavilion", attire: "Traditional Silk & Sherwani" },
    { name: "Grand Reception", date: "12 Dec 2026", time: "9:00 PM", venue: "Grand Jade Banquet Hall", attire: "Formal Ethnic / Black Tie" }
  ]
};

window.SHUBH_DEFAULT_RSVPS = [
  { id: "r1", name: "Rohan & Sneha Verma", phone: "+91 98480 11223", status: "Attending", guests: 2, meal: "Vegetarian", events: "All Functions", createdAt: "2 days ago" },
  { id: "r2", name: "Dr. Aditi & Suraj", phone: "+91 98490 44556", status: "Attending", guests: 3, meal: "Vegetarian", events: "Sangeet, Wedding, Reception", createdAt: "1 day ago" },
  { id: "r3", name: "Aarav Malhotra", phone: "+91 99890 77889", status: "Attending", guests: 1, meal: "Jain", events: "Wedding & Reception", createdAt: "14 hours ago" },
  { id: "r4", name: "Meenakshi Rao", phone: "+91 90001 33445", status: "Declined", guests: 0, meal: "N/A", events: "Sending Blessings", createdAt: "5 hours ago" }
];

window.SHUBH_DEFAULT_WISHES = [
  { id: "w1", name: "Aditi Didi & Suraj", message: "Wishing you both a lifetime of laughter, warmth, and endless blessings! Can't wait for the Sangeet!", approved: true, time: "2 days ago" },
  { id: "w2", name: "Rohan Verma", message: "Best jodi ever! Counting down the days to Taj Falaknuma.", approved: true, time: "1 day ago" },
  { id: "w3", name: "Sharmaji & Family", message: "May Lord Ganesha bless your new journey with health, joy, and prosperity.", approved: true, time: "8 hours ago" }
];

window.SAMPLE_COUPLE_PORTRAIT = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">' +
  '<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6A1B2E"/><stop offset="55%" stop-color="#9A3B43"/><stop offset="100%" stop-color="#E7B96B"/></linearGradient>' +
  '<radialGradient id="halo" cx="50%" cy="38%" r="42%"><stop offset="0%" stop-color="#FFF2C6" stop-opacity="0.9"/><stop offset="100%" stop-color="#FFF2C6" stop-opacity="0"/></radialGradient></defs>' +
  '<rect width="400" height="480" fill="url(#bg)"/>' +
  '<circle cx="200" cy="185" r="145" fill="url(#halo)"/>' +
  '<path d="M40 480 L40 200 Q40 120 200 56 Q360 120 360 200 L360 480" fill="none" stroke="#F6DC92" stroke-width="4" opacity="0.7"/>' +
  '<ellipse cx="148" cy="196" rx="31" ry="37" fill="#3B1A1E"/>' +
  '<path d="M114 176 Q148 134 184 174 Q168 158 148 160 Q126 160 114 176 Z" fill="#C9963A"/>' +
  '<circle cx="150" cy="147" r="7" fill="#FBE39B"/>' +
  '<path d="M84 480 L94 315 Q98 258 148 252 Q196 258 202 315 L208 480 Z" fill="#FAF1DF"/>' +
  '<path d="M148 252 L148 480" stroke="#C89B42" stroke-width="3"/>' +
  '<path d="M114 275 Q148 335 184 275" fill="none" stroke="#B8293D" stroke-width="9" stroke-linecap="round"/>' +
  '<ellipse cx="252" cy="212" rx="28" ry="33" fill="#3B1A1E"/>' +
  '<path d="M214 205 Q252 152 292 208 L314 395 L194 395 Z" fill="#9E162B" opacity="0.92"/>' +
  '<path d="M196 480 L206 322 Q212 272 252 266 Q292 272 298 322 L316 480 Z" fill="#B51B34"/>' +
  '<path d="M222 288 Q252 342 282 288" fill="none" stroke="#F6DC92" stroke-width="8" stroke-linecap="round"/>' +
  '<circle cx="252" cy="196" r="4" fill="#F6DC92"/>' +
  '<g fill="#FBE39B" opacity="0.75"><circle cx="88" cy="110" r="3"/><circle cx="318" cy="126" r="3.5"/><circle cx="72" cy="240" r="2.5"/><circle cx="332" cy="248" r="3"/></g>' +
  '</svg>'
);

window.ShubhStore = {
  KEYS: {
    DATA: "shubhinvite_site_data_v3",
    UNLOCK: "shubhinvite_site_unlock_v3",
    RSVPS: "shubhinvite_site_rsvps_v3",
    WISHES: "shubhinvite_site_wishes_v3"
  },

  getData: function () {
    var merged = JSON.parse(JSON.stringify(window.SHUBH_DEFAULT_DATA));
    try {
      var raw = localStorage.getItem(this.KEYS.DATA);
      if (raw) {
        var parsed = JSON.parse(raw);
        merged = Object.assign(merged, parsed);
        if (Array.isArray(parsed.events) && parsed.events.length) merged.events = parsed.events;
        if (Array.isArray(parsed.story) && parsed.story.length) merged.story = parsed.story;
      }
    } catch (e) {}
    return merged;
  },

  saveData: function (data) {
    try { localStorage.setItem(this.KEYS.DATA, JSON.stringify(data)); } catch (e) {}
  },

  resetData: function () {
    try { localStorage.removeItem(this.KEYS.DATA); } catch (e) {}
    return JSON.parse(JSON.stringify(window.SHUBH_DEFAULT_DATA));
  },

  getUnlock: function () {
    try {
      var raw = localStorage.getItem(this.KEYS.UNLOCK);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { all: false, slugs: [], orders: [] };
  },

  saveUnlock: function (u) {
    try { localStorage.setItem(this.KEYS.UNLOCK, JSON.stringify(u)); } catch (e) {}
  },

  isUnlocked: function (slug) {
    var u = this.getUnlock();
    return Boolean(u.all || (Array.isArray(u.slugs) && u.slugs.indexOf(slug) !== -1));
  },

  addOrderUnlock: function (planName, amount, themeSlug, orderId) {
    var u = this.getUnlock();
    if (planName === "all50" || planName === "studio10" || !themeSlug) {
      u.all = true;
    } else if (u.slugs.indexOf(themeSlug) === -1) {
      u.slugs.push(themeSlug);
    }
    u.orders = u.orders || [];
    u.orders.unshift({
      id: orderId,
      plan: planName,
      amount: amount,
      theme: themeSlug || "All 50 Themes",
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    });
    this.saveUnlock(u);
    return u;
  },

  getRsvps: function () {
    try {
      var raw = localStorage.getItem(this.KEYS.RSVPS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return JSON.parse(JSON.stringify(window.SHUBH_DEFAULT_RSVPS));
  },

  saveRsvps: function (list) {
    try { localStorage.setItem(this.KEYS.RSVPS, JSON.stringify(list)); } catch (e) {}
  },

  addRsvp: function (entry) {
    var list = this.getRsvps();
    list.unshift(Object.assign({ id: "r" + Date.now(), createdAt: "Just now" }, entry));
    this.saveRsvps(list);
    return list;
  },

  getWishes: function () {
    try {
      var raw = localStorage.getItem(this.KEYS.WISHES);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return JSON.parse(JSON.stringify(window.SHUBH_DEFAULT_WISHES));
  },

  saveWishes: function (list) {
    try { localStorage.setItem(this.KEYS.WISHES, JSON.stringify(list)); } catch (e) {}
  },

  addWish: function (name, message) {
    var list = this.getWishes();
    list.unshift({ id: "w" + Date.now(), name: name, message: message, approved: true, time: "Just now" });
    this.saveWishes(list);
    return list;
  },

  getThemeBySlug: function (slug) {
    for (var i = 0; i < window.SHUBH_THEMES.length; i++) {
      if (window.SHUBH_THEMES[i].slug === slug) return window.SHUBH_THEMES[i];
    }
    return window.SHUBH_THEMES[0];
  }
};
