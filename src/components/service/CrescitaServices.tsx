import Link from "next/link";
import { crescitaServices } from "@/data/crescita-services";
import styles from "./CrescitaServices.module.scss";

const CrescitaServices = () => (
  <main className={styles.page}>
    <section className={styles.intro} aria-labelledby="services-title">
      <p className={styles.kicker}>Crescita Software · What we do</p>
      <h1 id="services-title">Technology built around <span>your next move.</span></h1>
      <div className={styles.introBottom}>
        <p>One team for the products, platforms, and systems your business needs to move forward.</p>
        <Link className={styles.contactLink} href="/dark/contact-us">Talk through a project <span aria-hidden="true">↗</span></Link>
      </div>
    </section>

    <section className={styles.serviceSection} aria-label="IT services">
      <div className={styles.sectionHeading}>
        <h2>Services</h2>
        <p>From a focused build to a long-term technology partner.</p>
      </div>
      <div className={styles.serviceList}>
        {crescitaServices.map((service) => (
          <article className={styles.service} key={service.slug}>
            <div className={styles.serviceTop}>
              <span className={styles.category}>{service.category}</span>
              <Link className={styles.openLink} href={`/dark/service-details/${service.slug}`} aria-label={`Explore ${service.title}`}>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <h3><Link href={`/dark/service-details/${service.slug}`}>{service.title}</Link></h3>
            <p>{service.summary}</p>
            <ul aria-label={`${service.title} includes`}>
              {service.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
            <Link className={styles.textLink} href={`/dark/service-details/${service.slug}`}>Explore this service <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
    </section>

    <section className={styles.closing}>
      <p>Have a project in mind?</p>
      <h2>Let’s make the next step clear.</h2>
      <Link href="/dark/contact-us">Contact Crescita <span aria-hidden="true">↗</span></Link>
    </section>
  </main>
);

export default CrescitaServices;
