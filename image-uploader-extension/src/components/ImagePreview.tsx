import React, { useState } from 'react';

interface ImagePreviewProps {
    previewUrl: string;
    fileName: string;
    onCancel: () => void;
    onUpload: (storageDays: number) => void;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({ previewUrl, fileName, onCancel, onUpload }) => {
    const [storageDays, setStorageDays] = useState<number>(7);

    const handleUploadClick = () => {
        // "Yükle" butonuna basıldığında, seçili gün sayısını dışarıya gönderir.
        onUpload(storageDays);
    };

    return (
        <div className="flex flex-col items-center justify-center w-full min-w-[400px] min-h-[300px] p-4 bg-white rounded-lg shadow-md">
            {/* Resim Önizleme */}
            <img src={previewUrl} alt={fileName} className="max-h-[150px] w-auto object-contain rounded-md mb-4" />

            {/* Dosya Bilgisi ve Ayarlar */}
            <div className="w-full text-center">
                <p className="text-sm font-medium text-gray-700 truncate mb-4">{fileName}</p>

                <div className="flex items-center justify-between w-full bg-gray-50 p-2 rounded-lg mb-4">
                    <label htmlFor="storage-days" className="text-sm text-gray-600">Depolama süresi:</label>
                    <select
                        id="storage-days"
                        value={storageDays}
                        onChange={(e) => setStorageDays(Number(e.target.value))}
                        className="text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    >
                        <option value={1}>1 Gün</option>
                        <option value={7}>7 Gün</option>
                        <option value={30}>30 Gün</option>
                    </select>
                </div>
            </div>

            {/* Butonlar */}
            <div className="flex items-center justify-center gap-4 w-full mt-auto">
                <button
                    onClick={onCancel}
                    className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
                >
                    İptal
                </button>
                <button
                    onClick={handleUploadClick}
                    className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                    Yükle
                </button>
            </div>
        </div>
    );
};