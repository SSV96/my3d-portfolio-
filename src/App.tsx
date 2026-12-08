"use client";
import {
  Hero,
  Navbar,
  About,
  Tech,
  Experience,
  // Works,
  Contact,
  Certifications,
  Achievements,
} from "./components";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import mixpanel from "./lib/mixpanel";

const StarsCanvas = dynamic(
  () => import("./components/canvas/Stars").then((module) => module.default),
  { ssr: false },
);
function App() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_MIXPANEL_TOKEN) {
      mixpanel.track("Page Viewed", { page: "Home" });
    }
    //     mixpanel.identify(user.id);
    // mixpanel.people.set({
    //   $email: user.email,
    //   $name: user.name, })

  }, [])
  return (
    <>
      <div className="relative z-0 bg-primary">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        {/* <Works /> */}
        <Certifications />
        <Achievements />
        <div className="relaive z-0">
          <Contact />
          {/* <StarsCanvas /> */}
        </div>
      </div>
    </>
  );
}

export default App;
