
<script setup lang="ts">
import {
  Users,
  Brain,
  CalendarDays,
  ArrowRight,
  GraduationCap,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-vue-next'

const cassiopeeUrl =
  'https://www.cassiopee-formation.com/'

const trainingPrograms = [
  {
    number: '01',
    title: 'Constellations familiales en groupe',
    subtitle: 'Formation initiale',
    description:
      'Une formation consacrée à l’approche systémique des constellations familiales. Le programme aborde notamment le génosociogramme, la conduite de l’entretien, le choix des thématiques et les dynamiques familiales.',
    details: [
      'Stage CF1 : 4 jours',
      'Stage CF2 : 3 jours',
      'Pré-requis : baccalauréat ou équivalent',
    ],
    icon: Users,
    background: 'bg-rose-soft',
    url: 'https://www.cassiopee-formation.com/formation-psychogenealogie/formation-constellation-familiale-systemique.php',
  },
  {
    number: '02',
    title: 'Perfectionnement en constellations familiales',
    subtitle: 'Approfondir sa pratique',
    description:
      'Un perfectionnement pour approfondir les compétences acquises en constellation familiale et élargir son champ de connaissances aux différents champs concentriques : familial, social, culturel et archétypal.',
    details: [
      'Formation de 3 jours',
      'Approfondissement des dynamiques relationnelles',
      'Pré-requis : avoir suivi la formation en constellations familiales en groupe',
    ],
    icon: GraduationCap,
    background: 'bg-sage',
    url: 'https://www.cassiopee-formation.com/formation-psychogenealogie/formation-perfectionnement-constellation-familiale.php',
  },
  {
    number: '03',
    title: 'Constellations familiales en individuel',
    subtitle: 'Développer sa pratique en relation duelle',
    description:
      'Cette formation permet de développer sa pratique en constellation individuelle à partir des acquis en constellation de groupe. Elle est centrée sur la posture phénoménologique, sans interprétation ni projection.',
    details: [
      'Formation de 2 jours',
      'Travail sans représentants',
      'Pré-requis : avoir suivi la formation en constellations familiales et le perfectionnement',
    ],
    icon: Brain,
    background: 'bg-[#F1EDE3]',
    url: 'https://www.cassiopee-formation.com/formation-psychogenealogie/formation-constellation-familiale-individuel.php',
  },
]

const sessions = [
  {
    month: 'Mars 2027',
    date: '4 – 6 mars',
    title: 'Perfectionnement en constellations familiales',
    location: 'Institut Cassiopée – Chatou',
    type: '3 jours',
    url: trainingPrograms[1].url,
    color: 'bg-sage',
  },
  {
    month: 'Avril 2027',
    date: '22 – 25 avril',
    title: 'Constellations familiales en groupe – CF1',
    location: 'Institut Cassiopée – Chatou',
    type: '4 jours',
    url: trainingPrograms[0].url,
    color: 'bg-rose-soft',
  },
  {
    month: 'Mai 2027',
    date: '1 – 2 mai',
    title: 'Constellations familiales en individuel',
    location: 'Institut Cassiopée – Chatou',
    type: '2 jours',
    url: trainingPrograms[2].url,
    color: 'bg-[#F1EDE3]',
  },
  {
    month: 'Juin 2027',
    date: '25 – 27 juin',
    title: 'Constellations familiales en groupe – CF2',
    location: 'Institut Cassiopée – Chatou',
    type: '3 jours',
    url: trainingPrograms[0].url,
    color: 'bg-rose-soft',
  },
  {
    month: 'Septembre 2027',
    date: '17 – 19 septembre',
    title: 'Perfectionnement en constellations familiales',
    location: 'Institut Cassiopée – Chatou',
    type: '3 jours',
    url: trainingPrograms[1].url,
    color: 'bg-sage',
  },
  {
    month: 'Octobre 2027',
    date: '30 – 31 octobre',
    title: 'Constellations familiales en individuel',
    location: 'Institut Cassiopée – Chatou',
    type: '2 jours',
    url: trainingPrograms[2].url,
    color: 'bg-[#F1EDE3]',
  },
  {
    month: 'Novembre 2027',
    date: '11 – 14 novembre',
    title: 'Constellations familiales en groupe – CF1',
    location: 'Institut Cassiopée – Chatou',
    type: '4 jours',
    url: trainingPrograms[0].url,
    color: 'bg-rose-soft',
  },
  {
    month: 'Décembre 2027',
    date: '17 – 19 décembre',
    title: 'Constellations familiales en groupe – CF2',
    location: 'Institut Cassiopée – Chatou',
    type: '3 jours',
    url: trainingPrograms[0].url,
    color: 'bg-sage',
  },
]
</script>

<template>
  <div class="bg-cream">

    <!-- HERO -->
    <section class="relative isolate overflow-hidden px-6 py-20 lg:py-28">

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage/70 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto max-w-4xl text-center">
        <span class="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-forest">
          <span class="h-px w-9 bg-forest"></span>
          Transmettre et partager
          <span class="h-px w-9 bg-forest"></span>
        </span>

        <h1 class="mt-7 font-display text-5xl leading-tight text-forest sm:text-6xl lg:text-7xl">
          Formations
          <span class="block italic text-[#B47E8D]">
            et transmission.
          </span>
        </h1>

        <p class="mx-auto mt-7 max-w-2xl text-lg leading-8 text-text-main/70">
          J'interviens comme formatrice en constellations
          familiales systémiques à l'Institut Cassiopée et en
          Neuro Constellations d'Attachement.
        </p>

        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#calendrier"
            class="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1"
          >
            <CalendarDays :size="18" />
            Voir le calendrier
          </a>

          <a
            href="#formations"
            class="inline-flex items-center gap-3 rounded-full border border-forest px-7 py-4 text-sm font-medium text-forest transition hover:bg-sage"
          >
            Découvrir les formations
            <ArrowRight :size="17" />
          </a>
        </div>
      </div>
    </section>

    <!-- PRESENTATION -->
    <section class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">

        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            La transmission
          </span>

          <h2 class="mt-5 font-display text-4xl leading-tight text-forest sm:text-5xl">
            Les constellations familiales systémiques
          </h2>

          <div class="mt-7 space-y-5 text-base leading-8 text-text-main/75">
            <p>
              Les formations que j'anime au sein de l'Institut Cassiopée
              abordent les constellations familiales systémiques,
              la psychogénéalogie et les dynamiques relationnelles.
            </p>

            <p>
              Plusieurs parcours permettent de découvrir cette approche,
              d'approfondir les compétences acquises et de développer
              sa pratique en groupe ou en individuel.
            </p>
          </div>

          <a
            :href="cassiopeeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:gap-4"
          >
            Découvrir l'Institut Cassiopée
            <ExternalLink :size="16" />
          </a>
        </div>

        <div class="relative">
          <div class="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-rose-soft"></div>

          <div class="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[2rem] bg-sage p-8 sm:p-10">
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
              <GraduationCap :size="28" />
            </div>

            <div>
              <p class="font-display text-3xl leading-snug text-forest sm:text-4xl">
                Un parcours de formation autour des constellations familiales,
                de la pratique en groupe à l'accompagnement individuel.
              </p>

              <p class="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-forest/60">
                Institut Cassiopée
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- FORMATIONS -->
    <section
      id="formations"
      class="relative isolate overflow-hidden bg-cream px-6 py-20 lg:px-10 lg:py-24"
    >

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-soft/80 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto max-w-7xl">

        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Les parcours
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Les formations
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            Découvrez les différents niveaux de formation que j'anime
            au sein de l'Institut Cassiopée.
          </p>
        </div>

        <div class="mt-14 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">

          <article
            v-for="program in trainingPrograms"
            :key="program.number"
            class="flex flex-col overflow-hidden rounded-[2rem] border border-text-main/5 bg-white"
          >
            <div :class="['p-8 sm:p-9', program.background]">
              <div class="flex items-center justify-between">
                <span class="font-display text-4xl italic text-forest/40">
                  {{ program.number }}
                </span>

                <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
                  <component :is="program.icon" :size="25" />
                </div>
              </div>

              <p class="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-forest/60">
                Formation professionnelle
              </p>

              <h3 class="mt-3 font-display text-2xl leading-tight text-forest sm:text-3xl">
                {{ program.title }}
              </h3>

              <p class="mt-4 font-medium text-forest/80">
                {{ program.subtitle }}
              </p>
            </div>

            <div class="flex flex-1 flex-col p-8 sm:p-9">
              <p class="leading-8 text-text-main/70">
                {{ program.description }}
              </p>

              <ul class="mt-7 space-y-3 border-t border-text-main/10 pt-6">
                <li
                  v-for="detail in program.details"
                  :key="detail"
                  class="flex items-start gap-3 text-sm leading-6 text-text-main/65"
                >
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"></span>
                  {{ detail }}
                </li>
              </ul>

              <a
                :href="program.url"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-forest transition hover:gap-5"
              >
                Programme et inscription
                <ExternalLink :size="16" />
              </a>
            </div>
          </article>

        </div>
      </div>
    </section>

    <!-- NEURO CONSTELLATIONS -->
    <section class="bg-sage/50 px-6 py-16 lg:px-10">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">

        <div class="max-w-2xl">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Autre formation
          </span>

          <h2 class="mt-4 font-display text-3xl text-forest sm:text-4xl">
            Neuro Constellations d'Attachement
          </h2>

          <p class="mt-4 leading-8 text-text-main/70">
            Je propose également des formations en
            Neuro Constellations d'Attachement.
          </p>

          <p class="mt-3 text-sm text-text-main/60">
            Dates et modalités à préciser.
          </p>
        </div>

        <RouterLink
          to="/contact"
          class="inline-flex shrink-0 items-center gap-3 rounded-full border border-forest px-7 py-3 text-sm font-medium text-forest transition hover:bg-forest hover:text-white"
        >
          Demander des renseignements
          <ArrowRight :size="17" />
        </RouterLink>

      </div>
    </section>

    <!-- CALENDRIER -->
    <section id="calendrier" class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-6xl">

        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Agenda des formations
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Calendrier 2027
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            Retrouvez les prochaines dates des formations organisées
            à l'Institut Cassiopée.
          </p>
        </div>

        <div class="mt-14 space-y-5">

          <article
            v-for="session in sessions"
            :key="session.month + session.title"
            class="grid gap-5 rounded-[1.75rem] bg-cream p-6 sm:grid-cols-[150px_1fr_auto] sm:items-center sm:p-8"
          >
            <div :class="['rounded-2xl p-4 text-center', session.color]">
              <p class="text-xs font-medium uppercase tracking-[0.15em] text-forest/65">
                {{ session.month }}
              </p>

              <p class="mt-2 font-display text-xl text-forest">
                {{ session.date }}
              </p>
            </div>

            <div>
              <h3 class="font-display text-xl text-forest sm:text-2xl">
                {{ session.title }}
              </h3>

              <div class="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-main/60">
                <span class="inline-flex items-center gap-2">
                  <MapPin :size="15" />
                  {{ session.location }}
                </span>

                <span class="inline-flex items-center gap-2">
                  <Clock :size="15" />
                  {{ session.type }}
                </span>
              </div>
            </div>

            <a
              :href="session.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 rounded-full border border-forest px-5 py-3 text-sm font-medium text-forest transition hover:bg-forest hover:text-white"
            >
              S'inscrire
              <ExternalLink :size="15" />
            </a>
          </article>

        </div>

        <p class="mt-8 text-center text-xs leading-6 text-text-main/50">
          Calendrier communiqué par l'Institut Cassiopée.
          Les dates et disponibilités sont susceptibles d'évoluer :
          consultez la page officielle de chaque formation avant votre inscription.
        </p>

      </div>
    </section>

    <!-- CONTACT -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-24 lg:px-10">

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage/50 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/70 blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto max-w-4xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14">

        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
          Contact
        </span>

        <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
          Une question sur une formation ?
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          Pour toute demande concernant les formations,
          les Neuro Constellations d'Attachement ou les modalités
          d'accompagnement, vous pouvez me contacter.
        </p>

        <RouterLink
          to="/contact"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          Me contacter
          <ArrowRight :size="17" />
        </RouterLink>

      </div>
    </section>

  </div>
</template>
