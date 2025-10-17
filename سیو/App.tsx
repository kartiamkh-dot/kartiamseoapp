
import React, { useState, useCallback } from 'react';
import { AnalysisResult, Competitor } from './types';
import { getAnalysis, generateImage, generateVideo } from './services/geminiService';
import Header from './components/Header';
import CompetitorInput from './components/CompetitorInput';
import CompetitorList from './components/CompetitorList';
import AnalysisDashboard from './components/AnalysisDashboard';
import ContentGenerator from './components/ContentGenerator';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddCompetitor = (url: string) => {
    if (url && !competitors.some(c => c.url === url)) {
      setCompetitors([...competitors, { id: Date.now(), url }]);
    }
  };

  const handleRemoveCompetitor = (id: number) => {
    setCompetitors(competitors.filter(c => c.id !== id));
  };

  const handleAnalyze = useCallback(async () => {
    if (competitors.length === 0) {
      setError("لطفاً حداقل یک رقیب اضافه کنید.");
      return;
    }
    setIsLoadingAnalysis(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const competitorUrls = competitors.map(c => c.url);
      const result = await getAnalysis(competitorUrls);
      setAnalysisResult(result);
    } catch (err) {
      setError("خطا در تحلیل رقبا. لطفاً دوباره تلاش کنید.");
      console.error(err);
    } finally {
      setIsLoadingAnalysis(false);
    }
  }, [competitors]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <section id="competitor-analysis" className="bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-cyan-400">۱. تحلیل رقبا</h2>
            <p className="mb-6 text-gray-400">آدرس وب‌سایت رقبای خود را برای تحلیل وارد کنید. ما کلمات کلیدی، استراتژی محتوا و بک‌لینک‌های آن‌ها را بررسی می‌کنیم.</p>
            <CompetitorInput onAdd={handleAddCompetitor} />
            <CompetitorList competitors={competitors} onRemove={handleRemoveCompetitor} />
            <button
              onClick={handleAnalyze}
              disabled={isLoadingAnalysis || competitors.length === 0}
              className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-500 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center"
            >
              {isLoadingAnalysis ? <Spinner /> : '🚀 شروع تحلیل'}
            </button>
            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
          </section>

          {isLoadingAnalysis && (
             <div className="flex flex-col items-center justify-center bg-gray-800 rounded-2xl p-8 border border-gray-700">
                <Spinner />
                <p className="mt-4 text-cyan-400 animate-pulse">در حال تحلیل... این فرآیند ممکن است کمی طول بکشد.</p>
             </div>
          )}

          {analysisResult && <AnalysisDashboard result={analysisResult} />}
          
          <ContentGenerator imageGenerator={generateImage} videoGenerator={generateVideo} />

        </div>
      </main>
       <footer className="text-center p-4 text-gray-500 text-sm">
        <p>طراحی و توسعه یافته برای <a href="https://www.kartiam.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">www.kartiam.com</a></p>
      </footer>
    </div>
  );
};

export default App;