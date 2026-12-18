
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import LegalPageContentView from '../components/legal/LegalPageContentView.vue'
import { getPublishedPage } from '../services/pagesService'
import type { LegalPageContent } from '../services/pagesService'

const fallbackContent: LegalPageContent = {
  hero: {
    eyebrow: 'Informations légales',
    title: 'Mentions légales',
    description:
      'Retrouvez les informations relatives à l’édition et à l’hébergement de ce site.',
  },
  sections: [
    {
      title: 'Édition du site',
      paragraphs: [
        'Le présent site est édité par Rachel Le Guen, dans le cadre de son activité d’accompagnement thérapeutique et relationnel.',
        'Adresse professionnelle : 7 chemin des Bruyères, 74 800 Vieugy (adresse à confirmer).',
        'Téléphone : 06 89 64 97 25.',
        'E-mail : coeur-accord2018@orange.fr.',
        'Statut juridique, dénomination légale, numéro SIRET et informations d’immatriculation : à compléter et à confirmer.',
      ],
    },
    {
      title: 'Directrice de la publication',
      paragraphs: [
        'Rachel Le Guen.',
      ],
    },
    {
      title: 'Hébergement',
      paragraphs: [
        'Le site est hébergé par Cloudflare, Inc.',
        '101 Townsend Street, San Francisco, CA 94107, États-Unis.',
        'Site internet : https://www.cloudflare.com/',
      ],
    },
    {
      title: 'Propriété intellectuelle',
      paragraphs: [
        'Les textes, contenus, photographies, éléments graphiques et autres créations présents sur ce site sont protégés par le droit de la propriété intellectuelle.',
        'Toute reproduction, représentation ou utilisation, totale ou partielle, sans autorisation préalable de leur titulaire est interdite, sauf dispositions légales contraires.',
      ],
    },
    {
      title: 'Responsabilité',
      paragraphs: [
        'Les informations présentées sur ce site sont fournies à titre informatif. Malgré le soin apporté à leur rédaction et à leur mise à jour, des erreurs ou omissions peuvent subsister.',
        'L’éditeur ne saurait être tenu responsable de l’utilisation faite des informations disponibles sur le site.',
      ],
    },
  ],
}

const content = ref<LegalPageContent>(fallbackContent)

onMounted(async () => {
  try {
    content.value = await getPublishedPage<LegalPageContent>('mentions-legales')
  } catch (error) {
    console.warn('Impossible de charger les mentions légales publiées :', error)
  }
})
</script>

<template>
  <LegalPageContentView :content="content" />
</template>
