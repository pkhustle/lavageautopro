import Link from 'next/link';
import { Container } from '../../components/ui/container';
import { Button } from '../../components/ui/button';
import { Breadcrumbs } from '../../components/ui/breadcrumbs';
import { SITE_CONFIG } from '../../lib/constants';
import { generateBreadcrumbSchema } from '../../lib/seo';

const PAGE_URL = `${SITE_CONFIG.url}/facture-lavage-auto`;
const TITLE = 'Facture de lavage auto : quoi vérifier, avec un exemple';
const DESCRIPTION =
  "Ce qu'une facture de lavage auto doit contenir au Québec pour vos taxes et votre comptable, selon le montant. Avec un exemple calculé.";
const IMAGE = `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    locale: 'fr_CA',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    images: [{ url: IMAGE, width: 1280, height: 853, alt: SITE_CONFIG.name }],
  },
};

const REQUIREMENTS = [
  {
    amount: 'Moins de 100 $',
    items: [
      "le nom de l'entreprise de lavage",
      'la date',
      'le total',
      'pour la TVQ : le montant de la taxe et une description du service',
    ],
  },
  {
    amount: 'De 100 $ à 499,99 $',
    items: [
      'tout ce qui précède',
      'le montant de la TPS et de la TVQ',
      "les numéros de TPS et de TVQ de l'entreprise de lavage",
    ],
  },
  {
    amount: '500 $ et plus',
    note: 'Par exemple, plusieurs véhicules le même jour.',
    items: [
      'tout ce qui précède',
      'votre nom ou celui de votre entreprise',
      'les modalités de paiement',
    ],
  },
];

const EXAMPLE_ROWS = [
  ['Lavage extérieur à la main, VUS', '130,00 $'],
  ['Nettoyage intérieur complet', '60,00 $'],
  ['Sous-total', '190,00 $'],
  ['TPS (5 %)', '9,50 $'],
  ['TVQ (9,975 %)', '18,95 $'],
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description: DESCRIPTION,
  image: IMAGE,
  inLanguage: 'fr-CA',
  datePublished: '2026-12-29',
  mainEntityOfPage: PAGE_URL,
  author: { '@type': 'Organization', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
  publisher: { '@type': 'Organization', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
};

const linkClass = 'text-primary font-medium underline underline-offset-4 hover:no-underline';

export default function FactureLavageAutoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: generateBreadcrumbSchema([
            { name: 'Accueil', url: SITE_CONFIG.url },
            { name: 'Facture de lavage auto', url: PAGE_URL },
          ]),
        }}
      />

      <Breadcrumbs
        items={[{ name: 'Accueil', href: '/' }, { name: 'Facture de lavage auto' }]}
      />

      <article className="bg-white py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-700">
            <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              {TITLE}
            </h1>
            <p>
              Vous faites laver un véhicule qui sert à votre travail? Gardez la facture. Votre
              comptable en aura besoin. Si votre entreprise est inscrite à la TPS et à la TVQ, elle
              sert aussi à récupérer les taxes payées.
            </p>

            <h2 className="mb-4 mt-12 text-3xl font-bold text-gray-900">
              Ce que la facture doit contenir
            </h2>
            <p>
              Pour récupérer les taxes, les renseignements exigés dépendent du total, taxes
              comprises.
            </p>
            <div className="mt-6 space-y-4">
              {REQUIREMENTS.map((req) => (
                <section
                  key={req.amount}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-6"
                >
                  <h3 className="text-xl font-semibold text-gray-900">{req.amount}</h3>
                  {req.note && <p className="mt-1 text-base text-gray-600">{req.note}</p>}
                  <ul className="mt-3 list-disc space-y-1 pl-6">
                    {req.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <p className="mt-6">
              Un nettoyage complet dépasse vite 100 $. Vérifiez donc que les deux numéros de taxes
              sont sur la facture avant de partir. S&apos;il manque un renseignement et que vous
              êtes inscrit aux taxes, demandez-le par écrit : l&apos;entreprise est tenue de vous
              répondre.
            </p>

            <h2 className="mb-4 mt-12 text-3xl font-bold text-gray-900">Un exemple</h2>
            <p>Voici une facture fictive pour un VUS :</p>
            <table className="mt-6 w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-primary">
                  <th scope="col" className="py-3 pr-4 font-semibold text-gray-900">
                    Service
                  </th>
                  <th scope="col" className="py-3 text-right font-semibold text-gray-900">
                    Montant
                  </th>
                </tr>
              </thead>
              <tbody>
                {EXAMPLE_ROWS.map(([label, amount]) => (
                  <tr key={label} className="border-b border-gray-200">
                    <td className="py-3 pr-4">{label}</td>
                    <td className="whitespace-nowrap py-3 text-right tabular-nums">{amount}</td>
                  </tr>
                ))}
                <tr className="font-bold text-gray-900">
                  <td className="py-3 pr-4">Total</td>
                  <td className="whitespace-nowrap py-3 text-right tabular-nums">218,45 $</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-6">
              Les deux taxes se calculent sur le sous-total. La TVQ ne s&apos;ajoute pas par-dessus
              la TPS.
            </p>

            <h2 className="mb-4 mt-12 text-3xl font-bold text-gray-900">
              Pas de taxes sur la facture?
            </h2>
            <p>
              C&apos;est possible. Une petite entreprise qui fait 30 000 $ ou moins de ventes
              taxables sur quatre trimestres n&apos;est généralement pas obligée de s&apos;inscrire
              aux taxes. Si elle n&apos;est pas inscrite, elle ne les facture pas. Vous n&apos;avez
              alors rien à récupérer.
            </p>

            <h2 className="mb-4 mt-12 text-3xl font-bold text-gray-900">
              Est-ce une dépense déductible?
            </h2>
            <p>
              Si vous êtes travailleur autonome, l&apos;Agence du revenu du Canada accepte
              l&apos;entretien et les réparations du véhicule, pour la part qui sert au travail. Il
              faut garder les reçus et noter vos kilomètres.
            </p>
            <p className="mt-4">
              Le lavage n&apos;est pas nommé dans sa liste. Demandez à votre comptable comment le
              traiter dans votre cas.
            </p>

            <h2 className="mb-4 mt-12 text-3xl font-bold text-gray-900">Vous lavez des autos?</h2>
            <p>
              Donnez une facture claire à chaque client. En plus des renseignements ci-dessus,
              décrivez le véhicule et chaque service. Des photos avant et après aident aussi à
              éviter les désaccords.
            </p>
            <p className="mt-4">
              Pour ne pas partir de zéro, Kozi offre un{' '}
              <a href="https://trykozi.ca/outils/facture-gratuite" className={linkClass}>
                modèle de facture gratuit pour le Québec
              </a>
              , en Word, Excel ou PDF. Le fichier Excel et le formulaire en ligne calculent la TPS
              et la TVQ.
            </p>
            <p className="mt-4 text-base text-gray-600">
              Par souci de transparence : Kozi et {SITE_CONFIG.name} ont le même propriétaire.
            </p>

            <div className="mt-12 rounded-lg bg-gray-900 p-8 text-white">
              <h2 className="text-2xl font-bold">Besoin d&apos;un nettoyage?</h2>
              <p className="mt-2 text-gray-200">
                Consultez{' '}
                <Link href="/tarifs" className="font-medium underline underline-offset-4">
                  nos tarifs
                </Link>{' '}
                ou demandez un devis gratuit.
              </p>
              <Button asChild size="lg" className="mt-6 bg-white text-primary hover:bg-gray-100">
                <Link href="/contact">Demander un devis</Link>
              </Button>
            </div>

            <p className="mt-10 text-sm text-gray-600">
              Sources :{' '}
              <a
                href="https://www.revenuquebec.ca/fr/entreprises/taxes/tpstvh-et-tvq/perception-de-la-tps-et-de-la-tvq/preparation-des-factures/"
                className="underline"
              >
                Revenu Québec, préparation des factures
              </a>{' '}
              et{' '}
              <a
                href="https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/revenu-petites-entreprises-travailleurs-independants/impot-revenu-entreprises/depenses-entreprise/depenses-relatives-vehicules-a-moteur.html"
                className="underline"
              >
                Agence du revenu du Canada, dépenses relatives aux véhicules à moteur
              </a>
              . Consultées en décembre 2026. Cet article ne remplace pas l&apos;avis d&apos;un
              comptable.
            </p>
          </div>
        </Container>
      </article>
    </>
  );
}
