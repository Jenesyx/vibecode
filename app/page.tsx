import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import Craftsmanship from "@/components/Craftsmanship";
import Specs from "@/components/Specs";
import Manifesto from "@/components/Manifesto";
import Reserve from "@/components/Reserve";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Collection />
        <Craftsmanship />
        <Specs />
        <Manifesto />
        <Reserve />
      </main>
      <Footer />
    </>
  );
}
