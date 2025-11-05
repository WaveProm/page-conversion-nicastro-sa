

export default function Page() {
  const client = {
    forme_juridique: "Société anonyme inscrite au registre du commerce",
    nom_de_l_entreprise: "DN NICASTRO SA",
    IDE: "CHE-112.454.265",
    siege_social: "Chemin De-Maisonneuve 10, 1214 Vernier (GE), Suisse",
    tel: "+41 22 797 47 35",
    email: "info@nicastrosa.ch",
    URL: "nicastrosa.ch",
  };

  const infrastructure = {
    dns: "Infomaniak Network SA",
    host: "Vercel Inc.",
  };

  const maj = "28 octobre 2025";

  return (
    <section className="flex flex-col gap-12 bg-black text-white min-h-screen py-16 px-4 lg:px-24">
      <header className="max-w-4xl">
        <h1 className="text-4xl font-extralight">
          Mentions légales et Politique de confidentialité
        </h1>
        <p className="text-sm text-neutral-400 mt-4">
          Dernière mise à jour : {maj}
        </p>
      </header>

      <main className="max-w-4xl text-neutral-100 leading-none space-y-16">
        {/* Mentions légales */}
        <section className="space-y-8">
          <h2 className="text-2xl font-light border-b border-white/20 pb-2">
            1. Mentions légales
          </h2>

          <div className="space-y-6 text-neutral-200 text-sm leading-relaxed">
            {/* 1.1 */}
            <div>
              <h3 className="text-lg font-light text-white">
                1.1 Éditeur et exploitant du site
              </h3>
              <p>
                Le site{" "}
                <span className="text-white font-medium">{client.URL}</span> est
                exploité, administré et mis à disposition par :
              </p>
              <p className="mt-2">
                <span className="text-white font-medium">WaveProm</span>
                <br />
                Exploitant technique et responsable opérationnel du site
                <br />
                Email de contact : info@waveprom.com
              </p>
              <p className="mt-4">
                WaveProm est responsable de l’infrastructure applicative, de
                l’administration du site, de la gestion du formulaire de contact
                et du traitement initial des demandes reçues via le site.
              </p>
            </div>

            {/* 1.2 */}
            <div>
              <h3 className="text-lg font-light text-white">
                1.2 Société présentée sur le site
              </h3>
              <p>Le site présente les services de :</p>
              <p className="mt-2">
                <span className="text-white font-medium">
                  {client.nom_de_l_entreprise}
                </span>
                <br />
                {client.forme_juridique}
                <br />
                IDE : {client.IDE}
                <br />
                Siège social : {client.siege_social}
                <br />
                Tél. : {client.tel}
                <br />
                Email : {client.email}
              </p>
              <p className="mt-2">
                Les informations descriptives (textes, informations métier,
                visuels relatifs à DN NICASTRO SA) sont fournies par DN NICASTRO
                SA.
              </p>
            </div>

            {/* 1.3 */}
            <div>
              <h3 className="text-lg font-light text-white">
                1.3 Hébergement et nom de domaine
              </h3>
              <p>
                Le nom de domaine {client.URL} est géré par {infrastructure.dns}{" "}
                (Suisse).
              </p>
              <p className="mt-2">
                Le site (infrastructure applicative et diffusion du contenu web)
                est hébergé sur l’infrastructure de {infrastructure.host}
              </p>
              <p className="mt-2">
                Des mesures raisonnables de sécurité sont mises en place pour
                protéger la disponibilité et l’intégrité du site.
              </p>
            </div>

            {/* 1.4 */}
            <div>
              <h3 className="text-lg font-light text-white">
                1.4 Propriété intellectuelle
              </h3>
              <p>
                L’ensemble des contenus présents sur ce site (textes, visuels,
                logos, éléments graphiques, structure du site, etc.) est protégé
                par le droit d’auteur et reste la propriété de DN NICASTRO SA ou
                de ses partenaires.
              </p>
              <p className="mt-2">
                Toute reproduction, diffusion, modification ou réutilisation,
                même partielle, sans autorisation écrite préalable est
                interdite.
              </p>
            </div>

            {/* 1.5 */}
            <div>
              <h3 className="text-lg font-light text-white">
                1.5 Limitation de responsabilité
              </h3>
              <p>
                Les informations publiées sur ce site ont une vocation purement
                informative. DN NICASTRO SA et WaveProm mettent tout en œuvre
                pour en assurer l’exactitude mais ne peuvent garantir l’absence
                totale d’erreurs, d’omissions ou de mises à jour tardives.
              </p>
              <p className="mt-2">
                L’utilisation du site se fait sous votre seule responsabilité.
                Ni DN NICASTRO SA ni WaveProm ne pourront être tenues
                responsables de tout dommage direct ou indirect lié à l’accès au
                site, à son utilisation ou à son indisponibilité.
              </p>
            </div>

            {/* 1.6 */}
            <div>
              <h3 className="text-lg font-light text-white">
                1.6 Liens externes
              </h3>
              <p>
                Le site peut contenir des liens vers des sites tiers. Ces sites
                sont entièrement indépendants de DN NICASTRO SA et de WaveProm.
              </p>
              <p className="mt-2">
                Ni DN NICASTRO SA ni WaveProm n’exercent de contrôle sur leur
                contenu, leurs pratiques ou leurs politiques de confidentialité
                et déclinent toute responsabilité à ce titre. L’accès à ces
                sites tiers se fait sous votre propre responsabilité.
              </p>
            </div>

            {/* 1.7 */}
            <div>
              <h3 className="text-lg font-light text-white">
                1.7 Droit applicable et for
              </h3>
              <p>
                Les présentes mentions légales sont soumises au droit suisse.
              </p>
              <p className="mt-2">
                Tout litige en lien avec ce site sera de la compétence exclusive
                des tribunaux du canton de Genève, sous réserve d’un for
                impératif différent.
              </p>
            </div>
          </div>
        </section>

        {/* Politique de confidentialité */}
        <section className="space-y-8">
          <h2 className="text-2xl font-light border-b border-white/20 pb-2">
            2. Politique de confidentialité (LPD Suisse)
          </h2>

          <div className="space-y-6 text-neutral-200 text-sm leading-relaxed">
            {/* 2.1 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.1 Responsable du traitement
              </h3>
              <p>
                Le responsable du traitement des données personnelles au sens de
                la Loi fédérale sur la protection des données (LPD) est :
              </p>
              <p className="mt-2">
                <span className="text-white font-medium">WaveProm</span>
                <br />
                Responsable opérationnel du site {client.URL}
                <br />
                Email : info@waveprom.com
              </p>
              <p className="mt-2">
                WaveProm gère la réception et le traitement initial des
                informations envoyées via le formulaire de contact.
              </p>
              <p className="mt-2">
                {client.nom_de_l_entreprise} reste la société dont les services
                sont présentés sur le site. Les demandes liées à son activité
                peuvent lui être adressées directement via {client.email}.
              </p>
            </div>

            {/* 2.2 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.2 Données que nous collectons
              </h3>
              <p>
                Le site ne comporte pas de système de suivi analytique (pas de
                cookies marketing, pas de pixels publicitaires, pas d’outils de
                mesure statistique tiers).
              </p>
              <p className="mt-2">
                Les seules données personnelles susceptibles d’être traitées
                sont celles que vous transmettez volontairement via le
                formulaire de contact pour demander à être rappelé, par exemple
                :
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Nom et prénom</li>
                <li>Numéro de téléphone</li>
                <li>Adresse e-mail</li>
                <li>Contenu de votre message</li>
              </ul>
              <p className="mt-2">
                En dehors de ce formulaire, aucune donnée personnelle n’est
                collectée activement.
              </p>
            </div>

            {/* 2.3 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.3 Finalité du traitement
              </h3>
              <p>
                Les données que vous nous communiquez sont utilisées uniquement
                pour :
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Vous contacter, notamment par téléphone ou par e-mail</li>
                <li>Répondre à votre demande ou organiser un rendez-vous</li>
              </ul>
              <p className="mt-2">
                Elles ne sont pas utilisées à des fins de prospection de masse
                ou de publicité automatisée.
              </p>
            </div>

            {/* 2.4 */}
            <div>
              <h3 className="text-lg font-light text-white">2.4 Base légale</h3>
              <p>
                Conformément à la LPD, nous traitons vos données personnelles
                uniquement si cela est nécessaire pour répondre à votre demande
                ou si vous nous avez donné votre accord explicite en nous
                contactant.
              </p>
            </div>

            {/* 2.5 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.5 Destinataires des données
              </h3>
              <p>
                Vos données ne sont ni vendues, ni louées, ni transmises à des
                tiers à des fins commerciales.
              </p>
              <p className="mt-2">L’accès aux données est limité :</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>
                  À WaveProm, dans le cadre de la gestion du site et du
                  traitement initial de votre demande
                </li>
                <li>
                  À {client.nom_de_l_entreprise}, lorsque cela est nécessaire
                  afin de vous recontacter au sujet de ses services
                </li>
              </ul>
              <p className="mt-2">
                Aucun autre transfert n’est effectué sans votre accord.
              </p>
            </div>

            {/* 2.6 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.6 Durée de conservation
              </h3>
              <p>
                Les données envoyées via le formulaire de contact ne sont
                conservées que le temps nécessaire pour vous rappeler, répondre
                à votre demande ou assurer un suivi direct, pour une durée
                maximale de 13 mois.
              </p>
              <p className="mt-2">
                Elles ne sont pas intégrées à des listes de diffusion
                automatiques.
              </p>
            </div>

            {/* 2.7 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.7 Sécurité et hébergement
              </h3>
              <p>Le nom de domaine {client.URL} est géré en Suisse.</p>
              <p className="mt-2">
                Le site lui-même est diffusé via l’infrastructure de{" "}
                {infrastructure.host}. Des mesures techniques et
                organisationnelles raisonnables sont mises en place pour
                protéger vos données personnelles contre l’accès non autorisé,
                la perte ou l’utilisation abusive.
              </p>
              <p className="mt-2">
                Nous rappelons toutefois qu’aucune transmission de données par
                Internet (par exemple via un formulaire de contact) n’est
                totalement exempte de risques.
              </p>
            </div>

            {/* 2.8 */}
            <div>
              <h3 className="text-lg font-light text-white">2.8 Vos droits</h3>
              <p>
                Conformément à la LPD, vous disposez notamment des droits
                suivants :
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>
                  Droit d’accès : savoir quelles données nous détenons à votre
                  sujet
                </li>
                <li>
                  Droit de rectification : demander la correction de données
                  inexactes
                </li>
                <li>
                  Droit de suppression : demander l’effacement de vos données
                  lorsque leur conservation n’est plus nécessaire
                </li>
              </ul>
              <p className="mt-2">
                Pour exercer ces droits, écrivez à : info@waveprom.com
              </p>
              <p className="mt-2">
                Nous pouvons être amenés à vérifier votre identité avant de
                répondre à votre demande.
              </p>
            </div>

            {/* 2.9 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.9 Cookies, analytics et technologies de suivi
              </h3>
              <p>
                Le site ne dépose pas de cookies de suivi marketing,
                publicitaire ou comportemental.
              </p>
              <p className="mt-2">
                Nous n’exécutons pas de services d’analyse d’audience tiers (par
                exemple Google Analytics) et nous n’utilisons pas de pixels
                publicitaires.
              </p>
              <p className="mt-2">
                Le site peut toutefois être indexé par les services de moteurs
                de recherche (par exemple via Google Search Console) dans le but
                exclusif d’assurer sa présence dans les résultats de recherche.
              </p>
              <p className="mt-2">
                Comme tout site web, le serveur ou l’infrastructure
                d’hébergement peut générer des journaux techniques (logs) pour
                des raisons de sécurité et de maintenance (par exemple adresse
                IP, date et heure d’accès, URL consultée, code de statut). Ces
                journaux sont utilisés uniquement pour assurer la bonne
                disponibilité du service et prévenir les abus.
              </p>
            </div>

            {/* 2.10 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.10 Liens vers d’autres sites
              </h3>
              <p>
                Le site peut contenir des liens vers d’autres domaines. Nous ne
                contrôlons pas le contenu ni les pratiques de confidentialité de
                ces sites tiers.
              </p>
              <p className="mt-2">
                Toute navigation sur un site externe se fait sous votre seule
                responsabilité, et la présente politique ne s’applique pas à ces
                sites.
              </p>
            </div>

            {/* 2.11 */}
            <div>
              <h3 className="text-lg font-light text-white">
                2.11 Évolutions de la présente politique
              </h3>
              <p>
                Cette politique de confidentialité peut être mise à jour
                notamment en cas d’évolution légale, technique, ou fonctionnelle
                du site.
              </p>
              <p className="mt-2">
                La version en vigueur est toujours celle publiée sur cette page
                à la date indiquée en haut.
              </p>
            </div>
          </div>
        </section>

        {/* Contact footer */}
        <section className="space-y-4 border-t border-neutral-800 pt-8 text-neutral-400 text-xs leading-relaxed">
          <p>
            Pour toute question légale ou relative à la protection des données
            (accès, rectification, suppression) :
          </p>

          <p className="text-neutral-200">
            WaveProm
            <br />
            Email : info@waveprom.com
          </p>

          <p className="text-neutral-400 pt-6">
            Pour toute question liée aux services décrits sur ce site :
          </p>
          <p className="text-neutral-200">
            {client.nom_de_l_entreprise}
            <br />
            {client.siege_social}
            <br />
            Tél. : {client.tel}
            <br />
            Email : {client.email}
          </p>
        </section>
      </main>
    </section>
  );
}
