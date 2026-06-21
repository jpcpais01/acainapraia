import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import InteractiveMenu from "@/components/InteractiveMenu";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <Story />
        <InteractiveMenu />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
