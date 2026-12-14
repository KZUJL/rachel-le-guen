
import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

import HomeView from '../views/HomeView.vue'
import TherapyView from '../views/TherapyView.vue'
import SupervisionView from '../views/SupervisionView.vue'
import TrainingView from '../views/TrainingView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import Resources from '../views/Resources.vue'
import TherapieGroupeView from '../views/TherapieGroupeView.vue'
import GroupeView from '../views/GroupeView.vue'

const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: '/',
            component: MainLayout,
            children: [
                { path: '', component: HomeView },
                { path: 'therapie', component: TherapyView },
                { path: 'groupe', component: GroupeView },
                { path: 'supervision', component: SupervisionView },
                { path: 'formation', component: TrainingView },
                { path: 'a-propos', component: AboutView },
                { path: 'contact', component: ContactView },
                { path: 'ressources', component: Resources },
                {
                    path: 'therapie-groupe', component: TherapieGroupeView
                }
            ],
        },
    ],

    scrollBehavior() {
        return { top: 0 }
    },
})

export default router
