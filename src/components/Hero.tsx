import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang, t } from "../i18n";
import { profile } from "../data/projects";

function ManifestoWord({ word, progress, range }: { word: string; progress: any; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="manifesto-word">
      {word}
    </motion.span>
  );
}

function ManifestoStatement() {
  const { lang } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.65", "end 0.25"],
  });

  const statementFr =
    "Du concept au lancement. Des produits numériques simples, performants et évolutifs, conçus avec clarté, rigueur architecturale et passion du design.";
  const statementEn =
    "From idea to launch. Clean, scalable digital products built to move fast, stay simple, and perform in real-world use, driven by clarity and intentional design.";

  const text = t(statementFr, statementEn, lang);
  const words = text.split(" ");

  return (
    <div ref={containerRef} className="manifesto-container">
      <p className="manifesto-paragraph">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <ManifestoWord
              key={i}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </p>
    </div>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section id="top" className="hero-section">
      <div className="hero-stage">
        <motion.img
          src={`${baseUrl}3d-star.png`}
          alt=""
          aria-hidden="true"
          className="hero-3d-star"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        />

        <motion.img
          src={`${baseUrl}3d-bolt.png`}
          alt=""
          aria-hidden="true"
          className="hero-3d-bolt"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        <motion.h1
          className="hero-giant-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-title-line">SO<span className="kern-f">F</span>TWARE</span>
          <span className="hero-title-line">DEVELOPER</span>
        </motion.h1>

        <motion.div
          className="hero-portrait-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={profile.avatar}
            alt={profile.fullName}
            className="hero-portrait-img"
          />
        </motion.div>
      </div>

      <div className="hero-bottom-bar">
        <div className="hero-copyright">©{new Date().getFullYear()}</div>
        <div className="hero-bottom-right-group">
          <div className="hero-tag-right">
            / {t("CRÉATEUR DEPUIS 2025", "CREATING SINCE 2025", lang)}
          </div>
        </div>
      </div>

      <motion.div
        className="hey-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="hey-title">{t("Hey !", "Hey !", lang)}</h2>

        <div className="hey-grid">
          <div className="hey-col-left">
            <p className="hey-bold-intro">
              {t(
                "Je suis Abdu, étudiant en Bachelor Développeur Data & IA à l'ECE Lyon et créateur de CinéLyon.",
                "I'm Abdu, a Data & AI Bachelor student at ECE Lyon and the creator of CinéLyon.",
                lang
              )}
            </p>
          </div>

          <div className="hey-col-right">
            <p className="hey-light-bio">
              {t(
                "Je conçois des applications web, mobiles iOS/Android et des logiciels desktop sur mesure. Autonome et rigoureux, je cherche un stage de 2 mois en développement logiciel pour mettre mes compétences au service de vos projets.",
                "I build web apps, iOS/Android mobile apps and custom desktop software. Autonomous and rigorous, I'm looking for a two-month software development internship to put my skills to work on your projects.",
                lang
              )}
            </p>

            <a href="#projects" className="hey-get-started">
              <span>{t("Découvrir mes réalisations", "Explore My Work", lang)}</span>
            </a>
          </div>
        </div>
      </motion.div>

      <ManifestoStatement />
    </section>
  );
}
