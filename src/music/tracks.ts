export type CollectionId = 'all' | 'singles' | 'empire' | 'eila' | 'empowered' | 'bones';

export interface Track {
  id: string;
  title: string;
  collection: Exclude<CollectionId, 'all'>;
  collectionLabel: string;
  url: string;
  format: 'MP3' | 'WAV';
}

export interface CollectionOption {
  value: CollectionId;
  label: string;
}

const BASE = 'https://nicksalve.com';

export const COLLECTIONS: CollectionOption[] = [
  { value: 'all', label: 'Everything' },
  { value: 'singles', label: 'Singles & Mashups' },
  { value: 'empire', label: 'Empire' },
  { value: 'eila', label: 'Eila' },
  { value: 'empowered', label: 'Empowered' },
  { value: 'bones', label: 'Bones' },
];

export const TRACKS: Track[] = [
  // Singles & Mashups
  { id: 'after-all', title: 'After All', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/afterall.mp3`, format: 'MP3' },
  { id: 'after-all-m1', title: 'After All (Master 01)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/After%20All_Master_01.mp3`, format: 'MP3' },
  { id: 'after-all-m2', title: 'After All (Master 02)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/After%20All_Master_02.mp3`, format: 'MP3' },
  { id: 'after-all-m3', title: 'After All (Master 03)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/After%20All_Master_03.mp3`, format: 'MP3' },
  { id: 'another-day', title: 'Another Day', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/anotherday.mp3`, format: 'MP3' },
  { id: 'autotune', title: 'Autotune', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/autotune.mp3`, format: 'MP3' },
  { id: 'beautiful-girl', title: 'Beautiful Girl', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/beautifulgirl.mp3`, format: 'MP3' },
  { id: 'bluey', title: 'Bluey', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/NICK_SALVE_BLUEY.mp3`, format: 'MP3' },
  { id: 'bullet', title: 'Bullet', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/bullet.mp3`, format: 'MP3' },
  { id: 'chance-to-fall', title: 'Chance to Fall', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Chance%20to%20fall.mp3`, format: 'MP3' },
  { id: 'closer', title: 'Closer', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/closer.mp3`, format: 'MP3' },
  { id: 'dblharmonic', title: 'Double Harmonic', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/dblharmonic.mp3`, format: 'MP3' },
  { id: 'dont-talk-about-havana', title: "Don't Talk About Havana", collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/dont-talk-about-havana.mp3`, format: 'MP3' },
  { id: 'dreaming', title: 'Dreaming', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/dreaming.mp3`, format: 'MP3' },
  { id: 'fcc', title: "FCC Doesn't Monitor Internet", collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/fcc%20doesnt%20moniter%20internet.mp3`, format: 'MP3' },
  { id: 'feel-this-way', title: 'Feel This Way (Mixdown)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/feel%20this%20way_mixdown.mp3`, format: 'MP3' },
  { id: 'find-you-in-the-sun', title: 'Find You In The Sun', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Find%20You%20In%20The%20Sun.mp3`, format: 'MP3' },
  { id: 'fortunate-desperate-son', title: 'Fortunate Desperate Son', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Fortunate_Desparate_Son.mp3`, format: 'MP3' },
  { id: 'funtown-fire-on-high', title: 'Funtown Splashtown USA — Fire On High (Astrosphere Mix)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Funtown%20Splashtown%20USA%20-%20Fire%20On%20High%20%28Astrosphere%20Mix%29%20%28Nick%20Salve%29.mp3`, format: 'MP3' },
  { id: 'gunsnships-girl', title: 'Guns & Ships Girl', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Gunsnships%20Girl.mp3`, format: 'MP3' },
  { id: 'how-much-longer', title: 'How Much Longer', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/howmuchlonger.mp3`, format: 'MP3' },
  { id: 'i-want-you', title: 'I Want You', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/iwantyou.mp3`, format: 'MP3' },
  { id: 'i-want-you-2012', title: 'I Want You (2012)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/iwantyou2012.mp3`, format: 'MP3' },
  { id: 'i-want-you-acoustic', title: 'I Want You (Acoustic)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/iwantyouacoustic.mp3`, format: 'MP3' },
  { id: 'into-forever', title: 'Into Forever', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Nick%20Salve%20-%20Into%20Forever%20%28Into%20Forever%29.mp3`, format: 'MP3' },
  { id: 'gaga-vs-ace', title: "Lady Gaga vs Ace of Base — Don't Turn Around, Alejandro", collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Nick%20Salve%20-%20Lady%20Gaga%20vs%20Ace%20of%20Base%20-%20Don%27t%20Turn%20Around%2C%20Alejando.mp3`, format: 'MP3' },
  { id: 'love', title: 'Love', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/love.mp3`, format: 'MP3' },
  { id: 'lyrical-disaster', title: 'Lyrical Disaster', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Lyrical%20Disaster.mp3`, format: 'MP3' },
  { id: 'mashup-2009', title: 'Mashup 2009', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/mashup2009.mp3`, format: 'MP3' },
  { id: 'mashup-2011', title: 'Mashup 2011', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/mashup2011.mp3`, format: 'MP3' },
  { id: 'my-covid-shot', title: 'My Covid Shot', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/my_covid_shot.mp3`, format: 'MP3' },
  { id: 'natural', title: 'Natural', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/natural.mp3`, format: 'MP3' },
  { id: 'natural-aphro', title: 'Natural Aphrodisiac', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Natural%20Aphro.mp3`, format: 'MP3' },
  { id: 'natural-aphro-2', title: 'Natural Aphrodisiac (v2)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Natural%20Aphrodisiac2.mp3`, format: 'MP3' },
  { id: 'natural-aphro-nolead', title: 'Natural Aphrodisiac (No Lead)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Natural%20Aphrodisiac%20no%20lead.mp3`, format: 'MP3' },
  { id: 'party', title: 'Party', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/party.mp3`, format: 'MP3' },
  { id: 'rainy-afternoon', title: 'Rainy Afternoon', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Rainy%20Afternoon.mp3`, format: 'MP3' },
  { id: 'reebs-2012', title: 'Reebs 2012', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/reebs2012.mp3`, format: 'MP3' },
  { id: 'ridin-guns', title: 'Ridin Guns and Dirty Ships', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Ridin%20Guns%20and%20Dirty%20Ships.mp3`, format: 'MP3' },
  { id: 'right-where-1', title: 'Right Where I Need You', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/Right%20Where%20I%20Need%20You.mp3`, format: 'MP3' },
  { id: 'right-where-alt', title: 'Right Where I Need You (Alt)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/right%20where%20i%20need%20you.mp3`, format: 'MP3' },
  { id: 'right-where-v2', title: 'Right Where I Need You (v2)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/right%20where%20i%20need%20you%20v2.mp3`, format: 'MP3' },
  { id: 'right-where-v3', title: 'Right Where I Need You (v3)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/right%20where%20i%20need%20you%20v3.mp3`, format: 'MP3' },
  { id: 'right-where-novox', title: 'Right Where I Need You (Instrumental)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/rightwhereineedyou-novox.mp3`, format: 'MP3' },
  { id: 'right-where-novox-v3', title: 'Right Where I Need You (Instrumental v3)', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/rightwhereineedyou-novoxv3.mp3`, format: 'MP3' },
  { id: 'sandcastles', title: 'Sandcastles', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/sandcastles.mp3`, format: 'MP3' },
  { id: 'sexy-little-thing', title: 'Sexy Little Thing', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/sexylittlething.mp3`, format: 'MP3' },
  { id: 'stand-clear', title: 'Stand Clear', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/stand_clear.mp3`, format: 'MP3' },
  { id: 'the-luckiest', title: 'The Luckiest', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/theluckiest.mp3`, format: 'MP3' },
  { id: 'tl-electric', title: 'TL Electric', collection: 'singles', collectionLabel: 'Singles & Mashups', url: `${BASE}/music/tlelectric.mp3`, format: 'MP3' },

  // Empire
  { id: 'empire-01', title: '01 — Hey Jazz', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/01%20hey%20jazz.mp3`, format: 'MP3' },
  { id: 'empire-02', title: '02 — What Do You Say', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/02%20what%20do%20you%20say.mp3`, format: 'MP3' },
  { id: 'empire-03', title: '03 — Highway Songs', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/03%20highway%20songs.mp3`, format: 'MP3' },
  { id: 'empire-04', title: '04 — Santoria', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/04%20santoria.mp3`, format: 'MP3' },
  { id: 'empire-05', title: '05 — Careful', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/05%20careful.mp3`, format: 'MP3' },
  { id: 'empire-06', title: '06 — Giorgio', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/06%20giorgio.mp3`, format: 'MP3' },
  { id: 'empire-07', title: '07 — Hey Ya', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/07%20hey%20ya.mp3`, format: 'MP3' },
  { id: 'empire-08', title: '08 — Intro to Farewell', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/08%20intro%20to%20farewell.mp3`, format: 'MP3' },
  { id: 'empire-09', title: '09 — Farewell', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/09%20farewell.mp3`, format: 'MP3' },
  { id: 'empire-10', title: "10 — Ain't No Sunshine", collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/10%20ain%27t%20no%20sunshine.mp3`, format: 'MP3' },
  { id: 'empire-11', title: '11 — No Doubt About It', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/11%20no%20doubt%20about%20it.mp3`, format: 'MP3' },
  { id: 'empire-12', title: '12 — Semi-Charmed Life', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/12%20semicharmed%20life.mp3`, format: 'MP3' },
  { id: 'empire-13', title: "13 — Intro to The Moon's Martini", collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/13%20intro%20to%20the%20moon%27s%20martini.mp3`, format: 'MP3' },
  { id: 'empire-14', title: "14 — The Moon's Martini", collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/14%20the%20moon%27s%20martini.mp3`, format: 'MP3' },
  { id: 'empire-15', title: '15 — Glass Ballerina', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/15%20glass%20ballerina.mp3`, format: 'MP3' },
  { id: 'empire-16', title: '16 — I Want You', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/16%20i%20want%20you.mp3`, format: 'MP3' },
  { id: 'empire-17', title: '17 — The General', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/17%20the%20general.mp3`, format: 'MP3' },
  { id: 'empire-18', title: '18 — Sunny Days', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/18%20sunny%20days.mp3`, format: 'MP3' },
  { id: 'empire-19', title: '19 — My Rebecca', collection: 'empire', collectionLabel: 'Empire', url: `${BASE}/music/empire/19%20my%20rebecca.mp3`, format: 'MP3' },

  // Eila
  { id: 'eila-01', title: 'Track 1', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%201.wav`, format: 'WAV' },
  { id: 'eila-02', title: 'Track 2', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%202.wav`, format: 'WAV' },
  { id: 'eila-03', title: 'Track 3', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%203.wav`, format: 'WAV' },
  { id: 'eila-04', title: 'Track 4', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%204.wav`, format: 'WAV' },
  { id: 'eila-05', title: 'Track 5', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%205.wav`, format: 'WAV' },
  { id: 'eila-06', title: 'Track 6', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%206.wav`, format: 'WAV' },
  { id: 'eila-07', title: 'Track 7', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%207.wav`, format: 'WAV' },
  { id: 'eila-08', title: 'Track 8', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%208.wav`, format: 'WAV' },
  { id: 'eila-09', title: 'Track 9', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%209.wav`, format: 'WAV' },
  { id: 'eila-10', title: 'Track 10', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%2010.wav`, format: 'WAV' },
  { id: 'eila-11', title: 'Track 11', collection: 'eila', collectionLabel: 'Eila', url: `${BASE}/music/eila/Track%2011.wav`, format: 'WAV' },

  // Empowered
  { id: 'emp-2022-02-26-1', title: '2022-02-26 — Salve Part 1', collection: 'empowered', collectionLabel: 'Empowered', url: `${BASE}/music/Empowered/2022-02-26/Salve%20Part%201.mp3`, format: 'MP3' },
  { id: 'emp-2022-02-26-2', title: '2022-02-26 — Salve Part 2', collection: 'empowered', collectionLabel: 'Empowered', url: `${BASE}/music/Empowered/2022-02-26/Salve%20Part%202.mp3`, format: 'MP3' },
  { id: 'emp-2022-03-16', title: '2022-03-16 — Salve Empowered', collection: 'empowered', collectionLabel: 'Empowered', url: `${BASE}/music/Empowered/2022-03-16/2022-03-16%20Salve%20Empowered.mp3`, format: 'MP3' },
  { id: 'emp-2022-05-05', title: '2022-05-05 — Salve Empowered', collection: 'empowered', collectionLabel: 'Empowered', url: `${BASE}/music/Empowered/2022-05-05/2022-05-05%20Salve%20Empowered.mp3`, format: 'MP3' },

  // Bones
  { id: 'bones-leftubehind', title: 'Left U Behind', collection: 'bones', collectionLabel: 'Bones', url: `${BASE}/music/bones/leftubehind.mp3`, format: 'MP3' },
];
