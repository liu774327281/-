
import React, { useState } from 'react';
import DataTable from '../../components/DataTable';
import { UserEvent } from '../../types';

const MOCK_DATA: UserEvent[] = [
  { id: '1', userId: 'U1001', username: 'alex_smith', eventName: 'Login Success', os: 'iOS 16.1', version: 'v2.4.1', timestamp: '2024-05-20 10:15:33', ip: '192.168.1.1' },
  { id: '2', userId: 'U1002', username: 'jane_doe', eventName: 'Add to Cart', os: 'Android 13', version: 'v2.4.2', timestamp: '2024-05-20 10:20:01', ip: '192.168.1.2' },
  { id: '3', userId: 'U1001', username: 'alex_smith', eventName: 'Banner Click', os: 'iOS 16.1', version: 'v2.4.1', timestamp: '2024-05-21 10:22:15', ip: '192.168.1.1' },
  { id: '4', userId: 'U1005', username: 'mike_brown', eventName: 'Search', os: 'Windows 11', version: 'v1.9.0', timestamp: '2024-05-21 10:25:44', ip: '192.168.1.5' },
  { id: '5', userId: 'U1006', username: 'sarah_lee', eventName: 'Purchase Completed', os: 'macOS 14', version: 'v2.4.2', timestamp: '2024-05-22 10:30:12', ip: '192.168.1.6' },
];

const UserEventList: React.FC = () => {
  const [filters, setFilters] = useState({
    userId: '',
    username: '',
    eventName: '',
    version: 'All',
  });

  const handleReset = () => {
    setFilters({
      userId: '',
      username: '',
      eventName: '',
      version: 'All',
    });
  };

  const filteredData = MOCK_DATA.filter(item => {
    const matchesId = item.userId.toLowerCase().includes(filters.userId.toLowerCase());
    const matchesUser = item.username.toLowerCase().includes(filters.username.toLowerCase());
    const matchesEvent = item.eventName.toLowerCase().includes(filters.eventName.toLowerCase());
    const matchesVersion = filters.version === 'All' || item.version === filters.version;
    return matchesId && matchesUser && matchesEvent && matchesVersion;
  });

  const columns = [
    { title: '用户ID', dataIndex: 'userId', width: '100px', render: (val: string) => <span className="font-mono text-[11px] text-gray-500">{val}</span> },
    { title: '用户名', dataIndex: 'username', render: (val: string) => <span className="font-medium text-gray-800">{val}</span> },
    { title: '触发事件', dataIndex: 'eventName', render: (val: string) => <span className="text-[#409EFF] font-semibold">{val}</span> },
    { title: '版本号', dataIndex: 'version', render: (val: string) => <span className="px-2 py-0.5 bg-gray-100 rounded text-[11px] font-mono text-gray-500 border border-gray-200">{val}</span> },
    { title: '操作系统', dataIndex: 'os', render: (val: string) => <span className="text-xs text-gray-600">{val}</span> },
    { title: 'IP地址', dataIndex: 'ip', render: (val: string) => <span className="text-xs font-mono text-gray-400">{val}</span> },
    { title: '发生时间', dataIndex: 'timestamp', width: '180px', render: (val: string) => <span className="text-[11px] text-gray-400 font-mono">{val}</span> },
  ];

  return (
    <div className="space-y-4">
      {/* Search & Filter Section */}
      <div className="bg-white p-6 rounded border border-[#ebeef5] shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-gray-50 pb-4">
           <h2 className="text-lg font-bold text-[#303133] flex items-center gap-2">
              <i className="fa-solid fa-clock-rotate-left text-blue-500"></i>
              用户行为日志
           </h2>
           <div className="flex gap-2">
              <button className="text-gray-500 border border-gray-300 px-4 py-1.5 rounded hover:bg-gray-50 text-xs flex items-center gap-2 transition-all">
                 <i className="fa-solid fa-download"></i> 导出日志
              </button>
              <button className="text-gray-500 border border-gray-300 px-4 py-1.5 rounded hover:bg-gray-50 text-xs flex items-center gap-2 transition-all">
                 <i className="fa-solid fa-rotate"></i> 刷新
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">用户 ID</label>
            <input 
              type="text" 
              placeholder="搜索用户ID" 
              className="w-full px-3 py-2 bg-gray-50 border border-[#dcdfe6] rounded focus:border-[#409EFF] outline-none text-sm transition-all"
              value={filters.userId}
              onChange={(e) => setFilters({...filters, userId: e.target.value})}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">用户名</label>
            <input 
              type="text" 
              placeholder="搜索用户名" 
              className="w-full px-3 py-2 bg-gray-50 border border-[#dcdfe6] rounded focus:border-[#409EFF] outline-none text-sm transition-all"
              value={filters.username}
              onChange={(e) => setFilters({...filters, username: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">触发事件</label>
            <input 
              type="text" 
              placeholder="如：Login, Click..." 
              className="w-full px-3 py-2 bg-gray-50 border border-[#dcdfe6] rounded focus:border-[#409EFF] outline-none text-sm transition-all"
              value={filters.eventName}
              onChange={(e) => setFilters({...filters, eventName: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">版本号</label>
            <select 
              className="w-full px-3 py-2 bg-gray-50 border border-[#dcdfe6] rounded text-sm outline-none focus:border-[#409EFF] transition-all"
              value={filters.version}
              onChange={(e) => setFilters({...filters, version: e.target.value})}
            >
              <option value="All">全部版本</option>
              <option value="v2.4.1">v2.4.1</option>
              <option value="v2.4.2">v2.4.2</option>
              <option value="v1.9.0">v1.9.0</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 bg-[#409EFF] text-white py-2 rounded text-sm font-bold shadow-md shadow-blue-100 hover:bg-blue-600 transition-all active:scale-95">
              查询
            </button>
            <button 
              onClick={handleReset}
              className="px-4 py-2 border border-[#dcdfe6] text-gray-500 rounded text-sm hover:border-blue-400 hover:text-blue-500 transition-all"
            >
              重置
            </button>
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded border border-[#ebeef5] shadow-sm overflow-hidden">
        <DataTable columns={columns} data={filteredData} />
      </div>

      {/* Quick Statistics Footer */}
      <div className="flex gap-4">
        <div className="flex-1 bg-blue-50/50 border border-blue-100 p-4 rounded-lg flex items-center justify-between">
           <div className="flex items-center gap-3">
              <i className="fa-solid fa-chart-line text-blue-400"></i>
              <span className="text-xs text-blue-600 font-medium">当前查询范围内共记录 <span className="font-bold text-lg mx-1">{filteredData.length}</span> 条日志</span>
           </div>
           <span className="text-[10px] text-blue-400 uppercase font-bold tracking-tighter">实时更新中</span>
        </div>
      </div>
    </div>
  );
};

export default UserEventList;
