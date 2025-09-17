// .NET sunucumuzun adresi. launchSettings.json'daki https portuyla aynı olmalı.
const API_BASE_URL = 'http://localhost:5009'; // Port numaranızı kontrol edin!

interface UploadResponse {
  fileUrl: string;
}

export async function uploadImageToApi(file: File, expirationDays: number): Promise<string | null> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('expirationDays', String(expirationDays));

  try {
    const response = await fetch(`${API_BASE_URL}/api/files`, {
      method: 'POST',
      body: formData,
      // Headers kısmında 'Content-Type': 'multipart/form-data' belirtmiyoruz.
      // Tarayıcı, FormData gönderirken bunu ve gerekli 'boundary'i otomatik olarak ekler.
    });

    if (!response.ok) {
      // Sunucudan gelen hata mesajını okumaya çalışalım
      const errorData = await response.json().catch(() => ({ message: 'Sunucu hatası, detay alınamadı.' }));
      throw new Error(`API hatası: ${response.statusText} - ${errorData.message || ''}`);
    }

    const result: UploadResponse = await response.json();

    console.log('Yükleme başarılı! Sunucudan dönen link:', result.fileUrl);
    return result.fileUrl;

  } catch (error) {
    console.error("Resim sunucuya yüklenirken bir hata oluştu:", error);
    alert("Resim sunucuya yüklenirken bir hata oluştu. Detaylar için konsolu kontrol edin.");
    return null;
  }
}