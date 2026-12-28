/* Portfolio content — data only, no presentation.
   Photography: Shoaib's own captures in public/photography/.
   Add a photo by dropping the file there and adding one PHOTOS entry;
   moods drive the gallery filters (Golden hour / Monochrome / Street / Flora). */

export const BASE = '/shoaib-portfolio';
export const EMAIL = 'shoaibullakhan15@gmail.com';
export const GH = 'https://github.com/shoaibkhan188626';
export const LI = 'https://www.linkedin.com/in/shoaib-ulla-khan-80302033a';

export const PROJECTS = [
  { id:'wallsync', no:'№ 01 — Current build', cat:'Mobile · Product', title:'Wall', em:'Sync', sub:'React Native wallpaper app + backend · Personal product',
    desc:'A wallpaper experience built end-to-end — a polished React Native app backed by its own API service, with curated discovery, favourites and scheduled rotation. My playground for craft: performance, detail, and shipping properly.',
    tags:['React Native','Cloudflare Workers','Kotlin','REST APIs'], cls:'v-wallsync', glyph:'W', phone:true, link:GH+'/WallSync',
    cs:{ problem:'Wallpaper apps are either ad-riddled galleries of stolen images or beautiful shells with no engineering underneath. I wanted a product that treats curation, licensing and performance as first-class citizens.',
      build:'A React Native Android app with masonry discovery, photographer profiles, favourites, collections, a customisation studio and scheduled rotation — backed by my own Cloudflare Workers API aggregating seven licence-clean image providers.',
      arch:'The backend normalises every provider behind one adapter factory, fails closed on licensing, gates quality (portrait, minimum resolution, blocked keywords), extracts real dominant colours, and caches with honest partial-result semantics under a hard deadline. The app keeps favourites, history and an offline vault locally, rotating wallpapers via WorkManager.',
      decisions:'No Redux — Context for client state, disciplined local state for UI. Curated quality gate over "restriction-free" volume. Every change lands behind automated regression tests and licence validation; nothing merges red.',
      results:'550+ automated tests green across app and backend. Seven providers, sub-second cached feeds, and a product I use on my own phone every day.' } },
  { id:'simplechime', no:'№ 02', cat:'Healthcare', title:'Simple', em:'Chime', sub:'Falkondata · Healthcare CRM & appointment platform',
    desc:'Full-stack work on a healthcare CRM and appointment platform — where reliability isn\'t a feature, it\'s the product. Built and refined the interfaces and APIs clinics rely on daily.',
    tags:['React','Node.js','MongoDB','REST APIs'], cls:'v-health', glyph:'S',
    shots:['/apps/simplechime.webp','/apps/simplechime2.webp'], shotAlt:'SimpleChime patient messaging on simplechime.com',
    stats:'Live product · US healthcare practices · Utah, USA',
    site:'https://www.simplechime.com/',
    cs:{ problem:'Clinics run on appointments, reminders and records that cannot silently fail. A missed slot is a patient turned away.',
      build:'Full-stack features across React interfaces and Node.js APIs for a healthcare CRM and appointment platform at Falkon Data Solutions, plus Playwright QA automation to guard the flows that matter.',
      arch:'REST APIs over MongoDB with careful validation at the edges; interfaces designed for front-desk speed — few clicks, clear states, no ambiguity about what is booked.',
      decisions:'Reliability over novelty: predictable data flow, tested critical paths, and honest error states instead of silent failures.',
      results:'Production healthcare software shipped in a domain where uptime and accuracy are non-negotiable. My scope was full-stack features and QA automation within an existing product team — not the whole platform — and it seeded my own healthcare ecosystem work.' } },
  { id:'shahen', no:'№ 03', cat:'Mobility', title:'Shahen', em:'apps', sub:'Intware Technology · Rider + Captain/driver apps',
    desc:'Two-sided mobility, built for both ends of the trip: the Shahen user app and the Captain driver app in React Native, powered by Node.js services handling real daily demand.',
    tags:['React Native','Redux','Node.js','Express.js','JWT / OAuth'], cls:'v-mobility', glyph:'S',
    shots:['/apps/shahen-user.webp','/apps/shahen-captain.webp'], shotAlt:'Shahen user and Captain apps on Google Play',
    stats:'Live on Google Play · Rider + Captain apps · Saudi Arabia',
    play:'https://play.google.com/store/apps/details?id=com.shahen',
    cs:{ problem:'A ride platform lives or dies on both sides of the trip — riders need certainty, drivers need clarity, and the backend needs to keep up with real daily demand.',
      build:'React Native rider and Captain/driver apps plus the MERN services behind them, across two years at Intware Technology.',
      arch:'Redux for predictable cross-screen state, JWT/OAuth-secured APIs, Node.js/Express services with MongoDB, geo-fencing and live tracking for both sides of the trip.',
      decisions:'Optimise the hot paths first, measure before and after, and never let a pretty screen hide a slow request.',
      results:'Live on Google Play in Saudi Arabia — the Shahen rider app and the Shahen Captain driver app, both still maintained and updated. My scope: the rider and Captain apps and the MERN services behind them.' } },
  { id:'evershop', no:'№ 04', cat:'E-commerce', title:'Ever', em:'Shop', sub:'Tekisky Pvt. Ltd. · E-commerce storefront',
    desc:'Where it began — a complete e-commerce front end, obsessing over the details shoppers feel: speed, clarity, and a checkout flow that never gets in the way.',
    tags:['React','JavaScript','Tailwind CSS','Bootstrap'], cls:'v-shop', glyph:'E', shots:['/apps/evershop.svg'], shotAlt:'evershop project thumbnail',
    cs:{ problem:'Shoppers abandon slow, confusing storefronts in seconds. The front end is the business.',
      build:'A complete e-commerce front end at Tekisky — catalogue, product and checkout experiences in React.',
      arch:'Component-driven React with Tailwind CSS and Bootstrap, tuned for fast first paint and clear hierarchy.',
      decisions:'Every pixel earns its place: speed, clarity, and a checkout that never gets in the way.',
      results:'The foundation of four years of front-end craft — and proof that great interfaces are equal parts engineering and empathy.' } },
  { id:'hitradio', no:'№ 05', cat:'Media · Streaming', title:'Hit', em:'Radio', sub:'Live streaming platform + CMS',
    desc:'A live radio streaming experience with a content management system behind it — letting a station publish, schedule and broadcast without touching code.',
    tags:['React','Node.js','MongoDB','REST APIs'], cls:'v-radio', glyph:'H',
    shots:['/apps/hitradio.webp','/apps/hitradio2.webp'], shotAlt:'HIT RADIO app on Google Play',
    stats:'Google Play · 100K+ downloads (store total) · Morocco',
    play:'https://play.google.com/store/apps/details?id=ma.player.hitradio',
    cs:{ problem:'A radio station should publish and broadcast on its own schedule — not wait on a developer for every change.',
      build:'A live streaming front end with a CMS behind it for publishing, scheduling and broadcast management.',
      arch:'React client over Node.js/MongoDB REST APIs, with content modelled so non-technical staff can run the station.',
      decisions:'Design the CMS for the people who use it daily, not for the people who built it.',
      results:'Live on Google Play as HIT RADIO — OFFICIEL with 100K+ downloads (store total). A station that publishes, schedules and broadcasts without touching code.' } },
  { id:'aurelia', no:'№ 06', cat:'Mobile · Music', title:'Aure', em:'lia', sub:'Kat Music · React Native Bauhaus music player · Personal product',
    desc:'A Bauhaus-inspired Android music player with a signature ring interface, native modules, offline library and complex playback state.',
    tags:['React Native','Kotlin','Native Modules','Offline-first'], cls:'v-radio', glyph:'A', shots:['/apps/aurelia.svg'], shotAlt:'aurelia project thumbnail', link:GH+'/kat-music',
    cs:{ problem:'Music players are either cluttered or soulless.', build:'React Native player with native Android integration and a Bauhaus ring signature.', arch:'Native modules, offline-first library, disciplined queue/state management.', decisions:'Craft and performance over feature bloat.', results:'Shipped APK builds (v15.8.x) with hundreds of automated tests.' } },
  { id:'katbridge', no:'№ 07', cat:'Cross-platform · AI', title:'Kat', em:'Bridge', sub:'PC + Android + desktop GUI · Personal product',
    desc:'Cross-platform bridge connecting PC, Android phone and a Tauri desktop GUI over Tailscale, with HMAC-signed commands and AI integration.',
    tags:['Tauri','Android','Tailscale','HMAC','AI Agents'], cls:'v-mobility', glyph:'K', shots:['/apps/katbridge.svg'], shotAlt:'katbridge project thumbnail',
    cs:{ problem:'My devices could not act as one system.', build:'PC service, Android app and desktop GUI with secure pairing.', arch:'HMAC request signing, metadata-only ops log, Tailscale-only transport.', decisions:'Least privilege; no permanent admin.', results:'Paired Android + PC service with watchdog and signed command path.' } },
  { id:'ecommerce-backend', no:'№ 08', cat:'Backend · Commerce', title:'E-Commerce', em:'Backend', sub:'White-label multi-vendor microservices · Personal product',
    desc:'Sellable multi-vendor, multi-tenant e-commerce backend — eight services, GST invoicing, coupons, shipping and returns/RMA design.',
    tags:['Node.js','Microservices','MongoDB','Redis','Docker','RabbitMQ'], cls:'v-shop', glyph:'E', shots:['/apps/ecommerce-backend.svg'], shotAlt:'ecommerce-backend project thumbnail', link:GH+'/ecome_microservice_BE',
    cs:{ problem:'Multi-vendor commerce breaks on unhappy paths first.', build:'Eight-service backend with 89 API routes.', arch:'Event-driven services, Docker, CI checks.', decisions:'Design cancellations, returns and refunds before the happy path.', results:'208 automated tests and 8/8 Docker builds green.' } },
  { id:'islandsfly', no:'№ 09', cat:'Travel · Web', title:'Islands', em:'Fly', sub:'Maldives travel booking prototype',
    desc:'Travel booking prototype for the Maldives — hotel booking admin, customer booking flows, itinerary and transport management.',
    tags:['React','Vite','Tailwind CSS','Framer Motion'], cls:'v-health', glyph:'I', shots:['/apps/islandsfly.svg'], shotAlt:'islandsfly project thumbnail', site:'https://islands-fly.vercel.app',
    cs:{ problem:'Island travel booking is fragmented across stays and transfers.', build:'Booking flows plus admin for hotels, itineraries and transport.', arch:'React + Vite front end with motion-led UX.', decisions:'Prototype honestly labelled; flow clarity first.', results:'Live prototype on Vercel.' } },
];

export const METRICS = [
  { v:4, suffix:' yrs', label:'Production experience — healthcare, mobility, media, commerce' },
  { v:100, suffix:'K+', label:'Google Play downloads — Hit Radio (store total)' },
  { v:550, suffix:'+', label:'Automated tests green across the WallSync app and backend' },
  { v:7, label:'Licence-clean image providers behind one WallSync API' },
  { v:5, label:'Production products shipped — CRM, rider, driver, radio, storefront' },
  { v:42, label:'Photographs in the gallery below — every frame my own capture' },
];

export const REPOS = [
  { name:'wallsync_backend', desc:'The API service behind WallSync — providers, curation and scheduled rotation.', lang:'JavaScript', when:'15 Dec 2026' },
  { name:'WallSync', desc:'React Native wallpaper app — masonry discovery, favourites, photographer profiles.', lang:'JavaScript', when:'15 Dec 2026' },
  { name:'appt_sys', desc:'Appointment-system build, drawing on the healthcare platform work.', lang:'', when:'12 Nov 2026' },
  { name:'islandsFly', desc:'IslandsFly — a Maldives travel project.', lang:'HTML', when:'1 Jul 2026' },
  { name:'ecome_microservice_BE', desc:'White-label multi-vendor e-commerce backend, split into microservices.', lang:'JavaScript', when:'20 Feb 2026' },
  { name:'ecom-backend', desc:'E-commerce backend services — catalogue, orders and APIs.', lang:'JavaScript', when:'22 Jan 2026' },
];

export const SECTIONS = [['top','Top'],['work','Work'],['experience','Experience'],['github','Proof'],['craft','Craft'],['photography','Photography'],['contact','Contact']];

/* Photography — Shoaib's own captures.
   Drop his photos into public/photography/ and add one entry per photo:
     { src:'photography/01.jpg', title:'...', caption:'...', meta:'Shot on ...' }
   src is relative to BASE; title/caption/meta are optional. The gallery and
   lightbox render automatically once entries exist. Until then the section
   shows an honest "frames being selected" placeholder — never stock. */
export const PHOTOS = [
  { src:'photography/01.jpg', w:1086, h:1448, title:'River at First Light', caption:'Dawn breaking over the river, birds crossing a sky still deciding its colours.', meta:'Golden hour · Riverbank' , moods:['Golden hour'] },
  { src:'photography/02.jpg', w:1086, h:1448, title:'Green Hills, Open Sky', caption:'Clouds drifting over green hills — the kind of light that makes you stop walking.', meta:'Golden hour · Hills' , moods:['Golden hour'] },
  { src:'photography/03.jpg', w:1448, h:1086, title:'The Bridge at Dusk', caption:'A long bridge silhouetted against a burning sunset, mirrored in still water.', meta:'Sunset · River' , moods:['Golden hour'] },
  { src:'photography/04.jpg', w:1086, h:1448, title:'Chimney & a Passing Bird', caption:'An orange evening sky, a lone chimney, and one bird crossing the frame.', meta:'Sunset · Silhouette' , moods:['Golden hour'] },
  { src:'photography/05.jpg', w:1122, h:1402, title:'Mist & Yellow Blooms', caption:'Yellow flowers glowing through cold mist in a quiet forest.', meta:'Mist · Forest' , moods:['Flora'] },
  { src:'photography/06.jpg', w:1086, h:1448, title:'Red Blooms in the Fog', caption:'Red flowers holding their colour against a wall of fog and green.', meta:'Mist · Forest' , moods:['Flora'] },
  { src:'photography/07.jpg', w:1019, h:1544, title:'Rain, a Bicycle, Two Boys', caption:'Monsoon street life in black and white — childhood, unbothered by the rain.', meta:'Monochrome · Street' , moods:['Monochrome','Street'] },
  { src:'photography/08.jpg', w:1086, h:1448, title:'Broken, Still Golden', caption:'A storm-split tree catching the last gold of the day.', meta:'Golden hour · Detail' , moods:['Golden hour'] },
  { src:'photography/09.jpg', w:1600, h:1198, title:'Bougainvillea', caption:'Magenta bougainvillea against deep green and a clear sky.', meta:'Daylight · Flora' , moods:['Flora'] },
  { src:'photography/10.jpg', w:1448, h:1086, title:'Canopy', caption:'Looking up through a tree canopy, leaves lit from behind.', meta:'Daylight · Canopy' , moods:['Flora'] },
  { src:'photography/11.jpg', w:1448, h:1086, title:'Treetops in Golden Cloud', caption:'Evening light catching the treetops beneath a sky full of golden clouds.', meta:'Golden hour · Sky' , moods:['Golden hour'] },
  { src:'photography/12.jpg', w:1448, h:1086, title:'Bare Branches, Blue Sky', caption:'A leafless tree drawn in fine lines against an unbroken blue sky.', meta:'Daylight · Minimal' , moods:['Flora'] },
  { src:'photography/13.jpg', w:1448, h:1086, title:'Bougainvillea & the Cracked Wall', caption:'Magenta blooms and long shadows against a sun-warmed, cracked wall.', meta:'Golden hour · Flora' , moods:['Golden hour','Flora'] },
  { src:'photography/14.jpg', w:1448, h:1086, title:'Up the Trunk', caption:'Looking straight up a tree trunk into a canopy scattered with sky.', meta:'Daylight · Canopy' , moods:['Flora'] },
  { src:'photography/15.jpg', w:1448, h:1086, title:'Gulmohar in Bloom', caption:'Orange gulmohar flowers blazing against a clear blue sky.', meta:'Daylight · Flora' , moods:['Flora'] },
  { src:'photography/16.jpg', w:1448, h:1086, title:'Green Buds & Bokeh', caption:'Fresh green buds in soft focus, the forest dissolving into bokeh behind.', meta:'Daylight · Detail' , moods:['Flora'] },
  { src:'photography/17.jpg', w:1448, h:1086, title:'The Valley River', caption:'A turquoise river winding through a Himalayan valley village.', meta:'Landscape · Mountains' , moods:[] },
  { src:'photography/18.jpg', w:1086, h:1448, title:'White Blossom, Deep Blue', caption:'A single stem of white blossom reaching into a deep blue evening sky.', meta:'Dusk · Flora' , moods:['Golden hour','Flora'] },
  { src:'photography/19.jpg', w:1448, h:1086, title:'Blossom & a Passing Flock', caption:'White blossom in the foreground, a flock of birds crossing the evening sky.', meta:'Dusk · Birds' , moods:['Golden hour','Flora'] },
  { src:'photography/20.jpg', w:1086, h:1448, title:'White Oleander in the Dark', caption:'White oleander blooms and buds emerging from near-black shadow.', meta:'Low light · Flora' , moods:['Flora'] },
  { src:'photography/21.jpg', w:1184, h:864, title:'Through the Arch', caption:'Charminar framed through its own arch — stone, shadow and symmetry in black and white.', meta:'Monochrome · Architecture' , moods:['Monochrome','Street'] },
  { src:'photography/22.jpg', w:893, h:1600, title:'Golden Eyes', caption:'A cat resting its chin on warm stone, golden eyes holding the camera.', meta:'Portrait · Cat' , moods:['Street'] },
  { src:'photography/23.jpg', w:224, h:512, title:'Cat in the Ferns', caption:'Perched on a branch deep in green ferns, caught mid-yawn.', meta:'Daylight · Cat' , moods:[] },
  { src:'photography/24.jpg', w:899, h:1600, title:'Charminar & the Crowd', caption:'The old city moving beneath Charminar, rendered in monochrome.', meta:'Monochrome · Street' , moods:['Monochrome','Street'] },
  { src:'photography/25.jpg', w:1599, h:1600, title:'Sleeping in the Light', caption:'A cat asleep by the window, whiskers lit by a blade of sunlight.', meta:'Monochrome · Cat' , moods:['Monochrome'] },
  { src:'photography/26.jpg', w:1200, h:1600, title:'Palm Against the Blue', caption:'A lone coconut palm reaching into an unbroken blue sky.', meta:'Daylight · Minimal' , moods:['Flora'] },
  { src:'photography/27.jpg', w:1600, h:1200, title:'Platform Rush', caption:'A crowded railway platform in black and white — journeys beginning, ending, waiting.', meta:'Monochrome · Street' , moods:['Monochrome','Street'] },
  { src:'photography/28.jpg', w:1200, h:1600, title:'That Smile', caption:'A boy folded into himself, grinning straight into the lens.', meta:'Monochrome · Portrait' , moods:['Monochrome','Street'] },
  { src:'photography/29.jpg', w:1600, h:1200, title:'Bus Stand, Midday', caption:'Travellers crossing the bus stand under hard midday light and long shadows.', meta:'Monochrome · Street' , moods:['Monochrome','Street'] },
  { src:'photography/30.jpg', w:1200, h:1600, title:'Half Asleep', caption:'A tabby resting its chin on stone, one eye barely open for the camera.', meta:'Portrait · Cat' , moods:['Street'] },
  { src:'photography/31.jpg', w:1600, h:1600, title:'Evening Over the Ground', caption:'Golden clouds streaking over an empty ground as the day lets go.', meta:'Sunset · Sky' , moods:['Golden hour'] },
  { src:'photography/32.jpg', w:900, h:1600, title:'Sunlit Slumber', caption:'A cat asleep on the windowsill, sunlight striping its fur.', meta:'Daylight · Cat' , moods:[] },
  { src:'photography/33.jpg', w:1600, h:900, title:'Stone Steps, Small Feast', caption:'A street cat eating on worn stone steps, the city passing above.', meta:'Monochrome · Cat' , moods:['Monochrome','Street'] },
  { src:'photography/34.jpg', w:1600, h:900, title:'Guarding the Steps', caption:'Standing over its meal on the steps, tail curled, entirely unbothered.', meta:'Monochrome · Cat' , moods:['Monochrome','Street'] },
  { src:'photography/35.jpg', w:900, h:1600, title:'Charminar, Once More', caption:'The crowd flowing toward Charminar under a bright, cloud-scattered sky.', meta:'Monochrome · Street' , moods:['Monochrome','Street'] },
  { src:'photography/36.jpg', w:1600, h:900, title:'The Market Below', caption:'The old city from above — a river of people pouring through the great arch and its bazaars.', meta:'Monochrome · Aerial' , moods:['Monochrome','Street'] },
  { src:'photography/37.jpg', w:1600, h:900, title:'Domes Over the Bazaar', caption:'Onion domes and old facades watching over a market street that never sits still.', meta:'Monochrome · Architecture' , moods:['Monochrome','Street'] },
  { src:'photography/38.jpg', w:1200, h:1600, title:'The Red Wall Road', caption:'A wet road between a red wall and still water, vanishing into fog.', meta:'Fog · Minimal' , moods:['Street'] },
  { src:'photography/39.jpg', w:1289, h:1600, title:'Her Doll, the Dark', caption:'A little girl looking up from the shadows, her doll held tight over one shoulder.', meta:'Monochrome · Portrait' , moods:['Monochrome','Street'] },
  { src:'photography/40.jpg', w:1600, h:1600, title:'Green Behind the Fence', caption:'Trees glowing green behind a wire fence under a hard blue sky.', meta:'Daylight · Detail' , moods:['Flora'] },
  { src:'photography/41.jpg', w:1600, h:1600, title:'Moon Through Branches', caption:'The moon burning through thin cloud, framed by night branches.', meta:'Night · Sky' , moods:[] },
  { src:'photography/42.jpg', w:1200, h:1600, title:'Minaret in Grey', caption:'A white minaret with a golden crown standing quiet against a grey sky.', meta:'Overcast · Architecture' , moods:['Street'] },
];

