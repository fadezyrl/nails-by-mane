import { Booking } from "./components/Booking";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Hours } from "./components/Hours";
import { Journal } from "./components/Journal";
import { Philosophy } from "./components/Philosophy";
import { Services } from "./components/Services";
import { Signature } from "./components/Signature";

export default function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <Services />
      <Journal />
      <Signature />
      <Experience />
      <Hours />
      <Booking />
    </main>
  );
}
