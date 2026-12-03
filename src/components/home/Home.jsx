import React from "react";
import LogoImg from "../../assets/Runners/seru-seru-logo.webp";
import { EVENT } from "../../config/event";

const Home = () => (
  <section className="hero" id="home">
    <div className="container hero__inner">
      <h1 className="hero__brand">
        <img
          src={LogoImg}
          alt={`${EVENT.name}: ${EVENT.tagline}`}
          className="hero__logo"
          width="800"
          height="422"
        />
      </h1>

      <p className="hero__intro">
        <strong>{EVENT.headline}</strong> {EVENT.intro}
      </p>

      <ul className="hero__facts">
        <li className="hero__distance">{EVENT.distance}</li>
        <li className="hero__fact">
          <i className="bx bxs-calendar" aria-hidden="true"></i>
          {EVENT.date}
        </li>
        <li className="hero__fact">
          <i className="bx bxs-map" aria-hidden="true"></i>
          {EVENT.location}
        </li>
      </ul>

      <a href="#daftar" className="btn btn--yellow">
        Daftar Sekarang
      </a>
    </div>
  </section>
);

export default Home;
