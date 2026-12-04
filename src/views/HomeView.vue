
<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen bg-cream text-text-main">

    <main>

      <!-- PRESENTATION PRINCIPALE -->
      <section class="relative overflow-hidden">
        <div class="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">

          <div class="relative z-10">
            <span class="mb-7 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-forest">
              <span class="h-px w-9 bg-forest"></span>
              Au cœur de la relation
            </span>

            <h1 class="max-w-2xl font-display text-5xl leading-[1.13] text-forest sm:text-6xl lg:text-7xl">
              Améliorer votre bien-être 
              <span class="italic text-[#B47E8D]">émotionnel et relationnel.</span>
            </h1>

            <p class="mt-8 max-w-lg text-lg leading-8 text-text-main/75">
              Je vous accompagne vers une meilleure conscience de vous-même,
              pour vivre vos choix de vie de manière authentique, en toute circonstance.
            </p>

            <div class="mt-12 flex items-center gap-4">
              <div class="h-px w-12 bg-rose-muted"></div>
              <p class="font-display text-lg italic text-forest/80">
                Un cœur accord dans un corps en chœur.
              </p>
            </div>
          </div>

         <!-- PHOTO DE RACHEL -->
            <div class="relative mx-auto w-full max-w-xl pb-20 sm:pb-16 lg:pb-0">

            <div class="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-sage"></div>
            <div class="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-rose-soft"></div>

            <div class="relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-[48%]">
                <img
                src="/images/rachel-le-guen.png"
                alt="Rachel Le Guen"
                class="h-full w-full object-cover object-center"
                />
            </div>

            <!-- CITATION -->
            <div
                class="relative z-10 mx-2 -mt-10 rounded-2xl bg-white/95 p-5 shadow-lg
                    sm:absolute sm:-bottom-5 sm:left-0 sm:mx-0 sm:mt-0 sm:-left-12"
            >
                <p class="font-display text-lg italic leading-snug text-forest">
                "La science de se sentir assez en sécurité pour aimer la vie
                et prendre le risque de vivre."
                </p>
                <p class="mt-1 text-sm font-medium text-forest">
                DEB DANA
                </p>
            </div>

            </div>

        </div>
      </section>

      <!-- PRESENTATION -->
      <section
        id="presentation"
        class="scroll-mt-10 bg-sage/60 px-6 py-20 lg:py-24"
      >
        <div class="mx-auto max-w-5xl">

          <div class="mx-auto max-w-3xl text-center">
            <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
              Faire connaissance
            </span>

            <h2 class="mt-5 font-display text-4xl leading-tight text-forest sm:text-5xl">
              Mieux comprendre ce qui se joue dans nos relations.
            </h2>
          </div>

          <div class="mx-auto mt-10 max-w-3xl space-y-6 text-base leading-8 text-text-main/80">

            <p>
              Vous rencontrez des difficultés dans vos relations personnelles,
              familiales, amoureuses ou professionnelles ? Vous ressentez des
              freins ou des blocages lorsqu'il s'agit de prendre des décisions
              et de faire des choix ?
            </p>

            <p>
              Je vous accompagne pour apprendre à observer et à identifier
              ce qui vous appartient réellement et ce dont vous avez hérité.
              Cette prise de conscience peut vous aider à orienter vos choix
              et vos actions vers votre plein épanouissement.
            </p>

            <p>
              Les accompagnements que je propose, en individuel, en couple
              et en systémie de groupe, sont autant d'espaces pour contacter,
              réaliser et vivre sa vulnérabilité et sa puissance.
            </p>

            <p>
              L'attachement, la sécurité intérieure et la régulation
              émotionnelle sont également des pistes pour mieux se connaître
              et retrouver ses ressources.
            </p>

          </div>

          <div class="mt-12 text-center">
            <RouterLink
              to="/therapie"
              class="inline-flex items-center gap-3 rounded-full border border-forest px-7 py-3 text-sm font-medium text-forest transition hover:bg-forest hover:text-white"
            >
              Découvrir les accompagnements
              <ArrowRight :size="17" />
            </RouterLink>
          </div>

        </div>
      </section>

      <!-- LES ACTIVITES -->
      <section class="px-6 py-20 lg:px-10 lg:py-24">
        <div class="mx-auto max-w-7xl">

          <div class="text-center">
            <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
              Mes activités
            </span>
            <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
              Différents espaces d'accompagnement et de transmission.
            </h2>
          </div>

          <div class="mt-12 grid gap-5 md:grid-cols-3">

            <RouterLink
              to="/therapie"
              class="group rounded-[2rem] bg-[#F1EDE3] p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span class="font-display text-4xl italic text-forest/40">01</span>
              <h3 class="mt-8 font-display text-3xl text-forest">
                Thérapie
              </h3>
              <p class="mt-4 text-sm leading-7 text-text-main/75">
                Des accompagnements en individuel, en couple et en
                systémie de groupe.
              </p>
              <span class="mt-7 inline-block text-sm font-semibold text-forest">
                Découvrir →
              </span>
            </RouterLink>

            <RouterLink
              to="/supervision"
              class="group rounded-[2rem] bg-[#F1EDE3] p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span class="font-display text-4xl italic text-forest/40">02</span>
              <h3 class="mt-8 font-display text-3xl text-forest">
                Supervision professionnelle
              </h3>
              <p class="mt-4 text-sm leading-7 text-text-main/75">
                Découvrir les propositions de supervision professionnelle.
              </p>
              <span class="mt-7 inline-block text-sm font-semibold text-forest">
                Découvrir →
              </span>
            </RouterLink>

            <RouterLink
              to="/formation"
              class="group rounded-[2rem] bg-[#F1EDE3] p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span class="font-display text-4xl italic text-forest/40">03</span>
              <h3 class="mt-8 font-display text-3xl text-forest">
                Formations
              </h3>
              <p class="mt-4 text-sm leading-7 text-text-main/75">
                Formations en constellations familiales systémiques et
                Neuro Constellations d'Attachement.
              </p>
              <span class="mt-7 inline-block text-sm font-semibold text-forest">
                Découvrir →
              </span>
            </RouterLink>

          </div>

        </div>
      </section>

      <!-- CONTACT -->
      <section class="px-6 py-24 lg:px-10">
        <div class="mx-auto max-w-4xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14">

          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Contact
          </span>

          <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
            Prenons le temps d'échanger.
          </h2>

          <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
            Vous souhaitez en savoir plus sur les accompagnements proposés
            ou prendre contact ?
          </p>

          <RouterLink
            to="/contact"
            class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest/90 px-8 py-2 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
          >
            Me contacter
            <ArrowRight :size="17" />
          </RouterLink>

        </div>
      </section>

    </main>
  </div>
</template>
