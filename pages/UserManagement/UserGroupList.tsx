
import React, { useState } from 'react';
import DataTable from '../../components/DataTable';
import { UserGroup } from '../../types';

const INITIAL_GROUPS: UserGroup[] = [
  {
    id: 'G1',
    name: 'iOS + 美国 + 会员',
    os: ['iOS'],
    locations: ['USA'],
    membershipStatus: ['Premium'],
    userCount: 12500,
    createTime: '2024-05-20'
  },
  {
    id: 'G2',
    name: '安卓 + 日本 + 非会员',
    os: ['Android'],
    locations: ['Japan'],
    membershipStatus: ['None', 'Trial'],
    userCount: 8400,
    createTime: '2024-05-21'
  },
  {
    id: 'G3',
    name: '全球 VIP 核心群组',
    os: ['iOS', 'Android', 'TVOS'],
    locations: ['All'],
    membershipStatus: ['Premium'],
    userCount: 45000,
    createTime: '2024-05-15'
  }
];

const UserGroupList: React.FC = () => {
  const [groups, setGroups] = useState<UserGroup[]>(INITIAL_GROUPS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [form, setForm] = useState({
    name: '',
    os: [] as string[],
    locations: [] as string[],
    membershipStatus: [] as string[]
  });

  const handleAddGroup = () => {
    if (!form.name) return alert('请输入群组名称');
    
    setIsGenerating(true);
    
    // Simulate complex data calculation for the group size
    setTimeout(() => {
      const newGroup: UserGroup = {
        id: 'G' + (groups.length + 100),
        name: form.name,
        os: form.os.length ? form.os : ['All'],
        locations: form.locations.length ? form.locations : ['All'],
        membershipStatus: form.membershipStatus.length ? form.membershipStatus : ['All'],
        userCount: Math.floor(Math.random() * 5000) + 1200, 
        createTime: new Date().toISOString().split('T')[0]
      };
      setGroups([newGroup, ...groups]);
      setIsGenerating(false);
      setShowAddModal(false);
      setForm({ name: '', os: [], locations: [], membershipStatus: [] });
    }, 1500);
  };

  const columns = [
    { 
      title: '群组名称', 
      dataIndex: 'name', 
      render: (val: string) => (
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          <span className="font-bold text-[#303133]">{val}</span>
        </div>
      ) 
    },
    { 
      title: '操作系统范围', 
      dataIndex: 'os', 
      render: (val: string[]) => (
        <div className="flex flex-wrap gap-1">
          {val.map(o => <span key={o} className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-md text-gray-500 font-mono border border-gray-200">{o}</span>)}
        </div>
      )
    },
    { 
      title: '国家/地区', 
      dataIndex: 'locations', 
      render: (val: string[]) => (
        <div className="flex flex-wrap gap-1">
          {val.map(l => <span key={l} className="text-[10px] bg-blue-50 px-2 py-0.5 rounded-md text-blue-600 border border-blue-100 font-medium">{l}</span>)}
        </div>
      )
    },
    { 
      title: '会员权益状态', 
      dataIndex: 'membershipStatus', 
      render: (val: string[]) => (
        <div className="flex flex-wrap gap-1">
          {val.map(s => <span key={s} className="text-[10px] bg-purple-50 px-2 py-0.5 rounded-md text-purple-600 border border-purple-100 font-medium">{s}</span>)}
        </div>
      )
    },
    { 
      title: '覆盖用户规模', 
      dataIndex: 'userCount', 
      render: (val: number) => (
        <div className="flex flex-col">
          <span className="font-mono font-black text-gray-800 text-sm">{val.toLocaleString()}</span>
          <span className="text-[9px] text-gray-400 uppercase tracking-tighter">估算值 (Real-time)</span>
        </div>
      )
    },
    { 
      title: '创建时间', 
      dataIndex: 'createTime', 
      width: '120px',
      render: (val: string) => <span className="text-xs text-gray-400 font-mono">{val}</span>
    },
    { 
      title: '操作', 
      dataIndex: 'id', 
      width: '120px',
      render: () => (
        <div className="flex gap-4 text-[#409EFF] text-xs font-bold">
          <button className="hover:text-blue-700">编辑</button>
          <button className="text-red-400 hover:text-red-600">删除群组</button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4">
      {/* Alert Info */}
      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-center gap-4 shadow-sm">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-500 shadow-sm shrink-0">
          <i className="fa-solid fa-circle-info"></i>
        </div>
        <div>
          <p className="text-sm font-bold text-blue-800">关于动态群组</p>
          <p className="text-xs text-blue-600">系统将根据您设置的条件，从海量用户池中实时筛选匹配的人群。生成后的群组可在广告投放、消息推送等模块直接调用。</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-[#ebeef5] shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#303133] flex items-center gap-2">
            <i className="fa-solid fa-users-viewfinder text-blue-500"></i>
            用户群组管理
          </h2>
          <p className="text-sm text-gray-400 mt-1">建立精细化人群画像，提升转化效率。</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-[#409EFF] text-white px-8 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-blue-100 hover:bg-blue-600 transition-all active:scale-95"
        >
          <i className="fa-solid fa-plus-circle mr-2"></i>自定义人群包
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#ebeef5] shadow-sm overflow-hidden overflow-x-auto">
        <DataTable columns={columns} data={groups} />
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
            <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center">
                  <i className="fa-solid fa-magnifying-glass-chart"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">构建精准人群包</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Create Targeted User Group</p>
                </div>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fa-solid fa-xmark text-xl"></i></button>
            </div>
            
            <div className="p-8 space-y-8">
              {/* Group Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> 
                  群组识别名称
                </label>
                <input 
                  type="text" 
                  placeholder="例如：北美地区 iOS 高端会员群组"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#409EFF] focus:bg-white transition-all text-sm shadow-inner"
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                />
              </div>

              {/* Conditions */}
              <div className="space-y-4">
                <p className="text-xs font-bold text-gray-400 uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> 
                  多维度筛选矩阵
                </p>
                
                <div className="space-y-6 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
                  {/* OS Filter */}
                  <div className="flex items-start gap-4">
                    <span className="w-24 text-xs font-bold text-gray-500 mt-2">设备平台:</span>
                    <div className="flex flex-wrap gap-2 flex-1">
                      {['iOS', 'Android', 'TVOS', 'Web', 'Windows'].map(os => {
                        const active = form.os.includes(os);
                        return (
                          <button 
                            key={os}
                            onClick={() => setForm({...form, os: active ? form.os.filter(o => o !== os) : [...form.os, os]})}
                            className={`px-5 py-2 rounded-xl text-[11px] font-bold border transition-all ${active ? 'bg-blue-500 border-blue-500 text-white shadow-md' : 'bg-white border-gray-200 text-gray-400 hover:border-blue-300'}`}
                          >
                            {os}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Location Filter */}
                  <div className="flex items-start gap-4">
                    <span className="w-24 text-xs font-bold text-gray-500 mt-2">所属区域:</span>
                    <div className="flex flex-wrap gap-2 flex-1">
                      {['USA', 'Japan', 'China', 'Germany', 'UK', 'France'].map(loc => {
                        const active = form.locations.includes(loc);
                        return (
                          <button 
                            key={loc}
                            onClick={() => setForm({...form, locations: active ? form.locations.filter(l => l !== loc) : [...form.locations, loc]})}
                            className={`px-5 py-2 rounded-xl text-[11px] font-bold border transition-all ${active ? 'bg-green-500 border-green-500 text-white shadow-md' : 'bg-white border-gray-200 text-gray-400 hover:border-green-300'}`}
                          >
                            {loc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Status Filter */}
                  <div className="flex items-start gap-4">
                    <span className="w-24 text-xs font-bold text-gray-500 mt-2">用户等级:</span>
                    <div className="flex flex-wrap gap-2 flex-1">
                      {['Premium', 'Trial', 'None', 'Expired'].map(st => {
                        const active = form.membershipStatus.includes(st);
                        return (
                          <button 
                            key={st}
                            onClick={() => setForm({...form, membershipStatus: active ? form.membershipStatus.filter(s => s !== st) : [...form.membershipStatus, st]})}
                            className={`px-5 py-2 rounded-xl text-[11px] font-bold border transition-all ${active ? 'bg-purple-500 border-purple-500 text-white shadow-md' : 'bg-white border-gray-200 text-gray-400 hover:border-purple-300'}`}
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Estimate Summary */}
              <div className="p-4 bg-blue-50/30 border border-blue-100/50 rounded-xl flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <i className="fa-solid fa-users text-blue-400"></i>
                    <span className="text-xs text-blue-700 font-medium">满足上述条件的用户将自动进入此群组</span>
                 </div>
                 <div className="text-right">
                    <span className="text-[10px] text-blue-400 font-bold block uppercase tracking-widest">预估覆盖规模</span>
                    <span className="text-sm font-black text-blue-600">计算中...</span>
                 </div>
              </div>
            </div>

            <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button 
                disabled={isGenerating}
                onClick={() => setShowAddModal(false)} 
                className="px-6 py-2.5 text-sm text-gray-500 font-medium hover:bg-white rounded-xl border border-transparent hover:border-gray-200 transition-all"
              >
                放弃创建
              </button>
              <button 
                onClick={handleAddGroup} 
                disabled={isGenerating}
                className="px-10 py-2.5 bg-[#409EFF] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100 active:scale-95 transition-all flex items-center gap-2 min-w-[160px] justify-center"
              >
                {isGenerating ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin"></i>
                    正在计算人群...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-check-circle"></i>
                    确认并生成群组
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserGroupList;
