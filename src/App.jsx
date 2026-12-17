import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/header/Header";
import Home from "./components/home/Home";
import Tickets from "./components/tickets/Tickets";
import Benefits from "./components/tickets/Benefits";
import SizeChart from "./components/tickets/SizeChart";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import ScrollUp from "./components/scrollUp/ScrollUp";

const App = () => {
  // Disimpan di sini supaya kartu harga bisa langsung mengisi paket di form.
  const [paket, setPaket] = useState("single");

  useEffect(() => {
    // Link langsung seperti /#daftar: elemennya baru ada setelah React merender.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();

    const script = document.createElement("script");
    script.innerHTML = `
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod
            ? n.callMethod.apply(n, arguments)
            : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(
        window,
        document,
        "script",
        "https://connect.facebook.net/en_US/fbevents.js"
      );
      fbq("init", "1593896754910524");
      fbq("track", "PageView");
    `;
    document.head.appendChild(script);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Home />
        <Tickets onSelect={setPaket} />
        <Benefits />
        <SizeChart />
        <Contact paket={paket} onPaketChange={setPaket} />
      </main>
      <Footer />
      <ScrollUp />
    </>
  );
};

export default App;
