
<script setup lang="ts">
import {
  UserRound,
  UsersRound,
  ArrowRight,
  MapPin,
  Video,
  Clock,
  ShieldCheck,
  CalendarDays,
} from 'lucide-vue-next'
interface GroupTherapyGroup {
  name: string
  schedule?: string
  dates: string[]
}

const groupTherapyGroups: GroupTherapyGroup[] = []
</script>

<template>
  <div class="bg-cream">

    <!-- HERO -->
    <section class="relative overflow-hidden px-6 py-20 lg:py-28">
      <div class="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage/70 blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft blur-3xl"></div>

      <div class="relative mx-auto max-w-4xl text-center">
        <span class="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-forest">
          <span class="h-px w-9 bg-forest"></span>
          Au cœur de la relation
          <span class="h-px w-9 bg-forest"></span>
        </span>

        <h1 class="mt-7 font-display text-5xl leading-tight text-forest sm:text-6xl lg:text-7xl">
          Se rencontrer,
          <span class="block italic text-[#B47E8D]">se comprendre, évoluer.</span>
        </h1>

        <p class="mx-auto mt-7 max-w-2xl text-lg leading-8 text-text-main/70">
          Chaque histoire est singulière. Je vous propose différents
          espaces d'accompagnement pour explorer votre vécu,
          mieux comprendre vos relations et retrouver davantage
          de liberté dans vos choix de vie.
        </p>

        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#individuel"
            class="rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1"
          >
            Accompagnement individuel
          </a>

          <a
            href="#groupe"
            class="rounded-full border border-forest px-7 py-4 text-sm font-medium text-forest transition hover:bg-sage"
          >
            Accompagnement en groupe
          </a>
        </div>
      </div>
    </section>

    <!-- DEUX FORMATS -->
    <section class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-7xl">

        <div class="text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Deux espaces d'accompagnement
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Un chemin, plusieurs façons de le vivre.
          </h2>

          <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/65">
            En individuel ou en groupe, choisissez le cadre
            qui correspond à votre démarche et à votre besoin.
          </p>
        </div>

        <div class="mt-14 grid gap-8 lg:grid-cols-2">

          <!-- INDIVIDUEL -->
          <article id="individuel" class="scroll-mt-24 overflow-hidden rounded-[2rem] bg-rose-soft">
            <div class="p-8 sm:p-10">
              <div class="flex items-center justify-between">
                <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
                  <UserRound :size="30" />
                </div>

                <span class="font-display text-5xl italic text-forest/25">01</span>
              </div>

              <span class="mt-9 block text-xs font-medium uppercase tracking-[0.18em] text-forest/65">
                Un espace pour soi
              </span>

              <h3 class="mt-3 font-display text-3xl text-forest sm:text-4xl">
                L'accompagnement individuel
              </h3>

              <p class="mt-5 leading-8 text-text-main/75">
                Un temps privilégié pour explorer votre histoire,
                vos émotions et vos relations dans un cadre personnalisé
                et adapté à votre cheminement.
              </p>

              <p class="mt-4 leading-8 text-text-main/75">
                Cet accompagnement peut également concerner le couple
                ou la famille, lorsque la relation elle-même est au
                cœur de la démarche.
              </p>

              <div class="mt-8 border-t border-forest/15 pt-7">
                <p class="text-sm font-semibold text-forest">
                  Différents outils peuvent être mobilisés :
                </p>

                <ul class="mt-4 space-y-3 text-sm leading-6 text-text-main/75">
                  <li class="flex gap-3">
                    <span class="text-forest">•</span>
                    Intelligence Relationnelle
                  </li>
                  <li class="flex gap-3">
                    <span class="text-forest">•</span>
                    Théorie Polyvagale
                  </li>
                  <li class="flex gap-3">
                    <span class="text-forest">•</span>
                    DECEMO
                  </li>
                  <li class="flex gap-3">
                    <span class="text-forest">•</span>
                    IFIO – accompagnement du couple et de la famille
                  </li>
                  <li class="flex gap-3">
                    <span class="text-forest">•</span>
                    Art-thérapie dynamique
                  </li>
                  <li class="flex gap-3">
                    <span class="text-forest">•</span>
                    Constellations systémiques familiales
                  </li>
                </ul>
              </div>

              <div class="mt-8 flex items-center gap-3 text-sm text-forest/80">
                <Clock :size="18" />
                <span>Constellation individuelle : environ 2 heures</span>
              </div>

              <RouterLink
                to="/contact"
                class="mt-9 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1"
              >
                Échanger sur votre démarche
                <ArrowRight :size="17" />
              </RouterLink>
            </div>
          </article>

          <!-- GROUPE -->
          <article id="groupe" class="scroll-mt-24 overflow-hidden rounded-[2rem] bg-sage">
     
<div class="p-8 sm:p-10">
  <div class="flex items-center justify-between">
    <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
      <UsersRound :size="30" />
    </div>

    <span class="font-display text-5xl italic text-forest/25">02</span>
  </div>

  <span class="mt-9 block text-xs font-medium uppercase tracking-[0.18em] text-forest/65">
    La force du collectif
  </span>

  <h3 class="mt-3 font-display text-3xl text-forest sm:text-4xl">
    La thérapie de groupe
  </h3>

  <p class="mt-5 leading-8 text-text-main/75">
    Rejoindre un groupe thérapeutique, ce n’est pas simplement
    « raconter ses problèmes devant des inconnus ». C’est faire
    une expérience relationnelle dans un espace sécurisé,
    bienveillant et encadré par un professionnel, où le collectif
    devient le moteur d’un changement interne.
  </p>

  <div class="mt-8 border-t border-forest/15 pt-7">
    <p class="text-sm font-semibold text-forest">
      Les bénéfices du travail en groupe :
    </p>

    <ul class="mt-4 space-y-3 text-sm leading-6 text-text-main/75">
      <li class="flex gap-3">
        <span class="text-forest">•</span>
        Se sentir moins seul
      </li>
      <li class="flex gap-3">
        <span class="text-forest">•</span>
        Mieux se comprendre grâce aux interactions
      </li>
      <li class="flex gap-3">
        <span class="text-forest">•</span>
        Expérimenter de nouvelles façons d'être en lien
      </li>
      <li class="flex gap-3">
        <span class="text-forest">•</span>
        Apprendre les uns avec les autres
      </li>
      <li class="flex gap-3">
        <span class="text-forest">•</span>
        Faire l'expérience du donner et du recevoir
      </li>
    </ul>
  </div>

  <div class="mt-8 flex items-center gap-3 text-sm text-forest/80">
    <CalendarDays :size="18" />
    <span>Un accompagnement régulier sur 12 mois</span>
  </div>

  <RouterLink
    to="/therapie-groupe"
    class="mt-9 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1"
  >
    Découvrir la thérapie individuelle de groupe
    <ArrowRight :size="17" />
  </RouterLink>
</div>

          </article>

        </div>
      </div>
    </section>

    <!-- MODALITES -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-20 lg:px-10 lg:py-24">

        <!-- Halos décoratifs -->
        <div
            aria-hidden="true"
            class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
        ></div>

        <div
            aria-hidden="true"
            class="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-rose-soft blur-3xl"
        ></div>

        <div class="relative z-10 mx-auto max-w-6xl">

        <div class="text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Les modalités
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Un accompagnement adapté à votre situation.
          </h2>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3">

          <div class="rounded-[1.75rem] bg-white p-8 shadow-sm">
            <MapPin :size="27" class="text-forest" />
            <h3 class="mt-6 font-display text-2xl text-forest">
              En présentiel
            </h3>
            <p class="mt-4 text-sm leading-7 text-text-main/70">
              Des rencontres dans un cadre dédié à l'écoute,
              à l'exploration et à l'expérience relationnelle.
            </p>
          </div>

          <div class="rounded-[1.75rem] bg-rose-soft p-8">
            <Video :size="27" class="text-forest" />
            <h3 class="mt-6 font-display text-2xl text-forest">
              À distance
            </h3>
            <p class="mt-4 text-sm leading-7 text-text-main/70">
              Certains accompagnements individuels peuvent également
              se dérouler en visioconférence.
            </p>
          </div>

          <div class="rounded-[1.75rem] bg-sage p-8">
            <ShieldCheck :size="27" class="text-forest" />
            <h3 class="mt-6 font-display text-2xl text-forest">
              Un cadre sécurisant
            </h3>
            <p class="mt-4 text-sm leading-7 text-text-main/70">
              Chaque démarche commence par un échange pour faire
              connaissance, préciser vos attentes et envisager
              le cadre le plus adapté.
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- DEROULEMENT D'UNE PREMIERE SEANCE -->
    <section id="premiere-seance" class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
    <div class="mx-auto max-w-4xl text-center">

        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
        Première rencontre
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
        Déroulement d'une première séance
        </h2>

        <div class="mx-auto mt-8 max-w-3xl space-y-5 text-base leading-8 text-text-main/70">
        <p>
            L'accompagnement proposé  s'appuie sur l'expérience
            d'une relation en sécurité, en présentiel ou en visioconférence.
        </p>

        <p>
            La sécurité intérieure n'est pas uniquement une expérience
            cognitive : elle est aussi une expérience incarnée.
            Les effets miroirs de la relation permettent d'observer
            et de mesurer nos états intérieurs.
        </p>

        <p>
            Expérimenter de manière explicite une relation en sécurité
            constitue un acte thérapeutique.
        </p>
        </div>

        <p class="mt-8 text-sm italic text-text-main/50">
        Les modalités précises d'une première séance restent à confirmer avec Rachel.
        </p>

    </div>
    </section>


    <!-- TARIFS ET MODALITES -->
    <section
        id="tarifs-modalites"
        class="relative isolate overflow-hidden bg-cream px-6 py-20 lg:px-10 lg:py-24"
        >

        <!-- Halos décoratifs -->
        <div
            aria-hidden="true"
            class="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-rose-soft/80 blur-3xl"
        ></div>

        <div
            aria-hidden="true"
            class="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
        ></div>

        <div class="relative z-10 mx-auto max-w-7xl">

        <div class="mx-auto max-w-3xl text-center">
        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Informations pratiques
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Tarifs et modalités
        </h2>

        <p class="mt-5 leading-8 text-text-main/65">
            Les accompagnements sont proposés selon différents formats,
            en individuel ou en groupe, en présentiel ou à distance.
        </p>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-2">

        <!-- INDIVIDUEL -->
        <article class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
            <UserRound :size="26" />
          </div>

          <h3 class="mt-6 font-display text-2xl text-forest">
            En individuel
          </h3>

          <p class="mt-4 leading-7 text-text-main/70">
            Un accompagnement personnalisé pour explorer votre vécu,
            mieux comprendre vos émotions et vos relations, et avancer
            à votre rythme dans un cadre sécurisant.
          </p>

          <div class="mt-7 flex items-center gap-3 border-t border-forest/15 pt-6 text-sm text-forest">
            <Clock :size="19" />
            <span>Durée définie selon vos besoins et l'accompagnement proposé.</span>
          </div>
        </article>

        <!-- GROUPE -->
        <article class="rounded-[2rem] bg-sage p-8 sm:p-10">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
            <UsersRound :size="26" />
          </div>

          <h3 class="mt-6 font-display text-2xl text-forest">
            En groupe
          </h3>

          <p class="mt-4 leading-7 text-text-main/70">
            Un espace thérapeutique collectif pour explorer ses
            ressentis, mieux comprendre ses fonctionnements et
            expérimenter de nouvelles façons d'être en relation
            avec soi-même et avec les autres.
          </p>

          <div class="mt-7 flex items-center gap-3 border-t border-forest/15 pt-6 text-sm text-forest">
            <UsersRound :size="19" />
            <span>Un accompagnement au sein d'un groupe</span>
          </div>
        </article>

        </div>

        <!-- LIEUX ET RESERVATIONS -->
        <div class="mt-8 grid gap-6 md:grid-cols-2">

        <div class="rounded-[1.75rem] bg-white p-8 shadow-sm">
            <MapPin :size="25" class="text-forest" />

            <h3 class="mt-5 font-display text-2xl text-forest">
            En présentiel
            </h3>

            <p class="mt-3 text-sm leading-7 text-text-main/70">
            Les ateliers en présentiel sont annoncés à l'adresse suivante :
            </p>

            <p class="mt-3 text-sm font-medium leading-6 text-forest">
            1 chemin des Loges<br />
            22150 Ploeuc-sur-Lié
            </p>
        </div>

        <div class="rounded-[1.75rem] bg-white p-8 shadow-sm">
            <Video :size="25" class="text-forest" />

            <h3 class="mt-5 font-display text-2xl text-forest">
            À distance
            </h3>

            <p class="mt-3 text-sm leading-7 text-text-main/70">
            Les dates des accompagnements à distance sont accessibles
            depuis l'agenda en ligne.
            </p>

            <!-- <a
            href="https://www.medoucine.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
            >
            Accéder à Médoucine
            <ArrowRight :size="16" />
            </a> -->
        </div>

        </div>

        <!-- <div class="mt-10 rounded-2xl border border-text-main/10 bg-white/60 p-6 text-center">
        <p class="text-sm leading-7 text-text-main/65">
            Les tarifs ne sont pas indiqués sur le site actuel.
            Les informations tarifaires restent à communiquer.
        </p>
        </div> -->

    </div>
    </section>

    <!-- AGENDA THERAPIE DE GROUPE -->
    <section
      id="agenda-groupe"
      class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24"
    >
      <div class="mx-auto max-w-7xl">

        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            L'agenda
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Les prochains groupes de thérapie.
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            Découvrez les prochains groupes proposés par Rachel,
            leurs créneaux et les dates des rencontres.
          </p>
        </div>

        <div
          v-if="groupTherapyGroups.length"
          class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <article
            v-for="group in groupTherapyGroups"
            :key="group.name"
            class="rounded-[1.75rem] bg-sage/70 p-8"
          >
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-forest">
              <UsersRound :size="25" />
            </div>

            <h3 class="mt-6 font-display text-2xl text-forest">
              {{ group.name }}
            </h3>

            <p
              v-if="group.schedule"
              class="mt-3 flex items-center gap-2 text-sm text-text-main/70"
            >
              <Clock :size="17" />
              {{ group.schedule }}
            </p>

            <div class="mt-6 border-t border-forest/15 pt-5">
              <p class="mb-3 text-sm font-semibold text-forest">
                Dates des rencontres
              </p>

              <ul class="space-y-3">
                <li
                  v-for="date in group.dates"
                  :key="date"
                  class="flex items-center gap-3 text-sm text-text-main/75"
                >
                  <CalendarDays :size="17" class="shrink-0 text-forest" />
                  {{ date }}
                </li>
              </ul>
            </div>

            <RouterLink
              to="/contact"
              class="mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest transition-all hover:gap-3"
            >
              Contacter Rachel
              <ArrowRight :size="17" />
            </RouterLink>
          </article>
        </div>

        <div
          v-else
          class="mx-auto mt-14 max-w-3xl rounded-[1.75rem] bg-cream px-8 py-12 text-center sm:px-12"
        >
          <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage text-forest">
            <CalendarDays :size="28" />
          </div>

          <h3 class="mt-6 font-display text-2xl text-forest sm:text-3xl">
            Aucun groupe planifié pour le moment
          </h3>

          <p class="mx-auto mt-4 max-w-xl leading-8 text-text-main/65">
            Les prochaines dates des groupes de thérapie seront communiquées prochainement.
            Pour toute question ou pour obtenir des renseignements sur les modalités
            de participation, vous pouvez contacter Rachel.
          </p>

          <RouterLink
            to="/contact"
            class="mt-7 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
          >
            Me contacter
            <ArrowRight :size="17" />
          </RouterLink>
        </div>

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
            Faire le premier pas
        </span>

        <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
            Vous ne savez pas quel accompagnement choisir ?
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
            Il n'est pas toujours facile de savoir par où commencer.
          Un premier échange permettra de faire le point sur votre
          démarche et les possibilités d'accompagnement.
        </p>

        <RouterLink
          to="/contact"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-2 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          Me contacter
          <ArrowRight :size="17" />
        </RouterLink>
      </div>
    </section>

  </div>
</template>
