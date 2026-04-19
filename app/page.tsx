import Header from "@/components/ui/Header";
import HeroScroll from "@/components/canvas/HeroScroll";
import DestinationGlobe from "@/components/media/DestinationGlobe";
import PackageGrid from "@/components/ui/PackageGrid";
import BookingForm from "@/components/ui/BookingForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-accent selection:text-white pb-32">
      <Header />
      <HeroScroll />
      <DestinationGlobe />
      <PackageGrid />
      <BookingForm />
      <footer className="text-center py-12 text-foreground/50 text-sm tracking-widest uppercase">
        © {new Date().getFullYear()} Sayohatchi. All rights reserved.
      </footer>
    </main>
  );
}
