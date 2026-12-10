import { useCallback, useEffect, useState } from "react";
import { StoreProvider, useStore } from "./store";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Team } from "./components/Team";
import { News } from "./components/News";
import { Gallery } from "./components/Gallery";
import { Join } from "./components/Join";
import { Contacts } from "./components/Contacts";
import { Footer, BackToTop } from "./components/Footer";
import { AdminApp } from "./admin/AdminApp";

const ADMIN_RE = /\/mediaadministrator\/?$/i;

function isAdminLocation() {
  return ADMIN_RE.test(decodeURIComponent(location.pathname)) || location.hash.toLowerCase().startsWith("#/mediaadministrator");
}

function YandexMetrika() {
  const { content } = useStore();
  const id = (content.metrikaId || "").replace(/\D/g, "");

  useEffect(() => {
    if (!id) return;
    const scriptId = "ym-script-" + id;
    if (document.getElementById(scriptId)) return;

    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "text/javascript";
    script.text =
      "(function(m,e,t,r,i,k,a){" +
      "m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};" +
      "m[i].l=1*new Date();" +
      "for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}" +
      "k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)" +
      "})(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=" + id + "', 'ym');" +
      "ym(" + Number(id) + ", 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:\"dataLayer\", accurateTrackBounce:true, trackLinks:true});";
    document.head.appendChild(script);

    const noscript = document.createElement("noscript");
    noscript.id = "ym-noscript-" + id;
    noscript.innerHTML = `<div><img src="https://mc.yandex.ru/watch/${id}" style="position:absolute; left:-9999px;" alt="" /></div>`;
    document.body.appendChild(noscript);

    return () => {
      script.remove();
      noscript.remove();
    };
  }, [id]);

  return null;
}

function Site() {
  return (
    <>
      <YandexMetrika />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-lime-500 focus:px-5 focus:py-3 focus:font-bold focus:text-forest-950"
      >
        Перейти к содержанию
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Team />
        <News />
        <Gallery />
        <Join />
        <Contacts />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  const [mode, setMode] = useState<"site" | "admin">(() => (isAdminLocation() ? "admin" : "site"));

  useEffect(() => {
    const onRoute = () => setMode(isAdminLocation() ? "admin" : "site");
    window.addEventListener("hashchange", onRoute);
    window.addEventListener("popstate", onRoute);
    return () => {
      window.removeEventListener("hashchange", onRoute);
      window.removeEventListener("popstate", onRoute);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    document.title =
      mode === "admin"
        ? "Панель медиацентра колледжа"
        : "Медиацентр колледжа Университета Вернадского";
  }, [mode]);

  const exitAdmin = useCallback(() => {
    const cleaned = decodeURIComponent(location.pathname).replace(ADMIN_RE, "") || "/";
    if (cleaned !== location.pathname) {
      history.replaceState({}, "", cleaned + location.search);
    } else if (location.hash) {
      history.replaceState({}, "", location.pathname + location.search);
    }
    setMode("site");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return <StoreProvider>{mode === "admin" ? <AdminApp onExit={exitAdmin} /> : <Site />}</StoreProvider>;
}
