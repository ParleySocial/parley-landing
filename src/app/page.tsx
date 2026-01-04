import Hero from "@/components/landing/Hero";
import LiveDebates from "@/components/landing/LiveDebates";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <Hero />
      <LiveDebates />
    </div>
  );
}
