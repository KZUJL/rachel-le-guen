
<script setup lang="ts">
import {
  Sprout,
  LayoutDashboard,
  Files,
  CalendarDays,
  Settings,
  ExternalLink,
  Menu,
  X,
  LogOut,
} from 'lucide-vue-next'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

async function handleLogout() {
  try {
    await fetch('/api/admin/logout', {
      method: 'POST',
      credentials: 'same-origin',
    })
  } finally {
    await router.replace('/admin/login')
  }
}

const menuOpen = ref(false)

const navigation = [
  {
    label: 'Général',
    items: [
      { name: 'Tableau de bord', path: '/admin', icon: LayoutDashboard },
      { name: 'Pages du site', path: '/admin/pages', icon: Files },
      { name: 'Événements & formations', path: '/admin/evenements', icon: CalendarDays },
    ],
  },
  {
    label: 'Configuration',
    items: [
      { name: 'Paramètres', path: '/admin/parametres', icon: Settings },
    ],
  },
]
</script>

<template>
  <div class="min-h-screen bg-[#F8F7F4] text-[#343B35]">

    <!-- Mobile header -->
    <header class="flex items-center justify-between border-b border-[#E8E5DE] bg-white px-5 py-4 lg:hidden">
      <div class="flex items-center gap-2">
        <Sprout class="h-6 w-6 text-[#416A50]" />
        <span class="font-serif text-lg">Rachel Le Guen</span>
      </div>

      <button
        class="rounded-lg p-2 hover:bg-stone-100"
        @click="menuOpen = !menuOpen"
        aria-label="Ouvrir le menu"
      >
        <X v-if="menuOpen" class="h-5 w-5" />
        <Menu v-else class="h-5 w-5" />
      </button>
    </header>

    <div class="flex min-h-screen">

      <!-- Sidebar -->
      <aside
        class="fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-[#E8E5DE] bg-white transition-transform duration-200 lg:translate-x-0"
        :class="menuOpen ? 'translate-x-0' : '-translate-x-full'"
      >
        <!-- Logo -->
        <div class="flex h-24 items-center gap-3 border-b border-[#E8E5DE] px-7">
          <div class="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF0E9]">
            <Sprout class="h-6 w-6 text-[#416A50]" />
          </div>
          <div>
            <p class="font-serif text-xl text-[#315B43]">Rachel Le Guen</p>
            <p class="text-[10px] uppercase tracking-[0.2em] text-stone-400">
              Administration
            </p>
          </div>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 space-y-8 overflow-y-auto px-5 py-8">
          <div v-for="group in navigation" :key="group.label">
            <p class="mb-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-stone-400">
              {{ group.label }}
            </p>

            <div class="space-y-1">
              <RouterLink
                v-for="item in group.items"
                :key="item.path"
                :to="item.path"
                class="flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors"
                :class="$route.path === item.path
                  ? 'bg-[#EAF0E9] font-medium text-[#315B43]'
                  : 'text-stone-600 hover:bg-[#F8F7F4]'"
                @click="menuOpen = false"
              >
                <component :is="item.icon" class="h-5 w-5" />
                {{ item.name }}
              </RouterLink>
            </div>
          </div>
        </nav>

        <!-- Footer sidebar -->
        <!-- Footer sidebar -->
        <div class="border-t border-[#E8E5DE] p-5 space-y-1">
        <a
            href="/"
            target="_blank"
            class="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-stone-500 transition-colors hover:bg-[#F8F7F4] hover:text-[#315B43]"
        >
            <ExternalLink class="h-5 w-5" />
            Voir le site
        </a>

        <button
            type="button"
            @click="handleLogout"
            class="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-stone-500 transition-colors hover:bg-red-50 hover:text-red-600"
        >
            <LogOut class="h-5 w-5" />
            Déconnexion
        </button>
        </div>
      </aside>


      <!-- Mobile overlay -->
      <div
        v-if="menuOpen"
        class="fixed inset-0 z-30 bg-black/30 lg:hidden"
        @click="menuOpen = false"
      />

      <!-- Main content -->
      <main class="min-w-0 flex-1 lg:ml-72">
        <div class="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          <RouterView />
        </div>
      </main>

    </div>
  </div>
</template>
