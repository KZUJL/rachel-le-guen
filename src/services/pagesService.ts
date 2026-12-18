
export interface Page {
    id: number;
    slug: string;
    title: string;
    published_version_id: number | null;
    draft_version_id: number | null;
    created_at: string;
    updated_at: string;
}
export interface PageVersion {
    id: number;
    version_number: number;
    created_at: string;
    published_at: string | null;
    is_draft: boolean;
    is_published: boolean;
}
export interface HomePageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
        signature: string;
        image: string;
        imageAlt: string;
        quote: string;
        quoteAuthor: string;
    };
    presentation: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        button: {
            label: string;
            link: string;
        };
    };
    activities: {
        eyebrow: string;
        title: string;
        items: {
            number: string;
            title: string;
            description: string;
            link: string;
            linkLabel: string;
        }[];
    };
    contact: {
        eyebrow: string;
        title: string;
        description: string;
        button: {
            label: string;
            link: string;
        };
    };
}

/**
 * Contenu éditorial de la page Thérapie.
 * Cette interface décrit les sections actuellement présentes dans TherapyView.vue.
 */
export interface TherapyPageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
        individualButtonLabel: string;
        groupButtonLabel: string;
    };
    formats: {
        eyebrow: string;
        title: string;
        description: string;
        individual: {
            eyebrow: string;
            title: string;
            paragraphs: string[];
            toolsTitle: string;
            tools: string[];
            duration: string;
            buttonLabel: string;
            buttonLink: string;
        };
        group: {
            eyebrow: string;
            title: string;
            description: string;
            benefitsTitle: string;
            benefits: string[];
            schedule: string;
            buttonLabel: string;
            buttonLink: string;
        };
    };
    modalities: {
        eyebrow: string;
        title: string;
        items: {
            title: string;
            description: string;
        }[];
    };
    firstSession: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        note: string;
    };
    practical: {
        eyebrow: string;
        title: string;
        description: string;
        individual: {
            title: string;
            description: string;
            detail: string;
        };
        group: {
            title: string;
            description: string;
            detail: string;
        };
        inPerson: {
            title: string;
            description: string;
            address: string;
        };
        remote: {
            title: string;
            description: string;
        };
    };
    agenda: {
        eyebrow: string;
        title: string;
        description: string;
        emptyTitle: string;
        emptyDescription: string;
        groups: {
            name: string;
            schedule: string;
            dates: string[];
        }[];
        buttonLabel: string;
        buttonLink: string;
    };
    contact: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
        buttonLink: string;
    };
}


/**
 * Contenu éditorial de la page Thérapie de groupe.
 * Les icônes et les éléments de mise en page restent gérés dans Vue.
 */
export interface GroupTherapyPageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
        buttonLabel: string;
    };

    introduction: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        quote: string;
    };

    benefits: {
        eyebrow: string;
        title: string;
        description: string;
        items: {
            number: string;
            title: string;
            text: string;
        }[];
    };

    safeguards: {
        eyebrow: string;
        title: string;
        description: string;
        items: {
            title: string;
            text: string;
        }[];
    };

    functioning: {
        eyebrow: string;
        title: string;
        description: string;
        steps: {
            number: string;
            title: string;
            duration: string;
            text: string;
        }[];
        remote: {
            label: string;
            title: string;
            description: string;
        };
        inPerson: {
            label: string;
            title: string;
            description: string;
        };
    };

    audience: {
        eyebrow: string;
        title: string;
        description: string;
        items: string[];
        limitations: {
            title: string;
            description: string;
            buttonLabel: string;
        };
    };

    faq: {
        eyebrow: string;
        title: string;
        items: {
            question: string;
            answer: string;
        }[];
    };

    contact: {
        eyebrow: string;
        title: string;
        description: string;
        primaryButtonLabel: string;
        secondaryButtonLabel: string;
    };
}


/**
 * Contenu éditorial de la page Constellations systémiques.
 * Les icônes, liens internes et éléments de mise en page restent gérés dans Vue.
 */
export interface SystemicConstellationsPageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
        primaryButtonLabel: string;
        secondaryButtonLabel: string;
    };

    introduction: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        quote: string;
        quoteAuthor: string;
    };

    benefits: {
        eyebrow: string;
        title: string;
        description: string;
        items: {
            title: string;
            description: string;
        }[];
    };

    roles: {
        eyebrow: string;
        title: string;
        description: string;
        items: {
            title: string;
            intro: string;
            points: string[];
        }[];
    };

    particularity: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        quote: string;
    };

    safeguards: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        stepsTitle: string;
        steps: {
            title: string;
            description: string;
        }[];
    };

    formats: {
        eyebrow: string;
        title: string;
        description: string;
        items: {
            title: string;
            description: string;
        }[];
        individual: {
            title: string;
            description: string;
        };
        group: {
            title: string;
            description: string;
        };
    };

    locations: {
        eyebrow: string;
        title: string;
        inPerson: {
            title: string;
            description: string;
            address: string;
        };
        remote: {
            title: string;
            description: string;
            buttonLabel: string;
        };
    };

    agenda: {
        eyebrow: string;
        title: string;
        description: string;
        emptyTitle: string;
        emptyDescription: string;
        sessions: {
            date: string;
            time?: string;
            format?: string;
            location?: string;
        }[];
    };

    contact: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
    };
}

/**
 * Contenu éditorial de la page Supervision professionnelle.
 * Les icônes, numéros et éléments de mise en page restent gérés dans Vue.
 */
export interface SupervisionPageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
        buttonLabel: string;
    };

    introduction: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
    };

    dimensions: {
        eyebrow: string;
        title: string;
        ethical: {
            title: string;
            paragraphs: string[];
        };
        personal: {
            title: string;
            paragraphs: string[];
        };
    };

    summary: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
    };

    contact: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
    };
}

/**
 * Contenu éditorial de la page Formation.
 * Les icônes, couleurs et éléments de mise en page restent gérés dans Vue.
 */
export interface TrainingPageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
        calendarButtonLabel: string;
        formationsButtonLabel: string;
    };

    presentation: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        buttonLabel: string;
        buttonLink: string;
        highlight: string;
        highlightSignature: string;
    };

    formations: {
        eyebrow: string;
        title: string;
        description: string;
        items: {
            number: string;
            title: string;
            subtitle: string;
            description: string;
            details: string[];
            url: string;
        }[];
    };

    neuroConstellations: {
        eyebrow: string;
        title: string;
        description: string;
        details: string;
        buttonLabel: string;
        buttonLink: string;
    };

    agenda: {
        eyebrow: string;
        title: string;
        description: string;
        emptyTitle: string;
        emptyDescription: string;
        buttonLabel: string;
        buttonLink: string;
    };

    contact: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
        buttonLink: string;
    };
}

/**
 * Contenu éditorial de la page À propos.
 * Les icônes, couleurs et éléments de mise en page restent gérés dans Vue.
 */
export interface AboutPageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
    };

    presentation: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        signature: string;
        signatureAuthor: string;
    };

    journey: {
        eyebrow: string;
        title: string;
        description: string;
        activities: {
            title: string;
            paragraphs: string[];
        }[];
    };

    approaches: {
        title: string;
        items: string[];
    };

    security: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        quote: string;
        quoteCaption: string;
    };

    ethics: {
        eyebrow: string;
        title: string;
        description: string;
        items: {
            title: string;
            description: string;
        }[];
        closing: string;
    };

    contact: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
        buttonLink: string;
    };
}

export interface ResourcesPageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
    };

    introduction: {
        eyebrow: string;
        title: string;
        description: string;
    };

    featured: {
        eyebrow: string;
        title: string;
        description: string;
        note: string;
        resourceId: number | null;
    };

    library: {
        eyebrow: string;
        title: string;
        resources: {
            id: number;
            title: string;
            author: string;
            category: 'Livre' | 'Article' | 'Podcast' | 'Vidéo';
            description: string;
            topics: (
                | 'Systémie'
                | 'Transgénérationnel'
                | 'Trauma'
                | 'Dissociation'
                | 'Attachement'
            )[];
            link: string;
            image: string;
        }[];
    };

    contact: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
        buttonLink: string;
    };
}


export interface ContactPageContent {
    hero: {
        eyebrow: string;
        title: string;
        titleHighlight: string;
        description: string;
    };

    information: {
        eyebrow: string;
        title: string;
        description: string;
        email: string;
        phone: string;
        location: string;
        quote: string;
    };

    form: {
        eyebrow: string;
        title: string;
        description: string;
        nameLabel: string;
        emailLabel: string;
        subjectLabel: string;
        subjectPlaceholder: string;
        subjects: {
            value: string;
            label: string;
        }[];
        messageLabel: string;
        messagePlaceholder: string;
        consentText: string;
        submitLabel: string;
        privacyText: string;
    };

    confirmation: {
        title: string;
        description: string;
        returnLabel: string;
    };
}

/**
 * Structure d'une section de page légale.
 */
export interface LegalPageSection {
    title: string;
    paragraphs: string[];
}

/**
 * Contenu éditorial des pages légales :
 * mentions légales et politique de confidentialité.
 */
export interface LegalPageContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
    };

    sections: LegalPageSection[];
}

interface PagesResponse {
    success: boolean;
    pages: Page[];
}
interface PageVersionsResponse {
    success: boolean;
    versions: PageVersion[];
}

export async function getPageVersions(
    slug: string
): Promise<PageVersion[]> {
    const response = await fetch(
        `/api/admin/pages/${encodeURIComponent(slug)}/versions`
    );

    const data: PageVersionsResponse = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(
            "Impossible de récupérer l'historique des versions."
        );
    }

    return data.versions;
}

interface PageDetailResponse<TContent> {
    success: boolean;
    message?: string;
    page: {
        id: number;
        slug: string;
        title: string;
        published_version_id: number | null;
        draft_version_id: number | null;
        version: {
            id: number;
            version_number: number;
            content: TContent;
            created_at: string;
            published_at: string | null;
        };
    };
}

export async function getPages(): Promise<Page[]> {
    const response = await fetch("/api/pages");

    if (!response.ok) {
        throw new Error("Impossible de récupérer les pages.");
    }

    const data: PagesResponse = await response.json();

    if (!data.success) {
        throw new Error("La récupération des pages a échoué.");
    }

    return data.pages;
}

export async function getPageDraft<TContent = HomePageContent>(
    slug: string
): Promise<TContent> {
    const response = await fetch(
        `/api/admin/pages/${encodeURIComponent(slug)}`
    );

    const data: PageDetailResponse<TContent> = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(
            data.message ?? "Impossible de récupérer le brouillon."
        );
    }

    return data.page.version.content;
}

export async function savePageDraft<TContent = HomePageContent>(
    slug: string,
    content: TContent
): Promise<void> {
    const response = await fetch(
        `/api/admin/pages/${encodeURIComponent(slug)}/draft`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ content }),
        }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(
            data.message ?? "Impossible d'enregistrer le brouillon."
        );
    }
}

export async function getPublishedPage<TContent = HomePageContent>(
    slug: string
): Promise<TContent> {
    const response = await fetch(
        `/api/pages/${encodeURIComponent(slug)}`
    )

    const data = await response.json()

    if (!response.ok || !data.success) {
        throw new Error(
            data.message ?? "Impossible de récupérer la page publiée."
        )
    }

    return data.page.content as TContent
}

export async function restorePageVersion(
    slug: string,
    versionId: number
): Promise<void> {
    const response = await fetch(
        `/api/admin/pages/${encodeURIComponent(slug)}/restore/${versionId}`,
        {
            method: "POST",
        }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(
            data.message ?? "Impossible de restaurer cette version."
        );
    }
}

export async function publishPageDraft(slug: string): Promise<void> {
    const response = await fetch(
        `/api/admin/pages/${encodeURIComponent(slug)}/publish`,
        {
            method: "POST",
        }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(
            data.message ?? "Impossible de publier cette page."
        );
    }
}
