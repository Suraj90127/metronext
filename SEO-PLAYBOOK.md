# MyDelhi Metro – SEO & Growth Playbook

Roz ka kaam: **15–30 minute**. Claude ke saath karne ke liye har kaam ke saath ek tayyar prompt diya hai.
Claude ko bolo: *"SEO-PLAYBOOK.md padho aur aaj ka kaam karo"*.

---

## 0. Ek nazar me goal

| Kahan | Kaise upar aate hain |
|---|---|
| **Google** | Sahi jawab title/description me (CTR), naya content, pages jaldi index, doosri sites se links |
| **ChatGPT / Copilot** | Ye **Bing** ka index use karte hain → Bing Webmaster + IndexNow + saaf facts |
| **Perplexity / Gemini / Claude** | Google/Bing index + Reddit/Quora jaise forums par aapki site ka zikr + `/llms.txt` |
| **Google Discover / News** | Taaza, tareekh wale articles (event, naye station, fare change) |

**Kabhi mat karna:** keyword bharna, copy content, backlinks khareedna, nakli reviews, khud ko DMRC batana, ek hi link har jagah spam karna.

---

## 1. ROZ (Daily) – 15–30 min

- [ ] **1. Search Console (2 min)** – Claude ko bolo: **"npm run gsc chalao aur aaj ka haal batao"** (data apne aap aata hai, export ki zarurat nahi). Ya khud: Performance → 24 hours.
  Koi laal error (Pages → "Server error", "Not found") badha ho to Claude ko batao.
  Login 7 din me expire ho ("invalid_grant" error) to: `npm run gsc -- --login` (30 sec).
- [ ] **2. Content (10–15 min)** – Calendar (section 4) ke hisab se:
  - **Somvaar & Guruvaar:** naya article.
  - **Baaki din:** ek purana article update (naya FAQ, taaza tareekh, naya route card).
- [ ] **3. Deploy** (agar code badla) – section 6.
- [ ] **4. Index karwao** – naye/badle URL:
  - Search Console → URL Inspection → **Request indexing** (din me max ~10)
  - Server: `npm run indexnow /blogs/naya-slug`
- [ ] **5. Ek bahar ka kaam (5 min)** – inme se **ek**:
  - Quora / Reddit (r/delhi, r/india, r/gurgaon, r/noida) par kisi "X se Y metro kaise jaun" sawal ka **sach me kaam ka jawab** + apne route page ka link.
  - Instagram Reel / YouTube Short (15–30 sec): "Rajiv Chowk par line kaise badlein", "Airport metro kaise jaayein" – bio me site link.
  - X (Twitter) par DMRC update par chhota helpful post + link.
- [ ] **6. AdSense** – Sites page par status ek nazar (Getting ready → Ready?). Ready ho to: Ads → By site → **Auto ads ON**.

**Claude prompt (naya article):**
> SEO-PLAYBOOK.md ka content calendar dekho. Aaj ka article likho src/lib/blog/posts.js ke format me (FAQ ke saath, route cards ke saath, facts sirf data ya bharosemand source se). Build + test chalao, phone par screenshot check karo.

**Claude prompt (purana article update):**
> `npm run gsc` chala kar jis blog ki impressions sabse zyada aur CTR sabse kam hai, uska title/description aur content behtar karo. `updated` tareekh aaj ki karo.

---

## 2. HAR HAFTE (Somvaar) – 30 min

- [ ] **Search Console analysis** – data `npm run gsc` se apne aap aata hai (`gsc/api/<date>/` me CSV). Sirf **Pages (indexing) report** ka export haath se `gsc/` me daalna hai (API me nahi milta).
  **Claude prompt:**
  > `npm run gsc` chalao aur gsc/api ke pichhle hafte ke data se compare karo. (1) jin pages ki impressions zyada par CTR < 1% hai unke title/description theek karo, (2) jo queries position 8–20 par hain unke liye content badhao ya naya article suggest karo, (3) 404 / not-indexed URLs theek karo.
- [ ] **Bing Webmaster** – Search Performance + URL Inspection (ek-do pages). Koi error?
- [ ] **PageSpeed** – pagespeed.web.dev par home (mobile). 90 se neeche gaya to Claude ko report do.
- [ ] **Agle hafte ke 2 article topic** tay karo (section 4 se).
- [ ] **Backup** – aaPanel → Cron → backup chal raha hai?

---

## 3. HAR MAHINE (1 tarikh) – 1 ghanta

- [ ] **DMRC news check** – naya station / naya section / fare change / station rename?
  **Claude prompt:**
  > Pichhle mahine Delhi Metro me kya badla (naye station, section, fare, renamed stations) web par dekho. Agar kuch naya hai to src/lib/metro data + blog update karo, tests chalao.
- [ ] **Aage ka content plan** – agle mahine ke event (section 4) ke article 10–15 din pehle likho.
- [ ] **Saal badle to** – titles me "2026" → naya saal (fare chart, timings, map, stations list).
- [ ] **Backlinks** – Search Console → Links → kaun si sites link kar rahi hain. Naye directories/forums par profile: Quora Space, Reddit, Medium/LinkedIn par 1 article (site link ke saath).
- [ ] **AI check** – ChatGPT, Perplexity, Gemini me poochho: "Delhi metro route finder website", "Rajiv Chowk to Hauz Khas metro route". Aapki site aayi? Screenshot save karo.

---

## 4. Content calendar (event se 10–15 din pehle publish)

| Kab publish | Topic | Main keyword |
|---|---|---|
| ✅ Live | New Year's Eve 31 Dec metro guide | delhi metro timing new year |
| ✅ Live (31 Dec) | New Year party & club areas: Gurugram, Delhi, Noida, nearest metro | cyber hub nearest metro station |
| ✅ 31 Dec | ↑ NYE article update (2026 notice nahi mila; 2023/2024 pattern + aaj raat ka plan + FAQ) | – |
| ✅ Live (21 Dec) | AIIMS / Safdarjung hospital metro station | aiims metro station |
| ✅ Live (22 Dec) | Sarojini Nagar, Lajpat Nagar, INA market by metro | sarojini nagar metro station |
| ✅ Live (23 Dec) | Hazrat Nizamuddin station se metro | nizamuddin railway station metro |
| 5 Jan | World Book Fair, Bharat Mandapam – nearest metro (tareekh NBT site se confirm) | book fair pragati maidan metro |
| 8 Jan | DU North/South campus, IIT Delhi, JNU by metro | du north campus metro station |
| **12 Jan** | Republic Day 26 Jan – metro timing, band stations, parade | delhi metro 26 january |
| 15 Jan | Delhi Metro kaise use kare – Hindi guide | delhi metro kaise use kare |
| Feb | CBSE / exam centre ke paas metro, Valentine spots | – |
| Mar | Holi par metro timing (har saal Holi ko dopahar tak band rehti hai – DMRC notice dekho) | delhi metro holi timing |
| Har mahine | 2 "X to Y" route article jinki GSC me impressions zyada hain (jaise Burari ↔ Anand Vihar) | x to y metro route |

**Evergreen ideas (jab calendar khaali ho):** Select Citywalk/DLF Mall, Anand Vihar ISBT, Sarai Kale Khan, JLN Stadium, Yashobhoomi, Pragati Maidan, RML hospital, Gurugram offices (Cyber City), Noida offices (Sector 62), metro me cycle/pet/luggage rules, lost & found kaise, women coach rules.

---

## 5. AI search (ChatGPT, Perplexity, Gemini) ke liye khaas

- Har article ke shuru me **1–2 line ka seedha jawab** (AI wahi uthata hai).
- FAQ har page par (pehle se hai) – sawal waise likho jaise log poochte hain, Hinglish bhi.
- Tareekh aur source likho ("Updated 21 Dec 2026", "DMRC advisory ke mutabik").
- `/llms.txt` apne aap update hota hai – naye article ke baad check karo ki usme aaya.
- **Bing zaroori** – har naye URL ke baad `npm run indexnow /url`.
- Reddit/Quora par asli jawab – AI tools in forums ko bahut padhte hain.

---

## 6. Deploy (aaPanel) – pakka tareeka

1. aaPanel → Website → Node project → `metronext` → **Stop**
2. Terminal:
   ```bash
   export PATH=/www/server/nodejs/v20.20.2/bin:$PATH
   cd /www/wwwroot/metronext && git pull && rm -rf .next && npm install && npm run build && chown -R www:www .
   ```
   Build poora hone tak ruko (`✓ Generating static pages (N/N)` dikhe), phir check karo:
   ```bash
   ls .next/BUILD_ID && echo "BUILD OK"
   ```
3. **BUILD OK** dikhe tabhi aaPanel → **Start**. (Pehle Start dabaya to "Could not find a production build" aata hai aur poori site 502 ho jaati hai.)
4. Naye URL: `npm run indexnow /blogs/naya-slug` (poori site badli ho to sirf `npm run indexnow`)
5. Claude ko bolo: *"live site check karo"*.

> `rm -rf .next` zaroori hai – bina iske purana build adhoora reh sakta hai aur naya page 404 deta hai.

---

## 7. Tracker (roz bharo)

| Tarikh | Clicks (24h) | Impressions (24h) | CTR | Avg position | Kya kiya |
|---|---|---|---|---|---|
| 17 Dec 2026 | 271 | 98.7K | 0.3% | 8 | Baseline |
| 18 Dec 2026 | 331 | 118K | 0.3% | 8 | Route/station titles, AdSense code |
| 20 Dec 2026 (Sun) | 618 | 167K | 0.37% | 7.5 | NYE blog, sitemap dates, Request indexing |
| 21 Dec 2026 | 646 | 159K | 0.41% | 7.4 | AIIMS blog, station pages (fare table, nearby, FAQ), gsc script |
| 22 Dec 2026 | 768 | 174K | 0.44% | 7.3 | Sarojini/Lajpat/INA market blog, demo login hataya |
| 23 Dec 2026 | 928 | 195K | 0.48% | 7.2 | Hazrat Nizamuddin blog |
| 24 Dec 2026 | 1,048 | 219K | 0.48% | 7.1 | Noida Aqua Line fares (NMRC), 36 places pages + /places, place search in route finder |
| 25 Dec 2026 | 1,097 | 228K | 0.48% | 7.1 | (off) |
| 26 Dec 2026 | 1,131 | 230K | 0.49% | 7.1 | (off) |
| 27 Dec 2026 | 1,148 | 226K | 0.51% | 7.1 | (off) |
| 28 Dec 2026 | 1,225 | 230K | 0.53% | 7.1 | Station titles me time + fare + nearest place; /sitemap-routes.xml (21,792 long-tail routes, Phase 1); indexing check: 316/354 indexed; route pages me alias spelling (Sikandarpur); station pages se sabhi 274 routes ke links (competitor delhimetrorail.info jaisa) |
| 29 Dec 2026 | 1,298 | 247K | 0.53% | 7.0 | Route page: quick facts + planner upar (mobile); GSC re-login; 11 requested URLs indexed; long-tail sample 8/30 indexed |
| 30 Dec 2026 | 1,730 | 310K | 0.56% | 7.0 | **Record** (+33%); NYE blog 24–30 Dec: 102 clicks, pos 4.9. aaPanel VPS down (502) → site Hostinger managed Node hosting par (1-month trial); full live check OK |
| 31 Dec 2026 | 2,463 | 417K | 0.59% | 6.8 | **Record** (7 din: 10,092 clicks). NYE blog 25–31 Dec: 179 clicks, pos 5.1; party blog late (29 impr). NYE blog update (31 Dec) + evening advisory (CP 7 PM, Gurugram 4 PM–2 AM, Noida 2 PM); New Year notice on all route/station pages (auto-hides 2 Jan 00:00 IST); party blog indexed; GSC live test OK (URL available to Google); Hostinger auto-deploy on git push; Cloud billing closed; AdSense profile fixed (name/PAN) |
| 2 Jan 2027 | | | | | New Year notice + home banner hataya; CTR titles: places pages me nearest station in title (Humayun Tomb, Lotus Temple, Lodhi Garden, India Gate, Red Fort, Akshardham...), AIIMS/Safdarjung + Sarojini market blog titles. ~9 Jan ko CTR compare karo |
| | | | | | |

**Lakshya (target):** CTR 0.3% → 2% (2–4 hafte me), clicks 331 → 1,500+/din (2–3 mahine me).
