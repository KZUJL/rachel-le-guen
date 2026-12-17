
<script setup lang="ts">
import {
  Heart,
  Brain,
  Sprout,
  Users,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  GraduationCap,
  HandHeart,
} from 'lucide-vue-next'
import type { AboutPageContent } from '../../services/pagesService'

defineProps<{
  content: AboutPageContent
}>()

const approachIcons = [
  Brain,
  Heart,
  Sprout,
  Users,
  BookOpen,
  Heart,
]
</script>

<template>
  <main class="min-h-screen overflow-hidden bg-cream">

    <!-- HERO -->
    <section class="relative isolate overflow-hidden px-6 py-24 lg:py-32">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-sage/60 blur-3xl"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/60 blur-3xl"
      />

      <div class="relative z-10 mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <span class="mb-6 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-xs uppercase tracking-[0.18em] text-forest">
            <Heart :size="14" />
            {{ content.hero.eyebrow }}
          </span>

          <h1 class="font-display text-5xl leading-tight text-forest md:text-6xl lg:text-7xl">
            {{ content.hero.title }}
            <span class="italic text-[#B47E8D]">
              {{ content.hero.titleHighlight }}
            </span>
          </h1>

          <p class="mt-7 max-w-2xl text-lg leading-relaxed text-text-main/70">
            {{ content.hero.description }}
          </p>
        </div>
      </div>
    </section>

    <!-- PRESENTATION -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-20 lg:px-10 lg:py-24">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-soft/70 blur-3xl"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
      />

      <div class="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        <div class="relative">
          <div class="aspect-[4/5] overflow-hidden rounded-[2rem] bg-sage/60">
            <img
              src="/images/rachel-le-guen.png"
              alt="Rachel Le Guen"
              class="h-full w-full object-cover object-center"
            />
          </div>

          <div class="absolute -bottom-6 -right-4 rounded-2xl bg-rose-soft px-6 py-5 shadow-sm md:-right-8">
            <p class="font-display text-xl italic text-forest">
              {{ content.presentation.signature }}
            </p>
            <p class="mt-1 text-xs text-text-main/60">
              {{ content.presentation.signatureAuthor }}
            </p>
          </div>
        </div>

        <div>
          <span class="text-xs uppercase tracking-[0.2em] text-forest">
            {{ content.presentation.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
            {{ content.presentation.title }}
          </h2>

          <div class="mt-8 space-y-5 leading-relaxed text-text-main/70">
            <p
              v-for="(paragraph, index) in content.presentation.paragraphs"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

      </div>
    </section>

    <!-- PARCOURS -->
    <section class="bg-white px-6 py-24">
      <div class="mx-auto max-w-7xl">

        <div class="mx-auto mb-16 max-w-3xl text-center">
          <span class="text-xs uppercase tracking-[0.2em] text-forest">
            {{ content.journey.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest md:text-5xl">
            {{ content.journey.title }}
          </h2>

          <p class="mt-6 leading-relaxed text-text-main/65">
            {{ content.journey.description }}
          </p>
        </div>

        <div class="grid gap-8 md:grid-cols-2">

          <article
            v-for="(activity, index) in content.journey.activities"
            :key="index"
            class="rounded-[2rem] p-8 md:p-10"
            :class="index % 2 === 0 ? 'bg-cream' : 'bg-sage/50'"
          >
            <div
              class="mb-6 flex h-14 w-14 items-center justify-center rounded-full text-forest"
              :class="index % 2 === 0 ? 'bg-sage' : 'bg-white'"
            >
              <HandHeart
                v-if="index === 0"
                :size="26"
                :stroke-width="1.5"
              />
              <GraduationCap
                v-else
                :size="26"
                :stroke-width="1.5"
              />
            </div>

            <h3 class="font-display text-2xl text-forest">
              {{ activity.title }}
            </h3>

            <div class="mt-5 space-y-4 leading-relaxed text-text-main/70">
              <p
                v-for="(paragraph, paragraphIndex) in activity.paragraphs"
                :key="paragraphIndex"
              >
                {{ paragraph }}
              </p>
            </div>
          </article>

        </div>

        <!-- APPROCHES -->
        <div class="mt-12">
          <h3 class="mb-7 text-center font-display text-2xl text-forest">
            {{ content.approaches.title }}
          </h3>

          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div
              v-for="(approach, index) in content.approaches.items"
              :key="index"
              class="flex items-center gap-4 rounded-xl border border-text-main/10 p-5"
            >
              <component
                :is="approachIcons[index % approachIcons.length]"
                class="shrink-0 text-forest"
                :size="22"
              />
              <span class="text-sm text-text-main/80">
                {{ approach }}
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- SECURITE INTERIEURE -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-24">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-32 -top-20 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-24 -left-32 h-80 w-80 rounded-full bg-rose-soft/70 blur-3xl"
      />

      <div class="relative z-10 mx-auto max-w-7xl">
        <div class="grid items-center gap-12 lg:grid-cols-2">

          <div>
            <span class="text-xs uppercase tracking-[0.2em] text-forest">
              {{ content.security.eyebrow }}
            </span>

            <h2 class="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
              {{ content.security.title }}
            </h2>

            <div class="mt-8 space-y-5 leading-relaxed text-text-main/70">
              <p
                v-for="(paragraph, index) in content.security.paragraphs"
                :key="index"
              >
                {{ paragraph }}
              </p>
            </div>
          </div>

          <div class="rounded-[2rem] bg-rose-soft/70 p-10 md:p-14">
            <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-forest">
              <Heart :size="38" :stroke-width="1.2" />
            </div>

            <blockquote class="mt-8 text-center font-display text-3xl italic leading-relaxed text-forest">
              {{ content.security.quote }}
            </blockquote>

            <p class="mt-6 text-center text-xs uppercase tracking-[0.15em] text-text-main/50">
              {{ content.security.quoteCaption }}
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- ETHIQUE ET CADRE -->
    <section class="bg-sage/50 px-6 py-24">
      <div class="mx-auto max-w-7xl">

        <div class="mx-auto mb-14 max-w-3xl text-center">
          <span class="text-xs uppercase tracking-[0.2em] text-forest">
            {{ content.ethics.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest md:text-5xl">
            {{ content.ethics.title }}
          </h2>

          <p class="mt-6 leading-relaxed text-text-main/65">
            {{ content.ethics.description }}
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-3">

          <article
            v-for="(item, index) in content.ethics.items"
            :key="index"
            class="rounded-2xl bg-white p-8"
          >
            <ShieldCheck
              v-if="index === 0"
              class="mb-6 text-forest"
              :size="30"
              :stroke-width="1.4"
            />

            <Heart
              v-else-if="index === 1"
              class="mb-6 text-forest"
              :size="30"
              :stroke-width="1.4"
            />

            <Sprout
              v-else
              class="mb-6 text-forest"
              :size="30"
              :stroke-width="1.4"
            />

            <h3 class="font-display text-2xl text-forest">
              {{ item.title }}
            </h3>

            <p class="mt-4 text-sm leading-relaxed text-text-main/65">
              {{ item.description }}
            </p>
          </article>

        </div>

        <div class="mx-auto mt-10 max-w-3xl text-center">
          <p class="text-sm leading-relaxed text-text-main/60">
            {{ content.ethics.closing }}
          </p>
        </div>

      </div>
    </section>

    <!-- CTA -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-24 lg:px-10">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage/50 blur-3xl"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/70 blur-3xl"
      />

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
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          {{ content.contact.buttonLabel }}
          <ArrowRight :size="17" />
        </RouterLink>

      </div>
    </section>

  </main>
</template>
