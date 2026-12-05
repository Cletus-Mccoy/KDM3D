import { Link } from 'react-router';
import SubpageShell from '../sections/SubpageShell';

export default function NotFoundPage() {
  return (
    <SubpageShell>
      <section className="section-light text-center" style={{ padding: '10rem var(--container-px) 8rem' }}>
        <h1 className="section-title">Pagina niet gevonden</h1>
        <p className="section-body mx-auto mb-8">Deze pagina bestaat niet (meer).</p>
        <Link to="/" className="hero-cta">
          Naar de startpagina
        </Link>
      </section>
    </SubpageShell>
  );
}
