

<script setup lang="ts">
import {
  ArrowRight,
  Network,
  UsersRound,
  UserRound,
  Eye,
  HeartHandshake,
  ShieldCheck,
  CalendarDays,
  MapPin,
  Video,
  Sparkles,
  Clock,
} from 'lucide-vue-next'

const benefits = [
  {
    icon: Eye,
    title: 'Rendre visibles les intrications relationnelles',
    description:
      'Mettre en lumière les liens et les enchevêtrements émotionnels qui peuvent influencer notre place et nos relations.',
  },
  {
    icon: Network,
    title: 'Réaliser l’ampleur des enchevêtrements émotionnels',
    description:
      'Prendre conscience des loyautés invisibles et des héritages familiaux et socioculturels qui peuvent peser sur notre chemin.',
  },
  {
    icon: HeartHandshake,
    title: 'Oser des expériences relationnelles correctrices',
    description:
      'S’appuyer sur les ressentis du groupe pour vivre de nouvelles expériences relationnelles et rechercher un nouvel équilibre.',
  },
]

const roles = [
  {
    icon: UserRound,
    title: 'En tant que constellant',
    intro:
      'Poser une problématique dans l’espace, c’est se donner la possibilité de prendre la pleine mesure de ce que l’on vit ou a vécu.',
    points: [
      'Rendre visibles les loyautés invisibles.',
      'Permettre le lâcher-prise des fardeaux familiaux et socioculturels qui empêchent notre plein épanouissement.',
      'Vivre en pleine conscience et dans une sécurité suffisante la réparation de nos liens d’attachement.',
    ],
  },
  {
    icon: UsersRound,
    title: 'En tant que représentant',
    intro:
      'Vous faites une expérience concrète des freins inconscients hérités d’un système familial.',
    points: [
      'Contribuer au processus d’harmonisation nécessaire au rééquilibre du système.',
      'Bénéficier également de ce processus.',
      'Repartir plus curieux, voire plus conscient de vos propres expériences de vie.',
    ],
  },
]

const formats = [
  {
    icon: Clock,
    title: 'Demi-journée',
    description: 'Un format en groupe pour vivre une expérience systémique.',
  },
  {
    icon: CalendarDays,
    title: 'Journée complète',
    description: 'Un temps dédié au travail systémique et aux expériences relationnelles.',
  },
  {
    icon: UsersRound,
    title: 'Week-end',
    description: 'Un format immersif en groupe.',
  },
  
]
const groupSessions: {
  date: string
  time?: string
  format?: string
  location?: string
}[] = []
</script>


<template>
  <main class="overflow-hidden bg-cream">

    <!-- HERO -->
    <section class="relative isolate px-6 py-24 lg:px-10 lg:py-32">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-sage/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-rose-soft blur-3xl"
      />

      <div class="relative mx-auto max-w-5xl text-center">
        <span class="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-forest">
          <span class="h-px w-9 bg-forest" />
          Au cœur des liens
          <span class="h-px w-9 bg-forest" />
        </span>

        <h1 class="mx-auto mt-7 max-w-4xl font-display text-5xl leading-[1.12] text-forest sm:text-6xl lg:text-7xl">
          Les constellations
          <span class="block italic text-[#B47E8D]">systémiques</span>
        </h1>

        <p class="mx-auto mt-8 max-w-3xl text-lg leading-8 text-text-main/75">
          Rendre visibles les intrications relationnelles, prendre conscience
          des loyautés invisibles et explorer de nouvelles possibilités
          dans nos liens familiaux, amicaux et professionnels.
        </p>

        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <RouterLink
            to="/contact"
            class="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
          >
            Se renseigner sur les constellations
            <ArrowRight :size="17" />
          </RouterLink>

          <a
            href="#fonctionnement"
            class="inline-flex items-center gap-3 rounded-full border border-forest/30 px-7 py-4 text-sm font-medium text-forest transition hover:bg-sage/60"
          >
            Découvrir le fonctionnement
          </a>
        </div>
      </div>
    </section>

    <!-- INTRODUCTION -->
    <section class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Une approche systémique
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            Comprendre ce qui se joue dans nos liens.
          </h2>

          <div class="mt-7 space-y-5 leading-8 text-text-main/75">
            <p>
              Nos relations peuvent être traversées par des histoires,
              des émotions et des loyautés qui ne sont pas toujours
              conscientes.
            </p>

            <p>
              Les ateliers systémiques proposent de s'appuyer sur
              la dynamique d'un groupe réuni en constellation pour
              rendre visibles certaines intrications relationnelles,
              réaliser l'ampleur des enchevêtrements émotionnels
              et oser des expériences relationnelles correctrices.
            </p>

            <p>
              Il s'agit de prendre conscience de ce qui nous appartient
              réellement et de ce dont nous avons hérité, afin de retrouver
              une place plus juste dans nos différents champs de vie.
            </p>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-xl">
          <div class="absolute -inset-4 rounded-[2.5rem] bg-sage/60" />

          <div class="relative rounded-[2rem] bg-rose-soft p-8 sm:p-10">
            <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
              <Network :size="30" />
            </div>

            <p class="mt-8 font-display text-3xl leading-snug text-forest sm:text-4xl">
              « S'appuyer sur les ressentis du groupe, laisser le système trouver son nouveau point d'équilibre où notre individualité est pleinement incluse et a une juste place. »
            </p>

            <p class="mt-6 text-xs uppercase tracking-[0.18em] text-forest/60">
              Les ateliers systémiques
            </p>
          </div>
        </div>

      </div>
    </section>

    <!-- CE QUE PERMET UNE CONSTELLATION -->
    <section class="px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-7xl">

        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            L'expérience systémique
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Ce que permet le travail en constellation.
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            Une expérience collective qui permet de porter un autre regard
            sur les liens et les dynamiques relationnelles.
          </p>
        </div>

        <div class="mt-14 grid gap-6 md:grid-cols-3">
          <article
            v-for="(benefit, index) in benefits"
            :key="benefit.title"
            class="rounded-[1.75rem] bg-white p-8 shadow-sm transition hover:-translate-y-1"
          >
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-sage/70 text-forest">
              <component :is="benefit.icon" :size="27" />
            </div>

            <span class="mt-7 block text-xs font-medium uppercase tracking-[0.15em] text-forest/50">
              0{{ index + 1 }}
            </span>

            <h3 class="mt-3 font-display text-2xl leading-snug text-forest">
              {{ benefit.title }}
            </h3>

            <p class="mt-4 text-sm leading-7 text-text-main/70">
              {{ benefit.description }}
            </p>
          </article>
        </div>

      </div>
    </section>

    <!-- LES DEUX ROLES -->
    <section id="fonctionnement" class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-7xl">

        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Participer à un atelier
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Deux façons de prendre part à l'expérience.
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            Lors d'un atelier systémique, chacun peut participer
            en tant que constellant ou représentant.
          </p>
        </div>

        <div class="mt-14 grid gap-8 lg:grid-cols-2">

          <article
            v-for="(role, index) in roles"
            :key="role.title"
            class="rounded-[2rem] p-8 sm:p-10"
            :class="index === 0 ? 'bg-rose-soft' : 'bg-sage/70'"
          >
            <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
              <component :is="role.icon" :size="29" />
            </div>

            <h3 class="mt-7 font-display text-3xl text-forest">
              {{ role.title }}
            </h3>

            <p class="mt-5 leading-8 text-text-main/75">
              {{ role.intro }}
            </p>

            <ul class="mt-7 space-y-4">
              <li
                v-for="point in role.points"
                :key="point"
                class="flex gap-3 text-sm leading-7 text-text-main/75"
              >
                <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#B47E8D]" />
                {{ point }}
              </li>
            </ul>
          </article>

        </div>
      </div>
    </section>

    <!-- PARTICULARITE DE RACHEL -->
    <section class="relative isolate overflow-hidden px-6 py-20 lg:px-10 lg:py-28">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-rose-soft/80 blur-3xl"
      />

      <div class="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Ma particularité
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            Une lecture systémique enrichie par le travail sur l'attachement.
          </h2>
        </div>

        <div class="rounded-[2rem] bg-white/80 p-8 shadow-sm sm:p-10">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-sage/70 text-forest">
            <Sparkles :size="27" />
          </div>

          <div class="mt-7 space-y-5 leading-8 text-text-main/75">
            <p>
              Spécialisée dans la guérison des traumas d'attachement
              et le traitement des dissociations, Rachel associe
              la clinique et la lecture psychogénéalogique.
            </p>

            <p>
              Dans le champ de l'atelier systémique, elle porte
              une attention particulière aux états dissociatifs
              portés par les différents membres du système.
            </p>

            <p>
              Elle allie la force de la réparation symbolique
              à la puissance de la régulation du système nerveux
              en lien avec les blessures d'attachement.
            </p>
          </div>

          <div class="mt-8 border-t border-forest/10 pt-6">
            <p class="font-display text-xl italic leading-relaxed text-forest">
              Une attention particulière à la sécurité nécessaire
              pour traverser ses freins et ses blocages inconscients hérités.
            </p>
          </div>
        </div>

      </div>
    </section>

    <!-- UN CADRE SECURISANT -->
    <section class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Le cadre de l'accompagnement
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            La sécurité, une condition essentielle de l'expérience.
          </h2>

          <div class="mt-7 space-y-5 leading-8 text-text-main/75">
            <p>
              Poser une constellation est une expérience qui nécessite
              un contenant sécurisant. Chacun est seul juge de la personne
              qui lui fait ressentir une sécurité suffisante pour traverser
              ses freins et blocages inconscients hérités.
            </p>

            <p>
              C'est pourquoi Rachel demande à chaque constellant
              de venir faire l'expérience d'une constellation en tant
              que représentant avant de poser sa propre constellation.
            </p>

            <p>
              À la suite de cette participation, si vous souhaitez
              poser votre propre constellation, un questionnaire
              psychogénéalogique vous sera communiqué.
              C'est le début du processus.
            </p>
          </div>
        </div>

        <div class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">
          <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
            <ShieldCheck :size="30" />
          </div>

          <h3 class="mt-7 font-display text-3xl text-forest">
            Un cheminement en plusieurs étapes.
          </h3>

          <div class="mt-8 space-y-6">
            <div class="flex gap-4">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium text-forest">
                01
              </span>
              <div>
                <h4 class="font-medium text-forest">Participer comme représentant</h4>
                <p class="mt-1 text-sm leading-7 text-text-main/70">
                  Découvrir l'expérience d'une constellation au sein du groupe.
                </p>
              </div>
            </div>

            <div class="flex gap-4">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium text-forest">
                02
              </span>
              <div>
                <h4 class="font-medium text-forest">Envisager sa propre constellation</h4>
                <p class="mt-1 text-sm leading-7 text-text-main/70">
                  Après cette première expérience, exprimer le souhait
                  de poser sa constellation.
                </p>
              </div>
            </div>

            <div class="flex gap-4">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium text-forest">
                03
              </span>
              <div>
                <h4 class="font-medium text-forest">Commencer le processus</h4>
                <p class="mt-1 text-sm leading-7 text-text-main/70">
                  Recevoir et compléter le questionnaire psychogénéalogique.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- FORMATS -->
    <section class="px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-7xl">

        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Les modalités
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Plusieurs formats de rencontre.
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            Les constellations sont proposées en groupe ou en individuel,
            selon différents formats.
          </p>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <article
            v-for="format in formats"
            :key="format.title"
            class="rounded-[1.75rem] bg-white p-8 shadow-sm"
          >
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-sage/70 text-forest">
              <component :is="format.icon" :size="27" />
            </div>

            <h3 class="mt-6 font-display text-2xl text-forest">
              {{ format.title }}
            </h3>

            <p class="mt-4 text-sm leading-7 text-text-main/70">
              {{ format.description }}
            </p>
          </article>
        </div>

        <div class="mt-8 grid gap-6 md:grid-cols-2">
          <article class="rounded-[1.75rem] bg-rose-soft p-8">
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-forest">
              <UserRound :size="25" />
            </div>
            <h3 class="mt-5 font-display text-2xl text-forest">
              En individuel
            </h3>
            <p class="mt-3 text-sm leading-7 text-text-main/70">
              Un format individuel est également proposé.
            </p>
          </article>

          <article class="rounded-[1.75rem] bg-sage/70 p-8">
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-forest">
              <UsersRound :size="25" />
            </div>
            <h3 class="mt-5 font-display text-2xl text-forest">
              En groupe
            </h3>
            <p class="mt-3 text-sm leading-7 text-text-main/70">
              Les ateliers collectifs permettent de s'appuyer
              sur les ressentis et la dynamique du groupe.
            </p>
          </article>
        </div>

      </div>
    </section>

    <!-- LIEUX -->
    <section class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-7xl">

        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Où se rencontrer ?
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            En présentiel ou à distance.
          </h2>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-2">

          <article class="rounded-[1.75rem] bg-sage/70 p-8 sm:p-10">
            <MapPin :size="28" class="text-forest" />

            <h3 class="mt-6 font-display text-2xl text-forest">
              En présentiel
            </h3>

            <p class="mt-4 leading-7 text-text-main/70">
              Les ateliers se déroulent à l'adresse suivante :
            </p>

            <p class="mt-4 font-medium leading-7 text-forest">
              1 chemin des Loges<br />
              22150 Plœuc-L'Hermitage
            </p>
          </article>

          <article class="rounded-[1.75rem] bg-rose-soft p-8 sm:p-10">
            <Video :size="28" class="text-forest" />

            <h3 class="mt-6 font-display text-2xl text-forest">
              À distance
            </h3>

            <p class="mt-4 leading-7 text-text-main/70">
              Pour les propositions à distance, vous pouvez utiliser
              le formulaire de prise de contact afin d'obtenir
              les renseignements nécessaires.
            </p>

            <RouterLink
              to="/contact"
              class="mt-6 inline-flex items-center gap-3 text-sm font-medium text-forest transition hover:gap-4"
            >
              Contacter Rachel
              <ArrowRight :size="17" />
            </RouterLink>
          </article>

        </div>
      </div>
    </section>

    <!-- AGENDA DES SEANCES DE GROUPE -->
<section
  id="prochaines-dates"
  class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24"
>
  <div class="mx-auto max-w-7xl">

    <div class="mx-auto max-w-3xl text-center">
      <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
        L'agenda
      </span>

      <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
        Les prochaines dates de séances en groupe.
      </h2>

      <p class="mt-5 leading-8 text-text-main/65">
        Retrouvez ici les prochaines dates des séances de constellations
        systémiques proposées par Rachel.
      </p>
    </div>

    <div v-if="groupSessions.length" class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="session in groupSessions"
        :key="session.date"
        class="rounded-[1.75rem] bg-sage/70 p-8"
      >
        <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-forest">
          <CalendarDays :size="25" />
        </div>

        <p class="mt-6 font-display text-2xl text-forest">
          {{ session.date }}
        </p>

        <p v-if="session.time" class="mt-3 flex items-center gap-2 text-sm text-text-main/70">
          <Clock :size="17" />
          {{ session.time }}
        </p>

        <p v-if="session.format" class="mt-2 text-sm text-text-main/70">
          {{ session.format }}
        </p>

        <p v-if="session.location" class="mt-2 flex items-center gap-2 text-sm text-text-main/70">
          <MapPin :size="17" />
          {{ session.location }}
        </p>

        <RouterLink
          to="/contact"
          class="mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest hover:gap-3 transition-all"
        >
          Demander des informations
          <ArrowRight :size="17" />
        </RouterLink>
      </article>
    </div>

    <div
      v-else
      class="mx-auto mt-14 max-w-3xl rounded-[1.75rem] bg-cream px-8 py-12 text-center sm:px-12"
    >
      <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
        <CalendarDays :size="30" />
      </div>

      <h3 class="mt-6 font-display text-2xl text-forest">
        Les prochaines dates arrivent bientôt.
      </h3>

      <p class="mt-4 leading-7 text-text-main/70">
        Vous souhaitez participer à une séance de constellations
        systémiques ou obtenir davantage d'informations ?
        N'hésitez pas à contacter Rachel.
      </p>

      <RouterLink
        to="/contact"
        class="mt-7 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
      >
        Contacter Rachel
        <ArrowRight :size="17" />
      </RouterLink>
    </div>

  </div>
</section>

    <!-- CTA -->
    <section class="relative isolate overflow-hidden px-6 pb-24 pt-8 lg:px-10 lg:pb-32">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-sage/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/70 blur-3xl"
      />

      <div class="relative mx-auto max-w-5xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14 sm:py-16">
        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
          Faire le premier pas
        </span>

        <h2 class="mx-auto mt-5 max-w-3xl font-display text-3xl leading-tight text-forest sm:text-4xl">
          Envie d'en savoir plus sur les constellations systémiques ?
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          Pour connaître les prochaines dates, les modalités
          de participation ou simplement échanger autour de votre démarche,
          vous pouvez prendre contact avec Rachel.
        </p>

        <RouterLink
          to="/contact"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          Prendre contact
          <ArrowRight :size="17" />
        </RouterLink>
      </div>
    </section>

  </main>
</template>
