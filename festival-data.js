// Festival editions and line-ups that ship with the app. The daily import adds and updates
// editions in Firestore (festivalLineups); those are merged on top of this list in app.js.
import { confusedEditions } from './confused-editions.mjs';
import { rebirthSets } from './timetable-photos.js';

export const bundledLineups = [
{
  "festival": "Bouncehuis",
  "date": "2027-01-09",
  "dateEnd": "2027-01-10",
  "location": "Het EventHuis – De Club, Erp",
  "hours": "19:00–02:30",
  "imageUrl": "https://heteventhuis.nl/wp-content/uploads/2026/07/website1080-1080.jpeg",
  "officialCatalog": true,
  "catalogKey": "bouncehuis20270109",
  "lineupEditionYear": 2027,
  "host": "MC Silviolence",
  "lineupSource": "https://www.instagram.com/bouncehuis.event/",
  "lineup": [
    {"artist":"Samynator","stage":"","day":"Saturday","start":"","end":""},
    {"artist":"TMO","stage":"","day":"Saturday","start":"","end":""},
    {"artist":"Bössels","stage":"","day":"Saturday","start":"","end":""},
    {"artist":"Maistrø","stage":"","day":"Saturday","start":"","end":""},
    {"artist":"MT vs Invicious","stage":"","day":"Saturday","start":"","end":""},
    {"artist":"Eclypse vs Roekeloos","stage":"","day":"Saturday","start":"","end":""},
    {"artist":"Slivovice vs Jellix","stage":"","day":"Saturday","start":"","end":""},
    {"artist":"D-Stroy vs Sickdog","stage":"","day":"Saturday","start":"","end":""},
    {"artist":"Korrupt vs Mutant","stage":"","day":"Saturday","start":"","end":""}
  ]
},
...confusedEditions,
{
  "festival": "Reminder – Cathedral of Classics",
  "date": "2027-03-13",
  "dateEnd": "2027-03-13",
  "location": "Hemkade 48, Zaandam",
  "hours": "13:00–00:00",
  "imageUrl": "https://reminderhardstyleclassics.com/wp-content/uploads/2026/10/reminder-cathedral-of-classics-2027-social-preview.jpg",
  "host": "Da Syndrome (Mainstage) · MC Renegade (Area 2)",
  "officialCatalog": true,
  "catalogKey": "remindercathedral20270313",
  "lineupEditionYear": 2027,
  "lineupSource": "https://reminderhardstyleclassics.com/event-cathedral-of-classics/",
  "lineup": [
    {"artist":"A-Lusion","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Abyss & Judge: The Final Chapter","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Adaro vs Crypsis","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Equal Mindz","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Jason Payne: Millenium Goldschool","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Josh & Wesz","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Max Enforcer: The Golden Era","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Tatanka vs Zatox: Wild Motherfuckers","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"The One","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"The Pitcher","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Zany: The Sound of Fusion","stage":"Mainstage","day":"Saturday","start":"","end":""},
    {"artist":"Alpha Twins","stage":"Area 2","day":"Saturday","start":"","end":""},
    {"artist":"Deepack","stage":"Area 2","day":"Saturday","start":"","end":""},
    {"artist":"DJ Luna","stage":"Area 2","day":"Saturday","start":"","end":""},
    {"artist":"DJ Mani","stage":"Area 2","day":"Saturday","start":"","end":""},
    {"artist":"DJ Thera & Geck-O: 180","stage":"Area 2","day":"Saturday","start":"","end":""},
    {"artist":"Dozer","stage":"Area 2","day":"Saturday","start":"","end":""},
    {"artist":"Krusaders","stage":"Area 2","day":"Saturday","start":"","end":""},
    {"artist":"Charon: 20 YRS Anniversary","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"Deenis","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"Disruptiv","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"Dozer & The Dizzorder: 2 Dangerous Show","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"History of Hardstyle","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"Low Frequency","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"Mat Manfridi","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"Monkey Kong","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"NXT Identity","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"Resonance","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""},
    {"artist":"The Force","stage":"Charon 20 Years x RWND 10YRS","day":"Saturday","start":"","end":""}
  ]
},
{
  "festival": "Supremacy 2027 – Return to the Classics",
  "date": "2027-01-16",
  "dateEnd": "2027-01-16",
  "location": "Jaarbeurs Utrecht, Utrecht",
  "imageUrl": "https://www.artofdance.nl/wp-content/uploads/2026/01/SUP27CL_Banner-1638x1024.jpg",
  "catalogKey": "supremacy20270116",
  "officialCatalog": true,
  "lineupEditionYear": 2027,
  "lineupSource": "https://www.artofdance.nl/events/supremacy-2027-return-to-the-classics/",
  "lineup": [
    {
      "artist": "Act of Rage: THE FOUNDATION",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Angerfist: THE DEADFACED DIMENSION",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "B-Freqz",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Crypsis: TURNTABLE SET",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "D-Sturb: LEGACY",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Public Enemies",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Radical Redemption: THE LEGACY",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Rebelion: THE FIRST DOSE",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Regain: THIS IS REGAIN",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Rejecta: RISE OF REJECTA",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Sub Sonik",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Unresolved: ACT OF GOD",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Warface: OUT OF THE ARCHIVES",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Nolz",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    }
  ]
},
{
  "festival": "A Nightmare in Rotterdam 2027 – Hall of Legends",
  "date": "2027-02-13",
  "dateEnd": "2027-02-13",
  "location": "Onderzeebootloods, Rotterdam",
  "imageUrl": "https://www.b2s.nl/126800/1794913062-anir27_artwork_1x1.png?auto=compress&dpr=2&fit=max&w=1200",
  "catalogKey": "anightmareinrotterdam20270213",
  "officialCatalog": true,
  "lineupEditionYear": 2027,
  "lineupSource": "https://www.b2s.nl/en/events/a-nightmare-in-rotterdam",
  "lineup": [
    {
      "artist": "DISTORTION & MC RAW",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "EVIL ACTIVITIES",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "LARS",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "NEOPHYTE VS PANIC",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "NOSFERATU",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "PARTYRAISER",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "PAUL ELSTAK",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "RUFFNECK",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "THE VIPER",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "ALEE",
      "stage": "Mainstage",
      "day": "Saturday",
      "start": "",
      "end": ""
    }
  ]
},
{
  "festival": "Avondje Outsiders 2027 – Het Slechtste Idee van Nederland",
  "date": "2027-03-13",
  "dateEnd": "2027-03-14",
  "location": "Rotterdam Ahoy, Rotterdam",
  "imageUrl": "https://www.b2s.nl/126800/1792151959-ao27_artwork_1x1.jpg?auto=compress&dpr=2&fit=max&w=1200",
  "catalogKey": "avondjeoutsiders20270313",
  "officialCatalog": true,
  "lineupEditionYear": 2027,
  "lineupSource": "https://www.b2s.nl/en/events/avondje-outsiders",
  "lineup": []
},
{
  "festival": "Supersized Kingsday Festival 2027",
  "hours": "12:00–23:00",
  "address": "Aquabest, Ekkersweijer 1, Best",
  "imageUrl": "https://www.datocms-assets.com/126800/1784288150-supersized-kingsday-festival-hero-logo.jpg?auto=compress&fit=max&w=1000",
  "date": "2027-04-27",
  "dateEnd": "2027-04-27",
  "location": "Aquabest, Eindhoven",
  "catalogKey": "supersizedkingsday20270427",
  "officialCatalog": true,
  "lineupEditionYear": 2027,
  "lineupSource": "https://www.supersizedkingsday.nl/",
  "lineup": []
},
{
  "festival": "Dimitri K – Sacrifice Day",
  "host": "Da Mouth of Madness & MC Robs",
  "lineupRevision": 1,
  "date": "2026-11-28",
  "dateEnd": "2026-11-28",
  "location": "Breepark, Breda",
  "imageUrl": "https://dimitrikevent.com/wp-content/uploads/2026/09/Sacrifice-Day-background.jpg",
  "catalogKey": "sacrificeday20261128",
  "officialCatalog": true,
  "lineupEditionYear": 2026,
  "lineupSource": "https://dimitrikevent.com/",
  "lineup": [
    {
      "artist": "Dimma vs. Missy vs. MT",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Dimitri K vs. Noxiouz vs. Satirized",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Dimitri K vs. Lekkerfaces vs. Yoshiko",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Dimitri K vs. The Dark Horror",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Noxiouz pres. Subatomic",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Satirized pres. Neon Funfair Live",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Noxiouz vs. Satirized vs. Partyraiser",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Akimbo vs. Complex vs. Rosbeek",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Lekkerfaces vs. Yoshiko",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Lekkerfaces vs. Yoshiko vs. The Straikerz",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "F.Nøize vs. Mind Compressor",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Pinotello vs. Major Conspiracy vs. The Dope Doctor",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Déjà Vu by Dimitri K",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Dimitri K: Survivor Live",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "The Dark Horror",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Dimitri K vs. Sickmode vs. Levenkhan",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "The Dark Horror vs. Kemal vs. Kili",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Guizcore pres. Adrenaline Surge Live",
      "day": "Saturday",
      "stage": "",
      "start": "",
      "end": ""
    }
  ]
},
{
  "festival": "BKJN vs. Partyraiser – The Blood Eclipse",
  "date": "2027-01-30",
  "dateEnd": "2027-01-30",
  "location": "SilverDome, Zoetermeer",
  "imageUrl": "https://bkjn.nl/wp-content/uploads/2026/10/bvp27-share.jpg",
  "catalogKey": "bkjnvspartyraiser20270130",
  "officialCatalog": true,
  "lineupEditionYear": 2027,
  "lineupSource": "https://bkjn.nl/bkjnvspartyraiser/",
  "lineup": [
    {
      "stage": "Mainstage",
      "artist": "Partyraiser: The Opening (ft. Da Mouth of Madness)",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Partyraiser vs. Bulletproof vs. Sandy Warez",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Partyraiser vs. Complex",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Partyraiser vs. Pinotello vs. EZG",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Partyraiser: The Anthem Show (ft. Gezellige Uptempo)",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Partyraiser vs. The Dark Horror vs. Kemal",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Partyraiser vs. Dimitri K vs. The Dope Doctor",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Akimbo vs. Kili",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Dimma vs. Udow",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Roosterz vs. Rosbeek",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Lekkerfaces",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Major Conspiracy",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Satirized (Neon Funfair Live)",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Soulblast",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Valhalla (New Album Experience)",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Yoshiko",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Mainstage",
      "artist": "Tha Watcher (host)",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Bulletproof (Nostalgica)",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Chaotic Hostility",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Deejay Not DJ",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Ditzkickz (Achterlijk Hard Live)",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Dr.Z",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "F.Nøize vs. S-Kill",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Guizcore vs. Mind Compressor",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Vandal!sm",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Svenergy",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Sabeautaged",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Tomsku",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "Xplosiv",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "stage": "Beter Kom Je Niet",
      "artist": "MC RG (host)",
      "day": "Saturday",
      "start": "",
      "end": ""
    }
  ]
},
{
  "festival": "Loudness",
  "date": "2026-11-28",
  "dateEnd": "2026-11-28",
  "location": "Maassilo, Rotterdam",
  "imageUrl": "https://www.b2s.nl/126800/1783084975-ln26_artwork-new-date_1x1.jpg",
  "catalogKey": "loudness20261128",
  "officialCatalog": true,
  "lineupEditionYear": 2026,
  "lineupSource": "https://www.b2s.nl/en/faq-loudness",
  "lineup": [
    {
      "artist": "Degos & Re-Done",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "14:00",
      "end": "15:30"
    },
    {
      "artist": "Crypsis",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "15:30",
      "end": "16:30"
    },
    {
      "artist": "Adaro",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "16:30",
      "end": "17:30"
    },
    {
      "artist": "B-Front",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "17:30",
      "end": "18:30"
    },
    {
      "artist": "Rejecta",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "18:30",
      "end": "19:30"
    },
    {
      "artist": "E-Force",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "19:30",
      "end": "20:30"
    },
    {
      "artist": "The Purge",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "20:30",
      "end": "21:15"
    },
    {
      "artist": "Mind Dimension",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "21:15",
      "end": "22:00"
    },
    {
      "artist": "Regain",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "22:00",
      "end": "23:00"
    },
    {
      "artist": "Da Syndrome (host)",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Blackburn & Aeros",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "14:30",
      "end": "16:00"
    },
    {
      "artist": "Prefix & Density",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "16:00",
      "end": "17:00"
    },
    {
      "artist": "Sub Sonik",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "17:00",
      "end": "18:00"
    },
    {
      "artist": "Artifact",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "18:00",
      "end": "19:00"
    },
    {
      "artist": "Solutio & The I’s",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "19:00",
      "end": "20:30"
    },
    {
      "artist": "Hardstyle Mafia pres. Spoontech Eternal",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "20:30",
      "end": "22:00"
    },
    {
      "artist": "Element",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "22:00",
      "end": "23:00"
    },
    {
      "artist": "Flo (host)",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Deetox",
      "stage": "Area 3",
      "day": "Saturday",
      "start": "15:00",
      "end": "16:30"
    },
    {
      "artist": "Chain Reaction",
      "stage": "Area 3",
      "day": "Saturday",
      "start": "16:30",
      "end": "17:45"
    },
    {
      "artist": "Titan",
      "stage": "Area 3",
      "day": "Saturday",
      "start": "17:45",
      "end": "18:45"
    },
    {
      "artist": "Digital Punk",
      "stage": "Area 3",
      "day": "Saturday",
      "start": "18:45",
      "end": "20:15"
    },
    {
      "artist": "DJ Thera",
      "stage": "Area 3",
      "day": "Saturday",
      "start": "20:15",
      "end": "21:30"
    },
    {
      "artist": "Jason Payne",
      "stage": "Area 3",
      "day": "Saturday",
      "start": "21:30",
      "end": "23:00"
    },
    {
      "artist": "Livid (host)",
      "stage": "Area 3",
      "day": "Saturday",
      "start": "",
      "end": ""
    }
  ]
},
{
  "festival": "I AM HARDSTYLE – 25 Years Brennan Heart",
  "date": "2026-11-28",
  "dateEnd": "2026-11-29",
  "location": "Autotron, Rosmalen",
  "catalogKey": "25yearsbrennanheart20261128",
  "host": "Villain",
  "imageUrl": "https://25yearsbrennanheart.iamhardstyle.com/wp-content/uploads/sites/3/2026/08/text-25yrsbh-narrow-1-1024x515.png",
  "lineupSource": "https://25yearsbrennanheart.iamhardstyle.com/nl/timetable/",
  "lineup": [
    {
      "artist": "Scot Project",
      "start": "13:00",
      "end": "",
      "day": "Saturday",
      "stage": ""
    },
    {
      "artist": "DJ Isaac",
      "start": "14:00",
      "end": "",
      "day": "Saturday",
      "stage": ""
    },
    {
      "artist": "25 Years Brennan Heart",
      "start": "15:30",
      "end": "",
      "day": "Saturday",
      "stage": ""
    }
  ],
  "officialCatalog": true,
  "lineupEditionYear": 2026
},
{
  "festival": "Gearbox Classics – Legacy of Legends",
  "date": "2027-03-06",
  "dateEnd": "2027-03-07",
  "location": "Klokgebouw, Eindhoven",
  "catalogKey": "gearboxclassics20270306",
  "host": "MC Focus · MC Barricade",
  "imageUrl": "https://gearboxdigital.com/wp-content/uploads/GearboxClassics1080p-1.jpg",
  "lineupSource": "https://gearboxdigital.com/classics/",
  "lineup": [
    {
      "artist": "Adventum vs Re-Mind",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Avi8",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Luminite",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Malice",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Ncrypta",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Rebelion",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Rebelion vs Malice",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Regain",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Rooler",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Sickmode",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Thyron vs Physika",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Unresolved",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2012–2019"
    },
    {
      "artist": "Adjuzt",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    },
    {
      "artist": "Anderex",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    },
    {
      "artist": "Deezl",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    },
    {
      "artist": "Exproz",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    },
    {
      "artist": "Fraw",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    },
    {
      "artist": "Mutilator",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    },
    {
      "artist": "Riot Shift",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    },
    {
      "artist": "So Juice",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    },
    {
      "artist": "The Straikerz",
      "start": "",
      "end": "",
      "day": "Saturday",
      "stage": "",
      "era": "2020–2023"
    }
  ],
  "officialCatalog": true,
  "lineupEditionYear": 2027
},
{
  "festival": "Ghosttown – The Forest of Fear",
  "date": "2027-01-09",
  "dateEnd": "2027-01-10",
  "location": "TivoliVredenburg, Utrecht",
  "imageUrl": "https://www.dance2eden.nl/uploads/images/events/gt27-1520x856.png",
  "catalogKey": "ghosttown20270109",
  "officialCatalog": true,
  "lineupEditionYear": 2027,
  "lineupSource": "https://www.dance2eden.nl/events/ghosttown-09-01-2027/",
  "lineup": [
    {
      "artist": "Dr. Macabre",
      "stage": "Ghosttown: Early hardcore",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Ruffneck vs MD&A",
      "stage": "Ghosttown: Early hardcore",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Promo",
      "stage": "Ghosttown: Early hardcore",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "The Darkraver",
      "stage": "Ghosttown: Early hardcore",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Painbringer",
      "stage": "Ghosttown: Early hardcore",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Ska",
      "stage": "Ghosttown: Early hardcore",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "To-B",
      "stage": "Ghosttown: Early hardcore",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "MC Axys",
      "stage": "Ghosttown: Early hardcore",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "The Resonant Squad",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Xqruciator",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Los Muñaños",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "The Raver",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "The Bloody Deamon",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Faniac",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Undecided",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Preachers Of Doom",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "MC M-Core",
      "stage": "The Freak Room: New Early",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "DJ Rob & MC Joe",
      "stage": "Flashbackz: Rave & oldschool",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Human Resource",
      "stage": "Flashbackz: Rave & oldschool",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Pavo",
      "stage": "Flashbackz: Rave & oldschool",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Gizmo",
      "stage": "Flashbackz: Rave & oldschool",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Petrov",
      "stage": "Flashbackz: Rave & oldschool",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Stanton",
      "stage": "Flashbackz: Rave & oldschool",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "MC Renegade",
      "stage": "Flashbackz: Rave & oldschool",
      "day": "",
      "start": "",
      "end": ""
    },
    {
      "artist": "Menace II Society",
      "stage": "",
      "day": "",
      "start": "",
      "end": ""
    }
  ]
},
{
  "festival": "RESET 2027 – United by Oldschool",
  "date": "2027-02-20",
  "dateEnd": "2027-02-20",
  "location": "013 Poppodium, Tilburg",
  "imageUrl": "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1250x680_crop_center-center_none/RESET-2027-ARTWORK-Banner-1920x1080.jpg",
  "catalogKey": "reset2027",
  "officialCatalog": true,
  "lineupSource": "https://reset.rebirth-events.nl/",
  "lineupEditionYear": 2027,
  "lineup": [
    {
      "artist": "DJ Francois",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "DJ J.D.A.",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Korsakoff vs The Darkraver",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Neophyte vs Panic",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Nosferatu vs Tha Playah",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Noxa",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Pat B",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Promo",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "The Viper vs Vince",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "MC Alee",
      "stage": "Area 1",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Drokz",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Painbringer",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Ruffneck",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "The Raver",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Tommyknocker",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "MC Axys",
      "stage": "Area 2",
      "day": "Saturday",
      "start": "",
      "end": ""
    }
  ]
},
{
  "festival": "White Noise",
  "host": "DV8",
  "lineupRevision": 1,
  "date": "2027-03-13",
  "dateEnd": "2027-03-13",
  "location": "013 Poppodium, Tilburg",
  "imageUrl": "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1200x630_crop_center-center_82_none/POSTER-16_9.jpg?mtime=1793692870",
  "officialCatalog": true,
  "lineupSource": "https://www.013.nl/programma/162433/white-noise",
  "lineupEditionYear": 2027,
  "lineup": [
    {
      "artist": "B-Front & Phuture Noize: White Noise LIVE",
      "stage": "Main",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "B-Front: Greatest Hits",
      "stage": "Main",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "B-Front & Phuture Noize: Greatest Hits",
      "stage": "Main",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Phuture Noize: Greatest Hits",
      "stage": "Main",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Adaro",
      "stage": "Main",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Adrenalize",
      "stage": "Main",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Galactixx",
      "stage": "Main",
      "day": "Saturday",
      "start": "",
      "end": ""
    },
    {
      "artist": "Jones",
      "stage": "Main",
      "day": "Saturday",
      "start": "",
      "end": ""
    }
  ]
},
{
  "festival": "Masters of Hardcore – The Masterplan",
  "date": "2027-03-27",
  "dateEnd": "2027-03-27",
  "location": "Brabanthallen, ’s-Hertogenbosch",
  "officialCatalog": true,
  "lineupSource": "https://www.mastersofhardcore.com/en/masters-of-hardcore-2027-the-masterplan",
  "lineupEditionYear": 2027,
  "lineup": []
},
{
  "festival": "Defqon.1",
  "date": "2027-06-24",
  "dateEnd": "2027-06-27",
  "location": "Biddinghuizen",
  "imageUrl": "https://cdn.q-dance.com/l6hfsc63q612/4oxwDBXDVUkF52FpDAu4js/8f96c52729df68a657b330e137745006/Defqon.jpg",
  "officialCatalog": true,
  "lineupSource": "https://www.q-dance.com/l/defqon1-2025-faq",
  "lineupEditionYear": 2027,
  "lineup": []
},
  {
    "festival": "Rebirth",
    lineup: rebirthSets,
    "date": "2027-04-09",
    "dateEnd": "2027-04-11",
    "location": "Haaren",
    "officialCatalog": true,
    "lineupEditionYear": 2027,
    "lineupSource": "https://www.rebirth-festival.nl/en/line-up/"
  },
  {
    "festival": "Intents",
    "date": "2027-06-04",
    "dateEnd": "2027-06-06",
    "location": "Oisterwijk",
    "officialCatalog": true,
    "lineupEditionYear": 2027,
    "lineupSource": "https://www.intentsfestival.nl/"
  },
  {
    "festival": "Harmony of Hardcore",
    "date": "2027-05-15",
    "dateEnd": "2027-05-15",
    "location": "Erp",
    "officialCatalog": true,
    "lineupEditionYear": 2027,
    "lineupSource": "https://www.harmonyofhardcore.nl/"
  },
  {
    "festival": "Snakepit",
    "date": "2026-11-07",
    "dateEnd": "2026-11-07",
    "location": "Klokgebouw, Eindhoven",
    "imageUrl": "https://www.snakepithardcore.com/wp-content/uploads/2026/07/website.png",
    "officialCatalog": true,
    "lineupEditionYear": 2026,
    "lineupSource": "https://www.snakepithardcore.com/"
  },
  {
    "festival": "Dominator",
    "date": "2027-07-15",
    "dateEnd": "2027-07-17",
    "location": "Eersel",
    "officialCatalog": true,
    "lineupEditionYear": 2027,
    "lineupSource": "https://www.dominatorfestival.com/"
  },
  {
    "festival": "Annihilation Indoor",
    "date": "2026-12-19",
    "dateEnd": "2026-12-19",
    "location": "Autotron, Rosmalen",
    "imageUrl": "https://cdn.prod.website-files.com/65f0a972ba25b0fc12fe2019/6a8345b0e86747fdc545559d_anh_2026_og.webp",
    "officialCatalog": true,
    "lineupEditionYear": 2026,
    "lineupSource": "https://www.instagram.com/annihilation.nl/",
    "lineup": [
      {
        "artist": "The Dispatcher vs Lucky Noise vs Mengers",
        "stage": "",
        "start": "12:00",
        "end": "12:45",
        "day": "Saturday"
      },
      {
        "artist": "Tayka vs Invicious vs Tob-E",
        "stage": "",
        "start": "12:45",
        "end": "13:30",
        "day": "Saturday"
      },
      {
        "artist": "Samynator: Mutation [Final]",
        "stage": "",
        "start": "13:30",
        "end": "14:00",
        "day": "Saturday"
      },
      {
        "artist": "Conspirator vs Luxo vs D-Stroy",
        "stage": "",
        "start": "14:00",
        "end": "14:45",
        "day": "Saturday"
      },
      {
        "artist": "Revealer & Kili Live",
        "stage": "",
        "start": "14:45",
        "end": "15:15",
        "day": "Saturday"
      },
      {
        "artist": "Missy vs Roosterz vs Screecher",
        "stage": "",
        "start": "15:15",
        "end": "16:00",
        "day": "Saturday"
      },
      {
        "artist": "Annihilation Records Live (Eraized vs Udow vs Maintrex)",
        "stage": "",
        "start": "16:00",
        "end": "16:45",
        "day": "Saturday"
      },
      {
        "artist": "Akimbo: Game Over Live",
        "stage": "",
        "start": "16:45",
        "end": "17:15",
        "day": "Saturday"
      },
      {
        "artist": "Noise of Aggression & Victus Live",
        "stage": "",
        "start": "17:15",
        "end": "17:45",
        "day": "Saturday"
      },
      {
        "artist": "Missy & Dimma: Slopen de Tent Live [Final]",
        "stage": "",
        "start": "17:45",
        "end": "18:15",
        "day": "Saturday"
      },
      {
        "artist": "MT Live [Premiere]",
        "stage": "",
        "start": "18:15",
        "end": "18:45",
        "day": "Saturday"
      },
      {
        "artist": "Partyraiser vs Bössels vs TMO",
        "stage": "",
        "start": "18:45",
        "end": "19:30",
        "day": "Saturday"
      },
      {
        "artist": "Aalst vs Latinity Live",
        "stage": "",
        "start": "19:30",
        "end": "20:00",
        "day": "Saturday"
      },
      {
        "artist": "Maistrø & Undivided: New Live Experience [Premiere]",
        "stage": "",
        "start": "20:00",
        "end": "20:30",
        "day": "Saturday"
      },
      {
        "artist": "Dark Individual: New Live Experience [Premiere]",
        "stage": "",
        "start": "20:30",
        "end": "21:00",
        "day": "Saturday"
      },
      {
        "artist": "Deviation: Sonic Surge Live [Final]",
        "stage": "",
        "start": "21:00",
        "end": "21:30",
        "day": "Saturday"
      },
      {
        "artist": "Satirized vs Dimma",
        "stage": "",
        "start": "21:30",
        "end": "22:15",
        "day": "Saturday"
      },
      {
        "artist": "Rosbeek vs Complex",
        "stage": "",
        "start": "22:15",
        "end": "23:00",
        "day": "Saturday"
      }
    ]
  },
  {
    "festival": "Titanium",
    "date": "2027-09-25",
    "dateEnd": "2027-09-25",
    "location": "Plas Middelwaard, Vianen",
    "officialCatalog": true,
    "lineupEditionYear": 2027,
    "lineupSource": "https://www.titaniumfestival.com/",
    "imageUrl": "https://www.titaniumfestival.com/wp-content/uploads/2026/02/foto_titanium-1024x683.webp"
  },
  {
    "festival": "Decibel",
    "date": "2027-08-27",
    "dateEnd": "2027-08-29",
    "location": "Beekse Bergen, Hilvarenbeek",
    "imageUrl": "https://d2oiyt60aney7e.cloudfront.net/2ck28wkq03nm/1q0ZoXBCZyt5QssHLRRsDV/41913f8ca4ba5570663f03b6a6b86501/DB25_CAMPAGNE-26_16x9.jpg",
    "officialCatalog": true,
    "lineupEditionYear": 2027,
    "lineupSource": "https://www.decibeloutdoor.com/"
  },
  {
    "festival": "Gezellige Clubtempo",
    "host": "MC Barricade",
    "hours": "14:00–23:00",
    "lineupRevision": 1,
    "date": "2026-12-12",
    "dateEnd": "2026-12-12",
    "location": "013 Poppodium, Tilburg",
    "imageUrl": "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1250x680_crop_center-center_none/Gezellige-Clubtempo-Banner-01.jpg",
    "officialCatalog": true,
    "lineupEditionYear": 2026,
    "lineupSource": "https://www.013.nl/programma/160082/gezellige-clubtempo-xxl-2026",
    "lineup": [
  {
    "artist": "Misfits vs RMPAGE (contest winners)",
    "stage": "Main",
    "day": "Saturday",
    "start": "14:00",
    "end": "15:00"
  },
  {
    "artist": "Bössels vs Complex",
    "stage": "Main",
    "day": "Saturday",
    "start": "15:00",
    "end": "16:00"
  },
  {
    "artist": "EZG LIVE",
    "stage": "Main",
    "day": "Saturday",
    "start": "16:00",
    "end": "16:30"
  },
  {
    "artist": "Gezellige Uptempo",
    "stage": "Main",
    "day": "Saturday",
    "start": "16:30",
    "end": "17:00"
  },
  {
    "artist": "T.M.O.: Brabantse Gezelligheid",
    "stage": "Main",
    "day": "Saturday",
    "start": "17:00",
    "end": "17:45"
  },
  {
    "artist": "Gezellige Uptempo & Koffiepauze: Koffiepauze met Roze Koeken",
    "stage": "Main",
    "day": "Saturday",
    "start": "17:45",
    "end": "18:30"
  },
  {
    "artist": "Akimbo: Game Over",
    "stage": "Main",
    "day": "Saturday",
    "start": "18:30",
    "end": "19:00"
  },
  {
    "artist": "Gezellige Uptempo: The Final Sh!t Happens XXL",
    "stage": "Main",
    "day": "Saturday",
    "start": "19:00",
    "end": "19:45"
  },
  {
    "artist": "The Dark Horror vs Kemal vs Revealer: 1,5 hour XXL set",
    "stage": "Main",
    "day": "Saturday",
    "start": "19:45",
    "end": "21:15"
  },
  {
    "artist": "Kili",
    "stage": "Main",
    "day": "Saturday",
    "start": "21:15",
    "end": "21:45"
  },
  {
    "artist": "Satirized: Neon Funfair LIVE",
    "stage": "Main",
    "day": "Saturday",
    "start": "21:45",
    "end": "22:30"
  },
  {
    "artist": "Missy & Dimma: Slopen de 013 LIVE",
    "stage": "Main",
    "day": "Saturday",
    "start": "22:30",
    "end": "23:00"
  }
]
  },
  {
    "festival": "Classified vs Overdrive – The Final Verdict",
    "officialCatalog": true,
    "date": "2026-12-27",
    "dateEnd": "2026-12-27",
    "location": "Vasim, Nijmegen",
    "imageUrl": "https://www.classifiedevents.nl/assets/the%20final%20verdict.jpg",
    "lineup": [
      {
        "artist": "Abaddon vs Screecher: Triplet Galore",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Akimbo vs Eraized: The Verdict",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Bossels LIVE",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Damaxy & Missy: Koffiepauze",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Dark Individual vs Deviation",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "DJ Contest",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "DMRC",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Kemal",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "MC Robs",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Noxiouz LIVE",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Overdrive LIVE",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Revealer",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Rosbeek LIVE",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Satirized",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "The Dark Horror vs Kili",
        "stage": "Mainstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "ALBINO",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Amigo",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Amtrax vs Bounster",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Chrizens",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "DJ Contest",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Invicious",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Korrupt vs Xplosiv",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Lucky Noise",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "MC Party Never Ends",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Mengers",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "MT",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Mutant",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Tayka vs Undivided",
        "stage": "Secondstage",
        "day": "Sunday",
        "start": "",
        "end": ""
      }
    ],
    "lineupEditionYear": 2026,
    "lineupSource": "https://www.classifiedevents.nl/events/the-final-verdict-case-reopened"
  },
  {
    "festival": "REACTiVATE – The Label Edition",
    "officialCatalog": true,
    "date": "2027-01-30",
    "dateEnd": "2027-01-30",
    "location": "013 Poppodium, Tilburg",
    "imageUrl": "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1250x680_crop_center-center_none/REACTiVATE-Hearder-20271030.jpg",
    "lineup": [
      {
        "artist": "Adaro",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Alpha Twins",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Chain Reaction",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Coone",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Crypsis LIVE",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "E-Force LIVE",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Luna",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Noisecontrollers LIVE",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Noisecult",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Psyko Punkz LIVE",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Zany",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "The Force Italian Classics",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "The Pitcher",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "D-Verze",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Hardstyle Mafia",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Infirium",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Vyral vs Stratos",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Sasha F",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "Mind Dimension & The Purge: 120 Minutes Closing",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "MC Da Syndrome",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      },
      {
        "artist": "MC Barricade",
        "stage": "",
        "day": "Saturday",
        "start": "",
        "end": ""
      }
    ],
    "lineupEditionYear": 2027,
    "lineupSource": "https://www.013.nl/programma/156988/reactivate-2027"
  },
  {
    "festival": "Up Close with D-Block & S-te-Fan",
    "officialCatalog": true,
    "date": "2026-12-27",
    "dateEnd": "2026-12-27",
    "location": "013 Poppodium, Tilburg",
    "imageUrl": "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1250x680_crop_center-center_none/DBSTF-Banner-01.jpg",
    "lineup": [
      {
        "artist": "D-Block & S-te-Fan",
        "stage": "Main",
        "day": "Sunday",
        "start": "",
        "end": ""
      }
    ],
    "lineupEditionYear": 2026,
    "lineupSource": "https://www.013.nl/programma/160973/up-close-with-d-block-s-te-fan"
  }
];
