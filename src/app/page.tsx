import Navbar from "@/components/Navbar";
import SequenceContainer from "@/components/SequenceContainer";

export default function Home() {
  return (
    <main className="min-h-screen bg-bb-black font-sans selection:bg-bb-matcha selection:text-white">
      <Navbar />
      <SequenceContainer />
    </main>
  );
}
