
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import LegalPageContentView from '../components/legal/LegalPageContentView.vue'
import { getPublishedPage } from '../services/pagesService'
import type { LegalPageContent } from '../services/pagesService'

const fallbackContent: LegalPageContent = {
  hero: {
    eyebrow: 'Protection de vos données',
    title: 'Politique de confidentialité',
    description:
      'Cette page présente les principes relatifs à la collecte et à la protection de vos données personnelles.',
  },
  sections: [
    {
      title: 'Responsable du traitement',
      paragraphs: [
        'Le responsable du traitement des données personnelles susceptibles d’être collectées par l’intermédiaire de ce site est Rachel Le Guen.',
        'Contact : coeur-accord2018@orange.fr.',
      ],
    },
    {
      title: 'Données personnelles',
      paragraphs: [
        'Le site comporte un formulaire de contact permettant de saisir un nom, une adresse e-mail, un sujet et un message.',
        'À ce jour, ce formulaire est une interface de démonstration : les informations saisies ne sont pas transmises à Rachel Le Guen et ne sont pas enregistrées dans une base de données par ce formulaire.',
        'Il est donc recommandé de ne pas transmettre d’informations personnelles ou sensibles par ce formulaire tant que son fonctionnement définitif n’est pas mis en place.',
      ],
    },
    {
      title: 'Finalités du traitement',
      paragraphs: [
        'Si un formulaire de contact opérationnel est mis en place ultérieurement, les données communiquées pourront être utilisées afin de répondre aux demandes adressées à Rachel Le Guen.',
        'Les finalités exactes, les bases légales et les durées de conservation seront alors précisées en fonction du fonctionnement réellement déployé.',
      ],
    },
    {
      title: 'Destinataires des données',
      paragraphs: [
        'Les données ne sont pas destinées à être commercialisées.',
        'Les éventuels destinataires techniques et prestataires intervenant dans l’hébergement ou le fonctionnement du site seront précisés en fonction des services effectivement utilisés.',
      ],
    },
    {
      title: 'Hébergement et sécurité',
      paragraphs: [
        'Le site utilise l’infrastructure Cloudflare pour son hébergement et son fonctionnement technique.',
        'Des mesures techniques et organisationnelles adaptées sont mises en œuvre afin de contribuer à la sécurité du site. Les modalités précises de traitement par les prestataires restent à confirmer.',
      ],
    },
    {
      title: 'Cookies et traceurs',
      paragraphs: [
        'Le dépôt éventuel de cookies ou autres traceurs dépend des fonctionnalités et services intégrés au site.',
        'La présence de cookies, leur finalité et les modalités de consentement doivent être vérifiées avant la mise en ligne définitive de cette politique.',
      ],
    },
    {
      title: 'Vos droits',
      paragraphs: [
        'Conformément à la réglementation applicable en matière de protection des données personnelles, vous pouvez notamment demander l’accès à vos données, leur rectification, leur effacement, la limitation du traitement ou vous opposer à certains traitements, lorsque les conditions légales sont réunies.',
        'Pour exercer vos droits ou poser une question relative à vos données personnelles, vous pouvez contacter Rachel Le Guen à l’adresse suivante : coeur-accord2018@orange.fr.',
        'Vous pouvez également adresser une réclamation à la Commission nationale de l’informatique et des libertés (CNIL).',
      ],
    },
    {
      title: 'Mise à jour de la politique',
      paragraphs: [
        'Cette politique de confidentialité pourra être modifiée afin de tenir compte des évolutions du site, de ses fonctionnalités ou de la réglementation applicable.',
      ],
    },
  ],
}

const content = ref<LegalPageContent>(fallbackContent)

onMounted(async () => {
  try {
    content.value = await getPublishedPage<LegalPageContent>('confidentialite')
  } catch (error) {
    console.warn('Impossible de charger la politique de confidentialité publiée :', error)
  }
})
</script>

<template>
  <LegalPageContentView :content="content" />
</template>
