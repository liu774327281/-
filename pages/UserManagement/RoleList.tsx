
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Role {
  id: string;
  name: string;
  code: string;
  count: string;
}

interface RolePermissions {
  dataSourceLimit: string;
  adOpen: boolean;
  adVod: boolean;
  adLive: boolean;
  quality: string;
  devices: number;
  replay: boolean;
}

const RoleList: React.FC = () => {
  const navigate = useNavigate();
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeRole, setActiveRole] = useState<Role | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Initial roles list
  const [roles, setRoles] = useState<Role[]>([
    { id: '1', name: '游客 (Guest)', code: 'GUEST', count: '8,821' },
    { id: '2', name: '试用用户 (Trial)', code: 'TRIAL', count: '1,240' },
    { id: '3', name: 'C端会员 (ToC)', code: 'MEMBER_TOC', count: '45,602' },
    { id: '4', name: 'B端码商用户 (ToB)', code: 'RESELLER_TOB', count: '320' },
    { id: '5', name: 'ODM 预装 (OEM)', code: 'OEM_FACTORY', count: '125,000' },
  ]);

  // Dynamic permission storage
  const [rolePermissions, setRolePermissions] = useState<Record<string, RolePermissions>>({
    GUEST: { dataSourceLimit: '1 个', adOpen: true, adVod: true, adLive: true, quality: '720P', devices: 1, replay: false },
    TRIAL: { dataSourceLimit: '3 个', adOpen: false, adVod: false, adLive: false, quality: '1080P', devices: 1, replay: true },
    MEMBER_TOC: { dataSourceLimit: '无限制', adOpen: false, adVod: false, adLive: false, quality: '4K', devices: 5, replay: true },
    RESELLER_TOB: { dataSourceLimit: '5 个', adOpen: false, adVod: false, adLive: false, quality: '2K', devices: 1, replay: true },
    OEM_FACTORY: { dataSourceLimit: '1 个', adOpen: true, adVod: false, adLive: false, quality: '1080P', devices: 1, replay: false },
  });

  // Form state used by BOTH Add and Edit modals
  const [currentForm, setCurrentForm] = useState<RolePermissions & { name: string; code: string }>({
    name: '',
    code: '',
    dataSourceLimit: '1 个',
    adOpen: true,
    adVod: false,
    adLive: false,
    quality: '1080P',
    devices: 1,
    replay: true
  });

  const matrixConfig = [
    { key: 'dataSourceLimit', label: '添加数据源个数限制', icon: 'fa-database' },
    { key: 'adOpen', label: '开屏广告策略', icon: 'fa-rectangle-ad' },
    { key: 'adVod', label: '点播页广告策略', icon: 'fa-film' },
    { key: 'adLive', label: '直播页广告策略', icon: 'fa-broadcast-tower' },
    { key: 'quality', label: '最高支持画质', icon: 'fa-clapperboard' },
    { key: 'devices', label: '并发设备限制', icon: 'fa-mobile-screen' },
    { key: 'replay', label: '回放功能权限', icon: 'fa-rotate-left' },
  ];

  const handleOpenAddModal = () => {
    setCurrentForm({
      name: '',
      code: '',
      dataSourceLimit: '1 个',
      adOpen: true,
      adVod: false,
      adLive: false,
      quality: '1080P',
      devices: 1,
      replay: true
    });
    setShowAddModal(true);
  };

  const handleEditRole = (role: Role) => {
    setActiveRole(role);
    const perms = rolePermissions[role.code];
    setCurrentForm({
      name: role.name,
      code: role.code,
      ...perms
    });
    setShowConfigModal(true);
  };

  const handleSubmitRole = () => {
    if (!currentForm.name || !currentForm.code) {
      alert("请完整填写角色名称和编码");
      return;
    }

    const roleCode = currentForm.code.toUpperCase();
    
    if (showAddModal) {
      // Logic for New Role
      const newRole: Role = {
        id: Date.now().toString(),
        name: currentForm.name,
        code: roleCode,
        count: '0'
      };
      setRoles([...roles, newRole]);
    } else {
      // Logic for Update
      setRoles(roles.map(r => r.code === activeRole?.code ? { ...r, name: currentForm.name } : r));
    }

    // Update permission map
    setRolePermissions({
      ...rolePermissions,
      [roleCode]: {
        dataSourceLimit: currentForm.dataSourceLimit,
        adOpen: currentForm.adOpen,
        adVod: currentForm.adVod,
        adLive: currentForm.adLive,
        quality: currentForm.quality,
        devices: currentForm.devices,
        replay: currentForm.replay,
      }
    });

    setShowAddModal(false);
    setShowConfigModal(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const renderCellValue = (roleCode: string, key: string) => {
    const perms = rolePermissions[roleCode];
    if (!perms) return <span className="text-gray-300">-</span>;
    
    const val = (perms as any)[key];
    
    if (typeof val === 'boolean') {
      return val ? <span className="text-green-600 font-medium">✅ 开启</span> : <span className="text-red-500 font-medium">❌ 禁止</span>;
    }
    
    if (key === 'devices') return <span className="text-gray-600 font-medium">{val} 台</span>;
    if (val === '无限制') return <span className="text-green-600 font-medium">{val}</span>;
    
    return <span className="text-gray-600 font-medium">{val}</span>;
  };

  return (
    <div className="space-y-4 relative">
      {/* Element UI Style Notification */}
      {showSuccessToast && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 bg-[#f0f9eb] border border-[#e1f3d8] px-6 py-3 rounded shadow-lg animate-in slide-in-from-top-4 duration-300">
          <i className="fa-solid fa-circle-check text-green-500"></i>
          <span className="text-sm text-green-700 font-medium">操作成功，角色列表已实时更新！</span>
        </div>
      )}

      {/* Page Header */}
      <div className="bg-white p-6 rounded border border-[#ebeef5] shadow-sm flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-[#303133] flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 text-[#409EFF] rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-user-shield"></i>
            </div>
            角色管理
          </h2>
          <p className="text-sm text-gray-400 mt-1">全局定义业务逻辑中不同用户群体的权限配置矩阵。</p>
        </div>
        <button 
          onClick={handleOpenAddModal}
          className="bg-[#409EFF] text-white px-8 py-2.5 rounded text-sm font-bold hover:bg-blue-600 shadow-lg shadow-blue-100 transition-all active:scale-95 flex items-center gap-2"
        >
          <i className="fa-solid fa-plus"></i> 新增业务角色
        </button>
      </div>

      {/* Comparison Matrix */}
      <div className="bg-white rounded border border-[#ebeef5] overflow-hidden shadow-sm overflow-x-auto scrollbar-thin">
        <table className="w-full border-collapse text-sm min-w-max">
          <thead className="bg-[#f5f7fa] text-[#909399] font-bold border-b border-[#ebeef5]">
            <tr>
              <th className="px-6 py-5 text-left border-r border-[#ebeef5] bg-gray-50/50 w-72 shrink-0">权限配置矩阵</th>
              {roles.map(role => (
                <th key={role.id} className="px-6 py-5 text-center border-r border-[#ebeef5] min-w-[200px]">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[#303133] font-bold text-base">{role.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 font-mono tracking-tighter bg-gray-100 px-1.5 rounded">{role.code}</span>
                      <button onClick={() => navigate('/users/list')} className="text-[11px] text-[#409EFF] hover:underline">
                        {role.count} 用户
                      </button>
                    </div>
                    <button 
                      onClick={() => handleEditRole(role)}
                      className="mt-2 text-[11px] bg-white border border-[#dcdfe6] text-[#606266] px-4 py-1 rounded hover:border-[#409EFF] hover:text-[#409EFF] transition-all"
                    >
                      <i className="fa-solid fa-sliders mr-1"></i> 修改配置
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ebeef5]">
            {matrixConfig.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50/30 transition-colors">
                <td className="px-6 py-4 font-semibold text-[#606266] bg-gray-50/30 border-r border-[#ebeef5] flex items-center gap-3">
                  <i className={`fa-solid ${row.icon} w-5 text-center text-gray-300`}></i>
                  {row.label}
                </td>
                {roles.map(role => (
                  <td key={role.id} className="px-6 py-4 text-center border-r border-[#ebeef5]">
                    {renderCellValue(role.code, row.key)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal - Unified for Add and Edit */}
      {(showAddModal || showConfigModal) && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-4xl rounded shadow-2xl overflow-hidden flex flex-col border border-[#ebeef5] animate-in zoom-in-95 duration-200 h-[85vh]">
            {/* Modal Header */}
            <div className="px-8 py-5 bg-white border-b border-[#f0f0f0] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 ${showAddModal ? 'bg-green-50 text-green-500' : 'bg-blue-50 text-blue-500'} rounded flex items-center justify-center`}>
                  <i className={`fa-solid ${showAddModal ? 'fa-plus' : 'fa-gear'}`}></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#303133]">
                    {showAddModal ? '新增业务角色' : `权限详细配置 - ${activeRole?.name}`}
                  </h3>
                  <p className="text-[11px] text-gray-400">定义业务逻辑中该群体的资源限制与核心功能开关</p>
                </div>
              </div>
              <button 
                onClick={() => { setShowAddModal(false); setShowConfigModal(false); }} 
                className="text-gray-300 hover:text-gray-600 transition-colors"
              >
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {/* Identity Section (Always shown to allow editing basic info) */}
              <div className="p-8 bg-gray-50/50 border-b border-gray-100">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <span className="w-1 h-3 bg-[#409EFF] rounded-full"></span> 基础识别信息
                </h4>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#606266]">角色名称 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="例如：高级会员 (Senior VIP)" 
                      className="w-full px-4 py-2.5 bg-white border border-[#dcdfe6] rounded focus:border-[#409EFF] outline-none text-sm transition-all shadow-inner"
                      value={currentForm.name}
                      onChange={(e) => setCurrentForm({...currentForm, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#606266]">角色编码 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="如：SVIP_PREMIUM" 
                      disabled={showConfigModal}
                      className={`w-full px-4 py-2.5 bg-white border border-[#dcdfe6] rounded focus:border-[#409EFF] outline-none text-sm font-mono uppercase ${showConfigModal ? 'bg-gray-100 cursor-not-allowed opacity-60' : 'shadow-inner'}`}
                      value={currentForm.code}
                      onChange={(e) => setCurrentForm({...currentForm, code: e.target.value.toUpperCase()})}
                    />
                  </div>
                </div>
              </div>

              {/* Permission Matrix Section */}
              <div className="p-8">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <span className="w-1 h-3 bg-[#409EFF] rounded-full"></span> 业务功能与权限矩阵
                </h4>
                <div className="border border-[#ebeef5] rounded overflow-hidden">
                  <table className="w-full border-collapse">
                    <tbody className="text-sm">
                      {matrixConfig.map((row, idx) => (
                        <tr key={idx} className="border-b border-[#ebeef5] last:border-0 hover:bg-gray-50/20">
                          <td className="px-6 py-5 bg-gray-50/30 border-r border-[#ebeef5] font-semibold text-[#606266] w-1/3">
                            <div className="flex items-center gap-3">
                              <i className={`fa-solid ${row.icon} text-gray-300 w-4 text-center`}></i>
                              {row.label}
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-4">
                              {row.key === 'quality' ? (
                                <div className="flex p-1 bg-gray-100 rounded-lg">
                                  {['720P', '1080P', '2K', '4K'].map(q => (
                                    <button 
                                      key={q}
                                      onClick={() => setCurrentForm({...currentForm, quality: q})}
                                      className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${currentForm.quality === q ? 'bg-white text-[#409EFF] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                      {q}
                                    </button>
                                  ))}
                                </div>
                              ) : row.key === 'dataSourceLimit' ? (
                                <select 
                                  className="border border-[#dcdfe6] rounded-lg px-4 py-2 outline-none text-sm w-56 focus:border-[#409EFF] transition-all bg-white shadow-inner"
                                  value={currentForm.dataSourceLimit}
                                  onChange={(e) => setCurrentForm({...currentForm, dataSourceLimit: e.target.value})}
                                >
                                  <option>1 个</option>
                                  <option>3 个</option>
                                  <option>5 个</option>
                                  <option>10 个</option>
                                  <option>无限制</option>
                                </select>
                              ) : row.key === 'devices' ? (
                                <div className="flex items-center gap-3">
                                  <input 
                                    type="number" 
                                    min="1" 
                                    className="border border-[#dcdfe6] rounded-lg px-4 py-2 text-sm w-24 focus:border-[#409EFF] text-center font-bold bg-white shadow-inner"
                                    value={currentForm.devices}
                                    onChange={(e) => setCurrentForm({...currentForm, devices: parseInt(e.target.value) || 1})}
                                  />
                                  <span className="text-xs text-gray-400">台 (并发播放限制)</span>
                                </div>
                              ) : (
                                <label className="flex items-center cursor-pointer group">
                                  <div className="relative">
                                    <input 
                                      type="checkbox" 
                                      className="sr-only peer" 
                                      checked={!!(currentForm as any)[row.key]}
                                      onChange={(e) => setCurrentForm({...currentForm, [row.key]: e.target.checked})}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-checked:bg-[#409EFF] rounded-full shadow-inner transition-colors"></div>
                                    <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-sm peer-checked:translate-x-5 transition-all"></div>
                                  </div>
                                  <span className={`ml-3 text-xs font-bold transition-colors ${(currentForm as any)[row.key] ? 'text-[#409EFF]' : 'text-gray-400'}`}>
                                    {(currentForm as any)[row.key] ? '已开启功能' : '功能已停用'}
                                  </span>
                                </label>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-8 py-5 bg-gray-50 border-t border-[#f0f0f0] flex justify-end gap-3 shrink-0">
              <button 
                onClick={() => { setShowAddModal(false); setShowConfigModal(false); }} 
                className="px-6 py-2.5 border border-[#dcdfe6] rounded text-sm text-gray-500 hover:bg-white font-medium transition-all"
              >
                取消
              </button>
              <button 
                onClick={handleSubmitRole}
                className={`px-10 py-2.5 ${showAddModal ? 'bg-green-500 hover:bg-green-600' : 'bg-[#409EFF] hover:bg-blue-600'} text-white rounded text-sm font-bold shadow-lg transition-all active:scale-95`}
              >
                {showAddModal ? '完成并提交创建' : '保存当前修改'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleList;
