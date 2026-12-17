
<script setup lang="ts">
import {
  ArrowRight,
  UsersRound,
  Eye,
  FlaskConical,
  Lightbulb,
  HandHeart,
  CalendarDays,
  Sprout,
  LockKeyhole,
  HeartHandshake,
  ShieldCheck,
  Video,
  MapPin,
  Clock3,
  MessageCircle,
  CircleHelp,
} from 'lucide-vue-next'

import type { GroupTherapyPageContent } from '../../services/pagesService'

defineProps<{
  content: GroupTherapyPageContent
}>()

const benefitIcons = [
  UsersRound,
  Eye,
  FlaskConical,
  Lightbulb,
  HandHeart,
  CalendarDays,
  Sprout,
]

const safeguardIcons = [
  LockKeyhole,
  HeartHandshake,
  UsersRound,
  ShieldCheck,
  CalendarDays,
]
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
            {{ content.hero.buttonLabel }}
            <ArrowRight :size="17" />
          </RouterLink>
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
            <p
              v-for="(paragraph, index) in content.introduction.paragraphs"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-xl">
          <div class="absolute -inset-4 rounded-[2.5rem] bg-sage/60" />
          <div class="relative rounded-[2rem] bg-rose-soft p-8 sm:p-10">
            <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
              <UsersRound :size="30" />
            </div>

            <p class="mt-8 font-display text-3xl leading-snug text-forest sm:text-4xl">
              « {{ content.introduction.quote }} »
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- BENEFICES -->
    <section class="px-6 py-20 lg:px-10 lg:py-28">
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

        <div class="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(benefit, index) in content.benefits.items"
            :key="benefit.number"
            class="group rounded-[1.75rem] border border-forest/10 bg-white/75 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
            :class="index === 6 ? 'md:col-span-2 lg:col-span-1' : ''"
          >
            <div class="flex items-center justify-between">
              <div class="flex h-12 w-12 items-center justify-center rounded-full bg-sage/70 text-forest transition group-hover:bg-rose-soft">
                <component
                  :is="benefitIcons[index % benefitIcons.length]"
                  :size="23"
                />
              </div>

              <span class="font-display text-4xl italic text-forest/20">
                {{ benefit.number }}
              </span>
            </div>

            <h3 class="mt-7 font-display text-2xl leading-snug text-forest">
              {{ benefit.title }}
            </h3>

            <p class="mt-4 text-sm leading-7 text-text-main/70">
              {{ benefit.text }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- CADRE SECURISANT -->
    <section class="relative isolate overflow-hidden bg-white/65 px-6 py-20 lg:px-10 lg:py-24">
      <div aria-hidden="true" class="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-rose-soft/70 blur-3xl" />

      <div class="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div class="lg:sticky lg:top-28 lg:self-start">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.safeguards.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            {{ content.safeguards.title }}
          </h2>

          <p class="mt-6 leading-8 text-text-main/70">
            {{ content.safeguards.description }}
          </p>
        </div>

        <div class="space-y-4">
          <article
            v-for="(item, index) in content.safeguards.items"
            :key="item.title"
            class="flex gap-5 rounded-[1.5rem] bg-cream p-6 sm:p-7"
          >
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage/70 text-forest">
              <component
                :is="safeguardIcons[index % safeguardIcons.length]"
                :size="22"
              />
            </div>

            <div>
              <h3 class="font-display text-2xl text-forest">
                {{ item.title }}
              </h3>

              <p class="mt-2 text-sm leading-7 text-text-main/70">
                {{ item.text }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- FONCTIONNEMENT -->
    <section id="fonctionnement" class="scroll-mt-24 px-6 py-20 lg:px-10 lg:py-28">
      <div class="mx-auto max-w-6xl">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.functioning.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.functioning.title }}
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            {{ content.functioning.description }}
          </p>
        </div>

        <div class="relative mt-16">
          <div aria-hidden="true" class="absolute bottom-8 left-6 top-8 hidden w-px bg-forest/15 md:block" />

          <div class="space-y-5">
            <article
              v-for="step in content.functioning.steps"
              :key="step.number"
              class="relative grid gap-5 rounded-[1.75rem] bg-white/80 p-6 shadow-sm md:grid-cols-[64px_1fr_auto] md:items-center md:gap-7 md:p-8"
            >
              <div class="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-sm font-semibold text-forest">
                {{ step.number }}
              </div>

              <div>
                <h3 class="font-display text-2xl text-forest">
                  {{ step.title }}
                </h3>

                <p class="mt-2 max-w-2xl text-sm leading-7 text-text-main/70">
                  {{ step.text }}
                </p>
              </div>

              <div class="inline-flex items-center gap-2 text-sm font-medium text-forest/75 md:justify-end">
                <Clock3 :size="17" />
                {{ step.duration }}
              </div>
            </article>
          </div>
        </div>

        <div class="mt-8 grid gap-5 md:grid-cols-2">
          <div class="rounded-[1.75rem] bg-rose-soft p-7 sm:p-8">
            <div class="flex items-center gap-3 text-forest">
              <Video :size="23" />
              <span class="text-xs font-semibold uppercase tracking-[0.16em]">
                {{ content.functioning.remote.label }}
              </span>
            </div>

            <p class="mt-4 font-display text-2xl text-forest">
              {{ content.functioning.remote.title }}
            </p>

            <p class="mt-2 text-sm leading-7 text-text-main/70">
              {{ content.functioning.remote.description }}
            </p>
          </div>

          <div class="rounded-[1.75rem] bg-sage p-7 sm:p-8">
            <div class="flex items-center gap-3 text-forest">
              <MapPin :size="23" />
              <span class="text-xs font-semibold uppercase tracking-[0.16em]">
                {{ content.functioning.inPerson.label }}
              </span>
            </div>

            <p class="mt-4 font-display text-2xl text-forest">
              {{ content.functioning.inPerson.title }}
            </p>

            <p class="mt-2 text-sm leading-7 text-text-main/70">
              {{ content.functioning.inPerson.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- POUR QUI -->
    <section class="bg-white/65 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.audience.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            {{ content.audience.title }}
          </h2>

          <p class="mt-6 leading-8 text-text-main/70">
            {{ content.audience.description }}
          </p>

          <ul class="mt-7 space-y-4">
            <li
              v-for="(item, index) in content.audience.items"
              :key="index"
              class="flex gap-3 text-sm leading-7 text-text-main/75"
            >
              <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#B47E8D]" />
              {{ item }}
            </li>
          </ul>
        </div>

        <div class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
            <MessageCircle :size="26" />
          </div>

          <h3 class="mt-7 font-display text-3xl text-forest">
            {{ content.audience.limitations.title }}
          </h3>

          <p class="mt-5 leading-8 text-text-main/75">
            {{ content.audience.limitations.description }}
          </p>

          <RouterLink
            to="/contact"
            class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-white transition hover:-translate-y-1"
          >
            {{ content.audience.limitations.buttonLabel }}
            <ArrowRight :size="17" />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="px-6 py-20 lg:px-10 lg:py-28">
      <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.faq.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            {{ content.faq.title }}
          </h2>
        </div>

        <div class="space-y-3">
          <details
            v-for="(faq, index) in content.faq.items"
            :key="faq.question"
            class="group rounded-2xl border border-forest/10 bg-white/75 p-5 open:bg-white sm:p-6"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-5 font-medium text-forest [&::-webkit-details-marker]:hidden">
              <span class="flex items-center gap-3">
                <span class="text-xs text-forest/40">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                {{ faq.question }}
              </span>

              <CircleHelp :size="20" class="shrink-0 text-forest/60 transition group-open:rotate-180" />
            </summary>

            <p class="mt-4 border-t border-forest/10 pt-4 text-sm leading-7 text-text-main/70">
              {{ faq.answer }}
            </p>
          </details>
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

        <div class="mt-9 flex flex-wrap justify-center gap-4">
          <RouterLink
            to="/contact"
            class="inline-flex items-center gap-3 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
          >
            {{ content.contact.primaryButtonLabel }}
            <ArrowRight :size="17" />
          </RouterLink>

          <RouterLink
            to="/contact"
            class="inline-flex items-center gap-3 rounded-full border border-forest/30 px-7 py-4 text-sm font-medium text-forest transition hover:bg-white/50"
          >
            {{ content.contact.secondaryButtonLabel }}
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
