import Link from "next/link";
import type { CrescitaService } from "@/data/crescita-services";
import styles from "./CrescitaServices.module.scss";

const CrescitaServiceDetail = ({ service }: { service: CrescitaService }) => (
  <main className={styles.page}>
    <section className={styles.intro} aria-labelledby="service-title">
      <p className={styles.kicker}><Link href="/dark/services">Services</Link> / {service.category}</p>
      <h1 id="service-title">{service.title}<span>.</span></h1>
      <div className={styles.introBottom}>
        <p>{service.summary}</p>
        <Link className={styles.contactLink} href="/dark/contact-us">Discuss your project <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
    <section className={styles.detailBody}>
      <div><p className={styles.detailLabel}>How we help</p><p className={styles.detailCopy}>{service.detail}</p></div>
      <div className={styles.detailIncludes}>
        <p className={styles.detailLabel}>Typical work includes</p>
        <ul>{service.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
      </div>
    </section>
    <section className={styles.closing}>
      <p>Next step</p>
      <h2>Tell us what you’re building.</h2>
      <Link href="/dark/contact-us">Start a conversation <span aria-hidden="true">↗</span></Link>
      <Link className={styles.backLink} href="/dark/services">See all services</Link>
    </section>
  </main>
);

export default CrescitaServiceDetail;
