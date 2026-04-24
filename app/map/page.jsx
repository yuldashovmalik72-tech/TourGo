"use client";

import React, { useState, useCallback } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import { motion, AnimatePresence } from "framer-motion";
import * as d3 from "d3-geo";
import Image from "next/image";
import { BiExitFullscreen } from "react-icons/bi";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const countryData = {
  Uzbekistan: {
    title: "O‘zbekiston",
    capital: "Toshkent",
    pop: "35 mln",
    flag: "data:image/jpeg;base64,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",
    desc: "O‘zbekiston Buyuk Ipak yo‘lining markazida joylashgan boy tarixiy merosga ega mamlakatdir. Samarqand, Buxoro va Xiva kabi afsonaviy shaharlari bilan mashhur.",
    touristPlaces: [
      { name: "Registon maydoni", image: "https://images.unsplash.com/photo-1733586092622-1b3201e802a5?w=500&auto=format&fit=crop&q=60", icon: "🕌" },
      { name: "Ark qal’asi", image: "https://media.istockphoto.com/id/2228716105/photo/ark-fortress-in-bukhara-uzbekistan.webp?a=1&b=1&s=612x612&w=0&k=20&c=2pW06JiYjZT6CM8QYaBmeSq8-dp9WL8qBuRRA9ShLLc=", icon: "🏰" },
      { name: "Ichan qal’a", image: "https://images.unsplash.com/photo-1728281711729-a3b3424e6c1e?w=500&auto=format&fit=crop&q=60", icon: "🏯" },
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
      { name: "Qizil maydon", image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=500&auto=format&fit=crop&q=60", icon: "🏛️" },
      { name: "Kreml", image: "https://images.unsplash.com/photo-1664019597420-da9184af1e9e?w=500&auto=format&fit=crop&q=60", icon: "🏰" },
      { name: "Baykal ko‘li", image: "https://images.unsplash.com/photo-1548130729-90d4d11826f8?w=500&auto=format&fit=crop&q=60", icon: "🌊" },
      { name: "Ermitaj muzeyi", image: "https://images.unsplash.com/photo-1559683907-5e9549adad37?w=500&auto=format&fit=crop&q=60", icon: "🖼️" },
    ],
  },
  "South Korea": { // "Korea" dan "South Korea" ga o'zgartirildi
    title: "Janubiy Koreya",
    capital: "Seul",
    pop: "52 mln",
    flag: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAABKVBMVEX///8AAAAAR6DNLjoASKTs7Ox/f3+pqanT09P09PS+vr75+flISEjQ0NDV1dVOTk5nZ2fw8PCampodHR3b29t+fn6kpKTRLTYANZoTExOHh4erq6vLHy7Ly8s7OzskJCRYWFjULDEAQZ7j4+NXV1e0tLQAN5oAPJz77/D34uRBQUHKEyWLi4vf5vHBwcEQEBBra2vQO0YyQ5MmWajfiI3JAR3qs7b01tjRRE4AMJiOOGhxjMCquthmhLzR2+v13t/np6vVVl/twMLik5fbd33gjZLpr7K0fZS1FTePhquAGluzJUMpM4g9bLJkOoDWXWVwPHlZQIaiNl1cP4OwMk+BmsioNFfZbnW2MUtAQo19O3KhNVuSOGa9MEKCOm5mIm2jqckyYKvAzOK6hSreAAALA0lEQVR4nO1dfV/bthbOi1lJw8vSljjQrDQuTUhDSgmkFAhsLXS7ux0d0KYrlHR3fP8PcS05ki3HPpYdS3J+0/MP+EdrSU/Oc87RiV5yOQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDfn4SXUHPMhIX+by20uq+zDG0nZ+TnUfMBby+fya6k5grNk9WVDdCYTHeYR19aaytI578lh1P5ByxlBtKmukI+rVs0y6ovrzuUc6sqy4I2PlkJ6UFfUCt5uVT6dC+pGv2E/384+U9GIx/zLnUTHuizoseD+bsiKvsmK3iyyF2qzS2EM1vIGefkS/PZQdgBZXUbM/ol83SHfuSe6DB6y13icBSKZXKf8wbvV+zqtkdbGH8Wpl2iGZTuURbZVRj7LYE6AchAdSO/GANIvVQz8lReoJVk7+Ce7pooQOLGL2n5CG7zN9UqOeEOU8y2GLFh+A1hyVPsuQeiDloJnH6rzQ5udRuFlHv7HqURl7XCst5fzK2XJ+XxHY/IrTxBb6nVFPSaF6qHKe5wKU4yFICCgNgHpeCGs9BLTlp+hpUjkY4hztImkCUI/skpt/nuP9aOik/QeBHSCpmuPLGfU4fXslsPFgMMpxJYyUs0QeHgrtwUPSDJpLuOpBzs224e2XQhsPQlTMEawchBD1YPNYeOVML6oSqwYhMUeechAA9TioLMuMPUDMmZejHASqHpQIsbEHAduytMyNKucpegpRjtiMDYE6roDYk5sbf26S1OPGnMlsjSpHZL5GsBKuHtd45dTcQmIOkq5E5SAw6glxclLUE6KcKnraJk8ypsWe2LONnqqMep6SJwnqgWIODQVxY055s93+ud3ejFuhYxt84VWPzHkPrUoDMWeV/3Xl/V/23pr1egehXjff7v3ybpP/v1P1IMNkYw/9uIRXrKlysIGyymHkzYHyu9O3fURE0QObnv7O3jtOi6GxB9tpNbhzgqsGKSpn/6zeqReDYf/l7B3XW8aNjitYSqoGwDwnlnLKp8VQQggtxVMeY0HGSctX7LznOXkQGnugmLNKnqJjzub7CEIILafRrmWeyYXkx54Q5WAnxq+c8l6fhxGHlfeRtrLl1EnmnmBqpMceIObQVCFSOa9NXkYwK0U+v1LNB8Ueqh5hsSektsbGnAjltN90YjCC0PkzWkAVbB44eZarHijm0KlHhHJe981oFnwwO1Gmcs/buNTY8yq8Md55zlk/NiMI/T3wra6KgXmPoElpNVQ5fDFncyeOJ/Gi/gbUD3Vm4eqppkFAEOYWJujHzotPOe1ifN0QmEWQFDbo0VBADXpBZNZ2L0g5fDFnP6mRjE1lH3o5Y6gT6hGd3ONv3hLMc/bjxhs/OhAprENj1bMlpSibIOa0p7MSbClt4P1saZzJ3KQgRDnrwH/ZTO5KXJiQT2EKwax6pIDkA6xyoIVsO6lwsgMk+uxXbUQ9EhcXOFVxdp4DLTg5m145CPUzoA1WPTj2LMtdWvDYrxwoW3s9rX8l6LwGWmGmF0g90tcOV5bZqjSwsK+dFiU2KYCfpUs8cEpQXVa1cpjGnC3gH71Jw5k4MN8A7WyRzsj4cikUP/HEnF/TMxPbUH4FWqKxR+VuL1qfAJRTSce/EtSBgEzV8zz9ofKjshGpnN9S5gSKPY56nqrdg+CYCqSc7n9SpQR2s1g9So3EQWkDXEz+e5reBKEOFVMe5TekZa4goAS2+9/0gs4YfSjFV78tMRrDD6lzUn+velBTotlImxLbo6ge1HQY/CGCEyjDzz7OPwrgxPxT9bCmQaV5kbo7KcJ5W+YxaN6I4GSmxXNsCbET8y/VA5sCBeMiqT8xTbNhw/4R9FfVA0uO7kHhMgknNhujq+83n64vP91cjWxi/P+gD+X32cagVejF58RsfL4oGDYKNtCPj1/8rNRn16EMWwUjPiO3PYcOF0bvlpXQDKeyx1bB+BLPyTY+93yEjFn55jW4GXayu/ZgYgUes/ExiBHMyqXXVHZUDy0xDuyx9GJwYo4CjWRMSuGr+6q+6qElRQVxYnzmJsX8EEqIw4qrQ7BekGV0a2gk3NHYHBXCrcQhhfILFtuyjBPMifGV11CiKLFB3tX5WfXgEsLhpHDNZyiN62hKjB6xE3A1SoZx0nQGcsVjKI2baErsd31qzDgntfFIRtGkmF94KKEuZfY5iY7Htn/lhDNZmFl/0iWcGFEuxeTxr+N3fUMEz2zc6R7QgVwHT/mplfR4zWTM78zmJ7kDdyQ9wKc0vnIzgl6F3jSzeSya77i4miyDOEbSOOTVjcPJd3OW5zv2vNgzlstRACtm4ytHXsJwYotnhufFwxY7nAs/KzYjn+IxgmAW66eqh5YYAx8nhnF9O8I1VhOXW0eHMW3Eectolgv3buBxWTF6lzeHV99uDy8uC/56Gicn38zZDTs+J+slhpRbE3Fya86ui/U52bRgfG9Aa5WyjkFTCCd9vj2C2URFCCeHnRl2J7ncuSWAk6vZzU4Q7gQYivFhlqVjQwQnddWDmhL+VDYF/AHvIs0GoLWGlYm0bVoYf2d/3WPE+tgjK2VOWr8BrWVjfWzkOupa9DBjoZn1ddQc6+2P0vUord+BtrKw3p5nX0YpXU6agDYysS+Da/9Oqgl+839AS5nYv8O3z2vXSo0SYxdoR/k+r/F+QLopHlBPim621g1vRvl+wFj7RgdpkVIbAK0o3jcad3/xcTp+tnUMtKF4fzHZ5c2/Dz0Vl2JBzkTxPvQE5xWUrMSlRgrDgFJU1ecVJDi/rzu1egwL8K9Kz7VIfP7JybRZSvMEeLvK80+mOCfnpDmNfKwWRInCc3KmO0+pW7CSU1KAhKPwPKWqxyCTnLtV2k3qVFq7oK9Ud+5WCuezHSWrMB1AeQnn+Wxi7opI4xy/Qc2KzYgFZq8IzDl+ck/BTOO8x+553Dy/+Q/oSjAqC5PKecV0UlieH3IuKH/sQbgrxPEqLSvKSByQc0FdY5ZzLmha58cOa7ystA6OIhNR9vxY+rGhi1WknL6c0jnDJT5WWrVh9Hyf65xhodOetM6jLg2tCG9r1QrDKc6jZpQj9i6EEPXg+mfMc8vvjlvNEFqsVs06uuN6C3tuOWVB6qn/Qefbv3jm/C32+faDo8JBs8VMmS2r1Tw4H94lOt/eNpQX/s6JVg7CZOyhKSJ/7HHRvRse/4OIaNaaNj2F8+GAlw8E+jHQqnSVKEfePQg+9bwktSzcp8T3ZeRKXYTYxQ7a4ArtA6oBSos5BGzsGRcoVpwbiSTfq0LdOr5X5QEJQLhPMu9V8cUejEXEheSbqxAmbq/app+F3Pt3fPc05chkJxv3NI3blX1Pk0899GsV2fd5UaNk7/NyvmiSfJ8XX+am7N434qjl3vsG3kn7b70fELwNj7dqMCXY2hp7E56KeyT1faNB0PfSBkDfXxyAzN5zTefG0u+55ok90u9Dlz7P8YONPfSLDqqeVbFZ2/zqhHKwCyHKkXm0vQtYPdBylHSwBt4QLy9b88JVD4o9Lxn1PJAxMV7ENskox42HCpSDAN0ALg3BMUeNchBC1AMtNU8bNMbJrEpDCFbPWtzbZadBmSRvmVAOQkDseSh7Z8Qi/mIJxxw53+dEYaJiLT7cTGLFrxzxVWkI/nmPTFfiYtGnHMVn/rP5gExP4gVul3p86XfM+JGZnijO1rygsUeFJ/GCligUxhwC5/NZV78Rb2k9E/aKsZABI3GwpjzmEMzlt9UbiYOl7SwoB0HpriofstQXDQ0NDQ0NDQ0NDQ0NDQ0NDY1/D/4P0foaaapTaLkAAAAASUVORK5CYII=",
    desc: "Janubiy Koreya zamonaviy texnologiya, K-pop madaniyati va qadimiy saroylari bilan mashhur davlatdir.",
    touristPlaces: [
      { name: "Gyeongbokgung saroyi", image: "https://images.unsplash.com/photo-1638964663550-e2123ac8900b?w=500&auto=format&fit=crop&q=60", icon: "🏯" },
      { name: "Namsan minorasi", image: "https://images.unsplash.com/photo-1662075223793-8719d868c934?q=80&w=1470", icon: "🗼" },
      { name: "Jeju oroli", image: "https://plus.unsplash.com/premium_photo-1709461852817-2f3d254a35de?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8amVqdSUyMGlzbGFuZHxlbnwwfHwwfHx8MA%3D%3D", icon: "🏝️" },
      { name: "Bukchon qishlog‘i", image: "https://images.unsplash.com/photo-1535189043414-47a3c49a0bed?w=500&auto=format&fit=crop&q=60", icon: "🏘️" },
    ],
  },
  Germany: {
    title: "Germaniya",
    capital: "Berlin",
    pop: "83 mln",
    flag: "/germany-flag.png",
    desc: "Germaniya muhandislik, klassik musiqa va qadimiy qal’alari bilan tanilgan Yevropa markazidagi davlat.",
    touristPlaces: [
      { name: "Brandenburg darvozasi", image: "https://images.unsplash.com/photo-1587330979470-3595ac045ab0?w=500&auto=format&fit=crop&q=60", icon: "🏛️" },
      { name: "Noyshvanshtayn qal’asi", image: "https://images.unsplash.com/photo-1557067175-db3159d938ac?w=500&auto=format&fit=crop&q=60", icon: "🏰" },
      { name: "Kyoln sobori", image: "https://images.unsplash.com/photo-1669890481687-cd30b295ef84?w=500&auto=format&fit=crop&q=60", icon: "⛪" },
      { name: "Reyxstag binosi", image: "https://images.unsplash.com/photo-1552035496-08efc7baf40e?w=500&auto=format&fit=crop&q=60", icon: "🏢" },
    ],
  },
  Switzerland: {
    title: "Shveysariya",
    capital: "Bern",
    pop: "9 mln",
    flag: "/switzerland-flag.png",
    desc: "Shveysariya Alp tog‘lari, bank tizimi va go‘zal ko‘llari bilan mashhur tinch davlatdir.",
    touristPlaces: [
      { name: "Matterhorn tog‘i", image: "https://plus.unsplash.com/premium_photo-1673254850276-6bfd1b8dac6b?w=500&auto=format&fit=crop&q=60", icon: "🏔️" },
      { name: "Jeneva ko‘li", image: "https://images.unsplash.com/photo-1571296176377-22f2debfaa3b?w=500&auto=format&fit=crop&q=60", icon: "🌊" },
      { name: "Interlaken", image: "https://images.unsplash.com/photo-1605825856823-cabe105ab0af?w=500&auto=format&fit=crop&q=60", icon: "🏞️" },
      { name: "Syurix shahri", image: "https://images.unsplash.com/photo-1620563092215-0fbc6b55cfc5?w=500&auto=format&fit=crop&q=60", icon: "🏙️" },
    ],
  },
  Spain: {
    title: "Ispaniya",
    capital: "Madrid",
    pop: "47 mln",
    flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Flag_of_Spain.svg/3840px-Flag_of_Spain.svg.png",
    desc: "Ispaniya issiq iqlimi, futboli, raqslari va tarixiy me’morchiligi bilan mashhur.",
    touristPlaces: [
      { name: "Sagrada Familia", image: "https://images.unsplash.com/photo-1650964827770-421afa7960ac?w=500&auto=format&fit=crop&q=60", icon: "⛪" },
      { name: "Alhambra saroyi", image: "https://images.unsplash.com/photo-1620677368158-32b1293fac36?w=500&auto=format&fit=crop&q=60", icon: "🏰" },
      { name: "Park Guell", image: "https://images.unsplash.com/photo-1630219694734-fe47ab76b15e?w=500&auto=format&fit=crop&q=60", icon: "🌳" },
      { name: "Ibiza oroli", image: "https://images.unsplash.com/photo-1631444195070-225ba8898160?w=500&auto=format&fit=crop&q=60", icon: "🏝️" },
    ],
  },
  Kazakhstan: {
    title: "Qozog‘iston",
    capital: "Astana",
    pop: "20 mln",
    flag: "/kazakhstan-flag.png",
    desc: "Qozog‘iston Markaziy Osiyodagi eng katta davlat bo‘lib, keng dashtlari va zamonaviy shaharlari bilan mashhur.",
    touristPlaces: [
      { name: "Bayterek minorasi", image: "https://images.unsplash.com/photo-1684453728339-aa45743ab516?w=500&auto=format&fit=crop&q=60", icon: "🗼" },
      { name: "Chorin kanyoni", image: "https://images.unsplash.com/photo-1677475191981-653bcfcc3cd2?w=500&auto=format&fit=crop&q=60", icon: "🏜️" },
      { name: "Olmaota tog‘lari", image: "https://images.unsplash.com/photo-1659651117607-d2b397cf100f?w=500&auto=format&fit=crop&q=60", icon: "🏔️" },
      { name: "Kaspiy sohili", image: "https://images.unsplash.com/photo-1574676586192-b360ba6c885c?w=500&auto=format&fit=crop&q=60", icon: "🌊" },
    ],
  },
  Argentina: {
    title: "Argentina",
    capital: "Buenos-Ayres",
    pop: "46 mln",
    flag: "/argentina-flag.png",
    desc: "Argentina tango raqsi, futboli va tabiiy mo‘jizalari bilan mashhur Janubiy Amerika davlati.",
    touristPlaces: [
      { name: "Iguasu sharsharasi", image: "https://images.unsplash.com/photo-1538703012804-b74999aa11b9?w=500&auto=format&fit=crop&q=60", icon: "💦" },
      { name: "Patagoniya", image: "https://images.unsplash.com/photo-1558517286-8a9cb0b8c793?w=500&auto=format&fit=crop&q=60", icon: "🏔️" },
      { name: "Obelisk", image: "https://plus.unsplash.com/premium_photo-1754254812586-483ad70aa94e?w=500&auto=format&fit=crop&q=60", icon: "🗼" },
      { name: "La Boca", image: "https://images.unsplash.com/photo-1627423382562-1a68ab71bf9a?w=500&auto=format&fit=crop&q=60", icon: "🏘️" },
    ],
  },
  Portugal: {
    title: "Portugaliya",
    capital: "Lissabon",
    pop: "10 mln",
    flag: "/portugal-flag.png",
    desc: "Portugaliya okean bo‘yi, tarixiy shaharlari va mazali dengiz mahsulotlari bilan mashhur davlat.",
    touristPlaces: [
      { name: "Belem minorasi", image: "https://images.unsplash.com/photo-1682271630116-2fedc81ad13d?w=500&auto=format&fit=crop&q=60", icon: "🏰" },
      { name: "Portu shahri", image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=500&auto=format&fit=crop&q=60", icon: "🏙️" },
      { name: "Madeyra oroli", image: "https://images.unsplash.com/photo-1628413283166-a7666966d26b?w=500&auto=format&fit=crop&q=60", icon: "🏝️" },
      { name: "Sintra saroylari", image: "https://images.unsplash.com/photo-1565865735988-fd5752a02846?w=500&auto=format&fit=crop&q=60", icon: "🏛️" },
    ],
  },
  "United States of America": {
    title: "AQSH",
    capital: "Vashington",
    pop: "331 mln",
    flag: "data:image/png;base64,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",
    desc: "AQSH turli madaniyatlar uyg‘unlashgan dunyodagi eng qudratli davlatlardan biridir.",
    touristPlaces: [
      { name: "Ozodlik haykali", image: "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?w=500&auto=format&fit=crop&q=60", icon: "🗽" },
      { name: "Grand Canyon", image: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?w=500&auto=format&fit=crop&q=60", icon: "🏜️" },
      { name: "Times Square", image: "https://images.unsplash.com/photo-1548182880-8b7b2af2caa2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGltZXMlMjBzcXVhcmV8ZW58MHx8MHx8fDA%3D", icon: "🌃" },
      { name: "Golden Gate ko‘prigi", image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=500&auto=format&fit=crop&q=60", icon: "🌉" },
    ],
  },
};

export default function Map() {
  const [selectedGeo, setSelectedGeo] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [position, setPosition] = useState({ center: [10, 0], zoom: 1 });

  const handleCountryClick = useCallback((geo) => {
    const [lng, lat] = d3.geoCentroid(geo);
    setSelectedGeo(geo);
    setPanelOpen(true);
    setPosition({ center: [lng, lat + 10], zoom: 3 });
  }, []);

  const resetMap = useCallback(() => {
    setSelectedGeo(null);
    setPanelOpen(false);
    setPosition({ center: [10, 0], zoom: 1 });
  }, []);

  const handleMoveEnd = useCallback((pos) => {
    setTimeout(() => {
      setPosition(pos);
    }, 0);
  }, []);

  const countryKey = selectedGeo?.properties?.name || selectedGeo?.properties?.formal_en;
  const currentCountry = countryKey ? countryData[countryKey] : null;

  return (
    <div className="relative w-full h-screen bg-[#071a0e] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="absolute top-8 right-8 z-20">
        {!panelOpen ? (
          <div className="text-right">
            <h2 className="text-emerald-500 text-3xl font-black italic">Global Explorer</h2>
          </div>
        ) : (
          <button
            onClick={resetMap}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full transition-all shadow-lg"
          >
            ← WORLD VIEW
          </button>
        )}
      </div>

      {/* MAP SECTION */}
      <div className="flex-grow">
        <ComposableMap projectionConfig={{ scale: 200 }}>
          <ZoomableGroup
            center={position.center}
            zoom={position.zoom}
            onMoveEnd={handleMoveEnd}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isSelected = selectedGeo?.properties?.name === geo.properties.name;
                  const hasData = countryData[geo.properties.name] || countryData[geo.properties.formal_en];

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={() => handleCountryClick(geo)}
                      style={{
                        default: {
                          fill: isSelected ? "#10b981" : hasData ? "#1a4d2e" : "#0d1a12",
                          stroke: "#10b981",
                          strokeWidth: 0.3,
                          outline: "none",
                        },
                        hover: {
                          fill: "#10b981",
                          cursor: "pointer",
                          outline: "none",
                        },
                        pressed: {
                          outline: "none",
                        }
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* BOTTOM PANEL */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute bottom-0 left-0 right-0 bg-white z-30 rounded-t-3xl overflow-y-auto shadow-2xl"
            style={{ maxHeight: "65vh" }}
          >
            <button
              onClick={resetMap}
              className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors z-40"
            >
              <BiExitFullscreen className="text-xl" />
            </button>

            {currentCountry ? (
              <div className="p-8">
                <h2 className="text-4xl font-bold text-gray-800 pr-12">
                  {currentCountry.title}
                </h2>

                <div className="flex items-center gap-4 mt-2 text-emerald-600 font-medium">
                  <span>📍 Poytaxt: {currentCountry.capital}</span>
                  <span>👥 Aholi: {currentCountry.pop}</span>
                </div>

                <p className="mt-6 text-gray-600 leading-relaxed text-lg">
                  {currentCountry.desc}
                </p>

                <h3 className="mt-8 mb-4 text-xl font-bold text-gray-700">
                  Diqqatga sazovor joylar:
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {currentCountry.touristPlaces.map((place, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ y: -5 }}
                      className="group"
                    >
                      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gray-100">
                        <Image
                          src={place.image}
                          alt={place.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <p className="mt-3 font-semibold text-gray-800 flex items-center gap-2">
                        <span className="text-xl">{place.icon}</span> {place.name}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-20 text-center text-gray-500">
                <p className="text-xl">Ma’lumot topilmadi</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}