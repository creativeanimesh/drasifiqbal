import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { PatientInfo } from "@/components/sections/PatientInfo";
import { Specializations } from "@/components/sections/Specializations";
import { WhyChoose } from "@/components/sections/WhyChoose";

export default function Home() {
  return (
    <>
      <Hero />
      <Credentials />
      <About />
      <Specializations />
      <Experience />
      <WhyChoose />
      <PatientInfo />
      <Contact />
    </>
  );
}
