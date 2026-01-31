
import React, { useState } from 'react';
import DataTable from '../../components/DataTable';
import { EventItem } from '../../types';
import { COLORS } from '../../constants';

const MOCK_DATA: EventItem[] = [
  { id: '1', eventName: 'Banner Click', eventCode: 'ev_banner_01', category: 'Click', status: 'Active', createTime: '2023-10-01 12:00', description: 'Tracks homepage top banner clicks' },
  { id: '2', eventName: 'Checkout Start', eventCode: 'ev_order_start', category: 'Click', status: 'Active', createTime: '2023-10-02 09:30', description: 'User clicks checkout button' },
  { id: '3', eventName: 'API Latency Error', eventCode: 'err_latency_high', category: 'Error', status: 'Inactive', createTime: '2023-10-05 14:20', description: 'Monitors high latency API calls' },
  { id: '4', eventName: 'Product View', eventCode: 'ev_pd_view', category: 'View', status: 'Active', createTime: '2023-10-08 18:00', description: 'User views product detail' },
  { id: '5', eventName: 'Search Query', eventCode: 'ev_search', category: 'Custom', status: 'Active', createTime: '2023-10-10 11:15', description: 'Capture search terms' },
];

const EventList: React.FC = () => {
  const [search, setSearch] = useState('');

  const columns = [
    { title: '事件名称', dataIndex: 'eventName', width: '200px' },
    { title: '事件代码', dataIndex: 'eventCode', render: (val: string) => <code className="bg-gray-100 px-1 rounded text-xs text-blue-600">{val}</code> },
    { title: '分类', dataIndex: 'category', render: (val: string) => {
      const colors: any = { Click: 'blue', View: 'green', Error: 'red', Custom: 'orange' };
      const color = colors[val] || 'gray';
      return (
        <span className={`px-2 py-0.5 rounded-full text-[10px] bg-${color}-50 text-${color}-600 border border-${color}-200`}>
          {val}
        </span>
      );
    }},
    { title: '状态', dataIndex: 'status', render: (val: string) => (
      <span className="flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${val === 'Active' ? 'bg-[#67C23A]' : 'bg-[#909399]'}`}></span>
        {val}
      </span>
    )},
    { title: '创建时间', dataIndex: 'createTime' },
    { title: '操作', dataIndex: 'actions', render: (_: any, record: EventItem) => (
      <div className="flex gap-3">
        <button className="text-[#409EFF] hover:text-blue-700 font-medium">编辑</button>
        <button className="text-[#F56C6C] hover:text-red-700 font-medium">删除</button>
      </div>
    )}
  ];

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 rounded border border-[#ebeef5] shadow-sm">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-3">
            <input 
              type="text"
              placeholder="搜索事件名称..."
              className="px-4 py-2 border border-[#dcdfe6] rounded focus:outline-none focus:border-[#409EFF] transition-colors text-sm w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="bg-[#409EFF] hover:bg-blue-600 text-white px-5 py-2 rounded text-sm transition-all flex items-center gap-2">
              <i className="fa-solid fa-magnifying-glass"></i> 查询
            </button>
            <button className="bg-white border border-[#dcdfe6] text-[#606266] hover:text-[#409EFF] hover:border-[#c6e2ff] hover:bg-[#ecf5ff] px-5 py-2 rounded text-sm transition-all">
              重置
            </button>
          </div>
          <button className="bg-[#67C23A] hover:bg-green-600 text-white px-5 py-2 rounded text-sm transition-all flex items-center gap-2">
            <i className="fa-solid fa-plus"></i> 新增埋点
          </button>
        </div>
      </div>

      <DataTable columns={columns} data={MOCK_DATA.filter(d => d.eventName.toLowerCase().includes(search.toLowerCase()))} />
    </div>
  );
};

export default EventList;
