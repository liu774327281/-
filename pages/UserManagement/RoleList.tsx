
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RoleList: React.FC = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [activeRole, setActiveRole] = useState<any>(null);

  // Mock roles data with user counts added
  const roles = [
    { id: '1', name: '游客 (Guest)', code: 'GUEST', count: '8,821' },
    { id: '2', name: '试用用户 (Trial)', code: 'TRIAL', count: '1,240' },
    { id: '3', name: 'C端会员 (ToC)', code: 'MEMBER_TOC', count: '45,602' },
    { id: '4', name: 'B端码商用户 (ToB)', code: 'RESELLER_TOB', count: '320' },
    { id: '5', name: 'ODM 预装 (OEM)', code: 'OEM_FACTORY', count: '125,000' },
  ];

  // Matrix Data structure: Ad Strategy split into 3 rows
  const matrixData = [
    { 
      key: 'dataSourceLimit', label: '添加数据源个数限制', 
      values: { 
        GUEST: '1 个', TRIAL: '3 个', MEMBER_TOC: '无限制', RESELLER_TOB: '5 个', OEM_FACTORY: '1 个' 
      } 
    },
    { 
      key: 'adOpen', label: '开屏广告', 
      values: { 
        GUEST: '✅ 开启', TRIAL: '❌ 无', MEMBER_TOC: '❌ 无', RESELLER_TOB: '❌ 无', OEM_FACTORY: '✅ 开启' 
      } 
    },
    { 
      key: 'adVod', label: '点播页广告', 
      values: { 
        GUEST: '✅ 开启', TRIAL: '❌ 无', MEMBER_TOC: '❌ 无', RESELLER_TOB: '❌ 无', OEM_FACTORY: '❌ 无' 
      } 
    },
    { 
      key: 'adLive', label: '直播页广告', 
      values: { 
        GUEST: '✅ 开启', TRIAL: '❌ 无', MEMBER_TOC: '❌ 无', RESELLER_TOB: '❌ 无', OEM_FACTORY: '❌ 无' 
      } 
    },
    { 
      key: 'quality', label: '最高支持画质', 
      values: { 
        GUEST: '720P', TRIAL: '1080P', MEMBER_TOC: '4K', RESELLER_TOB: '2K', OEM_FACTORY: '1080P' 
      } 
    },
    { 
      key: 'devices', label: '并发设备数', 
      values: { 
        GUEST: '1 台', TRIAL: '1 台', MEMBER_TOC: '5 台', RESELLER_TOB: '1 台', OEM_FACTORY: '1 台' 
      } 
    },
    { 
      key: 'replay', label: '回放功能', 
      values: { 
        GUEST: '❌ 禁止', TRIAL: '✅ 开启', MEMBER_TOC: '✅ 开启', RESELLER_TOB: '✅ 开启', OEM_FACTORY: '❌ 禁止' 
      } 
    },
  ];

  const handleEditRole = (role: any) => {
    setActiveRole(role);
    setShowModal(true);
  };

  const renderCell = (text: string) => {
    if (text.includes('✅') || text.includes('无限制') || text.includes('开启')) return <span className="text-green-600 font-medium">{text}</span>;
    if (text.includes('❌') || text.includes('禁止')) return <span className="text-red-500">{text}</span>;
    return <span className="text-gray-600">{text}</span>;
  };

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="bg-white p-6 rounded border border-[#ebeef5] shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-[#303133] flex items-center gap-2">
              <i className="fa-solid fa-layer-group text-[#409EFF]"></i>
              IPTV 角色权限管理矩阵
            </h2>
            <p className="text-sm text-gray-400 mt-1">全局定义各业务角色的核心限制、广告展示策略及画质规格。</p>
          </div>
          <button className="bg-[#409EFF] text-white px-6 py-2 rounded text-sm font-bold hover:bg-blue-600 shadow-md transition-all active:scale-95">
            <i className="fa-solid fa-plus mr-2"></i> 新增业务角色
          </button>
        </div>
      </div>

      {/* Matrix Table */}
      <div className="bg-white rounded border border-[#ebeef5] overflow-hidden shadow-sm overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-[#f5f7fa] text-[#909399] font-bold border-b border-[#ebeef5]">
            <tr>
              <th className="px-6 py-4 text-left border-r border-[#ebeef5] bg-gray-50/50 w-64 shrink-0">权限配置项</th>
              {roles.map(role => (
                <th key={role.id} className="px-6 py-4 text-center border-r border-[#ebeef5] min-w-[180px]">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[#303133] font-bold">{role.name}</span>
                    <button 
                      onClick={() => navigate('/users/list')}
                      title="点击查看用户列表"
                      className="text-[10px] text-[#909399] bg-[#EBEEF5] px-2 py-0.5 rounded hover:bg-blue-100 hover:text-[#409EFF] transition-all cursor-pointer border border-transparent hover:border-blue-200 active:scale-95 group"
                    >
                      <i className="fa-solid fa-users mr-1 group-hover:scale-110 transition-transform"></i> {role.count} 人
                    </button>
                    <button 
                      onClick={() => handleEditRole(role)}
                      className="mt-1 text-[11px] bg-white border border-[#dcdfe6] text-[#409EFF] px-3 py-1 rounded-full hover:bg-blue-50 transition-colors"
                    >
                      <i className="fa-solid fa-gear mr-1"></i> 配置详情
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ebeef5]">
            {matrixData.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 font-semibold text-[#606266] bg-gray-50/50 border-r border-[#ebeef5]">
                  {row.label}
                </td>
                {roles.map(role => (
                  <td key={role.id} className="px-6 py-4 text-center border-r border-[#ebeef5]">
                    {renderCell((row.values as any)[role.code])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Information */}
      <div className="bg-[#fdf6ec] border border-[#faecd8] p-5 rounded flex items-start gap-4">
        <i className="fa-solid fa-circle-info text-[#e6a23c] text-lg mt-0.5"></i>
        <div className="text-xs text-[#e6a23c] leading-relaxed">
          <p className="font-bold mb-2 text-sm">业务规则说明：</p>
          <ul className="list-disc ml-5 space-y-1">
            <li><b>数据源限制</b>：控制单个 ID 允许导入的 M3U/TXT 订阅地址数量。</li>
            <li><b>广告位说明</b>：开屏（启动APP）、点播页（详情页及贴片）、直播页（频道切换及覆盖）。</li>
            <li><b>最高画质</b>：自适应码率切换允许达到的最高阈值，超出部分将自动降级。</li>
            <li><b>人数标记</b>：点击人数标签可快速跳转至对应角色的用户管理界面。</li>
          </ul>
        </div>
      </div>

      {/* Modify Permissions Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-2xl rounded shadow-2xl overflow-hidden flex flex-col border border-[#ebeef5]">
            <div className="px-6 py-4 bg-gray-50 border-b border-[#ebeef5] flex items-center justify-between">
              <span className="text-base font-bold text-[#303133]">
                权限详细配置 - <span className="text-[#409EFF]">{activeRole?.name}</span>
              </span>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>
            
            <div className="p-0">
              <table className="w-full border-collapse">
                <tbody className="text-sm">
                  {matrixData.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#ebeef5] last:border-0">
                      <td className="px-6 py-5 bg-gray-50/50 border-r border-[#ebeef5] font-semibold text-[#606266] w-1/3">
                        {row.label}
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          {row.key === 'quality' ? (
                            <div className="flex gap-2">
                              {['720P', '1080P', '2K', '4K'].map(q => (
                                <button key={q} className={`px-4 py-1.5 rounded text-xs border ${q === (row.values as any)[activeRole?.code] ? 'bg-[#409EFF] text-white border-[#409EFF]' : 'bg-white text-gray-500 border-[#dcdfe6]'}`}>
                                  {q}
                                </button>
                              ))}
                            </div>
                          ) : row.key === 'dataSourceLimit' ? (
                            <select className="border border-[#dcdfe6] rounded px-3 py-1.5 outline-none text-sm w-48 focus:border-[#409EFF]">
                              <option value="1">1 个</option>
                              <option value="3">3 个</option>
                              <option value="5">5 个</option>
                              <option value="Unlimited">无限制</option>
                            </select>
                          ) : row.key === 'devices' ? (
                            <div className="flex items-center gap-2">
                              <input type="number" defaultValue="1" min="1" className="border border-[#dcdfe6] rounded px-3 py-1.5 text-sm w-32 focus:border-[#409EFF]" />
                              <span className="text-xs text-gray-400">台</span>
                            </div>
                          ) : (
                            <label className="flex items-center cursor-pointer group">
                              <div className="relative">
                                <input type="checkbox" className="sr-only peer" defaultChecked={!(row.values as any)[activeRole?.code].includes('❌') && !(row.values as any)[activeRole?.code].includes('禁止')} />
                                <div className="w-10 h-5 bg-gray-200 peer-checked:bg-blue-100 rounded-full shadow-inner transition-colors"></div>
                                <div className="absolute left-1 top-1 bg-white peer-checked:bg-[#409EFF] peer-checked:translate-x-5 w-3 h-3 rounded-full transition-all"></div>
                              </div>
                              <span className="ml-3 text-xs text-gray-600 peer-checked:text-blue-600 font-medium">
                                {!(row.values as any)[activeRole?.code].includes('❌') && !(row.values as any)[activeRole?.code].includes('禁止') ? '已启用' : '已禁用'}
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

            <div className="px-6 py-4 bg-white border-t border-[#ebeef5] flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-5 py-2 border border-[#dcdfe6] rounded text-xs text-gray-500 hover:bg-gray-50">取消</button>
              <button onClick={() => setShowModal(false)} className="px-8 py-2 bg-[#409EFF] text-white rounded text-xs font-bold hover:bg-blue-600 transition-all active:scale-95">保存当前配置</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleList;
