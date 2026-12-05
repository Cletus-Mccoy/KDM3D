import Contact from '../sections/Contact';
import SubpageShell from '../sections/SubpageShell';
import { FORM_ID, PACKAGE_PUBLISHED } from '../site';

// CONCEPT: scope and promises below need the owner's confirmation before publishing.
const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Wat zit erin', href: '#inbegrepen' },
  { label: 'Prijs', href: '#prijs' },
  { label: 'Contact', href: '#contact' },
];

const installation = [
  'Intake en controle van je hardware, netwerk en wensen',
  'Een AI-assistent met een open taalmodel dat op je eigen server draait',
  'Bestanden delen en samen aan documenten werken',
  'Gebruikersaccounts en beveiligde toegang, ook van buiten kantoor als je dat wil',
  'Back-ups, met een hersteltest bij oplevering',
  'Korte uitleg voor je team en documentatie van de opstelling',
];

const care = [
  'Beveiligings- en software-updates',
  'Opvolgen of de diensten draaien en de back-ups slagen',
  'Hulp bij problemen en kleine aanpassingen',
  'Nieuwe AI-modellen in overleg, als je hardware ze aankan',
];

const steps = [
  ['Intake', 'Wat wil je doen, met hoeveel mensen en met welke gegevens?'],
  ['Voorstel', 'Je krijgt een voorstel met de benodigde hardware, de aanpak en de prijs.'],
  ['Installatie', 'Ik zet de server op, test de back-ups en leg je team uit hoe het werkt.'],
  ['Onderhoud', 'Daarna hou ik de server maandelijks bij.'],
];

const faq = [
  [
    'Is een eigen AI even sterk als de grote clouddiensten?',
    'Meestal niet. Modellen die lokaal draaien zijn doorgaans kleiner. Voor samenvatten, herschrijven en zoeken in eigen teksten kunnen ze volstaan; tijdens de intake bekijken we dat met jouw voorbeelden.',
  ],
  [
    'Welke hardware heb ik nodig?',
    'Dat hangt af van het aantal gebruikers en het model; voor vlotte AI is meestal een geschikte grafische kaart nodig. Heb je al een toestel, dan kijk ik eerst of dat volstaat.',
  ],
  [
    'Blijven mijn gegevens binnen?',
    'De AI-verwerking en je bestanden staan op je eigen server. Toegang van buitenaf, back-ups op een tweede locatie en mijn onderhoud op afstand stellen we samen in en leggen we schriftelijk vast.',
  ],
  [
    'Wat als ik het onderhoud stopzet?',
    'De hardware en je gegevens blijven van jou. Je krijgt de documentatie zodat jij of iemand anders het beheer kan overnemen.',
  ],
];

function Price({ title, unit }: { title: string; unit: string }) {
  return (
    <div className="rounded-lg bg-white p-8 text-center">
      <h3 className="text-lg font-bold mb-3">{title}</h3>
      <p className="text-3xl font-bold mb-1">
        {PACKAGE_PUBLISHED ? 'Op aanvraag' : '€ [PLAATSHOUDER]'}
      </p>
      <p className="section-body mx-auto">{unit}</p>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg bg-white p-8">
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <ul className="list-disc pl-5 space-y-2 section-body">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

const pad = { padding: '5rem var(--container-px)' };

export default function PackagePage() {
  return (
    <SubpageShell links={navLinks}>
      <section className="section-dark text-center" style={{ padding: '9rem var(--container-px) 5rem' }}>
        <div className="max-w-3xl mx-auto">
          {!PACKAGE_PUBLISHED && (
            <p className="inline-block mb-6 rounded-full bg-white px-4 py-1 text-sm font-bold text-[#2B2D42]">
              CONCEPT — nog niet gepubliceerd
            </p>
          )}
          <h1 className="section-title">Je eigen AI- en kantoorserver, in huis</h1>
          <p className="text-lg leading-relaxed mb-8 text-white/80">
            Ik installeer een privé AI-assistent en kantooromgeving op hardware die van jou is, en
            hou ze daarna bij. Eén installatie, plus een maandelijkse onderhoudsbijdrage.
          </p>
          <a href="#contact" className="hero-cta">
            Vraag een intake aan
          </a>
        </div>
      </section>

      <section className="section-light" style={pad}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Voor wie?</h2>
          <p className="section-body">
            Voor zelfstandigen en kleine teams die AI willen gebruiken, maar hun offertes,
            tekeningen, dossiers of klantgegevens liever niet naar een externe AI-dienst sturen, en
            die zelf eigenaar willen zijn van hun hardware en bestanden.
          </p>
        </div>
      </section>

      <section id="inbegrepen" className="section-paper" style={pad}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Wat zit erin?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <List title="Installatie (eenmalig)" items={installation} />
            <List title="Onderhoud (maandelijks)" items={care} />
          </div>
          <p className="section-body mx-auto mt-6 text-center">
            Niet inbegrepen: de hardware zelf, eventuele licenties van derden, elektriciteit en
            internetverbinding.
          </p>
        </div>
      </section>

      <section className="section-light" style={pad}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Zo verloopt het</h2>
          <ol className="space-y-8">
            {steps.map(([title, text], i) => (
              <li key={title} className="process-step" data-step={`0${i + 1}`}>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="section-body">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="prijs" className="section-paper" style={pad}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Prijs</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            <Price title="Installatie" unit="eenmalig, excl. btw en hardware" />
            <Price title="Onderhoud" unit="per maand, excl. btw" />
          </div>
        </div>
      </section>

      <section className="section-light" style={pad}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Veelgestelde vragen</h2>
          {faq.map(([q, a]) => (
            <details key={q} className="mb-3 rounded-lg bg-white p-5">
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="section-body mt-3">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <Contact
        formId={FORM_ID}
        track="server"
        defaultSubject="Privé AI- en kantoorserver"
        title="Benieuwd of dit bij je past?"
        description="Vertel kort met hoeveel mensen je werkt en wat je met de server wil doen. De intake is vrijblijvend."
      />
    </SubpageShell>
  );
}
