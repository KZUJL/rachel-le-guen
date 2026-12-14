<script setup lang="ts">
import {
  ArrowRight,
  UsersRound,
  HeartHandshake,
  Eye,
  FlaskConical,
  Lightbulb,
  HandHeart,
  CalendarDays,
  ShieldCheck,
  LockKeyhole,
  Video,
  MapPin,
  Clock3,
  MessageCircle,
  CircleHelp,
  Sprout,
} from 'lucide-vue-next'

const benefits = [
  {
    number: '01',
    icon: UsersRound,
    title: 'Se sentir moins seul',
    text: 'Quand on souffre, on a souvent l’impression d’être le seul à ressentir ce que l’on ressent. Entendre quelqu’un décrire avec ses propres mots une émotion, une pensée ou une difficulté que l’on connaît bien est souvent un soulagement. On découvre que l’on n’est pas « bizarre » ni « en échec », et que ce que l’on vit a un sens.',
  },
  {
    number: '02',
    icon: Eye,
    title: 'Plusieurs miroirs pour une meilleure différenciation et mieux se comprendre',
    text: 'Les interactions sont des espaces de reflet. Écouter les autres peut permettre de mieux voir les mécanismes émotionnels et relationnels qui nous impactent et nous font réagir. On réalise ce qui nous appartient et ce qui nous est familier. On reconstruit une image de soi plus fine et on conscientise les processus relationnels qui nous gouvernent. Toutes ces prises de conscience viennent nourrir la perception consciente de soi.',
  },
  {
    number: '03',
    icon: FlaskConical,
    title: 'Un laboratoire relationnel en direct',
    text: 'Beaucoup de nos difficultés émotionnelles se jouent dans les relations : la peur du jugement, la difficulté à dire non, à exprimer un besoin, à se faire confiance ou à faire confiance. L’espace thérapeutique en groupe est un espace-temps dans lequel on expérimente « en vrai », ici et maintenant, ce qui nous anime intérieurement et comment cela s’exprime extérieurement. En s’appuyant sur le thérapeute, garant de la sécurité de chacun, on peut explorer de nouvelles façons d’être en lien, à son rythme, dans un cadre protégé.',
  },
  {
    number: '04',
    icon: Lightbulb,
    title: 'On apprend les uns avec les autres',
    text: 'Chacun de nous développe des manières de faire face aux menaces et dangers matériels et relationnels. Écouter les stratégies développées, les espaces de ressources trouvées par d’autres permet d’ouvrir de nouvelles perspectives que l’on n’aurait pas envisagées seul. Le partage d’expériences est un atout essentiel du travail en groupe.',
  },
  {
    number: '05',
    icon: HandHeart,
    title: 'Faire l’expérience autant du donner que du recevoir',
    text: 'L’équilibre relationnel d’un système se mesure à la capacité de chacun de ses membres à donner autant qu’à recevoir. Dans un groupe, certains auront de l’aisance à vouloir soutenir et des difficultés à demander de l’aide, d’autres attendront d’être secourus et ne se sentiront pas aptes à contribuer. Pourtant, chacun de nous a besoin de vivre cette dynamique vertueuse du donner-recevoir pour se sentir vu et utile à la fois. Cela contribue à la restauration de l’estime et de la confiance en soi.',
  },
  {
    number: '06',
    icon: CalendarDays,
    title: 'La réparation a besoin de régularité dans une durée minimale',
    text: 'Pour créer la sécurité nécessaire et suffisante à la réparation de nos mécanismes relationnels, nous avons besoin de faire l’expérience d’un cadre stable sur un temps déterminé. C’est pourquoi le groupe, une fois constitué, se réunit à intervalles réguliers, souvent sur un cycle défini. Cette régularité crée un repère, une continuité et un engagement vis-à-vis de soi-même. Entre les séances, on sait que cet espace existe.',
  },
  {
    number: '07',
    icon: Sprout,
    title: 'Le groupe ne se substitue pas à l’espace d’introspection individuel, il le complémente',
    text: 'Le groupe n’est pas « moins » ni « plus » qu’un suivi individuel. C’est un espace d’expérience qui permet de conscientiser et réaliser différemment ce qui nous impacte et de l’adresser ici et maintenant en situation concrète. Chacun suit son rythme et ses étapes. Il est possible de vivre les deux types de suivi en parallèle ou de mettre un point de focus sur l’un ou sur l’autre selon ce qui a besoin d’être contacté et réparé.',
  },
]

const safeguards = [
  {
    icon: LockKeyhole,
    title: 'La confidentialité',
    text: 'Ce qui est dit dans le groupe reste dans le groupe. Chaque participant s’y engage.',
  },
  {
    icon: HeartHandshake,
    title: 'Le respect et le non-jugement',
    text: 'Chacun s’exprime à son rythme. Il n’y a pas d’obligation de parler.',
  },
  {
    icon: UsersRound,
    title: 'Un petit effectif cocon',
    text: '4 participants en distanciel, 6 à 9 en présentiel pour que chacun ait sa place.',
  },
  {
    icon: ShieldCheck,
    title: 'Un accompagnement professionnel',
    text: 'Je garantis être supervisée, poursuivre mon propre chemin thérapeutique et continuer à me former pour assurer des capacités de contenance, veiller à la sécurité émotionnelle de chacun et à la qualité des échanges.',
  },
  {
    icon: CalendarDays,
    title: 'Un engagement dans la durée',
    text: 'Une présence régulière est demandée, car le groupe se construit avec la continuité.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Un entretien préalable pour faire connaissance',
    duration: '10 minutes',
    text: 'Comprendre votre demande et vérifier que le groupe vous convient.',
  },
  {
    number: '02',
    title: 'Des séances en distanciel',
    duration: '2 h 30 par séance',
    text: 'Des séances de 2 h 30 en distanciel toutes les 6 semaines en moyenne.',
  },
  {
    number: '03',
    title: 'Un temps immersif en présentiel',
    duration: '3 à 5 jours',
    text: 'Un temps immersif de 3 à 5 jours en présentiel tous les 3 mois en moyenne, sur une période de 12 mois.',
  },
  {
    number: '04',
    title: 'Un temps d’accueil, d’échanges et de clôture',
    duration: 'À chaque module',
    text: 'Un cadre est posé à chaque module.',
  },
  {
    number: '05',
    title: 'Un bilan en fin de cycle',
    duration: 'En fin de cycle',
    text: 'Avec la possibilité de poursuivre ou non.',
  },
]

const audiences = [
  'Des difficultés relationnelles, un sentiment d’isolement',
  'De l’anxiété ou une baisse de moral',
  'Une période de transition : séparation, deuil, changement professionnel',
  'Un besoin de mieux s’affirmer ou de prendre confiance en soi',
]

const faqs = [
  {
    question: 'Vais-je devoir parler devant tout le monde ?',
    answer: 'Non, pas dès la première séance, et jamais sous contrainte. Vous prenez la parole quand vous vous sentez prêt. Écouter fait déjà partie du travail.',
  },
  {
    question: 'Et si je suis très timide ?',
    answer: 'C’est une situation courante, et le groupe est justement un lieu où l’on peut apprivoiser cette difficulté progressivement.',
  },
  {
    question: 'Ce que je dis restera-t-il confidentiel ?',
    answer: 'Oui. La confidentialité est un engagement de chaque participant et une règle fondamentale du groupe. Elle est rappelée dès le début.',
  },
  {
    question: 'Faut-il déjà avoir fait une thérapie ?',
    answer: 'Non. Le groupe est ouvert aux personnes qui découvrent la démarche comme à celles qui ont déjà une expérience.',
  },
  {
    question: 'Quel est le tarif ?',
    answer: 'Les tarifs sont indiqués dans les paragraphes dédiés selon que vous choisissez une expérience en distanciel ou en présentiel.',
  },
  {
    question: 'Puis-je arrêter en cours de route ?',
    answer: 'C’est un choix qui sera discuté et évalué ensemble selon le contexte particulier que vous traversez.',
  },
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
          La force du collectif
          <span class="h-px w-9 bg-forest" />
        </span>

        <h1 class="mx-auto mt-7 max-w-4xl font-display text-5xl leading-[1.12] text-forest sm:text-6xl lg:text-7xl">
          Et si vous n’aviez plus à traverser cette épreuve
          <span class="block italic text-[#B47E8D]">tout(e) seul(e) ?</span>
        </h1>

        <p class="mx-auto mt-8 max-w-3xl text-lg leading-8 text-text-main/75">
          Rejoindre un groupe thérapeutique, ce n’est pas simplement « raconter ses problèmes devant des inconnus ». C’est faire une expérience relationnelle dans un espace sécurisé, bienveillant et encadré par un professionnel, où le collectif devient le moteur d’un changement interne.
        </p>

        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <RouterLink to="/contact" class="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90">
            Prendre rendez-vous pour un entretien préalable <ArrowRight :size="17" />
          </RouterLink>
          <!-- <a href="#fonctionnement" class="inline-flex items-center gap-3 rounded-full border border-forest/30 px-7 py-4 text-sm font-medium text-forest transition hover:bg-sage/60">
            Découvrir le fonctionnement
          </a> -->
        </div>
      </div>
    </section>

    <!-- INTRODUCTION -->
    <section class="bg-white/60 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">Introduction</span>
          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
            Le groupe crée des conditions relationnelles que le cadre individuel ne peut pas proposer de la même façon.
          </h2>
          <div class="mt-7 space-y-5 leading-8 text-text-main/75">
            <p>
              Lorsqu’on traverse une période difficile, on peut facilement se replier sur soi.
              L’impression d’être « à part », incompris, voire de porter un fardeau honteux nous fige.
              Et quand enfin on trouve l’énergie et le courage de demander de l’aide, on s’oriente plus
              facilement vers de la thérapie individuelle. C’est un premier mouvement bien naturel.
            </p>
            <p>
              L’idée de parler de soi devant quelqu’un demande déjà bien du courage ; on imagine
              facilement à quel point l’idée de le faire devant d’autres personnes peut créer un
              mouvement de recul et d’appréhension.
            </p>
            <p>
              Si vous êtes curieux de savoir comment la thérapie de groupe transforme le regard des
              autres en un puissant levier de réparation, vous pouvez lire plus en avant les bénéfices
              reconnus et mes propositions d’ateliers et stages.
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
              « L’espace thérapeutique en groupe est un espace-temps dans lequel on expérimente « en vrai », ici et maintenant, ce qui nous anime intérieurement et comment cela s’exprime extérieurement. »
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- BENEFICES -->
    <section class="px-6 py-20 lg:px-10 lg:py-28">
      <div class="mx-auto max-w-7xl">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">Les bénéfices du groupe</span>
          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">Plusieurs bonnes raisons de tenter l’expérience du groupe</h2>
          <p class="mt-5 leading-8 text-text-main/65">Et vivre les bénéfices communément reconnus et attribués à ce format thérapeutique.</p>
        </div>

        <div class="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article v-for="(benefit, index) in benefits" :key="benefit.number" class="group rounded-[1.75rem] border border-forest/10 bg-white/75 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8" :class="index === 6 ? 'md:col-span-2 lg:col-span-1' : ''">
            <div class="flex items-center justify-between">
              <div class="flex h-12 w-12 items-center justify-center rounded-full bg-sage/70 text-forest transition group-hover:bg-rose-soft">
                <component :is="benefit.icon" :size="23" />
              </div>
              <span class="font-display text-4xl italic text-forest/20">{{ benefit.number }}</span>
            </div>
            <h3 class="mt-7 font-display text-2xl leading-snug text-forest">{{ benefit.title }}</h3>
            <p class="mt-4 text-sm leading-7 text-text-main/70">{{ benefit.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- CADRE SECURISANT -->
    <section class="relative isolate overflow-hidden bg-white/65 px-6 py-20 lg:px-10 lg:py-24">
      <div aria-hidden="true" class="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-rose-soft/70 blur-3xl" />
      <div class="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div class="lg:sticky lg:top-28 lg:self-start">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">Le cadre thérapeutique</span>
          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">Un espace thérapeutique quel qu’il soit a besoin d’un cadre clair et sécurisant.</h2>
          <p class="mt-6 leading-8 text-text-main/70">
            La parole en groupe n’est possible que si le cadre est solide et permet de vivre des conditions de sécurité essentielles.
          </p>
        </div>

        <div class="space-y-4">
          <article v-for="item in safeguards" :key="item.title" class="flex gap-5 rounded-[1.5rem] bg-cream p-6 sm:p-7">
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage/70 text-forest">
              <component :is="item.icon" :size="22" />
            </div>
            <div>
              <h3 class="font-display text-2xl text-forest">{{ item.title }}</h3>
              <p class="mt-2 text-sm leading-7 text-text-main/70">{{ item.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- FONCTIONNEMENT -->
    <section id="fonctionnement" class="scroll-mt-24 px-6 py-20 lg:px-10 lg:py-28">
      <div class="mx-auto max-w-6xl">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">Le déroulement</span>
          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">Comment se déroule un groupe ?</h2>
          <p class="mt-5 leading-8 text-text-main/65">
            Un entretien préalable permet de faire connaissance, de comprendre votre demande et de vérifier que le groupe vous convient.
          </p>
        </div>

        <div class="relative mt-16">
          <div aria-hidden="true" class="absolute bottom-8 left-6 top-8 hidden w-px bg-forest/15 md:block" />
          <div class="space-y-5">
            <article v-for="step in steps" :key="step.number" class="relative grid gap-5 rounded-[1.75rem] bg-white/80 p-6 shadow-sm md:grid-cols-[64px_1fr_auto] md:items-center md:gap-7 md:p-8">
              <div class="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-sm font-semibold text-forest">{{ step.number }}</div>
              <div>
                <h3 class="font-display text-2xl text-forest">{{ step.title }}</h3>
                <p class="mt-2 max-w-2xl text-sm leading-7 text-text-main/70">{{ step.text }}</p>
              </div>
              <div class="inline-flex items-center gap-2 text-sm font-medium text-forest/75 md:justify-end">
                <Clock3 :size="17" /> {{ step.duration }}
              </div>
            </article>
          </div>
        </div>

        <div class="mt-8 grid gap-5 md:grid-cols-2">
          <div class="rounded-[1.75rem] bg-rose-soft p-7 sm:p-8">
            <div class="flex items-center gap-3 text-forest"><Video :size="23" /><span class="text-xs font-semibold uppercase tracking-[0.16em]">À distance</span></div>
            <p class="mt-4 font-display text-2xl text-forest">Des séances de 2 h 30</p>
            <p class="mt-2 text-sm leading-7 text-text-main/70">Toutes les 6 semaines en moyenne.</p>
          </div>
          <div class="rounded-[1.75rem] bg-sage p-7 sm:p-8">
            <div class="flex items-center gap-3 text-forest"><MapPin :size="23" /><span class="text-xs font-semibold uppercase tracking-[0.16em]">En présentiel</span></div>
            <p class="mt-4 font-display text-2xl text-forest">Des temps immersifs de 3 à 5 jours</p>
            <p class="mt-2 text-sm leading-7 text-text-main/70">Tous les 3 mois en moyenne, sur une période de 12 mois.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- POUR QUI -->
    <section class="bg-white/65 px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">À qui s’adresse le groupe ?</span>
          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">À qui s’adresse la thérapie de groupe ?</h2>
          <p class="mt-6 leading-8 text-text-main/70">Elle peut convenir à des personnes qui vivent, par exemple :</p>
          <ul class="mt-7 space-y-4">
            <li v-for="audience in audiences" :key="audience" class="flex gap-3 text-sm leading-7 text-text-main/75">
              <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#B47E8D]" />
              {{ audience }}
            </li>
          </ul>
        </div>

        <div class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest"><MessageCircle :size="26" /></div>
          <h3 class="mt-7 font-display text-3xl text-forest">Elle ne convient pas toujours à tout moment de la vie.</h3>
          <p class="mt-5 leading-8 text-text-main/75">
            Si vous traversez une crise importante ou une période où l’exposition à d’autres vous semble trop difficile, nous pourrons d’abord travailler en individuel.
          </p>
          <p class="mt-4 leading-8 text-text-main/75">
            L’entretien préalable sert aussi à en juger ensemble.
          </p>
          <RouterLink to="/contact" class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-white transition hover:-translate-y-1">
            En parler avec Rachel <ArrowRight :size="17" />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="px-6 py-20 lg:px-10 lg:py-28">
      <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">Questions fréquentes</span>
          <h2 class="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">Vous vous posez peut-être ces questions.</h2>
        </div>

        <div class="space-y-3">
          <details v-for="(faq, index) in faqs" :key="faq.question" class="group rounded-2xl border border-forest/10 bg-white/75 p-5 open:bg-white sm:p-6">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-5 font-medium text-forest [&::-webkit-details-marker]:hidden">
              <span class="flex items-center gap-3"><span class="text-xs text-forest/40">0{{ index + 1 }}</span>{{ faq.question }}</span>
              <CircleHelp :size="20" class="shrink-0 text-forest/60 transition group-open:rotate-180" />
            </summary>
            <p class="mt-4 border-t border-forest/10 pt-4 text-sm leading-7 text-text-main/70">{{ faq.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="relative isolate overflow-hidden px-6 pb-24 pt-8 lg:px-10 lg:pb-32">
      <div aria-hidden="true" class="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-sage/60 blur-3xl" />
      <div aria-hidden="true" class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/70 blur-3xl" />
      <div class="relative mx-auto max-w-5xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14 sm:py-16">
        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">Faire le premier pas</span>
        <h2 class="mx-auto mt-5 max-w-3xl font-display text-3xl leading-tight text-forest sm:text-4xl">Envie d’en savoir plus ?</h2>
        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          Le meilleur moyen de savoir si un groupe vous convient est d’en parler. Je vous propose un premier échange pour faire connaissance, sans engagement.
        </p>
        <div class="mt-9 flex flex-wrap justify-center gap-4">
          <RouterLink to="/contact" class="inline-flex items-center gap-3 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90">
            Prendre rendez-vous pour un premier échange <ArrowRight :size="17" />
          </RouterLink>
          <RouterLink to="/contact" class="inline-flex items-center gap-3 rounded-full border border-forest/30 px-7 py-4 text-sm font-medium text-forest transition hover:bg-white/50">
            Demander les prochaines dates
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
