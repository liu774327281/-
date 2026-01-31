
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PermissionMatrix: React.FC = () => {
  const navigate = useNavigate();
  const roles = [
    { name: '游客 (Guest)', count: '8,821' },
    { name: '试用用户 (Trial)', count: '1,240' },
    { name: 'C端会员 (ToC)', count: '45,602' },
    { name: 'B端码商用户 (ToB)', count: '320' },
    { name: 'ODM 预装 (OEM)', count: '125,000' },
  ];

  const matrix = [
    { feature: '添加数据源个数限制', values: ['1 个', '3 个', '无限制', '5 个', '1 个'] },
    { feature: '开屏广告', values: ['✅ 开启', '❌ 无', '❌ 无', '❌ 无', '✅ 开启'] },
    { feature: '点播页广告', values: ['✅ 开启', '❌ 无', '❌ 无', '❌ 无', '❌ 无'] },
    { feature: '直播页广告', values: ['✅ 开启', '❌ 无', '❌ 无', '❌ 无', '❌ 无'] },
    { feature: '最高支持画质', values: ['720P', '1080P', '4K', '2K', '1080P'] },
    { feature: '并发设备数', values: ['1 台', '1 台', '5 台', '1 台', '1 台'] },
    { feature: '回放功能', values: ['❌ 禁止', '✅ 开启', '✅ 开启', '✅ 开启', '❌ 禁止'] },
  ];

  const renderCell = (text: string) => {
    if (text.includes('✅') || text.includes('无限制') || text.includes('开启')) return <span className="text-green-600 font-medium">{text}</span>;
    if (text.includes('❌') || text.includes('禁止')) return <span className="text-red-500">{text}</span>;
    return <span className="text-gray-600">{text}</span>;
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded border border-[#ebeef5] shadow-sm">
        <h2 className="text-xl font-bold text-[#303133] mb-2 flex items-center gap-2">
          <i className="fa-solid fa-table-cells text-[#409EFF]"></i>
          IPTV 权限规格概览
        </h2>
        <p className="text-sm text-gray-400">各角色在终端 APP 中的功能可用性及资源限制矩阵（含当前活跃用户统计）。</p>
      </div>

      <div className="bg-white rounded border border-[#ebeef5] overflow-hidden shadow-sm overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-[#f5f7fa] text-[#909399] font-bold border-b border-[#ebeef5]">
            <tr>
              <th className="px-6 py-4 text-left border-r border-[#ebeef5] bg-gray-50 w-64 shrink-0">权限配置项</th>
              {roles.map((role, idx) => (
                <th key={idx} className={`px-6 py-4 text-center ${idx < roles.length - 1 ? 'border-r border-[#ebeef5]' : ''} min-w-[150px]`}>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[#303133]">{role.name}</span>
                    <button 
                      onClick={() => navigate('/users/list')}
                      title="点击查看用户详情"
                      className="text-[10px] font-normal text-blue-500 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 hover:bg-blue-100 hover:border-blue-300 transition-all cursor-pointer active:scale-95 group"
                    >
                      <i className="fa-solid fa-user-tag mr-1 group-hover:scale-110 transition-transform"></i>
                      {role.count} 人
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ebeef5]">
            {matrix.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-[#606266] bg-gray-50/50 border-r border-[#ebeef5]">{row.feature}</td>
                {row.values.map((val, vIdx) => (
                  <td key={vIdx} className={`px-6 py-4 text-center ${vIdx < row.values.length - 1 ? 'border-r border-[#ebeef5]' : ''}`}>
                    {renderCell(val)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 border border-blue-200 p-5 rounded flex items-start gap-4">
        <i className="fa-solid fa-circle-exclamation text-[#409EFF] text-lg mt-0.5"></i>
        <div className="text-xs text-[#409EFF] leading-relaxed">
          <p className="font-bold mb-1">数据说明：</p>
          <ul className="list-disc ml-5 space-y-1">
            <li>表格表头的“人数”标记代表当前已授权并激活的设备总数。<b>点击人数标签</b>可直接跳转至详细用户列表。</li>
            <li>ODM 预装用户量通常较大，主要取决于厂商的出货量及预装率。</li>
            <li>修改矩阵配置后，人数统计会根据下一次鉴权心跳包自动重算。</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PermissionMatrix;
