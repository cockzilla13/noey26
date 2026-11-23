/*import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
*/

/*import Navbar from "@/component/Navbar";
import Hero from "@/component/Hero";
import Story from "@/component/Story";
import Gallery from "@/component/Gallery";
import Program from "@/component/Program";
import RSVP from "@/component/RSVP";
import MusicPlayer from "@/component/MusicPlayer";
import FloatingPetals from "@/component/FloatingPetals";
import GuestBook from "@/component/GuestBook";
import Footer from "@/component/Footer";

export default function Home() {
  return (
    <>
	  
      <Navbar />
      <Hero />
	  <Story />
	  <Gallery />
	  <Program />
	  <RSVP />
	  <MusicPlayer />
	  <GuestBook />
	  <FloatingPetals />
	  <Footer />
    </>
  );
}*


"use client";

import { useEffect, useState } from "react";

import Loader from "@/component/Loader";

import Navbar from "@/component/Navbar";

import Hero from "@/component/Hero";

import Story from "@/component/Story";

import Gallery from "@/component/Gallery";

import Program from "@/component/Program";

import RSVP from "@/component/RSVP";

import GuestBook from "@/component/GuestBook";

import Footer from "@/component/Footer";

import FloatingPetals from "@/component/FloatingPetals";

import MusicPlayer from "@/component/MusicPlayer";
import { trackVisitor } from "@/lib/trackVisitor";

export default function Home(){

/*const [enter,setEnter]=useState(false);

if(!enter){

return(

<Loader

onEnter={()=>setEnter(true)}

/>

)

}*

const [loaded, setLoaded] = useState(false);

if (!loaded) {
  return <Loader onFinish={() => setLoaded(true)} />;
}
useEffect(() => {

 trackVisitor("home");

}, []);
return(

<>

<FloatingPetals/>

<MusicPlayer/>

<Navbar/>

<Hero/>

<Story/>

<Gallery/>

<Program/>

<RSVP/>

<GuestBook/>

<Footer/>

</>

)

}*


"use client";

import { useEffect, useState } from "react";

import Loader from "@/component/Loader";
import Navbar from "@/component/Navbar";
import Hero from "@/component/Hero";
import Story from "@/component/Story";
import Gallery from "@/component/Gallery";
import Program from "@/component/Program";
import RSVP from "@/component/RSVP";
import GuestBook from "@/component/GuestBook";
import Footer from "@/component/Footer";
import FloatingPetals from "@/component/FloatingPetals";
import MusicPlayer from "@/component/MusicPlayer";

import { trackVisitor } from "@/lib/trackVisitor";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Suivi des visiteurs
  useEffect(() => {
    trackVisitor("home");
  }, []);

  // Affichage du Loader
  if (!loaded) {
    return (
      <Loader
        onFinish={() => setLoaded(true)}
      />
    );
  }

  // Affichage du site
  return (
    <>
      <FloatingPetals />

      <MusicPlayer />

      <Navbar />

      <Hero />

      <Story />

      <Gallery />

      <Program />

      <RSVP />

      <GuestBook />

      <Footer />
    </>
  );
}*/

"use client";

import { useEffect, useState } from "react";

import Loader from "@/component/Loader";
import WeddingNotice from "@/component/WeddingNotice";

import Navbar from "@/component/Navbar";
import Hero from "@/component/Hero";
import Story from "@/component/Story";
import Gallery from "@/component/Gallery";
import Program from "@/component/Program";
import RSVP from "@/component/RSVP";
import GuestBook from "@/component/GuestBook";
import Footer from "@/component/Footer";
import FloatingPetals from "@/component/FloatingPetals";
import MusicPlayer from "@/component/MusicPlayer";

import { trackVisitor } from "@/lib/trackVisitor";

type PageStage = "loader" | "notice" | "site";

export default function Home() {
  const [stage, setStage] = useState<PageStage>("loader");

  // Suivi des visiteurs
  useEffect(() => {
    trackVisitor("home");
  }, []);

  // 1. Page d'entrée
  if (stage === "loader") {
    return (
      <Loader
        onFinish={() => setStage("notice")}
      />
    );
  }

  // 2. Page d'information sur l'urne
  if (stage === "notice") {
    return (
      <WeddingNotice
        onContinue={() => setStage("site")}
      />
    );
  }

  // 3. Site principal
  return (
    <>
      <FloatingPetals />

      <MusicPlayer />

      <Navbar />

      <Hero />

      <Story />

      <Gallery />

      <Program />

      <RSVP />

      <GuestBook />

      <Footer />
    </>
  );
}