import { motion } from "framer-motion";
import { useLang, t } from "../i18n";

interface ExperienceItem {
  period: { fr: string; en: string };
  role: { fr: string; en: string };
  org: string;
  place: string;
  points: { fr: string[]; en: string[] };
  tags: { fr: string; en: string }[];
}

const experiences: ExperienceItem[] = [
  {
    period: { fr: "Juil. 2026 à sept. 2026", en: "Jul 2026 to Sep 2026" },
    role: { fr: "Stagiaire Relation Client & Digital", en: "Digital & Customer Relations Intern" },
    org: "CMARL",
    place: "Chavanoz, France",
    points: {
      fr: [
        "Support client multicanal (e-mail, WhatsApp Business) et conseil avant-vente technique.",
        "Administration Shopify : catalogue, fiches techniques et guide d'aide à la mesure.",
        "Chiffrage de devis sur-mesure et suivi logistique avec Geodis.",
      ],
      en: [
        "Multi-channel customer support (email, WhatsApp Business) and technical pre-sales advice.",
        "Shopify administration: catalogue, technical sheets and measuring guide.",
        "Custom quote pricing and logistics follow-up with Geodis.",
      ],
    },
    tags: [
      { fr: "Relation client", en: "Customer relations" },
      { fr: "Shopify", en: "Shopify" },
      { fr: "Figma", en: "Figma" },
      { fr: "Geodis", en: "Geodis" },
    ],
  },
  {
    period: { fr: "Nov. 2024 à sept. 2026", en: "Nov 2024 to Sep 2026" },
    role: { fr: "Développeur E-commerce", en: "E-commerce Developer" },
    org: "CMARL",
    place: "Lyon, France",
    points: {
      fr: [
        "Développement et personnalisation du site e-commerce Shopify (Liquid, HTML, CSS, JavaScript).",
        "Intégration d'options produit dynamiques pour les calculs de dimensions et de tarifs en temps réel.",
        "Optimisation UI/UX responsive, SEO et temps de chargement.",
      ],
      en: [
        "Built and customised the Shopify e-commerce store (Liquid, HTML, CSS, JavaScript).",
        "Integrated dynamic product options for real-time dimension and pricing calculations.",
        "Improved responsive UI/UX, SEO and page load performance.",
      ],
    },
    tags: [
      { fr: "Shopify", en: "Shopify" },
      { fr: "Liquid", en: "Liquid" },
      { fr: "JavaScript", en: "JavaScript" },
      { fr: "SEO", en: "SEO" },
    ],
  },
  {
    period: { fr: "Nov. 2025 à avr. 2026", en: "Nov 2025 to Apr 2026" },
    role: { fr: "Bénévole accompagnant numérique", en: "Volunteer Digital Mentor" },
    org: "Emmaüs Connect",
    place: "Lyon, France",
    points: {
      fr: [
        "Animation d'ateliers collectifs et de permanences individuelles d'apprentissage du numérique.",
        "Aide au diagnostic des besoins et orientation vers des solutions matérielles et de connexion.",
      ],
      en: [
        "Led group workshops and one-to-one sessions on everyday digital skills.",
        "Assessed needs and guided people toward affordable devices and connectivity options.",
      ],
    },
    tags: [
      { fr: "Pédagogie", en: "Teaching" },
      { fr: "Médiation numérique", en: "Digital inclusion" },
      { fr: "Écoute active", en: "Active listening" },
    ],
  },
];

const education = [
  {
    period: { fr: "2025 à 2028", en: "2025 to 2028" },
    title: { fr: "Bachelor Développeur Data & IA", en: "Bachelor in Data & AI Development" },
    org: "ECE Lyon",
  },
  {
    period: "2024",
    title: { fr: "Baccalauréat général, Maths & SI", en: "French Baccalaureate, Maths & Engineering Science" },
    org: "Lycée Charlie Chaplin",
  },
];

export default function Experience() {
  const { lang } = useLang();

  return (
    <section id="experience" className="experience-section">
      <div className="section-header">
        <div className="section-tag">
          <span className="slash">/</span> {t("PARCOURS", "BACKGROUND", lang)}
        </div>
        <h2 className="section-title-large">
          {t("Expérience & Formation", "Experience & Education", lang)}
        </h2>
      </div>

      <div className="experience-list">
        {experiences.map((item, idx) => (
          <motion.div
            key={`${item.org}-${item.role.en}`}
            className="experience-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="experience-period">{item.period[lang]}</div>
            <div className="experience-main">
              <h3 className="experience-role">{item.role[lang]}</h3>
              <div className="experience-org">{item.org} · {item.place}</div>
              <ul className="experience-points">
                {item.points[lang].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="experience-tags">
                {item.tags.map((tag) => (
                  <span key={tag.en} className="tag-chip">
                    {tag[lang]}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <h3 className="experience-subtitle">{t("Formation", "Education", lang)}</h3>
      <div className="education-list">
        {education.map((item) => (
          <div key={item.title.en} className="education-item">
            <div className="education-period">{typeof item.period === "string" ? item.period : item.period[lang]}</div>
            <div className="education-title">{item.title[lang]}</div>
            <div className="education-org">{item.org}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
