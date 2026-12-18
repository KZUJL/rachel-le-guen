
import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import AdminLayout from '../layouts/AdminLayout.vue'

import HomeView from '../views/HomeView.vue'
import TherapyView from '../views/TherapyView.vue'
import SupervisionView from '../views/SupervisionView.vue'
import TrainingView from '../views/TrainingView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import Resources from '../views/Resources.vue'
import TherapieGroupeView from '../views/TherapieGroupeView.vue'
import GroupeView from '../views/GroupeView.vue'

import AdminView from '../views/AdminView.vue'
import AdminDashboardView from '../views/AdminDashboardView.vue'
import AdminLoginView from '../views/AdminLoginView.vue'
import AdminPageEditorView from '../views/AdminPageEditorView.vue'
import AdminHomePreviewView from '../views/AdminHomePreviewView.vue'
import AdminTherapyPreviewView from '../views/AdminTherapyPreviewView.vue'
import TherapyPageEditorView from '../views/TherapyPageEditorView.vue'
import AdminGroupTherapyPreviewView from '../views/AdminGroupTherapyPreviewView.vue'
import GroupTherapyPageEditorView from '../views/GroupTherapyPageEditorView.vue'
import SystemicConstellationsPageEditorView from '../views/SystemicConstellationsPageEditorView.vue'
import AdminSystemicConstellationsPreviewView from '../views/AdminSystemicConstellationsPreviewView.vue'
import SupervisionPageEditorView from '../views/SupervisionPageEditorView.vue'
import AdminSupervisionPreviewView from '../views/AdminSupervisionPreviewView.vue'
import AdminTrainingPageEditor from '../views/AdminTrainingPageEditor.vue'
import AdminTrainingPreviewView from '../views/AdminTrainingPreviewView.vue'
import AboutPageEditorView from '../views/AboutPageEditorView.vue'
import AdminAboutPreviewView from '../views/AdminAboutPreviewView.vue'
import ResourcesPageEditorView from '../views/ResourcesPageEditorView.vue'
import AdminResourcesPreviewView from '../views/AdminResourcesPreviewView.vue'
import ContactPageEditorView from '../views/ContactPageEditorView.vue'
import AdminContactPreviewView from '../views/AdminContactPreviewView.vue'
import MentionsLegalesView from '../views/MentionsLegalesView.vue'
import ConfidentialiteView from '../views/ConfidentialiteView.vue'
import MentionsLegalesEditorView from '../views/MentionsLegalesEditorView.vue'
import AdminMentionsLegalesPreviewView from '../views/AdminMentionsLegalesPreviewView.vue'
import ConfidentialiteEditorView from '../views/ConfidentialiteEditorView.vue'
import AdminConfidentialitePreviewView from '../views/AdminConfidentialitePreviewView.vue'
import ParametresView from '../views/ParametresView.vue'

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
                { path: 'therapie-groupe', component: TherapieGroupeView },
                { path: 'mentions-legales', component: MentionsLegalesView },
                { path: 'confidentialite', component: ConfidentialiteView },
            ],
        },

        {
            path: '/admin/login',
            component: AdminLoginView,
        },

        {
            path: '/admin',
            component: AdminLayout,
            meta: { requiresAuth: true },
            children: [
                {
                    path: '',
                    component: AdminDashboardView,
                },
                {
                    path: 'pages',
                    component: AdminView,
                },
                {
                    path: 'pages/accueil/apercu',
                    component: AdminHomePreviewView,
                },
                {
                    path: 'pages/accueil',
                    component: AdminPageEditorView,
                },
                {
                    path: 'pages/therapie/apercu',
                    component: AdminTherapyPreviewView,
                },
                {
                    path: 'pages/therapie',
                    component: TherapyPageEditorView,
                },
                {
                    path: 'pages/therapie-groupe/apercu',
                    component: AdminGroupTherapyPreviewView,
                },
                {
                    path: 'pages/therapie-groupe',
                    component: GroupTherapyPageEditorView,
                },
                {
                    path: 'pages/groupe',
                    component: SystemicConstellationsPageEditorView,
                },
                {
                    path: 'pages/groupe/apercu',
                    component: AdminSystemicConstellationsPreviewView,
                },
                {
                    path: 'pages/supervision/apercu',
                    component: AdminSupervisionPreviewView,
                },
                {
                    path: 'pages/supervision',
                    component: SupervisionPageEditorView,
                },
                {
                    path: 'pages/formation/apercu',
                    component: AdminTrainingPreviewView,
                },
                {
                    path: 'pages/formation',
                    component: AdminTrainingPageEditor,
                },
                {
                    path: 'pages/a-propos/apercu',
                    component: AdminAboutPreviewView,
                },
                {
                    path: 'pages/a-propos',
                    component: AboutPageEditorView,
                },
                {
                    path: 'pages/ressources/apercu',
                    component: AdminResourcesPreviewView,
                },
                {
                    path: 'pages/ressources',
                    component: ResourcesPageEditorView,
                },
                {
                    path: 'pages/contact/apercu',
                    component: AdminContactPreviewView,
                },
                {
                    path: 'pages/contact',
                    component: ContactPageEditorView,
                },
                {
                    path: 'pages/mentions-legales/apercu',
                    component: AdminMentionsLegalesPreviewView,
                },
                {
                    path: 'pages/mentions-legales',
                    component: MentionsLegalesEditorView,
                },
                {
                    path: 'pages/confidentialite/apercu',
                    component: AdminConfidentialitePreviewView,
                },
                {
                    path: 'pages/confidentialite',
                    component: ConfidentialiteEditorView,
                },
                {
                    path: 'parametres',
                    component: ParametresView,
                },
            ],
        },
    ],

    scrollBehavior() {
        return { top: 0 }
    },
})

router.beforeEach(async (to) => {
    const isLoginPage = to.path === '/admin/login'
    const requiresAuth = to.matched.some(
        (record) => record.meta.requiresAuth === true,
    )

    if (!isLoginPage && !requiresAuth) {
        return true
    }

    try {
        const response = await fetch('/api/admin/me', {
            method: 'GET',
            credentials: 'same-origin',
            cache: 'no-store',
        })

        const data = await response.json()
        const authenticated = response.ok && data.authenticated === true

        if (requiresAuth && !authenticated) {
            return {
                path: '/admin/login',
                query: { redirect: to.fullPath },
            }
        }

        if (isLoginPage && authenticated) {
            return '/admin'
        }

        return true
    } catch {
        if (requiresAuth) {
            return '/admin/login'
        }

        return true
    }
})

export default router
