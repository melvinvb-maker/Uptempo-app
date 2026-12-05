import { confusedEditions } from '../confused-editions.mjs';
import { chromium } from "playwright";
import { FieldValue } from "firebase-admin/firestore";

export const OFFICIAL_SOURCES = [
{
  "festival": "Bouncehuis",
  "date": "2027-01-09",
  "dateEnd": "2027-01-10",
  "location": "Het EventHuis – De Club, Erp",
  "hours": "19:00–02:30",
  "imageUrl": "https://heteventhuis.nl/wp-content/uploads/2026/07/website1080-1080.jpeg",
  "catalogId": "bouncehuis20270109",
  "editionYear": 2027,
  "aliases": [],
  "url": "https://heteventhuis.nl/project/bouncehuis/",
  "host": "MC Silviolence",
  "staticLineup": [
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
{
  "festival": "Reminder – Cathedral of Classics",
  "date": "2027-03-13",
  "dateEnd": "2027-03-13",
  "location": "Hemkade 48, Zaandam",
  "hours": "13:00–00:00",
  "imageUrl": "https://reminderhardstyleclassics.com/wp-content/uploads/2026/10/reminder-cathedral-of-classics-2027-social-preview.jpg",
  "host": "Da Syndrome (Mainstage) · MC Renegade (Area 2)",
  "catalogId": "remindercathedral20270313",
  "editionYear": 2027,
  "aliases": [],
  "url": "https://reminderhardstyleclassics.com/event-cathedral-of-classics/",
  "staticLineup": [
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
  "festival": "I AM HARDSTYLE – 25 Years Brennan Heart",
  "date": "2026-11-28",
  "dateEnd": "2026-11-29",
  "location": "Autotron, Rosmalen",
  "host": "Villain",
  "imageUrl": "https://25yearsbrennanheart.iamhardstyle.com/wp-content/uploads/sites/3/2026/08/text-25yrsbh-narrow-1-1024x515.png",
  "aliases": [],
  "catalogId": "25yearsbrennanheart20261128",
  "editionYear": 2026,
  "url": "https://25yearsbrennanheart.iamhardstyle.com/nl/timetable/",
  "staticLineup": [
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
  ]
},
{
  "festival": "Gearbox Classics – Legacy of Legends",
  "date": "2027-03-06",
  "dateEnd": "2027-03-07",
  "location": "Klokgebouw, Eindhoven",
  "host": "MC Focus · MC Barricade",
  "imageUrl": "https://gearboxdigital.com/wp-content/uploads/GearboxClassics1080p-1.jpg",
  "aliases": [],
  "catalogId": "gearboxclassics20270306",
  "editionYear": 2027,
  "url": "https://gearboxdigital.com/classics/",
  "staticLineup": [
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
  ]
},
...confusedEditions.map(edition => ({
  festival: edition.festival, catalogId: edition.catalogKey, aliases: [],
  date: edition.date, dateEnd: edition.dateEnd, editionYear: edition.lineupEditionYear,
  location: edition.location, imageUrl: edition.imageUrl,
  url: edition.lineupSource, staticLineup: edition.lineup
})),
{
  "festival": "Supremacy 2027 – Return to the Classics",
  "date": "2027-01-16",
  "dateEnd": "2027-01-16",
  "location": "Jaarbeurs Utrecht, Utrecht",
  "imageUrl": "https://www.artofdance.nl/wp-content/uploads/2026/01/SUP27CL_Banner-1638x1024.jpg",
  "catalogId": "supremacy20270116",
  "aliases": [],
  "editionYear": 2027,
  "url": "https://www.artofdance.nl/events/supremacy-2027-return-to-the-classics/",
  "sourcePost": "https://www.artofdance.nl/events/supremacy-2027-return-to-the-classics/",
  "staticLineup": [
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
  "catalogId": "anightmareinrotterdam20270213",
  "aliases": [],
  "editionYear": 2027,
  "url": "https://www.b2s.nl/en/events/a-nightmare-in-rotterdam",
  "sourcePost": "https://www.b2s.nl/en/events/a-nightmare-in-rotterdam",
  "staticLineup": [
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
  "catalogId": "avondjeoutsiders20270313",
  "aliases": [],
  "editionYear": 2027,
  "url": "https://www.b2s.nl/en/events/avondje-outsiders",
  "sourcePost": "https://www.b2s.nl/en/events/avondje-outsiders",
  "staticLineup": []
},
{
  "festival": "Supersized Kingsday Festival 2027",
  "imageUrl": "https://www.datocms-assets.com/126800/1784288150-supersized-kingsday-festival-hero-logo.jpg?auto=compress&fit=max&w=1000",
  "date": "2027-04-27",
  "dateEnd": "2027-04-27",
  "location": "Aquabest, Eindhoven",
  "catalogId": "supersizedkingsday20270427",
  "aliases": [],
  "editionYear": 2027,
  "url": "https://www.supersizedkingsday.nl/",
  "sourcePost": "https://www.supersizedkingsday.nl/",
  "staticLineup": []
},
{
  "festival": "Dimitri K – Sacrifice Day",
  "host": "Da Mouth of Madness & MC Robs",
  "lineupRevision": 1,
  "date": "2026-11-28",
  "dateEnd": "2026-11-28",
  "location": "Breepark, Breda",
  "imageUrl": "https://dimitrikevent.com/wp-content/uploads/2026/09/Sacrifice-Day-background.jpg",
  "catalogId": "sacrificeday20261128",
  "aliases": [],
  "editionYear": 2026,
  "url": "https://dimitrikevent.com/",
  "staticLineup": [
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
  "catalogId": "bkjnvspartyraiser20270130",
  "aliases": [],
  "editionYear": 2027,
  "url": "https://bkjn.nl/bkjnvspartyraiser/",
  "staticLineup": [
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
  "catalogId": "loudness20261128",
  "aliases": [],
  "editionYear": 2026,
  "url": "https://www.b2s.nl/en/faq-loudness",
  "staticLineup": [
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
  "festival": "Ghosttown – The Forest of Fear",
  "date": "2027-01-09",
  "dateEnd": "2027-01-10",
  "location": "TivoliVredenburg, Utrecht",
  "imageUrl": "https://www.dance2eden.nl/uploads/images/events/gt27-1520x856.png",
  "catalogId": "ghosttown20270109",
  "aliases": [],
  "editionYear": 2027,
  "url": "https://www.dance2eden.nl/events/ghosttown-09-01-2027/",
  "staticLineup": [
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
  "editionYear": 2027,
  "catalogId": "reset2027",
  "aliases": [],
  "url": "https://reset.rebirth-events.nl/",
  "staticLineup": [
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
  "url": "https://www.013.nl/programma/162433/white-noise",
  "imageUrl": "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1200x630_crop_center-center_82_none/POSTER-16_9.jpg?mtime=1793692870",
  "aliases": [],
  "editionYear": 2027,
  "staticLineup": [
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
  "url": "https://www.mastersofhardcore.com/en/masters-of-hardcore-2027-the-masterplan",
  "aliases": [],
  "editionYear": 2027
},
{
  "festival": "Defqon.1",
  "date": "2027-06-24",
  "dateEnd": "2027-06-27",
  "location": "Biddinghuizen",
  "url": "https://www.q-dance.com/l/defqon1-2025-faq",
  "imageUrl": "https://cdn.q-dance.com/l6hfsc63q612/4oxwDBXDVUkF52FpDAu4js/8f96c52729df68a657b330e137745006/Defqon.jpg",
  "aliases": [],
  "editionYear": 2027
},
{
  "festival": "Classified vs Overdrive – The Final Verdict",
  "url": "https://www.classifiedevents.nl/events/the-final-verdict-case-reopened",
  "date": "2026-12-27",
  "location": "Vasim, Nijmegen",
  "imageUrl": "https://www.classifiedevents.nl/assets/the%20final%20verdict.jpg",
  "staticLineup": [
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
  "editionYear": 2026,
  "aliases": []
},
{
  "festival": "REACTiVATE – The Label Edition",
  "url": "https://www.013.nl/programma/156988/reactivate-2027",
  "date": "2027-01-30",
  "location": "013 Poppodium, Tilburg",
  "imageUrl": "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1250x680_crop_center-center_none/REACTiVATE-Hearder-20271030.jpg",
  "staticLineup": [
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
  "editionYear": 2027,
  "aliases": []
},
{
  "festival": "Up Close with D-Block & S-te-Fan",
  "url": "https://www.013.nl/programma/160973/up-close-with-d-block-s-te-fan",
  "date": "2026-12-27",
  "location": "013 Poppodium, Tilburg",
  "imageUrl": "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1250x680_crop_center-center_none/DBSTF-Banner-01.jpg",
  "staticLineup": [
    {
      "artist": "D-Block & S-te-Fan",
      "stage": "Main",
      "day": "Sunday",
      "start": "",
      "end": ""
    }
  ],
  "editionYear": 2026,
  "aliases": []
},
  { festival: "Rebirth", aliases: ["REBiRTH Festival"], url: "https://www.rebirth-festival.nl/en/line-up/", editionYear: 2027, date: "2027-04-09", dateEnd: "2027-04-11", location: "Haaren", dynamic: "rebirth" },
  { festival: "Rebellion", aliases: ["REBELLiON Outdoor"], url: "https://rebellionoutdoor.nl/" },
  { festival: "Intents", aliases: ["Intents Festival"], url: "https://www.intentsfestival.nl/", editionYear: 2027, date: "2027-06-04", dateEnd: "2027-06-06", location: "Oisterwijk" },
  { festival: "Harmony of Hardcore", aliases: ["HOH"], url: "https://www.harmonyofhardcore.nl/", editionYear: 2027, date: "2027-05-15", dateEnd: "2027-05-15", location: "Erp" },
  { festival: "Snakepit", aliases: [], url: "https://www.snakepithardcore.com/", editionYear: 2026, date: "2026-11-07", location: "Klokgebouw, Eindhoven", imageUrl: "https://www.snakepithardcore.com/wp-content/uploads/2026/07/website.png" },
  { festival: "Dominator", aliases: [], url: "https://www.dominatorfestival.com/", editionYear: 2027, date: "2027-07-15", dateEnd: "2027-07-17", location: "Eersel" },
  { festival: "Annihilation Indoor", aliases: ["Annihilation"], catalogId: "annihilation", url: "https://www.annihilation.nl/line-up", sourceType: "instagram", sourcePost: "https://www.instagram.com/annihilation.nl/", editionYear: 2026, date: "2026-12-19", dateEnd: "2026-12-19", location: "Autotron, Rosmalen", staticLineup: [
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
    ] },
  { festival: "Classified", aliases: ["Classified Events"], url: "https://www.classifiedevents.nl/" },
  { festival: "Rocketfest", aliases: [], url: "https://www.rocketfest.nl/", imageUrl: "https://partyflock.nl/images/party/497693_1920x1080_752224/Rocketfest.jpg" },
  { festival: "Tmo Bday Bash", aliases: ["T.M.O. B-Day Bash", "TMO Bday Bash"], url: "https://www.willem-twee.nl/alle-activiteiten/tmo-b-day-bash" },
  { imageUrl: "https://www.titaniumfestival.com/wp-content/uploads/2026/02/foto_titanium-1024x683.webp", festival: "Titanium", aliases: ["TITANIUM Festival"], url: "https://www.titaniumfestival.com/", editionYear: 2027, date: "2027-09-25", dateEnd: "2027-09-25", location: "Plas Middelwaard, Vianen" },
  { festival: "Decibel", aliases: ["Decibel Outdoor"], url: "https://www.decibeloutdoor.com/", editionYear: 2027, date: "2027-08-27", dateEnd: "2027-08-29", location: "Beekse Bergen, Hilvarenbeek", imageUrl: "https://d2oiyt60aney7e.cloudfront.net/2ck28wkq03nm/1q0ZoXBCZyt5QssHLRRsDV/41913f8ca4ba5570663f03b6a6b86501/DB25_CAMPAGNE-26_16x9.jpg" },
  { lineupRevision: 1, host: "MC Barricade", staticLineup: [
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
], sourcePost: "https://www.013.nl/programma/160082/gezellige-clubtempo-xxl-2026", festival: "Gezellige Clubtempo", aliases: ["Gezellige Clubtempo XXL"], url: "https://www.013.nl/programma/160082/gezellige-clubtempo-xxl-2026", editionYear: 2026, date: "2026-12-12", location: "013 Poppodium, Tilburg", imageUrl: "https://013.ams3.cdn.digitaloceanspaces.com/resized/main/events/_1250x680_crop_center-center_none/Gezellige-Clubtempo-Banner-01.jpg" },
];

function htmlToText(html) {
  return String(html || "")
    .replace(/<(script|style|noscript|svg)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(p|li|div|section|article|tr|h[1-6]|br|header|footer|main|td|th)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function getOpenGraphImage(html, baseUrl) {
  const tags = String(html || "").match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const property = (tag.match(/(?:property|name)=["']([^"']+)["']/i) || [])[1] || "";
    if (property.toLowerCase() !== "og:image") continue;
    const content = (tag.match(/content=["']([^"']+)["']/i) || [])[1];
    if (!content) continue;
    try {
      return new URL(content.replace(/&amp;/gi, "&"), baseUrl).href;
    } catch {
      return "";
    }
  }
  return "";
}

function addNames(value, target) {
  if (typeof value === "string") {
    const name = value.trim();
    if (name.length >= 2 && name.length <= 80) target.add(name);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => addNames(item, target));
    return;
  }
  if (value && typeof value === "object") {
    if (typeof value.name === "string") addNames(value.name, target);
    else Object.values(value).forEach((item) => addNames(item, target));
  }
}

function collectEventData(html) {
  const events = [];
  const keys = new Set(["performer", "performers", "artist", "artists", "lineup", "line-up"]);

  function visit(value) {
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (!value || typeof value !== "object") return;

    const types = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
    const isEvent = types.some((type) => String(type || "").toLowerCase().includes("event"));
    if (isEvent) {
      const names = new Set();
      for (const [key, item] of Object.entries(value)) {
        if (keys.has(key.toLowerCase())) addNames(item, names);
      }
      if (names.size) {
        const startDate = value.startDate ? new Date(value.startDate) : null;
        events.push({
          names: [...names],
          date: startDate && Number.isFinite(startDate.getTime()) ? startDate : null,
        });
      }
    }

    for (const item of Object.values(value)) {
      if (item && typeof item === "object") visit(item);
    }
  }

  for (const match of String(html || "").matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      visit(JSON.parse(match[1]));
    } catch {
      // Ignore malformed JSON-LD blocks.
    }
  }

  return events;
}

function chooseCurrentEvent(events) {
  if (!events.length) return null;
  const now = new Date();
  const upcoming = events
    .filter((event) => event.date && event.date.getTime() >= now.getTime())
    .sort((a, b) => a.date - b.date);
  if (upcoming.length) return upcoming[0];

  const dated = events
    .filter((event) => event.date)
    .sort((a, b) => b.date - a.date);
  return dated[0] || events[0];
}

function cleanHeading(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function extractHeadingLineup(html, tags = []) {
  const items = [];
  const seen = new Set();

  for (const tag of tags) {
    const pattern = new RegExp("<" + tag + "[^>]*>([\s\S]*?)<\/" + tag + ">", "gi");
    for (const match of String(html || "").matchAll(pattern)) {
      const artist = cleanHeading(match[1]);
      const key = artist.toLowerCase();
      if (!artist || artist.length < 2 || artist.length > 80) continue;
      if (/^(line.?up|artists?|line.?up not announced|full line.?up soon|tba|hosted by|live)$/i.test(artist)) continue;
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({ artist, stage: "", start: "", end: "" });
    }
  }

  return items;
}

async function readRebirthLineup(source) {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const lineup = [];
    let imageUrl = "";

    for (const day of ["Friday", "Saturday", "Sunday"]) {
      const url = new URL(source.url);
      url.searchParams.set("day", day.toLowerCase());
      await page.goto(url.toString(), { waitUntil: "domcontentloaded", timeout: 60000 });
      imageUrl ||= await page.locator('meta[property="og:image"]').getAttribute("content").catch(() => "");
      await page.waitForFunction(() => document.querySelectorAll("h2").length > 3 && document.querySelectorAll("h3").length > 20, undefined, { timeout: 30000 });

      const headings = await page.locator("h2, h3").evaluateAll((nodes) =>
        nodes.map(node => {
          let parent = node.parentElement, portrait = "";
          for (let i=0; node.tagName === "H3" && parent && i<5; i++,parent=parent.parentElement) {
            if (parent.querySelectorAll("h3").length !== 1) break;
            const pictures = parent.querySelectorAll("img");
            if (pictures.length === 1) { portrait = pictures[0].currentSrc || pictures[0].src; break; }
          }
          return {tag:node.tagName.toLowerCase(),text:node.textContent.trim(),portrait};
        })
      );

      let stage = "";
      for (const heading of headings) {
        const text = heading.text.replace(/\s+/g, " ").trim();
        if (heading.tag === "h2") {
          stage = text;
          continue;
        }
        if (heading.tag !== "h3" || !text || text.length > 100) continue;
        if (/^(line.?up|no results found|the full line.?up is now online)/i.test(text)) continue;

        lineup.push({ artist: text, stage, day, start: "", end: "", ...(heading.portrait?.startsWith("https://") ? {portrait:heading.portrait} : {}) });
      }
    }

    return { lineup, imageUrl };
  } finally {
    await browser.close();
  }
}

async function readBrowserHeadingSource(source, parseTimetable, minRows) {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(source.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    const selector = source.headingTags.join(",");
    const imageUrl = await page.locator('meta[property="og:image"]').getAttribute("content").catch(() => "");
    await page.locator(selector).first().waitFor({ state: "visible", timeout: 30000 });
    const pageText = await page.locator("body").innerText();
    const timetableRows = parseTimetable ? parseTimetable(pageText) : [];
    if (timetableRows.length >= minRows) {
      return { lineup: timetableRows, imageUrl };
    }

    const names = await page.locator(selector).allTextContents();
    const lineup = [];
    const seen = new Set();

    for (const value of names) {
      const artist = cleanHeading(value);
      const key = artist.toLowerCase();
      if (!artist || artist.length < 2 || artist.length > 80) continue;
      if (/^(line.?up|artists?|line.?up not announced|full line.?up soon|tba|hosted by|live)$/i.test(artist)) continue;
      if (seen.has(key)) continue;
      seen.add(key);
      lineup.push({ artist, stage: "", start: "", end: "" });
    }

    return { lineup, imageUrl };
  } finally {
    await browser.close();
  }
}

async function readOfficialSource(source, parseTimetable, minRows) {
  if (Array.isArray(source.staticLineup)) {
    return {
      lineup: source.staticLineup,
      imageUrl: source.imageUrl || "",
      date: source.date || "",
      dateEnd: source.dateEnd || "",
      editionYear: source.editionYear || null,
      sourceType: source.sourceType || "official_website",
    };
  }
  if (source.dynamic === "rebirth") {
    const { lineup, imageUrl } = await readRebirthLineup(source);
    return { lineup, imageUrl, date: source.date || "", dateEnd: source.dateEnd || "", editionYear: source.editionYear };
  }
  if (source.dynamic === "headings") {
    const { lineup, imageUrl } = await readBrowserHeadingSource(source, parseTimetable, minRows);
    return { lineup, imageUrl, date: source.date || "", dateEnd: source.dateEnd || "", editionYear: source.editionYear };
  }

  const response = await fetch(source.url, {
    headers: { "user-agent": "UPTEMPO-festival-import/1.0" },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error("HTTP " + response.status);

  const html = await response.text();
  const imageUrl = getOpenGraphImage(html, source.url);
  const timetable = parseTimetable(htmlToText(html));
  const uniqueTimes = new Set(timetable.map((item) => item.start));
  const event = chooseCurrentEvent(collectEventData(html));

  if (timetable.length >= minRows && uniqueTimes.size >= 3) {
    return {
      lineup: timetable,
      imageUrl,
      date: source.date || (event?.date ? event.date.toISOString().slice(0, 10) : ""),
      dateEnd: source.dateEnd || "",
      editionYear: source.editionYear || event?.date?.getFullYear() || null,
    };
  }

  if (source.headingTags?.length) {
    const headingLineup = extractHeadingLineup(html, source.headingTags);
    if (headingLineup.length >= minRows) {
      return {
        lineup: headingLineup,
        imageUrl,
        date: source.date || (event?.date ? event.date.toISOString().slice(0, 10) : ""),
        dateEnd: source.dateEnd || "",
        editionYear: source.editionYear || event?.date?.getFullYear() || null,
      };
    }
  }

  if (event && event.names.length >= minRows) {
    return {
      lineup: event.names.map((artist) => ({ artist, stage: "", start: "", end: "" })),
      imageUrl,
      date: source.date || (event.date ? event.date.toISOString().slice(0, 10) : ""),
      dateEnd: source.dateEnd || "",
      editionYear: source.editionYear || event.date?.getFullYear() || null,
    };
  }

  return { lineup: [], imageUrl, date: source.date || (event?.date ? event.date.toISOString().slice(0, 10) : ""), dateEnd: source.dateEnd || "", editionYear: source.editionYear || event?.date?.getFullYear() || null };
}

export async function importOfficialSites({ db, normalizeName, itemId, parseTimetable, minRows }) {
  let imported = 0;
  const currentYear = new Date().getFullYear();

  for (const source of OFFICIAL_SOURCES) {
    try {
      const { lineup, imageUrl, date, dateEnd, editionYear, sourceType } = await readOfficialSource(source, parseTimetable, minRows);
      const importedSourceType = sourceType || "official_website";
      if (!lineup.length) {
        console.log("No clear published lineup found at " + source.url);
      }

      const ref = db.collection("festivalLineups").doc(normalizeName(source.catalogId || source.festival));
      const snapshot = await ref.get();
      const oldItems = snapshot.exists ? snapshot.data().lineup || [] : [];
      const byId = new Map(oldItems
        .filter((item) => source.lineupRevision ? !item.source && !!item.id : !lineup.length || !(item.source && item.sourceUrl === source.url))
        .map((item) => [item.id, item]));

      for (const item of lineup) {
        const saved = {
          ...item,
          id: itemId(item),
          source: importedSourceType,
          sourceUrl: source.url,
          sourcePost: source.sourcePost || source.url,
          sourceTimestamp: new Date().toISOString(),
          ...(editionYear ? { editionYear } : {}),
        };
        byId.set(saved.id, saved);
      }

      await ref.set({
        festival: source.festival,
        aliases: source.aliases,
        lineup: [...byId.values()],
        lineupSource: source.sourcePost || source.url,
        lineupEditionYear: editionYear || source.editionYear || null,
        officialCatalog: true,
        ...(source.lineupRevision ? { lineupRevision: source.lineupRevision } : {}),
        ...(source.host ? { host: source.host } : {}),
        imageUrl: source.imageUrl || imageUrl || snapshot.data()?.imageUrl || "",
        ...(date || source.date ? { date: date || source.date } : {}),
        ...(dateEnd || source.dateEnd ? { dateEnd: dateEnd || source.dateEnd } : {}),
        ...(source.location ? { location: source.location } : {}),
        lineupUpdatedAt: FieldValue.serverTimestamp(),
      }, { merge: true });

      const groups = await db.collection("groups").get();
      for (const group of groups.docs) {
        const festivals = await group.ref.collection("festivals").get();

        for (const festivalDoc of festivals.docs) {
          const festival = festivalDoc.data();
          const names = [source.festival, ...source.aliases].map(normalizeName);
          if (!names.includes(normalizeName(festival.name))) continue;

          const festivalYear = new Date(festival.date || "").getFullYear();
          if (editionYear && Number.isFinite(festivalYear) && festivalYear !== editionYear) continue;
          if (!editionYear && Number.isFinite(festivalYear) && festivalYear < currentYear) continue;

          const existing = Array.isArray(festival.lineup) ? festival.lineup : [];
          const retained = existing.filter((item) =>
            source.lineupRevision ? !item.source && !!item.id : !lineup.length || !item.source || item.sourceUrl !== source.url
          );
          const importedById = new Map(retained.map((item) => [item.id, item]));

          for (const item of lineup) {
            const saved = {
              ...item,
              id: itemId(item),
              source: importedSourceType,
              sourceUrl: source.url,
              sourcePost: source.sourcePost || source.url,
              sourceTimestamp: new Date().toISOString(),
              ...(editionYear ? { editionYear } : {}),
            };
            importedById.set(saved.id, saved);
          }

          await festivalDoc.ref.set({
            lineup: [...importedById.values()],
            lineupSource: source.sourcePost || source.url,
            lineupEditionYear: editionYear || source.editionYear || null,
            imageUrl: source.imageUrl || imageUrl || festival.imageUrl || "",
            ...(date || source.date ? { date: date || source.date } : {}),
            ...(dateEnd || source.dateEnd ? { dateEnd: dateEnd || source.dateEnd } : {}),
            lineupUpdatedAt: FieldValue.serverTimestamp(),
          }, { merge: true });
        }
      }

      imported += 1;
      console.log("Imported " + lineup.length + " lineup items for " + source.festival + " (" + (editionYear || "year unconfirmed") + ").");
    } catch (error) {
      console.warn("Could not read official source " + source.url + ": " + error.message);
      try {
        const ref = db.collection("festivalLineups").doc(normalizeName(source.catalogId || source.festival));
        const snapshot = await ref.get();
        const previous = snapshot.exists ? snapshot.data() : {};
        await ref.set({
          festival: source.festival,
          aliases: source.aliases,
          lineup: Array.isArray(previous.lineup) ? previous.lineup : [],
          lineupSource: source.url,
          lineupEditionYear: source.editionYear || previous.lineupEditionYear || null,
          officialCatalog: true,
          imageUrl: source.imageUrl || previous.imageUrl || "",
          ...(source.date ? { date: source.date } : {}),
          ...(source.dateEnd ? { dateEnd: source.dateEnd } : {}),
          ...(source.location ? { location: source.location } : {}),
          lineupUpdatedAt: FieldValue.serverTimestamp(),
        }, { merge: true });
      } catch (catalogError) {
        console.warn("Could not save catalog entry for " + source.festival + ": " + catalogError.message);
      }
    }
  }

  return imported;
}
