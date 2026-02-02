
import React, { useState } from 'react';
import DataTable from '../../components/DataTable';

interface PageItem {
  name: string;
  code: string;
}

interface PointItem {
  id: string;
  pageName: string;
  pageCode: string;
  pointName: string; // 埋点中文名
  pointCode: string; // 埋点代码
  method: 'Click' | 'Page'; // 方式 (Click/Page)
  creator: string; // 创建人
  createTime: string; // 创建时间
}

const EventList: React.FC = () => {
  const [search, setSearch] = useState('');
  const [showPageModal, setShowPageModal] = useState(false);
  const [showPointModal, setShowPointModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Initial Mock Pages
  const [pages, setPages] = useState<PageItem[]>([
    { name: '首页', code: 'PAGE_HOME' },
    { name: '直播详情页', code: 'PAGE_LIVE_DETAIL' },
    { name: '会员中心', code: 'PAGE_MEMBER_CENTER' },
    { name: '搜索结果页', code: 'PAGE_SEARCH_RESULT' },
  ]);

  // Initial Mock Points
  const [points, setPoints] = useState<PointItem[]>([
    { id: '1', pageName: '首页', pageCode: 'PAGE_HOME', pointName: '顶部Banner点击', pointCode: 'home_banner_click', method: 'Click', creator: '张三', createTime: '2024-05-20 10:00:22' },
    { id: '2', pageName: '首页', pageCode: 'PAGE_HOME', pointName: '进入首页', pointCode: 'home_page_view', method: 'Page', creator: '李四', createTime: '2024-05-20 10:05:45' },
    { id: '3', pageName: '直播详情页', pageCode: 'PAGE_LIVE_DETAIL', pointName: '点赞按钮点击', pointCode: 'live_like_btn_click', method: 'Click', creator: 'Admin', createTime: '2024-05-21 09:30:11' },
    { id: '4', pageName: '会员中心', pageCode: 'PAGE_MEMBER_CENTER', pointName: '进入会员中心', pointCode: 'member_center_view', method: 'Page', creator: '王五', createTime: '2024-05-21 14:20:00' },
  ]);

  // Form States
  const [pageForm, setPageForm] = useState({ name: '', code: '' });
  const [pointForm, setPointForm] = useState({ pageIndex: 0, method: 'Click' as const, name: '', code: '' });

  const handleAddPage = () => {
    if (!pageForm.name || !pageForm.code) return alert('请完整填写页面名称和代码');
    setPages([...pages, { ...pageForm, code: pageForm.code.toUpperCase() }]);
    setShowPageModal(false);
    triggerSuccess();
    setPageForm({ name: '', code: '' });
  };

  const handleAddPoint = () => {
    if (!pointForm.name || !pointForm.code) return alert('请完整填写埋点名称和代码');
    const selectedPage = pages[pointForm.pageIndex];
    const newPoint: PointItem = {
      id: Date.now().toString(),
      pageName: selectedPage.name,
      pageCode: selectedPage.code,
      pointName: pointForm.name,
      pointCode: pointForm.code,
      method: pointForm.method,
      creator: '当前管理员',
      createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    };
    setPoints([newPoint, ...points]);
    setShowPointModal(false);
    triggerSuccess();
    setPointForm({ pageIndex: 0, method: 'Click', name: '', code: '' });
  };

  const triggerSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const columns = [
    { 
      title: '页面', 
      dataIndex: 'pageName', 
      render: (val: string, record: PointItem) => (
        <div className="flex flex-col">
          <span className="text-[#606266] font-medium">{val}</span>
          <span className="text-[10px] font-mono text-gray-400">{record.pageCode}</span>
        </div>
      )
    },
    { 
      title: '埋点中文名', 
      dataIndex: 'pointName', 
      render: (val: string) => <span className="text-[#303133] font-bold">{val}</span> 
    },
    { 
      title: '埋点代码', 
      dataIndex: 'pointCode', 
      render: (val: string) => <code className="text-[11px] bg-gray-50 text-blue-600 px-1.5 py-0.5 rounded border border-blue-50">{val}</code> 
    },
    { 
      title: '方式', 
      dataIndex: 'method', 
      render: (val: string) => (
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${val === 'Page' ? 'bg-purple-50 text-purple-600 border-purple-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
          <i className={`fa-solid ${val === 'Page' ? 'fa-file-lines' : 'fa-arrow-pointer'} mr-1`}></i>
          {val === 'Page' ? 'PAGE' : 'CLICK'}
        </span>
      )
    },
    { 
      title: '创建人', 
      dataIndex: 'creator', 
      render: (val: string) => <span className="text-gray-500 text-xs flex items-center gap-1.5"><i className="fa-solid fa-user-circle text-gray-300"></i> {val}</span> 
    },
    { 
      title: '创建时间', 
      dataIndex: 'createTime', 
      width: '180px',
      render: (val: string) => <span className="text-[11px] text-gray-400 font-mono">{val}</span>
    },
    { 
      title: '操作', 
      dataIndex: 'actions', 
      width: '120px',
      render: () => (
        <div className="flex gap-4 text-xs font-bold">
          <button className="text-[#409EFF] hover:text-blue-700 transition-colors">编辑</button>
          <button className="text-red-400 hover:text-red-600 transition-colors">删除</button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4 relative">
      {/* Element UI Style Notification */}
      {showSuccess && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[200] bg-[#f0f9eb] border border-[#e1f3d8] px-6 py-3 rounded shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
          <i className="fa-solid fa-circle-check text-green-500"></i>
          <span className="text-sm text-green-700 font-medium">操作成功</span>
        </div>
      )}

      {/* Header Controls */}
      <div className="bg-white p-5 rounded border border-[#ebeef5] shadow-sm flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-3">
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-300"></i>
            <input 
              type="text"
              placeholder="搜索埋点、页面、代码..."
              className="pl-9 pr-4 py-2 border border-[#dcdfe6] rounded focus:outline-none focus:border-[#409EFF] transition-colors text-sm w-80 bg-gray-50/30"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="bg-[#409EFF] text-white px-8 py-2 rounded text-sm font-bold shadow-md shadow-blue-100 hover:bg-blue-600 transition-all active:scale-95">
            查询
          </button>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => setShowPageModal(true)}
            className="bg-white border border-[#dcdfe6] text-[#606266] px-5 py-2 rounded text-sm font-bold hover:border-[#409EFF] hover:text-[#409EFF] transition-all flex items-center gap-2 group active:scale-95"
          >
            <i className="fa-solid fa-folder-plus text-gray-400 group-hover:text-[#409EFF]"></i> 新增页面
          </button>
          <button 
            onClick={() => setShowPointModal(true)}
            className="bg-[#67C23A] text-white px-6 py-2 rounded text-sm font-bold shadow-md shadow-green-100 hover:bg-green-600 transition-all flex items-center gap-2 active:scale-95"
          >
            <i className="fa-solid fa-plus-circle"></i> 新增埋点
          </button>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded border border-[#ebeef5] shadow-sm">
        <DataTable 
          columns={columns} 
          data={points.filter(d => 
            d.pointName.toLowerCase().includes(search.toLowerCase()) || 
            d.pageName.toLowerCase().includes(search.toLowerCase()) ||
            d.pointCode.toLowerCase().includes(search.toLowerCase())
          )} 
        />
      </div>

      {/* Modal: Add Page */}
      {showPageModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
              <div className="flex items-center gap-2">
                <i className="fa-solid fa-file-code text-blue-500"></i>
                <h3 className="font-bold text-gray-800">新增页面功能</h3>
              </div>
              <button onClick={() => setShowPageModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fa-solid fa-xmark text-lg"></i></button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="text-xs font-bold text-gray-400 block mb-2 uppercase tracking-wider">页面显示名称</label>
                <input 
                  type="text" 
                  placeholder="如：播放详情页"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm shadow-inner"
                  value={pageForm.name}
                  onChange={(e) => setPageForm({...pageForm, name: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 block mb-2 uppercase tracking-wider">页面代码 (CODE)</label>
                <input 
                  type="text" 
                  placeholder="如：PAGE_DETAIL"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm font-mono uppercase shadow-inner"
                  value={pageForm.code}
                  onChange={(e) => setPageForm({...pageForm, code: e.target.value})}
                />
              </div>
            </div>
            <div className="px-8 py-5 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowPageModal(false)} className="px-6 py-2.5 text-sm text-gray-500 font-medium hover:bg-white rounded-lg border border-transparent hover:border-gray-200 transition-all">取消</button>
              <button onClick={handleAddPage} className="px-10 py-2.5 bg-[#409EFF] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100 active:scale-95 transition-all">创建页面</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Point */}
      {showPointModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
              <div className="flex items-center gap-2">
                <i className="fa-solid fa-bullseye text-[#67C23A]"></i>
                <h3 className="font-bold text-gray-800">新增埋点配置</h3>
              </div>
              <button onClick={() => setShowPointModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fa-solid fa-xmark text-lg"></i></button>
            </div>
            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto scrollbar-thin">
              <div>
                <label className="text-xs font-bold text-gray-400 block mb-3 uppercase tracking-wider">选择页面</label>
                <div className="grid grid-cols-2 gap-2">
                  {pages.map((p, i) => (
                    <button 
                      key={i}
                      onClick={() => setPointForm({...pointForm, pageIndex: i})}
                      className={`px-4 py-3 rounded-xl border text-left transition-all ${pointForm.pageIndex === i ? 'bg-blue-50 border-[#409EFF] text-[#409EFF] ring-2 ring-blue-100' : 'bg-white border-gray-100 text-gray-600 hover:border-gray-300'}`}
                    >
                      <p className="text-sm font-bold truncate">{p.name}</p>
                      <p className="text-[9px] opacity-60 font-mono truncate">{p.code}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 block mb-3 uppercase tracking-wider">触发方式</label>
                <div className="flex gap-4">
                  {(['Click', 'Page'] as const).map(m => (
                    <button 
                      key={m}
                      onClick={() => setPointForm({...pointForm, method: m})}
                      className={`flex-1 py-4 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${pointForm.method === m ? 'bg-[#409EFF] border-[#409EFF] text-white shadow-lg shadow-blue-100 ring-2 ring-blue-50' : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                    >
                      <i className={`fa-solid ${m === 'Page' ? 'fa-file-signature text-xl' : 'fa-hand-pointer text-xl'} mb-1`}></i>
                      <span className="text-xs font-bold">{m === 'Page' ? '页面打开 (Page)' : '元素点击 (Click)'}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="text-xs font-bold text-gray-400 block mb-2 uppercase tracking-wider">埋点名称 (中文)</label>
                  <input 
                    type="text" 
                    placeholder="输入埋点中文描述"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm shadow-inner"
                    value={pointForm.name}
                    onChange={(e) => setPointForm({...pointForm, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 block mb-2 uppercase tracking-wider">埋点代码 (Code)</label>
                  <input 
                    type="text" 
                    placeholder="输入埋点唯一标识代码"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm font-mono shadow-inner"
                    value={pointForm.code}
                    onChange={(e) => setPointForm({...pointForm, code: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <div className="px-8 py-5 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowPointModal(false)} className="px-6 py-2.5 text-sm text-gray-500 font-medium hover:bg-white rounded-lg border border-transparent hover:border-gray-200 transition-all">取消</button>
              <button onClick={handleAddPoint} className="px-10 py-2.5 bg-[#67C23A] text-white rounded-xl text-sm font-bold shadow-lg shadow-green-100 active:scale-95 transition-all">确认新增</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventList;
