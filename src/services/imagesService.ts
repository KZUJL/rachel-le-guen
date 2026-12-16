
export interface ImageUploadResponse {
    success: boolean;
    imageUrl?: string;
    message?: string;
}

export async function uploadImage(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/admin/images', {
        method: 'POST',
        credentials: 'same-origin',
        body: formData,
    });

    const result = await response.json() as ImageUploadResponse;

    if (!response.ok || !result.success || !result.imageUrl) {
        throw new Error(
            result.message ?? "Impossible d'envoyer l'image."
        );
    }

    return result.imageUrl;
}
