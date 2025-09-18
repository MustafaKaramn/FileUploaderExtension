import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAlertTriangle, FiCopy, FiCheck } from 'react-icons/fi';

type Status = 'uploading' | 'success' | 'error';

interface UploadStatusProps {
    status: Status;
    uploadedUrl?: string | null;
    onDone: () => void;
}

const Spinner = () => (
    <svg className="animate-spin h-12 w-12 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const UploadStatus: React.FC<UploadStatusProps> = ({ status, uploadedUrl, onDone }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (uploadedUrl) {
            navigator.clipboard.writeText(uploadedUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const renderContent = () => {
        switch (status) {
            case 'uploading':
                return (
                    <>
                        <Spinner />
                        <p className="mt-4 text-lg font-semibold text-gray-700">Yükleniyor...</p>
                        <p className="text-sm text-gray-500">Lütfen bekleyin</p>
                    </>
                );
            case 'success':
                return (
                    <>
                        <FiCheckCircle className="h-12 w-12 text-green-500" />
                        <p className="mt-4 text-lg font-semibold text-gray-700">Yükleme Başarılı!</p>
                        <div className="w-full mt-4 flex items-center gap-2 rounded-md bg-gray-100 p-2 border border-gray-200">
                            <input type="text" readOnly value={uploadedUrl || ''} className="flex-grow bg-transparent text-sm text-gray-600 outline-none" />
                            <button onClick={handleCopy} title="Linki Kopyala" className="p-2 rounded-md hover:bg-gray-200 transition-colors cursor-pointer">
                                {copied ? <FiCheck className="text-green-500" /> : <FiCopy />}
                            </button>
                        </div>
                        <button onClick={onDone} className="w-full mt-4 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors cursor-pointer">
                            Tamam
                        </button>
                    </>
                );
            case 'error':
                return (
                    <>
                        <FiAlertTriangle className="h-12 w-12 text-red-500" />
                        <p className="mt-4 text-lg font-semibold text-gray-700">Bir Hata Oluştu</p>
                        <p className="text-sm text-gray-500">Yükleme başarısız oldu. Lütfen tekrar deneyin.</p>
                        <button onClick={onDone} className="w-full mt-4 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors cursor-pointer">
                            Geri Dön
                        </button>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col items-center justify-center w-full min-w-[400px] min-h-[300px] p-4 bg-white rounded-lg">
            <motion.div
                key={status}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center w-full"
            >
                {renderContent()}
            </motion.div>
        </div>
    );
};