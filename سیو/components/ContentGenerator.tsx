
import React, { useState, useEffect, useCallback } from 'react';
import Spinner from './Spinner';

interface ContentGeneratorProps {
    imageGenerator: (prompt: string) => Promise<string>;
    videoGenerator: (prompt: string, setStatus: (status: string) => void) => Promise<string>;
}

const ContentGenerator: React.FC<ContentGeneratorProps> = ({ imageGenerator, videoGenerator }) => {
    const [prompt, setPrompt] = useState('');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
    const [isLoadingImage, setIsLoadingImage] = useState(false);
    const [isLoadingVideo, setIsLoadingVideo] = useState(false);
    const [videoStatus, setVideoStatus] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [apiKeySelected, setApiKeySelected] = useState(false);

    const checkApiKey = useCallback(async () => {
        if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
            const hasKey = await window.aistudio.hasSelectedApiKey();
            setApiKeySelected(hasKey);
            return hasKey;
        }
        // Fallback for environments where aistudio is not present
        setApiKeySelected(true); 
        return true;
    }, []);

    useEffect(() => {
        checkApiKey();
    }, [checkApiKey]);

    const handleSelectKey = async () => {
        if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
            await window.aistudio.openSelectKey();
            // Assume success after opening dialog to avoid race conditions
            setApiKeySelected(true);
        }
    };
    
    const handleGenerateImage = async () => {
        if (!prompt) return;
        setIsLoadingImage(true);
        setError(null);
        setGeneratedImage(null);
        try {
            const imageUrl = await imageGenerator(prompt);
            setGeneratedImage(imageUrl);
        } catch (e) {
            console.error(e);
            setError("خطا در ساخت تصویر. لطفاً دوباره تلاش کنید.");
        } finally {
            setIsLoadingImage(false);
        }
    };

    const handleGenerateVideo = async () => {
        if (!prompt) return;

        const hasKey = await checkApiKey();
        if (!hasKey) {
            handleSelectKey();
            return;
        }

        setIsLoadingVideo(true);
        setError(null);
        setGeneratedVideo(null);
        setVideoStatus("در حال برقراری ارتباط با سرویس ویدیو...");
        
        try {
            const videoUrl = await videoGenerator(prompt, setVideoStatus);
            setGeneratedVideo(videoUrl);
        } catch (e: any) {
            console.error(e);
             if (e.message?.includes("Requested entity was not found")) {
                setError("کلید API نامعتبر است. لطفاً یک کلید دیگر انتخاب کنید.");
                setApiKeySelected(false); 
                handleSelectKey();
            } else {
                setError("خطا در ساخت ویدیو. این فرآیند ممکن است زمان‌بر باشد، لطفاً صبور باشید و دوباره تلاش کنید.");
            }
            setVideoStatus('');
        } finally {
            setIsLoadingVideo(false);
        }
    };

    return (
        <section id="content-generation" className="bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-cyan-400">۲. تولید محتوای رسانه‌ای</h2>
            <p className="mb-6 text-gray-400">یک متن توصیفی (prompt) وارد کنید تا هوش مصنوعی بر اساس آن برای شما عکس یا ویدیو بسازد.</p>
            
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: یک ربات در حال اسکیت‌بورد سواری در یک شهر نئونی"
                className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-cyan-500 focus:outline-none mb-4"
                rows={3}
            />
            
            <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={handleGenerateImage} disabled={isLoadingImage || isLoadingVideo || !prompt} className="flex-1 bg-teal-500 hover:bg-teal-600 disabled:bg-gray-500 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center">
                    {isLoadingImage ? <Spinner /> : '🎨 ساخت عکس'}
                </button>
                <button onClick={handleGenerateVideo} disabled={isLoadingVideo || isLoadingImage || !prompt} className="flex-1 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-500 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center">
                    {isLoadingVideo ? <Spinner /> : '🎬 ساخت ویدیو'}
                </button>
            </div>

             {!apiKeySelected && (
                <div className="mt-4 p-4 bg-yellow-900/50 border border-yellow-700 rounded-lg text-center">
                    <p className="mb-2 text-yellow-300">برای ساخت ویدیو، نیاز به انتخاب کلید API دارید. این سرویس ممکن است شامل هزینه باشد.</p>
                    <div className="flex justify-center items-center gap-4">
                        <button onClick={handleSelectKey} className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-lg">انتخاب کلید API</button>
                        <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-yellow-300 hover:underline text-sm">اطلاعات بیشتر درباره هزینه‌ها</a>
                    </div>
                </div>
            )}

            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

            <div className="mt-6 space-y-6">
                {isLoadingImage && <div className="text-center"><Spinner /><p className="mt-2">در حال ساخت تصویر...</p></div>}
                {generatedImage && (
                    <div>
                        <h3 className="text-lg font-semibold mb-2">تصویر ساخته شده:</h3>
                        <img src={generatedImage} alt={prompt} className="rounded-lg w-full h-auto object-cover border-2 border-gray-600"/>
                    </div>
                )}
                
                {isLoadingVideo && <div className="text-center"><Spinner /><p className="mt-2 animate-pulse">{videoStatus}</p></div>}
                {generatedVideo && (
                    <div>
                        <h3 className="text-lg font-semibold mb-2">ویدیو ساخته شده:</h3>
                        <video src={generatedVideo} controls className="rounded-lg w-full h-auto border-2 border-gray-600" />
                    </div>
                )}
            </div>

        </section>
    );
};

export default ContentGenerator;
