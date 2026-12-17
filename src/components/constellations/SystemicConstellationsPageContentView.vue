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

import type { SystemicConstellationsPageContent } from '../../services/pagesService'

const props = defineProps<{
  content: SystemicConstellationsPageContent
}>()

const benefitIcons = [Eye, Network, HeartHandshake]
const roleIcons = [UserRound, UsersRound]
const formatIcons = [Clock, CalendarDays, UsersRound]

const benefits = () =>
  props.content.benefits.items.map((item, index) => ({
    ...item,
    icon: benefitIcons[index] ?? Network,
  }))

const roles = () =>
  props.content.roles.items.map((item, index) => ({
    ...item,
    icon: roleIcons[index] ?? UserRound,
  }))

const formats = () =>
  props.content.formats.items.map((item, index) => ({
    ...item,
    icon: formatIcons[index] ?? Clock,
  }))
</script>

<template>
  <main class="overflow-hidden bg-cream">
    <!-- HERO -->
    <section class="relative isolate px-6 py-24 lg:px-10 lg:py-32">
      <div aria-hidden="true" class="pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-sage/70 blur-3xl" />
      <div aria-hidden="true" class="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-rose-soft blur-3xl" />

      <div class="relative mx-auto max-w-5xl text-center">
        <span class="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-forest">
          <span class="h-px w-9 bg-forest" />
          {{ content.hero.eyebrow }}
          <span class="h-px w-9 bg-forest" />
        </span>

        <h1 class="mx-auto mt-7 max-w-4xl font-display text-5xl leading-[1.12] text-forest sm:text-6xl lg:text-7xl">
          {{ content.hero.title }}
          <span class="block italic text-[#B47E8D]">{{ content.hero.titleHighlight }}</span>
        </h1>

        <p class="mx-auto mt-8 max-w-3xl text-lg leading-8 text-text-main/75">
          {{ content.hero.description }}
        </p>

        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <RouterLink
            to="/contact"
            class="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
          >
            {{ content.hero.primaryButtonLabel }}
            <ArrowRight :size="17" />
          </RouterLink>

          <a
            href="#fonctionnement"
            class="inline-flex items-center gap-3 rounded-full border border-forest/30 px-7 py-4 text-sm font-medium text-forest transition hover:bg-sage/60"
          >
            {{ content.hero.secondaryButtonLabel }}
          </a>
        </div>
      </div>
    </section>

    <!-- INTRODUCTION -->
    <section class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.introduction.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            {{ content.introduction.title }}
          </h2>

          <div class="mt-7 space-y-5 leading-8 text-text-main/75">
            <p v-for="(paragraph, index) in content.introduction.paragraphs" :key="index">
              {{ paragraph }}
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
              « {{ content.introduction.quote }} »
            </p>

            <p class="mt-6 text-xs uppercase tracking-[0.18em] text-forest/60">
              {{ content.introduction.quoteAuthor }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- BENEFICES -->
    <section class="px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-7xl">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.benefits.eyebrow }}
          </span>
          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.benefits.title }}
          </h2>
          <p class="mt-5 leading-8 text-text-main/65">
            {{ content.benefits.description }}
          </p>
        </div>

        <div class="mt-14 grid gap-6 md:grid-cols-3">
          <article
            v-for="(benefit, index) in benefits()"
            :key="benefit.title"
            class="rounded-[1.75rem] bg-white p-8 shadow-sm transition hover:-translate-y-1"
          >
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-sage/70 text-forest">
              <component :is="benefit.icon" :size="27" />
            </div>
            <span class="mt-7 block text-xs font-medium uppercase tracking-[0.15em] text-forest/50">
              {{ String(index + 1).padStart(2, '0') }}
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

    <!-- ROLES -->
    <section id="fonctionnement" class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-7xl">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.roles.eyebrow }}
          </span>
          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.roles.title }}
          </h2>
          <p class="mt-5 leading-8 text-text-main/65">
            {{ content.roles.description }}
          </p>
        </div>

        <div class="mt-14 grid gap-8 lg:grid-cols-2">
          <article
            v-for="(role, index) in roles()"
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

    <!-- PARTICULARITE -->
    <section class="relative isolate overflow-hidden px-6 py-20 lg:px-10 lg:py-28">
      <div aria-hidden="true" class="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-sage/70 blur-3xl" />
      <div aria-hidden="true" class="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-rose-soft/80 blur-3xl" />

      <div class="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.particularity.eyebrow }}
          </span>
          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            {{ content.particularity.title }}
          </h2>
        </div>

        <div class="rounded-[2rem] bg-white/80 p-8 shadow-sm sm:p-10">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-sage/70 text-forest">
            <Sparkles :size="27" />
          </div>
          <div class="mt-7 space-y-5 leading-8 text-text-main/75">
            <p v-for="(paragraph, index) in content.particularity.paragraphs" :key="index">
              {{ paragraph }}
            </p>
          </div>
          <div class="mt-8 border-t border-forest/10 pt-6">
            <p class="font-display text-xl italic leading-relaxed text-forest">
              {{ content.particularity.quote }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CADRE SECURISANT -->
    <section class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.safeguards.eyebrow }}
          </span>
          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            {{ content.safeguards.title }}
          </h2>
          <div class="mt-7 space-y-5 leading-8 text-text-main/75">
            <p v-for="(paragraph, index) in content.safeguards.paragraphs" :key="index">
              {{ paragraph }}
            </p>
          </div>
        </div>

        <div class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">
          <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
            <ShieldCheck :size="30" />
          </div>
          <h3 class="mt-7 font-display text-3xl text-forest">
            {{ content.safeguards.stepsTitle }}
          </h3>
          <div class="mt-8 space-y-6">
            <div
              v-for="(step, index) in content.safeguards.steps"
              :key="step.title"
              class="flex gap-4"
            >
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium text-forest">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <div>
                <h4 class="font-medium text-forest">{{ step.title }}</h4>
                <p class="mt-1 text-sm leading-7 text-text-main/70">
                  {{ step.description }}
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
            {{ content.formats.eyebrow }}
          </span>
          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.formats.title }}
          </h2>
          <p class="mt-5 leading-8 text-text-main/65">
            {{ content.formats.description }}
          </p>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <article
            v-for="format in formats()"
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
              {{ content.formats.individual.title }}
            </h3>
            <p class="mt-3 text-sm leading-7 text-text-main/70">
              {{ content.formats.individual.description }}
            </p>
          </article>

          <article class="rounded-[1.75rem] bg-sage/70 p-8">
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-forest">
              <UsersRound :size="25" />
            </div>
            <h3 class="mt-5 font-display text-2xl text-forest">
              {{ content.formats.group.title }}
            </h3>
            <p class="mt-3 text-sm leading-7 text-text-main/70">
              {{ content.formats.group.description }}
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
            {{ content.locations.eyebrow }}
          </span>
          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.locations.title }}
          </h2>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-2">
          <article class="rounded-[1.75rem] bg-sage/70 p-8 sm:p-10">
            <MapPin :size="28" class="text-forest" />
            <h3 class="mt-6 font-display text-2xl text-forest">
              {{ content.locations.inPerson.title }}
            </h3>
            <p class="mt-4 leading-7 text-text-main/70">
              {{ content.locations.inPerson.description }}
            </p>
            <p class="mt-4 whitespace-pre-line font-medium leading-7 text-forest">
              {{ content.locations.inPerson.address }}
            </p>
          </article>

          <article class="rounded-[1.75rem] bg-rose-soft p-8 sm:p-10">
            <Video :size="28" class="text-forest" />
            <h3 class="mt-6 font-display text-2xl text-forest">
              {{ content.locations.remote.title }}
            </h3>
            <p class="mt-4 leading-7 text-text-main/70">
              {{ content.locations.remote.description }}
            </p>
            <RouterLink
              to="/contact"
              class="mt-6 inline-flex items-center gap-3 text-sm font-medium text-forest transition hover:gap-4"
            >
              {{ content.locations.remote.buttonLabel }}
              <ArrowRight :size="17" />
            </RouterLink>
          </article>
        </div>
      </div>
    </section>

    <!-- AGENDA -->
    <section id="prochaines-dates" class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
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
          v-if="content.agenda.sessions.length"
          class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <article
            v-for="session in content.agenda.sessions"
            :key="`${session.date}-${session.time ?? ''}`"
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
              class="mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest transition-all hover:gap-3"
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
            {{ content.agenda.emptyTitle }}
          </h3>
          <p class="mt-4 leading-7 text-text-main/70">
            {{ content.agenda.emptyDescription }}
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
      <div aria-hidden="true" class="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-sage/60 blur-3xl" />
      <div aria-hidden="true" class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/70 blur-3xl" />

      <div class="relative mx-auto max-w-5xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14 sm:py-16">
        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
          {{ content.contact.eyebrow }}
        </span>
        <h2 class="mx-auto mt-5 max-w-3xl font-display text-3xl leading-tight text-forest sm:text-4xl">
          {{ content.contact.title }}
        </h2>
        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          {{ content.contact.description }}
        </p>
        <RouterLink
          to="/contact"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          {{ content.contact.buttonLabel }}
          <ArrowRight :size="17" />
        </RouterLink>
      </div>
    </section>
  </main>
</template>
