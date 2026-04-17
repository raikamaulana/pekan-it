import PenutupanSeminar from "@/components/seminar/PenutupanSeminar";
import Seminar from "@/components/seminar/Seminar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero heading="Daftar Seminar" category="dan Workshop" />
      <Seminar />
      {/* <PenutupanSeminar /> */}
    </>
  );
}
