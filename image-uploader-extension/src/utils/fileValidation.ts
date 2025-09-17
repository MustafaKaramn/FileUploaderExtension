const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILE_SIZE_MB = 5;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

interface ValidationResult {
    isValid: boolean;
    error: string | null;
}

export function validateFile(file: File): ValidationResult {

    if (!ALLOWED_TYPES.includes(file.type)) {
        return {
            isValid: false,
            error: `Geçersiz dosya tipi. Lütfen sadece resim yükleyin (${ALLOWED_TYPES.join(', ')})`,
        };
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
        return {
            isValid: false,
            error: `Dosya boyutu çok büyük. Maksimum ${MAX_FILE_SIZE_MB}MB olabilir.`,
        };
    }

    return {
        isValid: true,
        error: null,
    };
}