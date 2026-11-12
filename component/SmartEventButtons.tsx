"use client";

import { useEffect, useState } from "react";

type Device = "android" | "ios" | "desktop";

/*
|--------------------------------------------------------------------------
| CONFIGURATION DU LIEU
|--------------------------------------------------------------------------
*/

const VENUE = {
  name: "Hôtel Azur Bastos",
  address: "Bastos, Yaoundé, Cameroun",
  latitude: 3.8982,
  longitude: 11.5076,
  coordinates: "3.8982,11.5076",
};

/*
|--------------------------------------------------------------------------
| CONFIGURATION DU MARIAGE
|--------------------------------------------------------------------------
*/

const WEDDING = {
  title: "Mariage Donald Kevin & Marie",
  date: "12 décembre 2026",
  start: "15h00",
  end: "02h00",
};

/*
|--------------------------------------------------------------------------
| LIENS GOOGLE MAPS
|--------------------------------------------------------------------------
*/

const destination = `${VENUE.latitude},${VENUE.longitude}`;

const mapsQuery = encodeURIComponent(
  `${VENUE.name}, ${VENUE.address} (${destination})`
);

/* Google Maps Web */

const googleMapsWeb =
  "https://www.google.com/maps/dir/?api=1" +
  `&destination=${encodeURIComponent(destination)}` +
  "&travelmode=driving";

/* Android */

const androidMaps =
  `geo:${destination}?q=${destination}` +
  `(${encodeURIComponent(VENUE.name)})`;

/* iPhone / iPad - Google Maps */

const iosGoogleMaps =
  `comgooglemaps://?daddr=${destination}` +
  "&directionsmode=driving";

/* Apple Plans */

const appleMaps =
  "https://maps.apple.com/?" +
  `ll=${destination}` +
  `&q=${encodeURIComponent(VENUE.name)}`;

/*
|--------------------------------------------------------------------------
| GOOGLE CALENDAR
|--------------------------------------------------------------------------
|
| Africa/Douala = UTC+1
|
| Début : 12 décembre 2026 à 15h00 locale
| UTC : 12 décembre à 14h00
|
| Fin : 13 décembre à 02h00 locale
| UTC : 13 décembre à 01h00
|--------------------------------------------------------------------------
*/

const calendarUrl =
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: WEDDING.title,
    dates: "20261212T140000Z/20261213T010000Z",
    ctz: "Africa/Douala",
    location: `${VENUE.name}, ${VENUE.address}`,
    details:
      "Mariage de Donald Kevin & Marie.\n\n" +
      "15h00 – Cérémonie\n" +
      "17h30 – Cocktail\n" +
      "19h00 – Réception\n" +
      "21h30 – Première danse\n" +
      "22h00 – Soirée dansante\n\n" +
      `Lieu : ${VENUE.name}\n` +
      `Adresse : ${VENUE.address}\n` +
      `GPS : ${VENUE.coordinates}`,
  }).toString();

/*
|--------------------------------------------------------------------------
| CALENDRIER APPLE / OUTLOOK (.ICS)
|--------------------------------------------------------------------------
*/

const icsContent = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Donald Kevin et Marie//Mariage//FR",
  "CALSCALE:GREGORIAN",
  "BEGIN:VEVENT",
  "UID:mariage-donald-kevin-marie-20261212",
  "DTSTAMP:20261110T110000Z",
  "DTSTART:20261212T140000Z",
  "DTEND:20261213T010000Z",
  "SUMMARY:Mariage Donald Kevin & Marie",
  `LOCATION:${VENUE.name}\\, ${VENUE.address}`,
  `GEO:${VENUE.latitude};${VENUE.longitude}`,
  "DESCRIPTION:Mariage de Donald Kevin & Marie.\\n15h00 - Ceremonie.\\n17h30 - Cocktail.\\n19h00 - Reception.\\n21h30 - Premiere danse.\\n22h00 - Soiree dansante.",
  "END:VEVENT",
  "END:VCALENDAR",
].join("\r\n");

const icsUrl =
  `data:text/calendar;charset=utf-8,${encodeURIComponent(
    icsContent
  )}`;

/*
|--------------------------------------------------------------------------
| DÉTECTION DE L'APPAREIL
|--------------------------------------------------------------------------
*/

export default function SmartEventButtons() {
  const [device, setDevice] = useState<Device>("desktop");

  useEffect(() => {
    const userAgent = navigator.userAgent || "";

    const isAndroid = /Android/i.test(userAgent);

    const isIOS =
      /iPhone|iPad|iPod/i.test(userAgent) ||
      (navigator.platform === "MacIntel" &&
        navigator.maxTouchPoints > 1);

    if (isAndroid) {
      setDevice("android");
    } else if (isIOS) {
      setDevice("ios");
    } else {
      setDevice("desktop");
    }
  }, []);

  /*
  |--------------------------------------------------------------------------
  | OUVRIR GOOGLE MAPS
  |--------------------------------------------------------------------------
  */

  const handleMaps = () => {
    if (device === "android") {
      window.location.href = androidMaps;

      window.setTimeout(() => {
        window.location.href = googleMapsWeb;
      }, 1200);

      return;
    }

    if (device === "ios") {
      window.location.href = iosGoogleMaps;

      window.setTimeout(() => {
        window.location.href = appleMaps;
      }, 1200);

      return;
    }

    window.open(
      googleMapsWeb,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /*
  |--------------------------------------------------------------------------
  | OUVRIR LE CALENDRIER
  |--------------------------------------------------------------------------
  */

  const handleCalendar = () => {
    if (device === "ios") {
      window.location.href = icsUrl;
      return;
    }

    window.open(
      calendarUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /*
  |--------------------------------------------------------------------------
  | AFFICHAGE
  |--------------------------------------------------------------------------
  */

  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">

      {/* BOUTON GOOGLE MAPS */}

      <button
        type="button"
        onClick={handleMaps}
        className="
          w-full
          max-w-xs
          rounded-2xl
          border
          border-[#D8C7A3]
          bg-[#A8B5A2]
          px-6
          py-4
          text-sm
          font-medium
          text-white
          shadow-lg
          transition
          duration-300
          hover:scale-[1.02]
          hover:shadow-xl
          active:scale-95
        "
      >
        📍
        <span className="ml-2">
          Voir Hôtel Azur Bastos
        </span>
      </button>

      {/* BOUTON CALENDRIER */}

      <button
        type="button"
        onClick={handleCalendar}
        className="
          w-full
          max-w-xs
          rounded-2xl
          border
          border-[#D8C7A3]
          bg-[#F8F6F1]
          px-6
          py-4
          text-sm
          font-medium
          text-[#6F746C]
          shadow-lg
          transition
          duration-300
          hover:scale-[1.02]
          hover:shadow-xl
          active:scale-95
        "
      >
        📅
        <span className="ml-2">
          Ajouter au calendrier
        </span>
      </button>

    </div>
  );
}