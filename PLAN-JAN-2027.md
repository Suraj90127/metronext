# January 2027 Plan: Delhi Focus, 10K clicks/day target

**Goal:** 31 Jan tak ~10,000 clicks/day (Google Search Console).
**Focus city (January):** sirf **Delhi**. Har mahine ek city: Feb me Gurugram ya Noida (31 Jan ko decide).
**Roz:** 1 naya Delhi blog + uski jagahon ke naye `/places/` pages.

---

## 1. Sach kya hai (starting point)

| | Number |
|---|---|
| 24 Dec | 1,048 clicks/day |
| 30 Dec (normal din) | 1,730 clicks/day |
| 31 Dec (NYE spike) | 2,463 clicks/day |
| Impressions | ~270K–410K/day |
| CTR | 0.5–0.6% |
| Avg position | 6.8–7.1 |

**10K ka hisaab:** clicks = impressions × CTR.
- Abhi: ~300K × 0.55% ≈ 1,700.
- 10K ke liye chahiye, jaise **500K impressions × 2% CTR**.
- Matlab teen cheezein ek saath badhani hain: **impressions** (naye pages), **CTR** (behtar titles) aur **position** (top 3 = 5–10% CTR).

**Imaandari se:** 10K/day by 31 Jan ek *stretch target* hai. Sab kuch roz kiya toh **5–7K/day realistic** hai, aur 10K Feb–Mar tak. Niche ke weekly milestones se har hafte pata chalega ki hum track par hain ya nahi.

### Weekly milestones (check har Somvaar, GSC 2 din peeche)
| Hafte ka end | Target clicks/day | Kya live hona chahiye |
|---|---|---|
| 10 Jan | 2,500 | 7 blogs, ~30 naye places pages, CTR titles |
| 17 Jan | 3,500 | 14 blogs, ~60 places, Phase 2 sitemap (agar health OK) |
| 24 Jan | 5,000 | 21 blogs, ~90 places, Republic Day traffic |
| 31 Jan | 7,000 → **10,000 stretch** | 29 blogs, ~120 places |

---

## 2. Saat pillar (ye sab saath chalenge)

### Pillar 1: Roz 1 Delhi blog (3–31 Jan, 29 blogs)
Har blog ek **theme** par hoga (laptop markets, malls, hospitals…). Usme 5–10 jagahein hongi, har jagah ka **nearest metro station, doori, kaunsa gate/exit** aur ready route card. List section 4 me hai.

### Pillar 2: Har blog ke saath naye `/places/` pages
- Blog me aayi har badi jagah `src/lib/places.js` me bhi jodenge. Ek entry se ek naya page ban jata hai.
  - Example: Nehru Place Market, Gaffar Market, Select Citywalk, Bangla Sahib.
- Ye pages "**X nearest metro station**" search ke liye hain. Aisi searches ka sabse zyada data hamare GSC me hai:
  - india gate 4K, humayun tomb 3.8K, lodhi garden 3.3K impressions/hafta.
- Target: 36 se **~150 places** (har din 3–5 naye).
- **Blog = theme guide (bahut jagahein), places page = ek jagah.** Dono ek doosre ko link karenge. Dono ek hi query ke liye compete na karein, isliye blog ka title "X markets in Delhi" jaisa hoga aur place ka title "X Nearest Metro Station".

### Pillar 3: CTR (jo pages dikh rahe hain par click nahi milta)
- ✅ 2 Jan: places pages aur AIIMS/markets blog me answer-first titles.
- **9 Jan:** in titles ka CTR compare karna. Achha hua toh wahi formula station pages par lagana.
- Station pages jo 10–12 position par hain, unke titles sudharna:
  - saket, rajouri garden, rk ashram, inderlok, palam, govindpuri, sarita vihar, central secretariat, janakpuri west.
  - "bhikaji cama place metro" (900 impressions/hafta) ke liye passport office (RPO) ka zikr.

### Pillar 4: Long-tail route sitemap, Phase 2 (~11 Jan)
- Phase 1 (21,792 routes) 28 Dec ko live hua.
- 11 Jan ko indexing health dekhkar baaki ~51K routes ka Phase 2.
- Route pages hi sabse zyada clicks laate hain, isliye ye **impressions ka sabse bada lever** hai.

### Pillar 5: Internal links
- Station page par "**Nearby places**" section: us station ke paas ke places pages aur blogs ke link.
- Har naya blog kam se kam 5 station pages, 3 places pages aur 2 purane blogs ko link kare.
- Homepage par "Latest guides" me naye blogs.

### Pillar 6: Share karna (Google ke bahar se traffic)
Har blog ka link roz yahan daalo:
- WhatsApp status aur groups.
- Instagram story.
- 1 Reddit comment/post (r/delhi): pehle kaam ki jaankari, link last me.
- Quora answer: "nearest metro to X" jaise sawaal.

### Pillar 7: Hindi (pilot)
- 15 Jan ko 1 Hindi blog.
- Hindi queries aa rahi hain, jaise "इंडिया गेट मेट्रो" aur "lotus temple ke pass kaun sa metro station hai".
- Chala toh Feb me Hindi pages par faisla.

---

## 3. Roz ka routine (kaun kya karega)

| Step | Kaun | Kaam |
|---|---|---|
| 1 | Claude | Us din ka topic research (jagahein, nearest station, doori, gate). **Sirf verified facts** |
| 2 | Claude | Blog + 3–5 places entries likhna, tests + build |
| 3 | Aap | `git add` → `commit` → `push` (Hostinger auto-deploy) |
| 4 | Aap | "live ho gaya" likhna |
| 5 | Claude | Live check + IndexNow |
| 6 | Aap | GSC me naye blog URL par **Request indexing** |
| 7 | Aap | Blog link WhatsApp/Instagram/Reddit/Quora par share |

**Har Somvaar:** `npm run gsc -- --days 7` se report, tracker bharna, milestone check.
**GSC login** har ~7 din me expire hota hai: 5 Jan, 12 Jan, 19 Jan, 26 Jan (`npm run gsc -- --login`).

### Har blog ka standard (checklist)
- [ ] Title me main keyword pehle: "Laptop Market in Delhi: Nehru Place, … Nearest Metro".
- [ ] Sabse upar **Quick answer** box: jagah → station, ek line me.
- [ ] Table: Jagah | Nearest metro | Line | Doori/paidal | Kis cheez ke liye famous | Band kab.
- [ ] Har jagah ka chhota section: kaise pahunche, kaunsa gate, tips.
- [ ] 3–5 route cards: New Delhi, Rajiv Chowk, Kashmere Gate, Noida Sector 18, Gurugram se.
- [ ] 6–8 FAQ, jisme 1 Hinglish.
- [ ] Links: station pages, places pages, 2 purane blogs.
- [ ] Koi bana hua fact nahi. Gate number, timing, band din sirf verified source se. Pakka na ho toh "check before you go".
- [ ] Dukano ya clubs ka naam sirf jab zaroori aur verified ho.
- [ ] `npm test` pass + build pass.

---

## 4. Blog calendar: 3–31 January (Delhi)

Event wale blogs event se 10–15 din pehle.

| Date | Blog topic | Main keyword | Jagahein → nearest metro (likhte waqt verify) | Naye places pages |
|---|---|---|---|---|
| **3 Jan (Sa)** | Laptop & computer markets in Delhi by metro | nehru place nearest metro, laptop market delhi | Nehru Place → Nehru Place; Lajpat Rai Market → Chandni Chowk/Lal Qila; Palika Bazaar → Rajiv Chowk; Bhagirath Palace → Chandni Chowk | Nehru Place Market, Palika Bazaar, Lajpat Rai Market |
| **4 Jan (Su)** | Mobile phone markets: Gaffar Market, Lajpat Rai Market, Karol Bagh | gaffar market nearest metro | Gaffar Market → Karol Bagh; Lajpat Rai → Chandni Chowk | Gaffar Market |
| **5 Jan (Mo)** | World Book Fair 2027 (16–24 Jan, Bharat Mandapam, Halls 2–6, 11 AM–8 PM) + Daryaganj Sunday book market | world book fair nearest metro | Bharat Mandapam → Supreme Court; Daryaganj book market (Mahila Haat) → Delhi Gate | Daryaganj Sunday Book Market |
| **6 Jan (Tu)** | Malls in South & Central Delhi by metro | select citywalk nearest metro, malls in delhi | Select Citywalk, DLF Avenue, MGF Metropolitan → Saket/Malviya Nagar; Pacific Jasola → Jasola Apollo; Ambience & DLF Promenade Vasant Kunj (metro door hai, saaf likhna) | Select Citywalk, DLF Avenue Saket, Pacific Mall Jasola |
| **7 Jan (We)** | Malls in West, North & East Delhi by metro | pacific mall nearest metro | Pacific Tagore Garden → Tagore Garden; Pacific NSP → Netaji Subhash Place; Moments Mall → Kirti Nagar; Vegas Mall → Dwarka; Pacific D21 → Dwarka Sector 21; Cross River Mall → Karkarduma | Pacific Mall Tagore Garden, Pacific NSP, Vegas Mall, Pacific D21 |
| **8 Jan (Th)** | Kite (patang) markets for Makar Sankranti & Lohri | lal kuan kite market metro | Lal Kuan → Chawri Bazar; Sadar Bazar → Pulbangash | Sadar Bazar, Lal Kuan Kite Market |
| **9 Jan (Fr)** | Chandni Chowk & Old Delhi food guide: kaunsa metro gate | paranthe wali gali nearest metro | Paranthe Wali Gali, Jalebi Wala → Chandni Chowk; Jama Masjid food street → Jama Masjid | Paranthe Wali Gali |
| **10 Jan (Sa)** | **Republic Day 2027 by metro:** parade, tickets (Aamantran portal, past pattern), band gates/stations ka past pattern, Beating Retreat (29 Jan) | delhi metro 26 january, republic day parade metro | Kartavya Path → Central Secretariat/Khan Market; Vijay Chowk → Central Secretariat | Kartavya Path, Vijay Chowk |
| **11 Jan (Su)** | Coaching hubs: Mukherjee Nagar, Old Rajinder Nagar, Laxmi Nagar, Kalu Sarai | mukherjee nagar nearest metro | Mukherjee Nagar → Guru Tegh Bahadur Nagar; Old Rajinder Nagar → Rajendra Place/Karol Bagh; Laxmi Nagar → Laxmi Nagar; Kalu Sarai → Hauz Khas | Mukherjee Nagar, Old Rajinder Nagar, Laxmi Nagar |
| **12 Jan (Mo)** | Wedding shopping by metro: lehenga, jewellery, sherwani | chandni chowk lehenga market metro | Kinari Bazar, Katra Neel, Dariba Kalan → Chandni Chowk; Karol Bagh; Lajpat Nagar; Shahpur Jat → Hauz Khas/Green Park | Kinari Bazar, Shahpur Jat |
| **13 Jan (Tu)** | Sasta kapda (cheap clothes) markets by metro | janpath market nearest metro | Janpath → Janpath; Tank Road → Karol Bagh/Rajendra Place; Gandhi Nagar → Shastri Park/Seelampur; Monastery Market → Kashmere Gate/Vidhan Sabha; Sarojini (purana blog link) | Janpath Market, Tank Road, Gandhi Nagar Market |
| **14 Jan (We)** | North Campus hangouts & Majnu ka Tilla (Tibetan food, cafés) | majnu ka tilla nearest metro | Majnu ka Tilla → Vidhan Sabha; Hudson Lane, Kamla Nagar → Guru Tegh Bahadur Nagar/Vishwavidyalaya | Majnu ka Tilla, Kamla Nagar Market, Hudson Lane |
| **15 Jan (Th)** | **Hindi:** दिल्ली मेट्रो से घूमने की 25 जगहें (nearest station के साथ) | दिल्ली घूमने की जगह मेट्रो | Sabhi bade places (pehle se data) | – |
| **16 Jan (Fr)** | Universities & colleges by metro: DU North/South, JNU, IIT, Jamia, IP University | du north campus metro station, jnu nearest metro | Vishwavidyalaya; Durgabai Deshmukh South Campus; JNU → Munirka (verify); IIT; Jamia Millia Islamia; IP University Dwarka (verify) | DU North Campus, DU South Campus, JNU, IIT Delhi, Jamia |
| **17 Jan (Sa)** | Hospitals in Delhi by metro (AIIMS ke alawa) | ram manohar lohia hospital nearest metro | RML → RK Ashram Marg/Patel Chowk; LNJP → Delhi Gate; Sir Ganga Ram → Rajendra Place; GTB Hospital → Dilshad Garden; Max Saket → Saket/Malviya Nagar; Apollo → Jasola Apollo; Lady Hardinge → RK Ashram Marg | RML, LNJP, Sir Ganga Ram, Apollo, Max Saket |
| **18 Jan (Su)** | Railway stations & ISBTs by metro | old delhi railway station metro | Old Delhi → Chandni Chowk; Sarai Rohilla → Shastri Nagar; Delhi Cantt → Delhi Cantt; Safdarjung Railway Station → Bhikaji Cama Place/Sarojini Nagar; Tilak Bridge → ITO/Mandi House; Kashmere Gate ISBT; Sarai Kale Khan ISBT | Old Delhi Station, Sarai Rohilla, Kashmere Gate ISBT |
| **19 Jan (Mo)** | Temples & gurudwaras by metro | bangla sahib nearest metro | Bangla Sahib → Patel Chowk/Rajiv Chowk; Sis Ganj → Chandni Chowk; Birla Mandir → RK Ashram Marg; Jhandewalan Mandir → Jhandewalan; Hanuman Mandir CP → Rajiv Chowk; ISKCON East of Kailash (verify); Jagannath Mandir → Hauz Khas | Bangla Sahib, Birla Mandir, ISKCON Delhi, Jhandewalan Mandir |
| **20 Jan (Tu)** | Museums by metro | science museum delhi nearest metro | National Science Centre → Supreme Court; Rail Museum (verify); PM Sangrahalaya → Lok Kalyan Marg; National War Memorial → Central Secretariat/Khan Market; NGMA; Kiran Nadar → Saket; Shankar's Dolls → ITO/Delhi Gate | Rail Museum, PM Sangrahalaya, National War Memorial, Science Centre |
| **21 Jan (We)** | Parks & picnic spots by metro | sunder nursery nearest metro | Sunder Nursery → JLN Stadium; Garden of Five Senses → Saket; Deer Park → Green Park/Hauz Khas; Buddha Jayanti Park → Dhaula Kuan; Sanjay Van (verify); Nehru Park | Sunder Nursery, Garden of Five Senses, Deer Park |
| **22 Jan (Th)** | Street food areas by metro | rajouri garden street food metro | Rajouri Garden; Lajpat Nagar; Kamla Nagar → Vishwavidyalaya; Amar Colony → Lajpat Nagar; Bengali Market → Mandi House; Moolchand → Moolchand | Bengali Market, Amar Colony |
| **23 Jan (Fr)** | Cafés, nightlife & clubs in Delhi by metro (+ last train) | hauz khas village nearest metro, clubs in delhi near metro | HKV → Green Park/Hauz Khas; CP → Rajiv Chowk/Barakhamba; Khan Market; Aerocity → Delhi Aerocity; GK M-Block → Greater Kailash; Rajouri Garden | Aerocity (Worldmark), GK M-Block Market |
| **24 Jan (Sa)** | Weekly & flea markets (Sunday/Tuesday bazaar) by metro. **+ Republic Day blog me DMRC advisory update** | sunday market delhi metro | Daryaganj (link); Chor Bazaar (verify jagah); Mangal/Shani bazaars (verify) | (verify ke baad) |
| **25 Jan (Su)** | **Auto Expo 2027 (4–9 Feb):** Bharat Mandapam + Yashobhoomi by metro | auto expo 2027 nearest metro | Bharat Mandapam → Supreme Court; Yashobhoomi → Yashobhoomi Dwarka Sector 25 (Airport line) | (pages pehle se) |
| **26 Jan (Mo)** | Passport office, courts & govt offices by metro | bhikaji cama place passport office metro | RPO → Bhikaji Cama Place; Delhi High Court → Supreme Court; Tis Hazari → Tis Hazari; Saket Court → Saket; Patiala House (verify); Chanakyapuri embassies (verify) | RPO Bhikaji Cama, Delhi High Court, Tis Hazari Court |
| **27 Jan (Tu)** | Old Delhi wholesale markets: kis market ke liye kaunsa gate | khari baoli nearest metro | Khari Baoli → Chandni Chowk/Lal Qila (verify); Chawri Bazar; Nai Sarak → Chawri Bazar; Bhagirath Palace → Chandni Chowk | Khari Baoli, Nai Sarak, Chawri Bazar Market |
| **28 Jan (We)** | **Amrit Udyan 2027** (Rashtrapati Bhavan gardens, aam taur par Feb me khulta hai; dates confirm) | amrit udyan nearest metro | Central Secretariat (shuttle, past pattern: verify) | Amrit Udyan |
| **29 Jan (Th)** | Furniture & home décor markets by metro | kirti nagar furniture market metro | Kirti Nagar → Kirti Nagar; Amar Colony → Lajpat Nagar; Panchkuian Road → RK Ashram Marg/Jhandewalan | Kirti Nagar Furniture Market, Panchkuian Road |
| **30 Jan (Fr)** | Office & business hubs of Delhi by metro (job interview / roz ka commute) | okhla phase 2 nearest metro, jasola metro | Nehru Place; Okhla (Okhla NSIC etc., verify); Jasola → Jasola Apollo; Netaji Subhash Place; Saket District Centre; Aerocity; CP | Okhla Industrial Area, Jasola District Centre |
| **31 Jan (Sa)** | Valentine's Day 2027: Delhi date spots by metro (2 hafte pehle) | valentine day places delhi metro | Lodhi Garden, Sunder Nursery, HKV, CP, Dilli Haat, India Gate (sab pehle se pages) | – |

**Sources (event dates):**
- World Book Fair 16–24 Jan 2027: NBT listing.
- Auto Expo 4–9 Feb 2027 (Bharat Mobility Global Expo): Commerce Ministry, reported by Autocar.
- Republic Day 26 Jan (Tue), Beating Retreat ~29 Jan: 2027 tickets abhi announce nahi hue.
- Amrit Udyan 2027 dates: abhi confirm karne hain.

---

## 5. Din ke hisaab se aur kaam (blogs ke alawa)

| Date | Kaam |
|---|---|
| 3 Jan | AdSense payments alerts check (screenshot, PAN/email blur) |
| 5 Jan | GSC re-login |
| 9 Jan | CTR test result (places titles) → station titles par lagana |
| 11 Jan | Phase 2 long-tail sitemap ka faisla |
| 12 Jan | GSC re-login; station pages par "Nearby places" section |
| 16 Jan | **Mid-month review:** kaunse blogs chal rahe hain, usi type ke aur |
| 19 Jan | GSC re-login |
| 24 Jan | Republic Day blog me DMRC/Delhi Police advisory update |
| 26 Jan | GSC re-login |
| 30 Jan | Hostinger trial khatam hone wala: hosting ka faisla (AdSense status dekh kar) |
| 31 Jan | **Month review** + Feb city (Gurugram/Noida) + Feb blog list |

---

## 6. Jo nahi karna hai
- Ek hi din me 5–10 blog daal dena: quality girti hai, aur Google ko roz naya content dikhna zyada achha hai.
- Copy-paste ya AI ka bina check kiya text, ya galat gate number/timing.
- Dusri ad network (AdSense review chal raha hai).
- Keyword stuffing ya title me "best/top/2027" ki bharmar.
