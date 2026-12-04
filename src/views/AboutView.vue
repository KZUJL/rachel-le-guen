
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
</script>

<template>
  <div class="min-h-screen bg-cream">

    <!-- HERO -->
    <section class="relative isolate overflow-hidden px-6 py-24 lg:py-32">

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-sage/60 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/60 blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <span class="mb-6 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-xs uppercase tracking-[0.18em] text-forest">
            <Heart :size="14" />
            Au cœur de la relation
          </span>

          <h1 class="font-display text-5xl leading-tight text-forest md:text-6xl lg:text-7xl">
            Mieux se comprendre
            pour <span class="italic">mieux se relier.</span>
          </h1>

          <p class="mt-7 max-w-2xl text-lg leading-relaxed text-text-main/70">
            La relation est au cœur de notre vie. Elle nous construit,
            nous façonne et peut parfois nous blesser.
            Comprendre notre manière d'entrer en relation ouvre
            de nouvelles possibilités de changement.
          </p>
        </div>
      </div>
    </section>

    <!-- PRESENTATION -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-20 lg:px-10 lg:py-24">

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-soft/70 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        <div class="relative">
          <!-- Remplacer par une photo validée de Rachel -->
          <div class="aspect-[4/5] overflow-hidden rounded-[2rem] bg-sage/60">
            <img
              src="/images/rachel-le-guen.png"
              alt="Rachel Le Guen"
              class="h-full w-full object-cover object-center"
            />
          </div>

          <div class="absolute -bottom-6 -right-4 rounded-2xl bg-rose-soft px-6 py-5 shadow-sm md:-right-8">
            <p class="font-display text-xl italic text-forest">
              Au cœur de la relation
            </p>
            <p class="mt-1 text-xs text-text-main/60">
              Rachel Le Guen
            </p>
          </div>
        </div>

        <div>
          <span class="text-xs uppercase tracking-[0.2em] text-forest">
            Mon approche
          </span>

          <h2 class="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
            La relation comme chemin de connaissance de soi.
          </h2>

          <div class="mt-8 space-y-5 leading-relaxed text-text-main/70">
            <p>
              Je vous propose un accompagnement vers une meilleure
              conscience de vous-même, pour vivre vos choix de vie
              de manière plus authentique.
            </p>

            <p>
              Observer nos comportements, identifier ce qui nous
              appartient réellement et ce que nous avons hérité :
              autant de pistes pour mieux comprendre nos mécanismes
              relationnels.
            </p>

            <p>
              L'accompagnement peut alors devenir un espace pour
              contacter sa vulnérabilité, reconnaître ses ressources
              et construire des relations plus ajustées.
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
            Parcours & transmission
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest md:text-5xl">
            Accompagner, explorer, transmettre.
          </h2>

          <p class="mt-6 leading-relaxed text-text-main/65">
            Mon activité s'articule autour de l'accompagnement
            thérapeutique et de la transmission de certaines approches
            relationnelles et systémiques.
          </p>
        </div>

        <div class="grid gap-8 md:grid-cols-2">

          <!-- ACCOMPAGNEMENT -->
          <article class="rounded-[2rem] bg-cream p-8 md:p-10">
            <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-sage text-forest">
              <HandHeart :size="26" :stroke-width="1.5" />
            </div>

            <h3 class="font-display text-2xl text-forest">
              L'accompagnement thérapeutique
            </h3>

            <p class="mt-5 leading-relaxed text-text-main/70">
              J'accompagne les personnes en individuel, en couple
              et dans le cadre de groupes systémiques, en m'appuyant
              sur différentes approches complémentaires.
            </p>

            <p class="mt-4 leading-relaxed text-text-main/70">
              Ces accompagnements visent notamment à mieux comprendre
              les mécanismes relationnels, les émotions et les
              héritages familiaux qui peuvent influencer nos choix.
            </p>
          </article>

          <!-- FORMATION -->
          <article class="rounded-[2rem] bg-sage/50 p-8 md:p-10">
            <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-forest">
              <GraduationCap :size="26" :stroke-width="1.5" />
            </div>

            <h3 class="font-display text-2xl text-forest">
              La formation et la transmission
            </h3>

            <p class="mt-5 leading-relaxed text-text-main/70">
              Je suis formatrice en constellations familiales
              systémiques à l'Institut de formation Cassiopée
              à Chatou, ainsi qu'en Neuro Constellations d'Attachement.
            </p>

            <p class="mt-4 leading-relaxed text-text-main/70">
              La transmission et la supervision professionnelle
              font également partie de mon activité.
            </p>
          </article>

        </div>

        <!-- APPROCHES -->
        <div class="mt-12">
          <h3 class="mb-7 text-center font-display text-2xl text-forest">
            Les approches sur lesquelles je m'appuie
          </h3>

          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <div class="flex items-center gap-4 rounded-xl border border-text-main/10 p-5">
              <Brain class="shrink-0 text-forest" :size="22" />
              <span class="text-sm text-text-main/80">Intelligence Relationnelle</span>
            </div>

            <div class="flex items-center gap-4 rounded-xl border border-text-main/10 p-5">
              <Heart class="shrink-0 text-forest" :size="22" />
              <span class="text-sm text-text-main/80">Théorie Polyvagale</span>
            </div>

            <div class="flex items-center gap-4 rounded-xl border border-text-main/10 p-5">
              <Sprout class="shrink-0 text-forest" :size="22" />
              <span class="text-sm text-text-main/80">DECEMO</span>
            </div>

            <div class="flex items-center gap-4 rounded-xl border border-text-main/10 p-5">
              <Users class="shrink-0 text-forest" :size="22" />
              <span class="text-sm text-text-main/80">IFIO</span>
            </div>

            <div class="flex items-center gap-4 rounded-xl border border-text-main/10 p-5">
              <BookOpen class="shrink-0 text-forest" :size="22" />
              <span class="text-sm text-text-main/80">Constellations familiales & psychogénéalogie</span>
            </div>

            <div class="flex items-center gap-4 rounded-xl border border-text-main/10 p-5">
              <Heart class="shrink-0 text-forest" :size="22" />
              <span class="text-sm text-text-main/80">Art-thérapie dynamique</span>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- APPROCHE ET SECURITE INTERIEURE -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-24">

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-32 -top-20 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-24 -left-32 h-80 w-80 rounded-full bg-rose-soft/70 blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto max-w-7xl">
        <div class="grid items-center gap-12 lg:grid-cols-2">

          <div>
            <span class="text-xs uppercase tracking-[0.2em] text-forest">
              Une expérience incarnée
            </span>

            <h2 class="mt-4 font-display text-4xl leading-tight text-forest md:text-5xl">
              Retrouver sa sécurité intérieure.
            </h2>

            <div class="mt-8 space-y-5 leading-relaxed text-text-main/70">
              <p>
                La sécurité intérieure ne se construit pas uniquement
                par la compréhension intellectuelle. Elle passe aussi
                par l'expérience et par ce que nous ressentons dans
                la relation.
              </p>

              <p>
                L'expérience d'une relation suffisamment sécurisante
                peut permettre d'observer ses états intérieurs,
                de reconnaître ses réactions et d'expérimenter
                d'autres façons d'entrer en lien.
              </p>

              <p>
                C'est cette expérience relationnelle que je propose
                d'explorer, en présentiel ou en visioconférence,
                à travers différents processus thérapeutiques.
              </p>
            </div>
          </div>

          <div class="rounded-[2rem] bg-rose-soft/70 p-10 md:p-14">
            <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-forest">
              <Heart :size="38" :stroke-width="1.2" />
            </div>

            <blockquote class="mt-8 text-center font-display text-3xl italic leading-relaxed text-forest">
              « Nous avons besoin de ressentir la sécurité, pas seulement de la comprendre. »
            </blockquote>

            <p class="mt-6 text-center text-xs uppercase tracking-[0.15em] text-text-main/50">
              Une idée centrale de mon approche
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
            Le cadre de l'accompagnement
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest md:text-5xl">
            Un espace où chacun avance à son rythme.
          </h2>

          <p class="mt-6 leading-relaxed text-text-main/65">
            La qualité du cadre relationnel et le sentiment de sécurité
            occupent une place importante dans les accompagnements
            que je propose.
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-3">

          <article class="rounded-2xl bg-white p-8">
            <ShieldCheck class="mb-6 text-forest" :size="30" :stroke-width="1.4" />
            <h3 class="font-display text-2xl text-forest">
              Un cadre sécurisant
            </h3>
            <p class="mt-4 text-sm leading-relaxed text-text-main/65">
              Je m'appuie sur l'expérience d'une relation dans laquelle
              vous pouvez observer et vivre vos ressentis avec
              une sécurité suffisante.
            </p>
          </article>

          <article class="rounded-2xl bg-white p-8">
            <Heart class="mb-6 text-forest" :size="30" :stroke-width="1.4" />
            <h3 class="font-display text-2xl text-forest">
              Le respect du ressenti
            </h3>
            <p class="mt-4 text-sm leading-relaxed text-text-main/65">
              Vous êtes la personne la mieux placée pour apprécier
              si la relation avec la personne qui vous accompagne
              vous permet de ressentir une sécurité suffisante.
            </p>
          </article>

          <article class="rounded-2xl bg-white p-8">
            <Sprout class="mb-6 text-forest" :size="30" :stroke-width="1.4" />
            <h3 class="font-display text-2xl text-forest">
              Un cheminement progressif
            </h3>
            <p class="mt-4 text-sm leading-relaxed text-text-main/65">
              Dans le cadre des constellations systémiques en groupe,
              je vous propose de participer d'abord comme représentant
              avant de poser votre propre constellation.
            </p>
          </article>

        </div>

        <div class="mx-auto mt-10 max-w-3xl text-center">
          <p class="text-sm leading-relaxed text-text-main/60">
            Le cadre et les modalités de mes accompagnements peuvent
            être abordés ensemble afin de répondre à vos questions.
          </p>
        </div>

      </div>
    </section>

    <!-- CTA -->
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
          Poursuivre la rencontre
        </span>

        <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
          Et si nous prenions le temps d'échanger ?
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          Pour toute question ou pour évoquer votre situation,
          je vous invite à prendre contact.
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
