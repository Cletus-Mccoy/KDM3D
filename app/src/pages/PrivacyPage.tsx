import SubpageShell from '../sections/SubpageShell';
import { CONTACT_EMAIL } from '../site';

const blocks: { title: string; text: string[] }[] = [
  {
    title: 'Wie is verantwoordelijk?',
    text: [
      `Kadans Konsult BV, Bergenhof 54, 3111 Rotselaar, België, ondernemingsnummer BE 0803.578.880. Vragen over je gegevens: ${CONTACT_EMAIL}.`,
    ],
  },
  {
    title: 'Welke gegevens, en waarvoor?',
    text: [
      'Als je het contactformulier gebruikt, ontvang ik je naam, e-mailadres, onderwerp, bericht en de pagina waarvoor je schreef. Mail je rechtstreeks, dan ontvang ik wat je in die mail zet.',
      'Ik gebruik die gegevens enkel om je vraag te beantwoorden en een eventuele offerte of samenwerking voor te bereiden. De rechtsgrond is het nemen van stappen op jouw vraag vóór een overeenkomst, en anders mijn gerechtvaardigd belang om vragen te beantwoorden.',
    ],
  },
  {
    title: 'Wie verwerkt ze mee?',
    text: [
      'Het formulier wordt verwerkt door Formspree, een dienstverlener in de Verenigde Staten. Wat je in het formulier invult, wordt dus ook buiten de Europese Economische Ruimte verwerkt. Meer daarover lees je in het privacybeleid van Formspree (formspree.io/legal/privacy-policy).',
      'De website loopt via Cloudflare, dat technische gegevens zoals je IP-adres verwerkt om de site te leveren en te beveiligen.',
      'Onze e-mail loopt via Google, dat gegevens ook buiten de Europese Economische Ruimte kan verwerken.',
      'Ik verkoop je gegevens niet.',
    ],
  },
  {
    title: 'Hoe lang bewaar ik ze?',
    text: ['Vragen die niet tot een opdracht leiden, bewaar ik tot 12 maanden na het laatste contact. Wordt je vraag een opdracht, dan gelden de wettelijke bewaartermijnen voor de boekhouding.'],
  },
  {
    title: 'Cookies en meting',
    text: [
      'Deze website plaatst zelf geen cookies en gebruikt geen analyse- of advertentiediensten. Lettertypes en afbeeldingen komen van de website zelf.',
    ],
  },
  {
    title: 'Een beveiligingsprobleem melden',
    text: [
      `Zie je een kwetsbaarheid in deze website? Meld ze via ${CONTACT_EMAIL}. Geef me de kans om ze op te lossen voor je ze openbaar maakt.`,
    ],
  },
  {
    title: 'Je rechten',
    text: [
      `Je kan je gegevens inzien, laten verbeteren of wissen, de verwerking laten beperken, bezwaar maken en een kopie vragen. Stuur daarvoor een mail naar ${CONTACT_EMAIL}.`,
      'Ben je niet tevreden, dan kan je klacht indienen bij de Gegevensbeschermingsautoriteit (gegevensbeschermingsautoriteit.be).',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <SubpageShell>
      <section className="section-light" style={{ padding: '9rem var(--container-px) 6rem' }}>
        <div className="max-w-2xl mx-auto">
          <h1 className="section-title">Privacyverklaring</h1>
          {blocks.map((block) => (
            <div key={block.title} className="mb-10">
              <h2 className="text-xl font-bold mb-3">{block.title}</h2>
              {block.text.map((t) => (
                <p key={t} className="section-body mb-3">
                  {t}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </SubpageShell>
  );
}
