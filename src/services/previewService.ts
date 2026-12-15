
import type { HomePageContent } from './pagesService'

export const PREVIEW_CHANNEL = 'rlg-home-preview'

export function openHomePreview(content: HomePageContent): void {
    const channel = new BroadcastChannel(PREVIEW_CHANNEL)

    const previewWindow = window.open(
        '/admin/pages/accueil/apercu',
        '_blank'
    )

    if (!previewWindow) {
        channel.close()
        throw new Error(
            "L'ouverture de l'aperçu a été bloquée par le navigateur."
        )
    }

    const payload = JSON.parse(JSON.stringify(content)) as HomePageContent

    const sendContent = () => {
        channel.postMessage({
            type: 'HOME_PREVIEW',
            content: payload,
        })
    }

    const timeout = window.setTimeout(() => {
        channel.close()
    }, 10000)

    channel.onmessage = (event: MessageEvent) => {
        if (event.data?.type === 'PREVIEW_READY') {
            sendContent()
            window.clearTimeout(timeout)
            channel.close()
        }
    }
}
