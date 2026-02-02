
import React, { useState, useEffect } from 'react';
import DataTable from '../../components/DataTable';
import { AdItem, UserGroup } from '../../types';
import { GoogleGenAI } from "@google/genai";

const MOCK_DATA: AdItem[] = [
  { 
    id: '1', 
    title: '2024 夏季新片大赏', 
    location: '开屏广告', 
    status: 'Published', 
    budget: 5000, 
    clicks: 12500, 
    conversions: 450, 
    createTime: '2024-05-20',
    startTime: '2024-06-01 00:00:00',
    endTime: '2024-08-31 23:59:59',
    targetAudience: 'iOS + 美国 + 会员',
    targetSystem: ['iOS', 'Android', 'TVOS'],
    jumpUrl: 'https://yokatv.com/summer-promo'
  },
  { 
    id: '2', 
    title: 'SVIP 限时 8 折活动', 
    location: '首页 Banner', 
    status: 'Draft', 
    budget: 12000, 
    clicks: 0, 
    conversions: 0, 
    createTime: '2024-05-21',
    startTime: '2024-06-18 10:00:00',
    endTime: '2024-06-20 23:59:59',
    targetAudience: '普通用户',
    targetSystem: ['iOS', 'Android'],
    jumpUrl: 'yokatv://app/vip/purchase'
  },
  { 
    id: '3', 
    title: '新会员试用礼包', 
    location: '播放页贴片', 
    status: 'Published', 
    budget: 3500, 
    clicks: 8400, 
    conversions: 120, 
    createTime: '2024-05-15',
    startTime: '2024-05-15 00:00:00',
    endTime: '2024-12-31 23:59:59',
    targetAudience: '新注册用户',
    targetSystem: ['TVOS'],
    jumpUrl: 'https://yokatv.com/trial-gift'
  },
];

// Reusing same groups as in UserGroupList for consistency in this mock
const USER_GROUPS = [
  'iOS + 美国 + 会员',
  '安卓 + 日本 + 非会员',
  '全球 VIP 核心群组'
];

const AdList: React.FC = () => {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [ads, setAds] = useState<AdItem[]>(MOCK_DATA);

  // Form state for new ad
  const [form, setForm] = useState({
    title: '',
    location: '首页 Banner',
    startTime: '',
    endTime: '',
    targetAudience: '全部用户',
    targetSystem: [] as string[],
    jumpUrl: ''
  });

  const handleGenerateIdea = async () => {
    setAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Suggest 3 catchy marketing headlines for a 'New IPTV Movie Subscription' ad campaign targeting TV users in 2024.",
      });
      setAiSuggestion(response.text || 'No suggestion available.');
    } catch (error) {
      console.error(error);
      setAiSuggestion('Failed to generate AI idea. Please check your connection.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleAddAd = () => {
    if (!form.title || !form.startTime || !form.endTime || !form.jumpUrl) {
      alert('请完整填写广告信息，包括跳转地址');
      return;
    }
    const newAd: AdItem = {
      id: Date.now().toString(),
      title: form.title,
      location: form.location,
      status: 'Draft',
      budget: 0,
      clicks: 0,
      conversions: 0,
      createTime: new Date().toISOString().split('T')[0],
      startTime: form.startTime.replace('T', ' '),
      endTime: form.endTime.replace('T', ' '),
      targetAudience: form.targetAudience,
      targetSystem: form.targetSystem,
      jumpUrl: form.jumpUrl
    };
    setAds([newAd, ...ads]);
    setShowAddModal(false);
    setForm({ title: '', location: '首页 Banner', startTime: '', endTime: '', targetAudience: '全部用户', targetSystem: [], jumpUrl: '' });
  };

  const columns = [
    { 
      title: '广告标题', 
      dataIndex: 'title', 
      width: '200px', 
      render: (val: string) => <span className="font-bold text-[#303133]">{val}</span> 
    },
    { 
      title: '发布位置', 
      dataIndex: 'location', 
      width: '120px',
      render: (val: string) => (
        <span className="flex items-center gap-2">
          <i className="fa-solid fa-map-pin text-blue-400"></i>
          {val}
        </span>
      )
    },
    {
      title: '针对人群 (群组)',
      dataIndex: 'targetAudience',
      width: '180px',
      render: (val: string) => {
        const isCustomGroup = USER_GROUPS.includes(val);
        return (
          <span className={`text-[10px] px-2 py-0.5 rounded-md border font-bold flex items-center gap-1.5 w-fit ${isCustomGroup ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-gray-50 text-gray-500 border-gray-200'}`}>
            {isCustomGroup ? (
              <i className="fa-solid fa-users-viewfinder"></i>
            ) : (
              <i className="fa-solid fa-user-tag text-gray-400"></i>
            )}
            {val}
          </span>
        );
      }
    },
    {
      title: '跳转地址',
      dataIndex: 'jumpUrl',
      width: '150px',
      render: (val: string) => (
        <div className="flex items-center gap-2 max-w-[150px]">
          <i className="fa-solid fa-link text-gray-300 text-[10px]"></i>
          <span className="text-[11px] text-blue-500 truncate hover:underline cursor-pointer" title={val}>
            {val}
          </span>
        </div>
      )
    },
    { 
      title: '排期时间', 
      dataIndex: 'startTime', 
      width: '240px',
      render: (_: any, record: AdItem) => (
        <div className="flex flex-col text-[10px] font-mono text-gray-400 leading-tight">
          <span className="flex items-center gap-1.5"><i className="fa-solid fa-play text-[8px] text-green-400"></i> {record.startTime}</span>
          <span className="flex items-center gap-1.5"><i className="fa-solid fa-stop text-[8px] text-red-400"></i> {record.endTime}</span>
        </div>
      )
    },
    { 
      title: '投放状态', 
      dataIndex: 'status', 
      width: '90px',
      render: (val: string) => {
        const colors: any = { Published: 'bg-green-100 text-green-700', Draft: 'bg-gray-100 text-gray-700', Ended: 'bg-red-100 text-red-700' };
        return (
          <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${colors[val] || 'bg-gray-100'}`}>
            {val === 'Published' ? '投放中' : val === 'Draft' ? '草稿' : '已结束'}
          </span>
        );
      }
    },
    { 
      title: '操作', 
      dataIndex: 'actions', 
      width: '120px',
      render: () => (
        <div className="flex gap-4 text-[#409EFF] font-bold text-xs">
          <button className="hover:underline">编辑</button>
          <button className="hover:underline text-red-400">下线</button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-[#ebeef5] shadow-sm flex items-center">
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mr-4 text-xl">
             <i className="fa-solid fa-rectangle-ad"></i>
          </div>
          <div>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">活跃广告位</p>
            <p className="text-2xl font-black text-gray-800">12 / 20</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-[#ebeef5] shadow-sm flex items-center">
          <div className="w-12 h-12 bg-green-50 text-green-500 rounded-xl flex items-center justify-center mr-4 text-xl">
             <i className="fa-solid fa-users-viewfinder"></i>
          </div>
          <div>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">今日总曝光</p>
            <p className="text-2xl font-black text-gray-800">1.2M</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-[#ebeef5] shadow-sm flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white to-blue-50/30">
           <button 
             onClick={handleGenerateIdea}
             disabled={aiLoading}
             className="z-10 bg-[#409EFF] text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-blue-100 hover:shadow-xl transition-all flex items-center gap-2"
           >
              <i className={`fa-solid ${aiLoading ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles'}`}></i>
              {aiLoading ? 'AI 构思中...' : '生成营销方案'}
           </button>
           <div className="absolute -bottom-2 -right-2 p-2 opacity-5 pointer-events-none">
              <i className="fa-solid fa-brain text-7xl"></i>
           </div>
        </div>
      </div>

      {aiSuggestion && (
        <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl animate-in fade-in slide-in-from-top-4 duration-500 shadow-sm">
           <div className="flex justify-between items-start mb-3">
              <h4 className="text-blue-700 font-bold text-sm flex items-center gap-2">
                <i className="fa-solid fa-robot"></i> AI 智能推荐标题:
              </h4>
              <button onClick={() => setAiSuggestion(null)} className="text-blue-400 hover:text-blue-600">
                <i className="fa-solid fa-xmark"></i>
              </button>
           </div>
           <p className="text-blue-800 text-sm whitespace-pre-wrap leading-relaxed bg-white/50 p-3 rounded-lg border border-blue-100/50">{aiSuggestion}</p>
        </div>
      )}

      {/* Action Header */}
      <div className="bg-white p-5 rounded-xl border border-[#ebeef5] shadow-sm flex items-center justify-between">
        <div className="flex gap-3">
           <button 
             onClick={() => setShowAddModal(true)}
             className="bg-[#409EFF] text-white px-8 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-100 active:scale-95"
           >
              <i className="fa-solid fa-plus-circle mr-2"></i>发布新广告计划
           </button>
           <button className="bg-white border border-[#dcdfe6] text-gray-600 px-6 py-2.5 rounded-lg text-sm font-medium hover:border-[#409EFF] hover:text-[#409EFF] transition-all">
              批量排期下架
           </button>
        </div>
        <div className="flex items-center gap-6 text-[11px] font-bold uppercase text-gray-400">
           <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> 投放中</span>
           <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-gray-400"></span> 草稿</span>
           <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span> 已结束</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#ebeef5] shadow-sm overflow-hidden">
        <div className="min-w-[1200px]">
          <DataTable columns={columns} data={ads} />
        </div>
      </div>

      {/* Modal: Create Ad */}
      {showAddModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
            <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center">
                  <i className="fa-solid fa-bullhorn"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">新建广告计划</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5 uppercase tracking-widest font-bold">New Ad Campaign</p>
                </div>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fa-solid fa-xmark text-xl"></i></button>
            </div>
            
            <div className="p-8 space-y-6 max-h-[75vh] overflow-y-auto scrollbar-thin">
              {/* Title */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">广告投放标题</label>
                <input 
                  type="text" 
                  placeholder="请输入广告显示标题..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm shadow-inner font-medium"
                  value={form.title}
                  onChange={(e) => setForm({...form, title: e.target.value})}
                />
              </div>

              {/* Jump URL */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase flex items-center gap-2">
                  落地页/跳转地址 <span className="text-[10px] font-normal lowercase">(URL / App Scheme)</span>
                </label>
                <input 
                  type="text" 
                  placeholder="请输入广告点击后的跳转链接或APP Scheme..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm font-mono shadow-inner"
                  value={form.jumpUrl}
                  onChange={(e) => setForm({...form, jumpUrl: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Location */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">发布位置</label>
                  <select 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm shadow-inner"
                    value={form.location}
                    onChange={(e) => setForm({...form, location: e.target.value})}
                  >
                    <option>开屏广告</option>
                    <option>首页 Banner</option>
                    <option>播放页贴片</option>
                    <option>直播页贴片</option>
                    <option>搜索页推荐</option>
                  </select>
                </div>
                {/* Target Audience */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">针对人群 (动态选择)</label>
                  <select 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm shadow-inner font-bold text-blue-600"
                    value={form.targetAudience}
                    onChange={(e) => setForm({...form, targetAudience: e.target.value})}
                  >
                    <optgroup label="内置标准人群">
                      <option>全部用户</option>
                      <option>仅限游客</option>
                      <option>普通用户</option>
                      <option>SVIP 会员</option>
                      <option>新注册用户</option>
                    </optgroup>
                    <optgroup label="自定义动态群组 (从用户群组同步)">
                      {USER_GROUPS.map(g => (
                        <option key={g} value={g}>🎯 {g}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>

              {/* Time Range */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">预定上架时间</label>
                  <input 
                    type="datetime-local" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm shadow-inner"
                    value={form.startTime}
                    onChange={(e) => setForm({...form, startTime: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">预定下架时间</label>
                  <input 
                    type="datetime-local" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm shadow-inner"
                    value={form.endTime}
                    onChange={(e) => setForm({...form, endTime: e.target.value})}
                  />
                </div>
              </div>

              {/* Target System */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase">针对操作系统 (多选)</label>
                <div className="flex flex-wrap gap-3">
                  {['iOS', 'Android', 'TVOS', 'Web', 'Windows'].map(sys => {
                    const isSelected = form.targetSystem.includes(sys);
                    return (
                      <button
                        key={sys}
                        type="button"
                        onClick={() => {
                          const newSystems = isSelected 
                            ? form.targetSystem.filter(s => s !== sys)
                            : [...form.targetSystem, sys];
                          setForm({...form, targetSystem: newSystems});
                        }}
                        className={`px-6 py-2 rounded-full border text-xs font-bold transition-all ${isSelected ? 'bg-blue-500 border-blue-500 text-white shadow-md' : 'bg-white border-gray-200 text-gray-500 hover:border-blue-400'}`}
                      >
                        {sys}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button 
                onClick={() => setShowAddModal(false)} 
                className="px-6 py-2.5 text-sm text-gray-500 font-medium hover:bg-white rounded-xl border border-transparent hover:border-gray-200 transition-all"
              >
                取消
              </button>
              <button 
                onClick={handleAddAd} 
                className="px-10 py-2.5 bg-[#409EFF] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100 active:scale-95 transition-all"
              >
                确认并保存排期
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdList;
