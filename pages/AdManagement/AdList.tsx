
import React, { useState } from 'react';
import DataTable from '../../components/DataTable';
import { AdItem } from '../../types';
import { GoogleGenAI, Type } from "@google/genai";

const MOCK_DATA: AdItem[] = [
  { id: '1', title: 'Summer Collection 2024', platform: 'Instagram' as any, status: 'Published', budget: 5000, clicks: 12500, conversions: 450, createTime: '2023-06-15' },
  { id: '2', title: 'Black Friday Early Access', platform: 'Facebook' as any, status: 'Draft', budget: 12000, clicks: 0, conversions: 0, createTime: '2023-11-01' },
  { id: '3', title: 'Winter New Arrivals', platform: 'TikTok' as any, status: 'Published', budget: 3500, clicks: 8400, conversions: 120, createTime: '2023-12-01' },
  { id: '4', title: 'Tech Gadgets Promo', platform: 'Google' as any, status: 'Ended', budget: 8000, clicks: 22000, conversions: 800, createTime: '2023-05-20' },
];

const AdList: React.FC = () => {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

  const handleGenerateIdea = async () => {
    setAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Suggest 3 catchy marketing headlines for a 'New Spring Fashion' ad campaign targeting young adults.",
      });
      setAiSuggestion(response.text || 'No suggestion available.');
    } catch (error) {
      console.error(error);
      setAiSuggestion('Failed to generate AI idea. Please check your connection.');
    } finally {
      setAiLoading(false);
    }
  };

  const columns = [
    { title: '广告标题', dataIndex: 'title', width: '250px', render: (val: string) => <span className="font-medium text-[#303133]">{val}</span> },
    { title: '发布平台', dataIndex: 'platform', render: (val: string) => {
        const icons: any = { 
          Facebook: 'fa-facebook text-blue-600', 
          Google: 'fa-google text-red-500', 
          TikTok: 'fa-tiktok text-black', 
          Instagram: 'fa-instagram text-pink-500',
          Twitter: 'fa-twitter text-blue-400' 
        };
        return <span className="flex items-center gap-2"><i className={`fa-brands ${icons[val] || 'fa-globe'}`}></i> {val}</span>;
    }},
    { title: '状态', dataIndex: 'status', render: (val: string) => {
      const colors: any = { Published: 'green', Draft: 'gray', Ended: 'red' };
      const color = colors[val] || 'gray';
      return (
        <span className={`px-2 py-0.5 rounded text-xs bg-${color}-100 text-${color}-700`}>
          {val}
        </span>
      );
    }},
    { title: '预算 ($)', dataIndex: 'budget', render: (val: number) => val.toLocaleString() },
    { title: '点击数', dataIndex: 'clicks', render: (val: number) => val.toLocaleString() },
    { title: '转化数', dataIndex: 'conversions', render: (val: number) => val.toLocaleString() },
    { title: '操作', dataIndex: 'actions', render: () => (
      <div className="flex gap-3 text-[#409EFF]">
        <button className="hover:underline">详情</button>
        <button className="hover:underline">报表</button>
      </div>
    )}
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded border border-[#ebeef5] shadow-sm flex items-center">
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mr-4 text-xl">
             <i className="fa-solid fa-money-bill-trend-up"></i>
          </div>
          <div>
            <p className="text-gray-400 text-xs">总预算</p>
            <p className="text-xl font-bold text-gray-800">$28,500.00</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded border border-[#ebeef5] shadow-sm flex items-center">
          <div className="w-12 h-12 bg-green-50 text-green-500 rounded-full flex items-center justify-center mr-4 text-xl">
             <i className="fa-solid fa-arrow-pointer"></i>
          </div>
          <div>
            <p className="text-gray-400 text-xs">总点击量</p>
            <p className="text-xl font-bold text-gray-800">42,900</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded border border-[#ebeef5] shadow-sm flex items-center justify-center relative overflow-hidden">
           <button 
             onClick={handleGenerateIdea}
             disabled={aiLoading}
             className="z-10 bg-gradient-to-r from-[#409EFF] to-[#a0cfff] text-white px-4 py-2 rounded-full text-xs font-semibold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
           >
              <i className={`fa-solid ${aiLoading ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles'}`}></i>
              {aiLoading ? 'AI Thinking...' : 'AI 创意助手'}
           </button>
           <div className="absolute top-0 right-0 p-2 opacity-10 pointer-events-none">
              <i className="fa-solid fa-brain text-6xl"></i>
           </div>
        </div>
      </div>

      {aiSuggestion && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="flex justify-between items-start mb-2">
              <h4 className="text-blue-700 font-bold text-sm flex items-center gap-2">
                <i className="fa-solid fa-robot"></i> AI 推荐文案:
              </h4>
              <button onClick={() => setAiSuggestion(null)} className="text-blue-400 hover:text-blue-600">
                <i className="fa-solid fa-xmark"></i>
              </button>
           </div>
           <p className="text-blue-800 text-sm whitespace-pre-wrap">{aiSuggestion}</p>
        </div>
      )}

      <div className="bg-white p-4 rounded border border-[#ebeef5] shadow-sm flex items-center justify-between">
        <div className="flex gap-2">
           <button className="bg-[#409EFF] text-white px-4 py-1.5 rounded text-sm hover:bg-blue-600">
              新建广告
           </button>
           <button className="bg-white border border-[#dcdfe6] text-gray-600 px-4 py-1.5 rounded text-sm hover:border-blue-400 hover:text-blue-500">
              批量操作
           </button>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
           <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> 投放中</span>
           <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-400"></span> 草稿</span>
        </div>
      </div>

      <DataTable columns={columns} data={MOCK_DATA} />
    </div>
  );
};

export default AdList;
