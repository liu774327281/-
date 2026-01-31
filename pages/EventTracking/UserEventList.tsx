
import React from 'react';
import DataTable from '../../components/DataTable';
import { UserEvent } from '../../types';

const MOCK_DATA: UserEvent[] = [
  { id: '1', userId: 'U1001', username: 'alex_smith', eventName: 'Login Success', os: 'iOS 16.1', browser: 'Safari', timestamp: '2023-11-01 10:15:33', ip: '192.168.1.1' },
  { id: '2', userId: 'U1002', username: 'jane_doe', eventName: 'Add to Cart', os: 'Android 13', browser: 'Chrome', timestamp: '2023-11-01 10:20:01', ip: '192.168.1.2' },
  { id: '3', userId: 'U1001', username: 'alex_smith', eventName: 'Banner Click', os: 'iOS 16.1', browser: 'Safari', timestamp: '2023-11-01 10:22:15', ip: '192.168.1.1' },
  { id: '4', userId: 'U1005', username: 'mike_brown', eventName: 'Search', os: 'Windows 11', browser: 'Edge', timestamp: '2023-11-01 10:25:44', ip: '192.168.1.5' },
  { id: '5', userId: 'U1006', username: 'sarah_lee', eventName: 'Purchase Completed', os: 'macOS 14', browser: 'Chrome', timestamp: '2023-11-01 10:30:12', ip: '192.168.1.6' },
];

const UserEventList: React.FC = () => {
  const columns = [
    { title: '用户ID', dataIndex: 'userId', width: '100px' },
    { title: '用户名', dataIndex: 'username', render: (val: string) => <span className="font-medium text-gray-800">{val}</span> },
    { title: '触发事件', dataIndex: 'eventName', render: (val: string) => <span className="text-[#409EFF]">{val}</span> },
    { title: '操作系统', dataIndex: 'os' },
    { title: '浏览器', dataIndex: 'browser' },
    { title: 'IP地址', dataIndex: 'ip' },
    { title: '发生时间', dataIndex: 'timestamp', width: '180px' },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 rounded border border-[#ebeef5] shadow-sm flex items-center justify-between">
         <h2 className="text-lg font-semibold text-[#303133]">用户行为日志</h2>
         <div className="flex gap-2">
            <button className="text-gray-500 border border-gray-300 p-2 rounded hover:bg-gray-50">
               <i className="fa-solid fa-download"></i> 导出数据
            </button>
            <button className="text-gray-500 border border-gray-300 p-2 rounded hover:bg-gray-50">
               <i className="fa-solid fa-rotate"></i> 刷新
            </button>
         </div>
      </div>
      <DataTable columns={columns} data={MOCK_DATA} />
    </div>
  );
};

export default UserEventList;
