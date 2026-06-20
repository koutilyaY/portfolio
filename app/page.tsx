import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";
import { logVisit } from "@/lib/analytics";

// Render dynamically so the server-side visit log always runs.
export const dynamic = "force-dynamic";

export default async function Home() {
  await logVisit("/");

  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
