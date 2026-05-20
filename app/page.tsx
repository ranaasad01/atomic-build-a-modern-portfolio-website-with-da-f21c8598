export const dynamic = "force-dynamic";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Footer />
      <Navbar />
      <ThemeProvider>
        <></>
      </ThemeProvider>
    </main>
  );
}
