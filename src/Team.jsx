import React from "react";
import "./team.css";

const people = [
  {
    "name": "Yrsa Kistrup",
    "role": "Building Performance Lead",
    "bio": "Maps how portfolio teams compare building records before selecting sites for a closer engineering audit.",
    "image": "/team-portraits/yrsa-kistrup.jpg"
  },
  {
    "name": "Rami Qaddoumi",
    "role": "Portfolio Data Lead",
    "bio": "Defines how meter coverage, building use, and uncertainty stay visible when audit candidates are compared.",
    "image": "/team-portraits/rami-qaddoumi.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-retrofitrank" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Copenhagen, Denmark</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the RetrofitRank team</Heading>
          <p>The perspectives behind RetrofitRank’s approach to prioritizing engineering audits.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
