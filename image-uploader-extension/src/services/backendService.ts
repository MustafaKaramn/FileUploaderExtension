const API_BASE_URL = 'http://localhost:5009';

interface UploadResponse {
    success: boolean;
    fileUrl: string | null;
}

export async function uploadImageToApi(file: File, expirationDays: number): Promise<UploadResponse> {

    const formData = new FormData();
    formData.append('file', file);
    formData.append('expirationDays', String(expirationDays));

    try {
        const response = await fetch(`${API_BASE_URL}/api/files`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            console.error("API Hatası:", response.status, response.statusText);
            return { success: false, fileUrl: null };
        }

        const result = await response.json();
        console.log('Yükleme başarılı! Sunucudan dönen link:', result.fileUrl);
        return { success: true, fileUrl: result.fileUrl };
    }
    catch (error) {
        console.error("Resim sunucuya yüklenirken bir ağ/CORS hatası oluştu:", error);
        return { success: false, fileUrl: null };
    }
}