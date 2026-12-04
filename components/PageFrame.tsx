import ChatWidget from "./ChatWidget";
import Experience from "./Experience";
import Footer from "./Footer";
import Nav from "./Nav";
import PageMotion from "./PageMotion";

/** Everything around an inner page's own sections. No preloader: these open straight away. */
export default function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main className="pg">{children}</main>
      <Footer />
      <ChatWidget />
      <Experience />
      <PageMotion />
    </>
  );
}
