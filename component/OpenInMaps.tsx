"use client";

type OpenInMapsProps = {
  latitude: number;
  longitude: number;
  label?: string;
};

export default function OpenInMaps({
  latitude,
  longitude,
  label = "Ouvrir dans Maps",
}: OpenInMapsProps) {

  const openMaps = () => {
    const destination = `${latitude},${longitude}`;

    const userAgent = navigator.userAgent || navigator.vendor || "";

    const isIOS =
      /iPad|iPhone|iPod/.test(userAgent) ||
      (navigator.platform === "MacIntel" &&
        navigator.maxTouchPoints > 1);

    const isAndroid = /Android/i.test(userAgent);

    if (isIOS) {
      // Apple Plans
      const url = `https://maps.apple.com/?daddr=${encodeURIComponent(
        destination
      )}&dirflg=d`;

      window.location.href = url;
      return;
    }

    if (isAndroid) {
      // Google Maps Android
      const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        destination
      )}&travelmode=driving`;

      window.location.href = url;
      return;
    }

    // Ordinateur : Google Maps Web
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      destination
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <button type="button" onClick={openMaps}>
      {label}
    </button>
  );
}