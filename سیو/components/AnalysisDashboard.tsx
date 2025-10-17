
import React, { useState } from 'react';
import { AnalysisResult, KeywordPlacement, ContentIdea, BacklinkOpportunity, MediaPlacement, GuestPostOpportunity } from '../types';
import SparklesIcon from './icons/SparklesIcon';

interface AnalysisDashboardProps {
  result: AnalysisResult;
}

type Tab = 'keywords' | 'content' | 'backlinks' | 'media';

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<Tab>('keywords');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'keywords':
        return <KeywordAnalysis data={result.keywordAnalysis} />;
      case 'content':
        return <ContentStrategy data={result.contentStrategy} />;
      case 'backlinks':
        return <BacklinkOpportunities data={result.backlinkOpportunities} />;
      case 'media':
        return <MediaPlacement data={result.mediaPlacement} />;
      default:
        return null;
    }
  };

  const TabButton = ({ tab, label }: { tab: Tab, label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
        activeTab === tab
          ? 'bg-cyan-500 text-white'
          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
      }`}
    >
      {label}
    </button>
  );

  return (
    <section id="analysis-results" className="bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 border border-gray-700">
      <div className="flex items-center mb-6">
          <SparklesIcon className="w-8 h-8 text-cyan-400 mr-3" />
          <h2 className="text-2xl font-bold text-cyan-400">نتایج تحلیل و برنامه اقدام</h2>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-700 pb-4">
        <TabButton tab="keywords" label="کلمات کلیدی" />
        <TabButton tab="content" label="استراتژی محتوا" />
        <TabButton tab="backlinks" label="فرصت‌های بک‌لینک" />
        <TabButton tab="media" label="جایگذاری رسانه" />
      </div>

      <div className="prose prose-invert max-w-none prose-p:text-gray-300 prose-headings:text-gray-100 prose-strong:text-cyan-400">
        {renderTabContent()}
      </div>
    </section>
  );
};

const KeywordAnalysis: React.FC<{ data: AnalysisResult['keywordAnalysis'] }> = ({ data }) => (
  <div>
    <p className="mb-6">{data.description}</p>
    <div className="space-y-4">
      {data.placements.map((p: KeywordPlacement, index: number) => (
        <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
          <h4 className="font-bold text-cyan-400">{p.keyword}</h4>
          <p className="mt-2 text-sm">{p.strategy}</p>
        </div>
      ))}
    </div>
  </div>
);

const ContentStrategy: React.FC<{ data: AnalysisResult['contentStrategy'] }> = ({ data }) => (
  <div>
    <p className="mb-6">{data.description}</p>
    <h3 className="text-xl font-semibold mb-4 text-gray-200">ایده‌های مقاله برای وب‌سایت</h3>
    <div className="space-y-4 mb-8">
      {data.ideas.map((idea: ContentIdea, index: number) => (
        <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
          <h4 className="font-bold text-cyan-400">{idea.title}</h4>
          <p className="mt-2 text-sm">{idea.outline}</p>
        </div>
      ))}
    </div>
    <h3 className="text-xl font-semibold mb-4 text-gray-200">فرصت‌های پست مهمان</h3>
     <div className="space-y-4">
      {data.guestPosts.map((post: GuestPostOpportunity, index: number) => (
        <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
          <h4 className="font-bold text-cyan-400">وب‌سایت: {post.website}</h4>
          <p className="mt-2 text-sm"><strong>موضوع پیشنهادی:</strong> {post.topic}</p>
        </div>
      ))}
    </div>
  </div>
);

const BacklinkOpportunities: React.FC<{ data: AnalysisResult['backlinkOpportunities'] }> = ({ data }) => (
  <div>
    <p className="mb-6">{data.description}</p>
    <div className="space-y-4">
      {data.opportunities.map((opp: BacklinkOpportunity, index: number) => (
        <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
          <h4 className="font-bold text-cyan-400">{opp.website}</h4>
          <p className="mt-2 text-sm">{opp.reason}</p>
        </div>
      ))}
    </div>
  </div>
);

const MediaPlacement: React.FC<{ data: AnalysisResult['mediaPlacement'] }> = ({ data }) => (
  <div>
    <p className="mb-6">{data.description}</p>
    <div className="space-y-4">
      {data.placements.map((p: MediaPlacement, index: number) => (
        <div key={index} className="p-4 bg-gray-700/50 rounded-lg border border-gray-600">
          <h4 className="font-bold text-cyan-400">{p.type}</h4>
          <p className="mt-2 text-sm">{p.location}</p>
        </div>
      ))}
    </div>
  </div>
);

export default AnalysisDashboard;
