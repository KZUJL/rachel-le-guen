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
import type { TherapyPageContent } from '../../services/pagesService'

defineProps<{
  content: TherapyPageContent
}>()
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
          {{ content.hero.eyebrow }}
          <span class="h-px w-9 bg-forest"></span>
        </span>

        <h1 class="mt-7 font-display text-5xl leading-tight text-forest sm:text-6xl lg:text-7xl">
          {{ content.hero.title }}
          <span class="block italic text-[#B47E8D]">{{ content.hero.titleHighlight }}</span>
        </h1>

        <p class="mx-auto mt-7 max-w-2xl text-lg leading-8 text-text-main/70">
          {{ content.hero.description }}
        </p>

        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#individuel"
            class="rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1"
          >
            {{ content.hero.individualButtonLabel }}
          </a>

          <a
            href="#groupe"
            class="rounded-full border border-forest px-7 py-4 text-sm font-medium text-forest transition hover:bg-sage"
          >
            {{ content.hero.groupButtonLabel }}
          </a>
        </div>
      </div>
    </section>

    <!-- DEUX FORMATS -->
    <section class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-7xl">

        <div class="text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.formats.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.formats.title }}
          </h2>

          <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/65">
            {{ content.formats.description }}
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
                {{ content.formats.individual.eyebrow }}
              </span>

              <h3 class="mt-3 font-display text-3xl text-forest sm:text-4xl">
                {{ content.formats.individual.title }}
              </h3>

              <p class="mt-5 leading-8 text-text-main/75">
                {{ content.formats.individual.paragraphs[0] }}
              </p>

              <p class="mt-4 leading-8 text-text-main/75">
                {{ content.formats.individual.paragraphs[1] }}
              </p>

              <div class="mt-8 border-t border-forest/15 pt-7">
                <p class="text-sm font-semibold text-forest">
                  {{ content.formats.individual.toolsTitle }}
                </p>

                <ul class="mt-4 space-y-3 text-sm leading-6 text-text-main/75">
       <li v-for="tool in content.formats.individual.tools" :key="tool" class="flex gap-3">
                  <span class="text-forest">•</span>{{ tool }}
                </li>
     </ul>             </div>

              <div class="mt-8 flex items-center gap-3 text-sm text-forest/80">
                <Clock :size="18" />
                <span>{{ content.formats.individual.duration }}</span>
              </div>

              <RouterLink
                 :to="content.formats.individual.buttonLink"
                class="mt-9 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1"
              >
                {{ content.formats.individual.buttonLabel }}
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
    {{ content.formats.group.eyebrow }}
  </span>

  <h3 class="mt-3 font-display text-3xl text-forest sm:text-4xl">
    {{ content.formats.group.title }}
  </h3>

  <p class="mt-5 leading-8 text-text-main/75">
    {{ content.formats.group.description }}
  </p>

  <div class="mt-8 border-t border-forest/15 pt-7">
    <p class="text-sm font-semibold text-forest">
      {{ content.formats.group.benefitsTitle }}
    </p>

    <ul class="mt-4 space-y-3 text-sm leading-6 text-text-main/75">
      <li
        v-for="benefit in content.formats.group.benefits"
        :key="benefit"
        class="flex gap-3"
      >
        <span class="text-forest">•</span>{{ benefit }}
      </li>
    </ul>
  </div>

  <div class="mt-8 flex items-center gap-3 text-sm text-forest/80">
    <CalendarDays :size="18" />
    <span>{{ content.formats.group.schedule }}</span>
  </div>

  <RouterLink
     :to="content.formats.group.buttonLink"
    class="mt-9 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1"
  >
    {{ content.formats.group.buttonLabel }}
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
            {{ content.modalities.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.modalities.title }}
          </h2>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3">

          <div class="rounded-[1.75rem] bg-white p-8 shadow-sm">
            <MapPin :size="27" class="text-forest" />
            <h3 class="mt-6 font-display text-2xl text-forest">
              {{ content.modalities.items[0].title }}
            </h3>
            <p class="mt-4 text-sm leading-7 text-text-main/70">
              {{ content.modalities.items[0].description }}
            </p>
          </div>

          <div class="rounded-[1.75rem] bg-rose-soft p-8">
            <Video :size="27" class="text-forest" />
            <h3 class="mt-6 font-display text-2xl text-forest">
              {{ content.modalities.items[1].title }}
            </h3>
            <p class="mt-4 text-sm leading-7 text-text-main/70">
              {{ content.modalities.items[1].description }}
            </p>
          </div>

          <div class="rounded-[1.75rem] bg-sage p-8">
            <ShieldCheck :size="27" class="text-forest" />
            <h3 class="mt-6 font-display text-2xl text-forest">
              {{ content.modalities.items[2].title }}
            </h3>
            <p class="mt-4 text-sm leading-7 text-text-main/70">
              {{ content.modalities.items[2].description }}
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- DEROULEMENT D'UNE PREMIERE SEANCE -->
    <section id="premiere-seance" class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
    <div class="mx-auto max-w-4xl text-center">

        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
        {{ content.firstSession.eyebrow }}
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
        {{ content.firstSession.title }}
        </h2>

        <div class="mx-auto mt-8 max-w-3xl space-y-5 text-base leading-8 text-text-main/70">
        <p>
            {{ content.firstSession.paragraphs[0] }}
        </p>

        <p>
            {{ content.firstSession.paragraphs[1] }}
        </p>

        <p>
            {{ content.firstSession.paragraphs[2] }}
        </p>
        </div>

        <p class="mt-8 text-sm italic text-text-main/50">
        {{ content.firstSession.note }}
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
            {{ content.practical.eyebrow }}
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.practical.title }}
        </h2>

        <p class="mt-5 leading-8 text-text-main/65">
            {{ content.practical.description }}
        </p>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-2">

        <!-- INDIVIDUEL -->
        <article class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
            <UserRound :size="26" />
          </div>

          <h3 class="mt-6 font-display text-2xl text-forest">
            {{ content.practical.individual.title }}
          </h3>

          <p class="mt-4 leading-7 text-text-main/70">
            {{ content.practical.individual.description }}
          </p>

          <div class="mt-7 flex items-center gap-3 border-t border-forest/15 pt-6 text-sm text-forest">
            <Clock :size="19" />
            <span>{{ content.practical.individual.detail }}</span>
          </div>
        </article>

        <!-- GROUPE -->
        <article class="rounded-[2rem] bg-sage p-8 sm:p-10">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
            <UsersRound :size="26" />
          </div>

          <h3 class="mt-6 font-display text-2xl text-forest">
            {{ content.practical.group.title }}
          </h3>

          <p class="mt-4 leading-7 text-text-main/70">
            {{ content.practical.group.description }}
          </p>

          <div class="mt-7 flex items-center gap-3 border-t border-forest/15 pt-6 text-sm text-forest">
            <UsersRound :size="19" />
            <span>{{ content.practical.group.detail }}</span>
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
            {{ content.practical.inPerson.description }}
            </p>

            <p class="mt-3 whitespace-pre-line text-sm font-medium leading-6 text-forest">
            {{ content.practical.inPerson.address }}
            </p>
        </div>

        <div class="rounded-[1.75rem] bg-white p-8 shadow-sm">
            <Video :size="25" class="text-forest" />

            <h3 class="mt-5 font-display text-2xl text-forest">
            À distance
            </h3>

            <p class="mt-3 text-sm leading-7 text-text-main/70">
            {{ content.practical.remote.description }}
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
            {{ content.agenda.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.agenda.title }}
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            {{ content.agenda.description }}
          </p>
        </div>

        <div
          v-if="content.agenda.groups.length"
          class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <article
            v-for="group in content.agenda.groups"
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
               :to="content.agenda.buttonLink"
              class="mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest transition-all hover:gap-3"
            >
              {{ content.agenda.buttonLabel }}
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
            {{ content.agenda.emptyTitle }}
          </h3>

          <p class="mx-auto mt-4 max-w-xl leading-8 text-text-main/65">
            {{ content.agenda.emptyDescription }}
          </p>

          <RouterLink
             :to="content.agenda.buttonLink"
            class="mt-7 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
          >
            {{ content.agenda.buttonLabel }}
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
            {{ content.contact.eyebrow }}
        </span>

        <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
            {{ content.contact.title }}
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
            {{ content.contact.description }}
        </p>

        <RouterLink
           :to="content.contact.buttonLink"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-2 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          {{ content.contact.buttonLabel }}
          <ArrowRight :size="17" />
        </RouterLink>
      </div>
    </section>

  </div>
</template>
