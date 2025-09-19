import { useEffect, useRef, useState } from "react";
import { ImagePreview } from "./ImagePreview";
import { validateFile } from "../utils/fileValidation";
import { uploadImageToApi } from "../services/backendService";
import { UploadStatus } from "./UploadStatus";

const Uploader: React.FC = () => {

    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState<boolean>(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
    const [uploadedLink, setUploadedLink] = useState<string | null>(null);

    //Panodan yapıştırma mantığı
    useEffect(() => {

        const handlePaste = (event: ClipboardEvent) => {
            const items = event.clipboardData?.items;
            if (!items) return;

            for (let i = 0; i < items.length; i++) {
                const item = items[i];

                if (item.type.indexOf('image') !== -1) {
                    const file = item.getAsFile();

                    if (file) {
                        handleFile(file);
                        break;
                    }
                }
            }
        };

        window.addEventListener('paste', handlePaste);

        return () => { window.removeEventListener('paste', handlePaste); };
    }, []);

    useEffect(() => {
        if (!selectedFile) {
            setPreviewUrl(null);
            return;
        }
        const objectUrl = URL.createObjectURL(selectedFile);
        setPreviewUrl(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [selectedFile]);

    const handleFile = (file: File) => {
        const validationResult = validateFile(file);
        if (validationResult.isValid) {
            setSelectedFile(file);
            setError(null);
        } else {
            setSelectedFile(null);
            setError(validationResult.error);

            setTimeout(() => setError(null), 5000);
        }
    };

    const resetState = () => {
        setSelectedFile(null);
        setUploadStatus('idle');
        setUploadedLink(null);
    };

    const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    const handleCancel = () => {
        setSelectedFile(null);
    };

    const handleUpload = async (storageDays: number) => {
        if (!selectedFile) return;

        setUploadStatus('uploading');

        try {
            const result = await uploadImageToApi(selectedFile, storageDays);

            if (result.success && result.fileUrl) {
                setUploadedLink(result.fileUrl);
                setUploadStatus('success');
            }
            else {
                setUploadStatus('error');
            }
        }
        catch (error) {
            console.error("handleUpload içinde hata yakalandı:", error);
            setUploadStatus('error');
        }
    };

    if (uploadStatus !== 'idle') {
        return (
            <UploadStatus
                status={uploadStatus}
                uploadedUrl={uploadedLink}
                onDone={resetState}
            />
        );
    }

    if (selectedFile && previewUrl) {
        return (
            <ImagePreview
                previewUrl={previewUrl}
                fileName={selectedFile.name}
                onCancel={handleCancel}
                onUpload={handleUpload}
            />
        );
    }

    if (selectedFile && previewUrl) {
        return (
            <ImagePreview
                previewUrl={previewUrl}
                fileName={selectedFile.name}
                onCancel={resetState}
                onUpload={handleUpload}
            />
        );
    }

    return (
        <>
            <div className="flex items-center justify-center w-full min-w-[400px] min-h-[250px]">
                <label htmlFor="dropzone-file"
                    className={`flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500
                    ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}
                    ${error ? 'border-red-500 bg-red-50' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                        </svg>
                        <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, WEBP or GIF (MAX. 5MB)</p>
                    </div>
                    <input id="dropzone-file" type="file" className="hidden"
                        onChange={handleFileChange}
                        ref={fileInputRef}
                    />
                    {error && <p className="m-2 text-sm text-red-600">{error}</p>}
                </label>
            </div>
        </>
    )
}

export default Uploader