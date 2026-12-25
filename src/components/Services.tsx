import { motion } from "framer-motion";
import { useLang, t } from "../i18n";
import { services } from "../data/projects";

export default function Services() {
  const { lang } = useLang();

  return (
    <section id="services" className="services-section">
      <div className="section-header">
        <h2 className="section-title-large">{t("Services", "Services", lang)}</h2>
      </div>

      <div className="services-list-rows">
        {services.map((item, idx) => (
          <motion.div
            key={item.id}
            className="service-row"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="service-row-main">
              <h3 className="service-row-title">{item.title[lang]}</h3>
              <p className="service-row-desc">{item.description[lang]}</p>
            </div>
            <div className="service-row-tags">
              {item.tags.join("  •  ")}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
