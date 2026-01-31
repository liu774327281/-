
import React, { useState } from 'react';
import DataTable from '../../components/DataTable';
import { UserItem } from '../../types';

const MOCK_USERS: UserItem[] = [
  {
    id: '882190',
    nickname: 'TechEnthusiast',
    avatar: 'https://i.pravatar.cc/150?u=882190',
    account: 'alex.smith@gmail.com',
    loginMethod: 'Google',
    registrationTime: '2023-01-15 10:00',
    role: 'C端会员',
    subscriptionStatus: 'Premium',
    membershipLevel: 'SVIP',
    expiryDate: '2025-12-31',
    autoRenewal: true,
    ltv: 299.00,
    lastActiveTime: '2024-05-21 14:30',
    lastLoginTime: '2024-05-21 09:00',
    lastLoginIp: '1.23.45.67',
    location: { country: 'USA', city: 'San Francisco' },
    isp: 'Comcast Business',
    timezone: 'PST',
    onlineDevicesCount: 2,
    maxDevices: 5,
    deviceModel: 'Nvidia Shield TV Pro',
    deviceUuid: 'SN-XT-9982-FF21',
    appVersion: 'v2.4.1',
    osVersion: 'Android 11',
    preferredLanguage: 'English',
    totalSources: 12,
    favoriteChannels: 45,
    watchHistoryCount: 1208,
    dataUsage: '840 GB',
    avgSessionDuration: '2h 15m',
    pvrStorageUsed: '15 GB',
    pvrStorageLimit: '50 GB',
    status: 'Enabled',
    riskScore: 5,
    adminNotes: 'High-value customer.',
    tags: ['高价值']
  },
  {
    id: '124081',
    nickname: 'Trial_User_Asia',
    avatar: 'https://i.pravatar.cc/150?u=124081',
    account: '+86 13800138000',
    loginMethod: 'OTP',
    registrationTime: '2024-05-18 14:20',
    role: '试用用户',
    subscriptionStatus: 'Trial',
    membershipLevel: 'Normal',
    expiryDate: '2024-05-25',
    autoRenewal: false,
    ltv: 0,
    lastActiveTime: '10分钟前',
    lastLoginTime: '2024-05-20 17:00',
    lastLoginIp: '116.231.22.10',
    location: { country: 'China', city: 'Shanghai' },
    isp: 'China Telecom',
    timezone: 'CST',
    onlineDevicesCount: 1,
    maxDevices: 1,
    deviceModel: 'iPhone 15 Pro',
    deviceUuid: 'iOS-UUID-4451',
    appVersion: 'v2.4.2',
    osVersion: 'iOS 17.4',
    preferredLanguage: 'Chinese',
    totalSources: 1,
    favoriteChannels: 3,
    watchHistoryCount: 12,
    dataUsage: '4.2 GB',
    avgSessionDuration: '45m',
    pvrStorageUsed: '0 GB',
    pvrStorageLimit: '5 GB',
    status: 'Enabled',
    riskScore: 12,
    adminNotes: '',
    tags: ['新用户']
  }
];

// Management Modal Component
const ManagementModal: React.FC<{ user: UserItem; onClose: () => void }> = ({ user, onClose }) => {
  const [activeTab, setActiveTab] = useState<'device' | 'subscription' | 'security'>('device');

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl flex flex-col h-[600px] overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-3">
            <img src={user.avatar} className="w-10 h-10 rounded-lg border border-white shadow-sm" />
            <div>
              <h3 className="font-bold text-[#303133] leading-tight">{user.nickname} <span className="text-xs font-normal text-gray-400 ml-2">ID: {user.id}</span></h3>
              <p className="text-xs text-gray-500">{user.account}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar Nav */}
          <div className="w-44 border-r border-gray-100 bg-[#f8fafc] py-4">
            <nav className="space-y-1 px-2">
              <button 
                onClick={() => setActiveTab('device')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-all ${activeTab === 'device' ? 'bg-white text-[#409EFF] shadow-sm font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <i className="fa-solid fa-mobile-screen w-4 text-center"></i> 设备管理
              </button>
              <button 
                onClick={() => setActiveTab('subscription')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-all ${activeTab === 'subscription' ? 'bg-white text-[#409EFF] shadow-sm font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <i className="fa-solid fa-crown w-4 text-center"></i> 会员续期
              </button>
              <button 
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-all ${activeTab === 'security' ? 'bg-white text-[#409EFF] shadow-sm font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <i className="fa-solid fa-shield-halved w-4 text-center"></i> 安全风控
              </button>
            </nav>
          </div>

          {/* Main Body */}
          <div className="flex-1 overflow-y-auto p-8">
            {activeTab === 'device' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-[#303133] mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 bg-[#409EFF] rounded-full"></span> 已绑定设备列表 ({user.onlineDevicesCount}/{user.maxDevices})
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-[#f0f9eb] border border-[#e1f3d8] p-4 rounded-xl flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <i className="fa-solid fa-display text-green-500 text-lg"></i>
                          <div>
                            <p className="text-sm font-bold text-green-800">{user.deviceModel}</p>
                            <p className="text-[10px] text-green-600 font-mono">UUID: {user.deviceUuid}</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-4">
                          <span className="text-[10px] text-green-600 bg-white px-2 py-0.5 rounded-full border border-green-200">当前在线</span>
                          <button className="text-red-500 hover:text-red-700 text-xs font-bold transition-colors">强制下线</button>
                       </div>
                    </div>
                    {/* Placeholder for more devices */}
                    <div className="bg-gray-50 border border-dashed border-gray-200 p-4 rounded-xl flex items-center justify-center text-gray-400 text-xs italic">
                       剩余设备位可供绑定
                    </div>
                  </div>
                </div>
                
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                  <p className="text-xs text-orange-700 flex items-start gap-2 leading-relaxed">
                    <i className="fa-solid fa-triangle-exclamation mt-0.5"></i>
                    提示：解绑设备后，用户在下次启动终端时需要重新进行扫码或账号授权。
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'subscription' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">当前套餐</p>
                    <p className="text-lg font-black text-[#303133]">{user.membershipLevel} <span className="text-xs font-normal text-blue-500 ml-1">{user.subscriptionStatus}</span></p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">到期时间</p>
                    <p className="text-lg font-black text-[#303133]">{user.expiryDate}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-[#303133]">手动续期 / 调整等级</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {['VIP 1个月', 'VIP 1年', 'SVIP 3个月', 'SVIP 终身'].map(pkg => (
                      <button key={pkg} className="px-3 py-4 border border-gray-200 rounded-xl hover:border-[#409EFF] hover:bg-blue-50 transition-all text-xs font-bold text-gray-600 hover:text-[#409EFF]">
                        {pkg}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <input type="checkbox" id="auto-renew" defaultChecked={user.autoRenewal} />
                  <label htmlFor="auto-renew">开通自动续费订阅（需支付平台支持）</label>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                 <div className="flex items-center justify-between bg-red-50 p-5 rounded-xl border border-red-100">
                    <div>
                      <h5 className="text-red-800 font-bold">账号状态变更</h5>
                      <p className="text-xs text-red-600 mt-1">当前状态：{user.status === 'Enabled' ? '正常运行中' : '已限制访问'}</p>
                    </div>
                    <button className={`px-6 py-2 rounded-full font-bold text-sm shadow-md transition-all active:scale-95 ${user.status === 'Enabled' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
                      {user.status === 'Enabled' ? '立即封禁' : '解除封禁'}
                    </button>
                 </div>

                 <div className="space-y-4">
                   <h4 className="text-sm font-bold text-[#303133]">重置敏感信息</h4>
                   <div className="flex gap-3">
                     <button className="flex-1 py-3 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50">重置登录密码</button>
                     <button className="flex-1 py-3 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50">清除所有会话</button>
                   </div>
                 </div>

                 <div className="p-4 bg-[#f4f4f5] rounded-lg">
                    <p className="text-[11px] text-gray-500">风控备注：{user.adminNotes || '暂无备注'}</p>
                 </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2 text-sm text-gray-500 hover:text-gray-700">关闭</button>
          <button onClick={onClose} className="px-8 py-2 bg-[#409EFF] hover:bg-blue-600 text-white text-sm font-bold rounded-lg shadow-lg active:scale-95 transition-all">保存更改</button>
        </div>
      </div>
    </div>
  );
};

const UserList: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  const columns = [
    { 
      title: '用户 ID', 
      dataIndex: 'id', 
      width: '100px',
      render: (val: string) => <span className="font-mono text-[11px] text-[#909399]">{val}</span>
    },
    { 
      title: '注册方式', 
      dataIndex: 'loginMethod', 
      width: '120px',
      render: (val: string) => {
        const icons: any = { 
          Google: 'fa-google text-[#db4437]', 
          Apple: 'fa-apple text-[#000000]', 
          OTP: 'fa-mobile-screen text-[#409EFF]', 
          Guest: 'fa-user-secret text-gray-400' 
        };
        return (
          <div className="flex items-center gap-1.5 text-xs text-[#606266]">
            <i className={`fa-brands ${icons[val] || 'fa-solid fa-user'} w-4 text-center`}></i>
            {val}
          </div>
        );
      }
    },
    { 
      title: '注册时间', 
      dataIndex: 'registrationTime', 
      width: '160px',
      render: (val: string) => <span className="text-[11px] text-[#606266]">{val}</span>
    },
    { 
      title: '登录时间', 
      dataIndex: 'lastLoginTime', 
      width: '160px',
      render: (val: string) => <span className="text-[11px] text-[#409EFF] font-medium">{val}</span>
    },
    { 
      title: '用户角色', 
      dataIndex: 'role', 
      width: '120px',
      render: (val: string) => <span className="text-xs px-2 py-0.5 bg-gray-100 text-[#606266] rounded">{val}</span>
    },
    { 
      title: '会员状态', 
      dataIndex: 'subscriptionStatus', 
      width: '110px',
      render: (val: string) => {
        const colors: any = { Premium: 'text-green-600 bg-green-50', Trial: 'text-blue-600 bg-blue-50', None: 'text-gray-400 bg-gray-50' };
        return <span className={`text-[10px] px-2 py-0.5 rounded-full border border-transparent font-bold ${colors[val] || 'bg-gray-50 text-gray-400'}`}>{val}</span>;
      }
    },
    { 
      title: '会员等级', 
      dataIndex: 'membershipLevel', 
      width: '100px',
      render: (val: string) => (
        <span className={`text-[10px] px-1.5 py-0.5 rounded font-black border uppercase ${val === 'SVIP' ? 'bg-orange-100 text-orange-600 border-orange-200' : 'bg-gray-50 text-gray-400 border-gray-200'}`}>
          {val}
        </span>
      )
    },
    { 
      title: '所在国家', 
      dataIndex: 'location', 
      width: '130px',
      render: (val: any) => <span className="text-xs text-[#606266]"><i className="fa-solid fa-location-dot text-gray-300 mr-1"></i>{val.country}</span>
    },
    { 
      title: 'APP 语言', 
      dataIndex: 'preferredLanguage', 
      width: '110px',
      render: (val: string) => <span className="text-[10px] font-bold text-[#909399] bg-[#f5f7fa] px-1.5 py-0.5 rounded border border-[#ebeef5]">{val}</span>
    },
    { 
      title: '数据源数', 
      dataIndex: 'totalSources', 
      width: '100px',
      render: (val: number) => <span className="font-bold text-[#606266]">{val} <span className="text-[10px] font-normal text-gray-400">个</span></span>
    },
    { 
      title: '在线设备', 
      dataIndex: 'onlineDevicesCount', 
      width: '110px',
      render: (val: number, record: UserItem) => (
        <span className={`font-mono text-xs font-bold ${val >= record.maxDevices ? 'text-red-500' : 'text-green-600'}`}>
          {val} / {record.maxDevices}
        </span>
      )
    },
    { 
      title: '账号状态', 
      dataIndex: 'status', 
      width: '110px',
      render: (val: string) => (
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${val === 'Enabled' ? 'bg-green-500' : 'bg-red-500'}`}></span>
          <span className="text-xs text-gray-600">{val === 'Enabled' ? '正常' : '封禁'}</span>
        </div>
      )
    },
    { 
      title: '操作', 
      dataIndex: 'actions', 
      width: '120px',
      render: (_: any, record: UserItem) => (
        <button 
          onClick={() => setSelectedUser(record)}
          className="bg-white border border-[#409EFF] text-[#409EFF] px-4 py-1.5 rounded text-xs font-bold hover:bg-[#409EFF] hover:text-white transition-all shadow-sm"
        >
          管理用户
        </button>
      )
    }
  ];

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Search Header */}
      <div className="bg-white p-5 rounded border border-[#ebeef5] shadow-sm">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="w-64">
            <label className="text-[11px] font-bold text-gray-400 mb-1.5 block uppercase">搜索用户</label>
            <div className="relative">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-2.5 text-gray-300"></i>
              <input 
                type="text" 
                placeholder="ID / 昵称 / 手机号..." 
                className="w-full pl-9 pr-4 py-2 border border-[#dcdfe6] rounded focus:border-[#409EFF] outline-none text-sm" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <button className="bg-[#409EFF] hover:bg-blue-600 text-white px-6 py-2 rounded text-sm font-bold shadow-md transition-all">
            查询
          </button>
        </div>
      </div>

      {/* Main Table with Horizontal Scroll */}
      <div className="bg-white rounded border border-[#ebeef5] shadow-sm flex-1 overflow-hidden flex flex-col">
        <div className="overflow-x-auto flex-1 scrollbar-thin">
          <div className="min-w-[1600px] pb-10">
            <DataTable 
              columns={columns} 
              data={MOCK_USERS.filter(u => u.nickname.toLowerCase().includes(search.toLowerCase()) || u.id.includes(search))} 
            />
          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <div className="bg-[#fdf6ec] border border-[#faecd8] px-4 py-3 rounded flex items-center gap-2 shrink-0">
        <i className="fa-solid fa-circle-info text-[#e6a23c] text-xs"></i>
        <p className="text-[11px] text-[#e6a23c]">点击“管理用户”弹窗可进行设备解绑、会员手动加时、违规封禁等敏感运维操作。</p>
      </div>

      {/* Management Dialog */}
      {selectedUser && (
        <ManagementModal 
          user={selectedUser} 
          onClose={() => setSelectedUser(null)} 
        />
      )}
    </div>
  );
};

export default UserList;
