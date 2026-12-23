import type { Metadata } from 'next';
import LegalPage, { AC } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Mentions légales — ROULÉ EN GUYANE',
  description: 'Éditeur, hébergeur et informations légales de la plateforme ROULÉ EN GUYANE.',
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage titre="Mentions légales" miseAJour="22 octobre 2026" chemin="/mentions-legales">
      <h2>1. Éditeur du site</h2>
      <p>
        La plateforme <strong>ROULÉ EN GUYANE</strong> est éditée par :
      </p>
      {/* Entreprise individuelle, et non société : il n'y a donc ni capital
          social, ni immatriculation au RCS. Les anciennes mentions annonçaient
          un numéro RCS qui ne correspondait à aucune immatriculation réelle. */}
      <ul>
        <li>Éditeur : <strong>Romario JAMES</strong>, entrepreneur individuel</li>
        <li>Nom commercial : <strong>JAMES LEGEND STUDIO - JLS</strong></li>
        <li>Forme juridique : entreprise individuelle (micro-entreprise)</li>
        <li>
          Siège social : 26 rue Commandant Charcot, 18000 Bourges, France
          — exploitation commerciale en Guyane française
        </li>
        <li>SIREN : 853 012 615</li>
        <li>SIRET : 853 012 615 00029</li>
        <li>Code APE : 70.21Z</li>
        {/* Statut RCS volontairement absent tant qu'il n'est pas vérifié.
            Une entreprise peut être régulièrement déclarée — ce que prouvent
            le SIREN et le SIRET — sans être immatriculée au RCS, registre
            réservé aux activités commerciales. Affirmer l'un ou l'autre à tort
            est une mention légale inexacte. S'il y a immatriculation, le
            numéro RCS EST le SIREN : 853 012 615, suivi de la ville. */}
        <li>
          Immatriculation au RCS : <AC>statut à confirmer — et la ville
          d’immatriculation le cas échéant</AC>
        </li>
        <li>
          TVA : non applicable en Guyane (article 294 du Code général des impôts) ;
          franchise en base (article 293 B du CGI) selon la domiciliation fiscale
          de l’éditeur
        </li>
        <li>Adresse électronique : <a href="mailto:contact@rouleenguyane.fr">contact@rouleenguyane.fr</a></li>
        <li>Téléphone : <AC>numéro</AC></li>
      </ul>

      <h2>2. Direction de la publication</h2>
      <p>
        Directeur de la publication : <strong>Romario JAMES</strong>
      </p>

      <h2>3. Hébergement</h2>
      <p>
        L’application est hébergée par <strong>Vercel Inc.</strong>, 340 S Lemon Ave #4133,
        Walnut, CA 91789, États-Unis —{' '}
        <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>.
      </p>
      <p>
        Les données de la plateforme (comptes, annonces, réservations) sont stockées par{' '}
        <strong>Supabase</strong>, sur une infrastructure située dans l’Union européenne
        (région <em>eu-west-1</em>, Irlande).
      </p>
      <p>
        Les paiements sont traités par <strong>Stripe</strong>. Aucune donnée de carte
        bancaire ne transite par nos serveurs ni n’y est conservée.
      </p>

      <h2>4. Nature du service</h2>
      <p>
        ROULÉ EN GUYANE est une <strong>plateforme de mise en relation</strong> entre des personnes
        souhaitant louer un véhicule et des propriétaires — particuliers ou professionnels —
        proposant leur véhicule à la location en Guyane française.
      </p>
      <p>
        ROULÉ EN GUYANE <strong>n’est pas propriétaire des véhicules</strong> proposés, n’est pas
        loueur, et n’est pas partie au contrat de location conclu entre le locataire et le
        propriétaire. Son rôle se limite à l’hébergement des annonces, à la mise en relation
        et à l’encaissement du paiement.
      </p>

      <h2>5. Propriété intellectuelle</h2>
      <p>
        La structure du site, sa charte graphique, ses textes et son code sont la propriété
        de l’éditeur. Toute reproduction ou représentation, totale ou partielle, sans
        autorisation écrite préalable est interdite.
      </p>
      <p>
        Les photographies de véhicules sont publiées par les propriétaires, qui garantissent
        détenir les droits nécessaires à leur diffusion.
      </p>

      <h2>6. Signalement de contenu</h2>
      <p>
        Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie
        numérique, tout contenu manifestement illicite peut être signalé à l’adresse{' '}
        <a href="mailto:contact@rouleenguyane.fr">contact@rouleenguyane.fr</a>. Le signalement doit identifier précisément le
        contenu concerné et le motif du signalement.
      </p>

      <h3>Contact pour les données personnelles</h3>
      <p>
        Pour toute question relative à vos données personnelles :{' '}
        <a href="mailto:contact@rouleenguyane.fr">contact@rouleenguyane.fr</a>
      </p>

      <h2>7. Médiation de la consommation</h2>
      <p>
        Conformément à l’article L.612-1 du Code de la consommation, tout consommateur peut
        recourir gratuitement à un médiateur de la consommation en vue de la résolution
        amiable d’un litige. Le médiateur désigné est : <AC>nom et coordonnées du médiateur
        agréé</AC>.
      </p>
      <p>
        La plateforme européenne de règlement en ligne des litiges est accessible à
        l’adresse{' '}
        <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
          ec.europa.eu/consumers/odr
        </a>
        .
      </p>
    </LegalPage>
  );
}
