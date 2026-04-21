"use client";
import React, { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import { motion, AnimatePresence } from "framer-motion";
import * as d3 from "d3-geo";
import Link from "next/link";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const countryData = {
  Uzbekistan: {
    title: "O‘zbekiston",
    capital: "Toshkent",
    pop: "35 mln",
    flag: "/uzbekistan-flag.png",
    desc: "O‘zbekiston Buyuk Ipak yo‘lining markazida joylashgan boy tarixiy merosga ega mamlakatdir. Samarqand, Buxoro va Xiva kabi afsonaviy shaharlari bilan mashhur.",
    touristPlaces: [
      { name: "Registon maydoni", image: "https://images.unsplash.com/photo-1733586092622-1b3201e802a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UmVnaXN0YW4lMjBTcXVhcmV8ZW58MHx8MHx8fDA%3D", icon: "🕌" },
      { name: "Ark qal’asi", image: "https://media.istockphoto.com/id/2228716105/photo/ark-fortress-in-bukhara-uzbekistan.webp?a=1&b=1&s=612x612&w=0&k=20&c=2pW06JiYjZT6CM8QYaBmeSq8-dp9WL8qBuRRA9ShLLc=", icon: "🏰" },
      { name: "Ichan qal’a", image: "https://images.unsplash.com/photo-1728281711729-a3b3424e6c1e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SXRjaGFuJTIwS2FsYXxlbnwwfHwwfHx8MA%3D%3D", icon: "🏯" },
      { name: "Amir Temur xiyoboni", image: "https://media.istockphoto.com/id/159203559/photo/tamerlane-square-in-tashkent.webp?a=1&b=1&s=612x612&w=0&k=20&c=U17AK4LfD8v-vMbI3l7Ls6WVaZ3krkw0OogHeKNSNlo=", icon: "🌿" },
    ],
  },

  Russia: {
    title: "Rossiya",
    capital: "Moskva",
    pop: "146 mln",
    flag: "/russia-flag.png",
    desc: "Rossiya dunyodagi eng katta hududga ega davlat bo‘lib, boy tarix, san’at va tabiat manzaralari bilan mashhur.",
    touristPlaces: [
      { name: "Qizil maydon", image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UmVkJTIwU3F1YXJlfGVufDB8fDB8fHww", icon: "🏛️" },
      { name: "Kreml", image: "https://images.unsplash.com/photo-1664019597420-da9184af1e9e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8S3JlbWxpbnxlbnwwfHwwfHx8MA%3D%3D", icon: "🏰" },
      { name: "Baykal ko‘li", image: "https://images.unsplash.com/photo-1548130729-90d4d11826f8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TGFrZSUyMEJhaWthbHxlbnwwfHwwfHx8MA%3D%3D", icon: "🌊" },
      { name: "Ermitaj muzeyi", image: "https://images.unsplash.com/photo-1559683907-5e9549adad37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SGVybWl0YWdlJTIwTXVzZXVtfGVufDB8fDB8fHww", icon: "🖼️" },
    ],
  },

  Korea: {
    title: "Janubiy Koreya",
    capital: "Seul",
    pop: "52 mln",
    flag: "/korea-flag.png",
    desc: "Janubiy Koreya zamonaviy texnologiya, K-pop madaniyati va qadimiy saroylari bilan mashhur davlatdir.",
    touristPlaces: [
      { name: "Gyeongbokgung saroyi", image: "https://images.unsplash.com/photo-1638964663550-e2123ac8900b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R3llb25nYm9rZ3VuZyUyMFBhbGFjZXxlbnwwfHwwfHx8MA%3D%3D", icon: "🏯" },
      { name: "Namsan minorasi", image: "https://images.unsplash.com/photo-1662075223793-8719d868c934?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", icon: "🗼" },
      { name: "Jeju oroli", image: "https://images.unsplash.com/photo-1662075223793-8719d868c934?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", icon: "🏝️" },
      { name: "Bukchon qishlog‘i", image: "https://images.unsplash.com/photo-1535189043414-47a3c49a0bed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YnVrY2hvbiUyMGhhbm9rJTIwdmlsbGFnZXxlbnwwfHwwfHx8MA%3D%3D", icon: "🏘️" },
    ],
  },

  Germany: {
    title: "Germaniya",
    capital: "Berlin",
    pop: "83 mln",
    flag: "/germany-flag.png",
    desc: "Germaniya muhandislik, klassik musiqa va qadimiy qal’alari bilan tanilgan Yevropa markazidagi davlat.",
    touristPlaces: [
      { name: "Brandenburg darvozasi", image: "https://images.unsplash.com/photo-1587330979470-3595ac045ab0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnJhbmRlbmJ1cmclMjBnYXRlfGVufDB8fDB8fHww", icon: "🏛️" },
      { name: "Noyshvanshtayn qal’asi", image: "https://images.unsplash.com/photo-1557067175-db3159d938ac?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmV1c2Nod2Fuc3RlaW4lMjBjYXN0bGV8ZW58MHx8MHx8fDA%3D", icon: "🏰" },
      { name: "Kyoln sobori", image: "https://images.unsplash.com/photo-1669890481687-cd30b295ef84?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y29sb2duZSUyMGNhdGhlZHJhbHxlbnwwfHwwfHx8MA%3D%3D", icon: "⛪" },
      { name: "Reyxstag binosi", image: "https://images.unsplash.com/photo-1552035496-08efc7baf40e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVpY2hzdGFnfGVufDB8fDB8fHww", icon: "🏢" },
    ],
  },

  Switzerland: {
    title: "Shveysariya",
    capital: "Bern",
    pop: "9 mln",
    flag: "/switzerland-flag.png",
    desc: "Shveysariya Alp tog‘lari, bank tizimi va go‘zal ko‘llari bilan mashhur tinch davlatdir.",
    touristPlaces: [
      { name: "Matterhorn tog‘i", image: "https://plus.unsplash.com/premium_photo-1673254850276-6bfd1b8dac6b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWF0dGVyaG9ybnxlbnwwfHwwfHx8MA%3D%3D", icon: "🏔️" },
      { name: "Jeneva ko‘li", image: "https://images.unsplash.com/photo-1571296176377-22f2debfaa3b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFrZSUyMGdlbmV2YXxlbnwwfHwwfHx8MA%3D%3D", icon: "🌊" },
      { name: "Interlaken", image: "https://images.unsplash.com/photo-1605825856823-cabe105ab0af?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW50ZXJsYWtlbnxlbnwwfHwwfHx8MA%3D%3D", icon: "🏞️" },
      { name: "Syurix shahri", image: "https://images.unsplash.com/photo-1620563092215-0fbc6b55cfc5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8enVyaWNofGVufDB8fDB8fHww", icon: "🏙️" },
    ],
  },

  Spain: {
    title: "Ispaniya",
    capital: "Madrid",
    pop: "47 mln",
    flag: "/spain-flag.png",
    desc: "Ispaniya issiq iqlimi, futboli, raqslari va tarixiy me’morchiligi bilan mashhur.",
    touristPlaces: [
      { name: "Sagrada Familia", image: "https://images.unsplash.com/photo-1650964827770-421afa7960ac?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FncmFkYSUyMGZhbWlsaWF8ZW58MHx8MHx8fDA%3D", icon: "⛪" },
      { name: "Alhambra saroyi", image: "https://images.unsplash.com/photo-1620677368158-32b1293fac36?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWxoYW1icmF8ZW58MHx8MHx8fDA%3D", icon: "🏰" },
      { name: "Park Guell", image: "https://images.unsplash.com/photo-1630219694734-fe47ab76b15e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFyayUyMGd1ZWxsfGVufDB8fDB8fHww", icon: "🌳" },
      { name: "Ibiza oroli", image: "https://images.unsplash.com/photo-1631444195070-225ba8898160?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aWJpemF8ZW58MHx8MHx8fDA%3D", icon: "🏝️" },
    ],
  },

  Kazakhstan: {
    title: "Qozog‘iston",
    capital: "Astana",
    pop: "20 mln",
    flag: "/kazakhstan-flag.png",
    desc: "Qozog‘iston Markaziy Osiyodagi eng katta davlat bo‘lib, keng dashtlari va zamonaviy shaharlari bilan mashhur.",
    touristPlaces: [
      { name: "Bayterek minorasi", image: "https://images.unsplash.com/photo-1684453728339-aa45743ab516?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFpdGVyZWt8ZW58MHx8MHx8fDA%3D", icon: "🗼" },
      { name: "Chorin kanyoni", image: "https://images.unsplash.com/photo-1677475191981-653bcfcc3cd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hhcnluJTIwY2FueW9ufGVufDB8fDB8fHww", icon: "🏜️" },
      { name: "Olmaota tog‘lari", image: "https://images.unsplash.com/photo-1659651117607-d2b397cf100f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWxtYXR5JTIwbW91bnRhaW5zfGVufDB8fDB8fHww", icon: "🏔️" },
      { name: "Kaspiy sohili", image: "https://images.unsplash.com/photo-1574676586192-b360ba6c885c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FzcGlhbiUyMHNlYXxlbnwwfHwwfHx8MA%3D%3D", icon: "🌊" },
    ],
  },

  Argentina: {
    title: "Argentina",
    capital: "Buenos-Ayres",
    pop: "46 mln",
    flag: "/argentina-flag.png",
    desc: "Argentina tango raqsi, futboli va tabiiy mo‘jizalari bilan mashhur Janubiy Amerika davlati.",
    touristPlaces: [
      { name: "Iguasu sharsharasi", image: "https://images.unsplash.com/photo-1538703012804-b74999aa11b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWd1YXp1JTIwZmFsbHN8ZW58MHx8MHx8fDA%3D", icon: "💦" },
      { name: "Patagoniya", image: "https://images.unsplash.com/photo-1558517286-8a9cb0b8c793?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGF0YWdvbmlhfGVufDB8fDB8fHww", icon: "🏔️" },
      { name: "Obelisk", image: "https://plus.unsplash.com/premium_photo-1754254812586-483ad70aa94e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b2JlbGlzayUyMGJ1ZW5vcyUyMGFpcmVzfGVufDB8fDB8fHww", icon: "🗼" },
      { name: "La Boca", image: "https://images.unsplash.com/photo-1627423382562-1a68ab71bf9a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGElMjBib2NhfGVufDB8fDB8fHww", icon: "🏘️" },
    ],
  },

  Portugal: {
    title: "Portugaliya",
    capital: "Lissabon",
    pop: "10 mln",
    flag: "/portugal-flag.png",
    desc: "Portugaliya okean bo‘yi, tarixiy shaharlari va mazali dengiz mahsulotlari bilan mashhur davlat.",
    touristPlaces: [
      { name: "Belem minorasi", image: "https://images.unsplash.com/photo-1682271630116-2fedc81ad13d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVsZW0lMjB0b3dlcnxlbnwwfHwwfHx8MA%3D%3D", icon: "🏰" },
      { name: "Portu shahri", image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9ydG98ZW58MHx8MHx8fDA%3D", icon: "🏙️" },
      { name: "Madeyra oroli", image: "https://images.unsplash.com/photo-1628413283166-a7666966d26b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFkZWlyYXxlbnwwfHwwfHx8MA%3D%3D", icon: "🏝️" },
      { name: "Sintra saroylari", image: "https://images.unsplash.com/photo-1565865735988-fd5752a02846?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2ludHJhfGVufDB8fDB8fHww", icon: "🏛️" },
    ],
  },

  France: {
    title: "Fransiya",
    capital: "Parij",
    pop: "67 mln",
    flag: "/france-flag.png",
    desc: "Fransiya moda, san’at va gastronomiya markazi sifatida mashhur.",
    touristPlaces: [
      { name: "Eyfel minorasi", image: "https://plus.unsplash.com/premium_photo-1661963064037-cfcf2e10db2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZWlmZmVsJTIwdG93ZXJ8ZW58MHx8MHx8fDA%3D", icon: "🗼" },
      { name: "Luvr muzeyi", image: "https://images.unsplash.com/photo-1587648415693-4a5362b2ce41?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bG91dnJlfGVufDB8fDB8fHww", icon: "🖼️" },
      { name: "Versal saroyi", image: "https://images.unsplash.com/photo-1591828353335-197466da2a4e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVyc2FpbGxlc3xlbnwwfHwwfHx8MA%3D%3D", icon: "🏛️" },
      { name: "Notr-Dam sobori", image: "https://images.unsplash.com/photo-1574870310056-79c4b3c7d449?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bm90cmUlMjBkYW1lfGVufDB8fDB8fHww", icon: "⛪" },
    ],
  },

  USA: {
    title: "AQSH",
    capital: "Vashington",
    pop: "331 mln",
    flag: "/usa-flag.png",
    desc: "AQSH turli madaniyatlar uyg‘unlashgan dunyodagi eng qudratli davlatlardan biridir.",
    touristPlaces: [
      { name: "Ozodlik haykali", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29sZGVuJTIwZ2F0ZSUyMGJyaWRnZXxlbnwwfHwwfHx8MA%3D%3D", icon: "🗽" },
      { name: "Grand Canyon", image: "https://plus.unsplash.com/premium_photo-1694475099474-41c6b0ec7aa2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGltZXMlMjBzcXVhcmV8ZW58MHx8MHx8fDA%3D", icon: "🏜️" },
      { name: "Times Square", image: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JhbmQlMjBjYW55b258ZW58MHx8MHx8fDA%3D", icon: "🌃" },
      { name: "Golden Gate ko‘prigi", image: "https://plus.unsplash.com/premium_photo-1694475364942-b755ad751a40?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c3RhdHVlJTIwb2YlMjBsaWJlcnR5fGVufDB8fDB8fHww", icon: "🌉" },
    ],
  },
};

const placeGradients = [
  "from-blue-900 to-blue-700",
  "from-emerald-900 to-emerald-700",
  "from-orange-900 to-orange-700",
  "from-purple-900 to-purple-700",
];

// Panel ekranning 75% ni egallaydi, davlat ko'rinib turishi uchun
// latitude ga offset qo'shib xaritani yuqoriga siljitamiz
const PANEL_LAT_OFFSET = 60;

export default function Map() {
  const [selectedGeo, setSelectedGeo] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [position, setPosition] = useState({ center: [10, 0], zoom: 1 });

  // Bitta bosishda davlatga zoom + panel ochiladi
  const handleCountryClick = (geo) => {
    const [lng, lat] = d3.geoCentroid(geo);
    setSelectedGeo(geo);
    setPanelOpen(true);
    setPosition({ center: [lng, lat + PANEL_LAT_OFFSET], zoom: 4 });
  };

  const resetMap = () => {
    setSelectedGeo(null);
    setPanelOpen(false);
    setPosition({ center: [10, 0], zoom: 1 });
  };

  const data = selectedGeo ? countryData[selectedGeo.properties.name] : null;

  return (
    <div className="relative w-full h-screen bg-slate-900 overflow-hidden flex flex-col">
      {/* Sarlavha qismi */}
      <div className="absolute top-5 right-5 z-20">
        {!panelOpen && (
          <h2 className="text-white text-2xl font-bold text-center">World Map</h2>
        )}
        {panelOpen && (
          <button
            onClick={resetMap}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition font-medium text-sm"
          >
            ← Back to World Map
          </button>
        )}
      </div>

      {/* Xarita qismi */}
      <div className="flex-grow">
        <ComposableMap projectionConfig={{ scale: 150 }}>
          <ZoomableGroup
            center={position.center}
            zoom={position.zoom}
            onMoveEnd={(pos) => setPosition(pos)}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isSelected =
                    selectedGeo?.properties.name === geo.properties.name;
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={() => handleCountryClick(geo)}
                      style={{
                        default: {
                          fill: isSelected ? "#059669" : "#334155",
                          stroke: isSelected ? "#10b981" : "#64748b",
                          strokeWidth: 0.5,
                          outline: "none",
                        },
                        hover: {
                          fill: "#10b981",
                          stroke: "#34d399",
                          strokeWidth: 0.6,
                          cursor: "pointer",
                          outline: "none",
                        },
                        pressed: {
                          fill: "#059669",
                          outline: "none",
                        },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Ma'lumot paneli */}
      <AnimatePresence>
        {panelOpen && selectedGeo && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 bg-white shadow-2xl rounded-t-3xl z-30 overflow-y-auto"
            style={{ maxHeight: "75vh" }}
          >
            {/* Panel sarlavhasi — sticky qilib qo'yilgan */}
            <div className="sticky top-0 bg-white/80 backdrop-blur-md z-10 px-6 pt-6 pb-4 border-b border-slate-100">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden border border-slate-100 shadow-sm flex items-center justify-center bg-slate-50">
                    {data?.flag ? (
                      <img
                        src={data.flag}
                        alt="flag"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl">🌍</span>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      {data?.title || selectedGeo.properties.name}
                    </h2>
                    {data && (
                      <div className="flex gap-4 mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
                        <span className="flex items-center gap-1">🏛 {data.capital}</span>
                        <span className="flex items-center gap-1">👥 {data.pop}</span>
                      </div>
                    )}
                  </div>
                </div>
                <button
                  onClick={resetMap}
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-500 flex items-center justify-center text-slate-500 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Ma'lumot yo'q holati */}
            {!data ? (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                <span className="text-5xl mb-4">🔍</span>
                <p className="text-slate-700 font-semibold text-base">
                  No information available for this country
                </p>
                <p className="text-slate-400 text-sm mt-2">Coming soon</p>
              </div>
            ) : (
              <>
                {/* Davlat tavsifi */}
                <div className="px-6 py-5">
                  <p className="text-slate-600 text-sm leading-relaxed">{data.desc}</p>
                </div>

                {/* Sayyohlik maskanlari ro'yxati */}
                {data.touristPlaces && (
                  <div className="px-6 pb-10">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-5">
                      Popular Tourist Attractions
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {data.touristPlaces.map((place, i) => (
                        <div
                          key={i}
                          className="group flex flex-col rounded-2xl h-96 overflow-hidden border border-slate-100 bg-white hover:shadow-lg transition-shadow duration-300"
                        >
                          <div className="relative aspect-[4/5] w-full bg-slate-100 overflow-hidden">
                            {place.image ? (
                              <img
                                src={place.image}
                                alt={place.name}
                                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                                onError={(e) => {
                                  e.target.style.display = "none";
                                  e.target.nextSibling.style.display = "flex";
                                }}
                              />
                            ) : null}
                            {/* Rasm yuklanmasa gradient background chiqadi */}
                            <div
                              className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${placeGradients[i % placeGradients.length]}`}
                              style={{ display: place.image ? "none" : "flex" }}
                            >
                              <span className="text-4xl">{place.icon || "📍"}</span>
                            </div>
                          </div>
                          <div className="p-3 flex-grow bg-white">
                            <p className="text-[13px] font-bold text-slate-800 leading-snug">
                              {place.name}
                            </p>
                            <Link href={`/hotspots/5`} className="text-[10px] text-slate-400 mt-1 uppercase tracking-tighter">
                              Visit
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}