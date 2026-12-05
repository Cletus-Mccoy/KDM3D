import { Link } from 'react-router';
import { PACKAGE_PATH } from '../site';

export default function PackageTeaser() {
  return (
    <section
      id="ai-server"
      className="section-dark text-center"
      style={{ padding: 'var(--section-py) var(--container-px)' }}
    >
      <div className="max-w-3xl mx-auto">
        <p className="section-label">Nieuw pakket</p>
        <h2 className="section-title">Je eigen AI- en kantoorserver, in huis</h2>
        <p className="text-lg leading-relaxed mb-8 text-white/80">
          Een AI-assistent en kantooromgeving op hardware die van jou is: installatie, en onderhoud als je dat wil. De intake is gratis.
        </p>
        <Link to={PACKAGE_PATH} className="hero-cta">
          Bekijk het pakket
        </Link>
      </div>
    </section>
  );
}
