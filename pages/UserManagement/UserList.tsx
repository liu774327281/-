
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
  const [selectedLevel, setSelectedLevel] = useState(user.membershipLevel);
  const [accountStatus, setAccountStatus] = useState(user.status);

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl flex flex-col h-[650px] overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-4">
            <img src={user.avatar} className="w-12 h-12 rounded-full border-2 border-white shadow-md" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-[#303133] text-base leading-tight">{user.nickname}</h3>
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-blue-50 text-blue-500 font-mono border border-blue-100">ID: {user.id}</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{user.account} · {user.location.country}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Side Nav */}
          <div className="w-52 border-r border-gray-100 bg-[#f8fafc] py-6 px-3">
            <nav className="space-y-1.5">
              <button 
                onClick={() => setActiveTab('device')} 
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-all ${activeTab === 'device' ? 'bg-white text-[#409EFF] shadow-sm font-bold border border-gray-100' : 'text-gray-600 hover:bg-gray-200/50'}`}
              >
                <i className="fa-solid fa-mobile-screen w-4"></i> 设备管理
              </button>
              <button 
                onClick={() => setActiveTab('subscription')} 
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-all ${activeTab === 'subscription' ? 'bg-white text-[#409EFF] shadow-sm font-bold border border-gray-100' : 'text-gray-600 hover:bg-gray-200/50'}`}
              >
                <i className="fa-solid fa-crown w-4"></i> 会员续期
              </button>
              <button 
                onClick={() => setActiveTab('security')} 
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-all ${activeTab === 'security' ? 'bg-white text-[#409EFF] shadow-sm font-bold border border-gray-100' : 'text-gray-600 hover:bg-gray-200/50'}`}
              >
                <i className="fa-solid fa-shield-halved w-4"></i> 安全风控
              </button>
            </nav>
            
            <div className="mt-auto pt-6 px-4">
               <div className="p-3 bg-gray-100 rounded-lg text-center">
                  <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">风险评分</p>
                  <p className={`text-xl font-black ${user.riskScore > 50 ? 'text-red-500' : 'text-green-500'}`}>{user.riskScore}</p>
               </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-10 bg-white">
            {activeTab === 'device' && (
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-sm font-bold text-[#303133] flex items-center gap-2">
                      <span className="w-1 h-4 bg-[#409EFF] rounded-full"></span> 绑定设备控制 ({user.onlineDevicesCount}/{user.maxDevices})
                    </h4>
                    <button className="text-xs text-[#409EFF] font-bold hover:underline">解绑所有设备</button>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-[#f0f9eb] border border-[#e1f3d8] p-5 rounded-xl flex items-center justify-between shadow-sm">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                            <i className="fa-solid fa-tv text-green-500 text-xl"></i>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-green-800">{user.deviceModel}</p>
                            <p className="text-[10px] text-green-600 font-mono mt-0.5 opacity-70">UUID: {user.deviceUuid}</p>
                            <div className="flex gap-2 mt-2">
                              <span className="text-[9px] bg-white/60 text-green-700 px-1.5 py-0.5 rounded border border-green-200">OS: {user.osVersion}</span>
                              <span className="text-[9px] bg-white/60 text-green-700 px-1.5 py-0.5 rounded border border-green-200">App: {user.appVersion}</span>
                            </div>
                          </div>
                       </div>
                       <div className="flex flex-col items-end gap-3">
                          <span className="text-[10px] text-green-600 bg-white px-2 py-0.5 rounded-full border border-green-200 font-bold flex items-center gap-1">
                             <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></span> 当前在线
                          </span>
                          <button className="bg-red-50 text-red-500 border border-red-100 hover:bg-red-500 hover:text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm">
                            强制下线
                          </button>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'subscription' && (
              <div className="space-y-8">
                <div>
                  <h4 className="text-sm font-bold text-[#303133] mb-6 flex items-center gap-2">
                    <span className="w-1 h-4 bg-[#409EFF] rounded-full"></span> 订阅计划调整
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl">
                      <p className="text-[11px] text-gray-400 font-bold uppercase mb-2">当前套餐等级</p>
                      <div className="flex items-center gap-3">
                        <i className="fa-solid fa-medal text-orange-400 text-2xl"></i>
                        <p className="text-xl font-black text-[#303133]">{user.membershipLevel}</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl">
                      <p className="text-[11px] text-gray-400 font-bold uppercase mb-2">过期时间</p>
                      <div className="flex items-center gap-3">
                        <i className="fa-solid fa-hourglass-half text-blue-400 text-2xl"></i>
                        <p className="text-xl font-black text-[#303133]">{user.expiryDate || '永久有效'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="text-xs font-bold text-gray-500 block mb-3">更改会员等级</label>
                      <div className="flex gap-3">
                        {['Normal', 'VIP', 'SVIP', 'Family'].map((level) => (
                          <button 
                            key={level}
                            onClick={() => setSelectedLevel(level as any)}
                            className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all ${selectedLevel === level ? 'bg-[#409EFF] border-[#409EFF] text-white shadow-md shadow-blue-100' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'}`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-500 block mb-3">快速续期时长</label>
                      <div className="grid grid-cols-4 gap-3">
                        {['+ 30天', '+ 90天', '+ 365天', '永久'].map((time) => (
                          <button key={time} className="py-2.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 hover:border-[#409EFF] hover:text-[#409EFF] transition-all">
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50/50 rounded-xl p-5 border border-blue-100">
                  <div className="flex gap-3">
                    <i className="fa-solid fa-info-circle text-blue-400 mt-0.5"></i>
                    <div className="text-[11px] text-blue-600 leading-relaxed">
                      <p className="font-bold mb-1">续期须知：</p>
                      <ul className="list-disc ml-4 space-y-0.5">
                        <li>续期操作将立即更新用户的云端权限状态。</li>
                        <li>SVIP 套餐包含最高 4K 画质及 5 台并发设备支持。</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-8">
                <div>
                  <h4 className="text-sm font-bold text-[#303133] mb-6 flex items-center gap-2">
                    <span className="w-1 h-4 bg-red-500 rounded-full"></span> 安全与合规性控制
                  </h4>
                  
                  <div className="space-y-6">
                    {/* Status Toggle */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-sm font-bold text-gray-800">账号当前状态</p>
                          <p className="text-xs text-gray-400 mt-1">控制该用户是否可以登录并使用服务</p>
                        </div>
                        <div className="flex gap-1.5 p-1 bg-gray-100 rounded-xl">
                          {(['Enabled', 'Disabled', 'Banned'] as const).map((s) => (
                            <button
                              key={s}
                              onClick={() => setAccountStatus(s)}
                              className={`px-4 py-1.5 text-[10px] rounded-lg font-black transition-all ${accountStatus === s ? 'bg-white text-[#409EFF] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                              {s === 'Enabled' ? '正常' : s === 'Disabled' ? '禁用' : '封禁'}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {accountStatus === 'Banned' && (
                        <div className="mt-4 pt-4 border-t border-gray-50">
                          <label className="text-[10px] font-bold text-red-400 block mb-2 uppercase">封禁原因说明</label>
                          <textarea 
                            className="w-full bg-red-50/30 border border-red-100 rounded-xl p-3 text-xs outline-none focus:border-red-200"
                            placeholder="请输入违规说明（如：异常多地登录、恶意抓包等）..."
                            rows={2}
                          ></textarea>
                        </div>
                      )}
                    </div>

                    {/* Security Actions */}
                    <div className="grid grid-cols-2 gap-4">
                       <button className="flex items-center justify-between p-5 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all group shadow-sm">
                          <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-key"></i>
                             </div>
                             <div className="text-left">
                                <p className="text-xs font-bold text-gray-800">重置鉴权凭证</p>
                                <p className="text-[9px] text-gray-400">强制清除当前会话 Token</p>
                             </div>
                          </div>
                          <i className="fa-solid fa-chevron-right text-gray-300 text-[10px]"></i>
                       </button>

                       <button className="flex items-center justify-between p-5 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all group shadow-sm">
                          <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-shield"></i>
                             </div>
                             <div className="text-left">
                                <p className="text-xs font-bold text-gray-800">MAC 地址锁定</p>
                                <p className="text-[9px] text-gray-400">仅允许当前绑定设备访问</p>
                             </div>
                          </div>
                          <i className="fa-solid fa-toggle-off text-gray-300 text-lg"></i>
                       </button>
                    </div>

                    {/* Detailed Activity Metadata */}
                    <div className="bg-gray-50 p-5 rounded-2xl">
                      <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">登录安全详情</h5>
                      <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                        <div>
                          <p className="text-[10px] text-gray-400 mb-1">最近登录 IP</p>
                          <p className="text-xs font-mono font-bold text-gray-700">{user.lastLoginIp}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 mb-1">网络服务商 (ISP)</p>
                          <p className="text-xs font-bold text-gray-700">{user.isp}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 mb-1">归属地</p>
                          <p className="text-xs font-bold text-gray-700">{user.location.city}, {user.location.country}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 mb-1">最后活跃时间</p>
                          <p className="text-xs font-bold text-blue-500">{user.lastActiveTime}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-8 py-5 border-t border-gray-100 bg-gray-50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-circle-check text-green-500 text-xs"></i>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">所有更改将实时下发到终端终端</span>
          </div>
          <div className="flex gap-3">
            <button onClick={onClose} className="px-6 py-2.5 text-sm text-gray-500 hover:text-gray-700 font-medium bg-white border border-gray-200 rounded-xl transition-all">
              取消返回
            </button>
            <button onClick={onClose} className="px-10 py-2.5 bg-[#409EFF] hover:bg-blue-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-100 transition-all active:scale-95">
              保存更改并生效
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const UserList: React.FC = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Enabled' | 'Banned'>('All');
  const [roleFilter, setRoleFilter] = useState('All');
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
          className="bg-white border border-[#409EFF] text-[#409EFF] px-4 py-1.5 rounded text-xs font-bold hover:bg-[#409EFF] hover:text-white transition-all shadow-sm active:scale-95"
        >
          管理用户
        </button>
      )
    }
  ];

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Search & Filter Form Container */}
      <div className="bg-white p-6 rounded-lg border border-[#ebeef5] shadow-sm space-y-6">
        {/* Row 1: Primary Inputs */}
        <div className="flex flex-wrap gap-6 items-end">
          <div className="w-64">
            <label className="text-[11px] font-bold text-gray-400 mb-2 block uppercase tracking-wider">综合搜索</label>
            <div className="relative">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-300"></i>
              <input 
                type="text" 
                placeholder="ID / 昵称 / 账号..." 
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-[#dcdfe6] rounded focus:border-[#409EFF] focus:bg-white outline-none text-sm transition-all" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="w-40">
            <label className="text-[11px] font-bold text-gray-400 mb-2 block uppercase tracking-wider">用户角色</label>
            <select 
              className="w-full px-3 py-2 bg-gray-50 border border-[#dcdfe6] rounded text-sm outline-none focus:border-[#409EFF] focus:bg-white transition-all"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="All">全部角色</option>
              <option value="C端会员">C端会员</option>
              <option value="试用用户">试用用户</option>
              <option value="游客">游客</option>
            </select>
          </div>

          <div className="w-56">
            <label className="text-[11px] font-bold text-gray-400 mb-2 block uppercase tracking-wider">注册时间范围</label>
            <div className="flex items-center bg-gray-50 border border-[#dcdfe6] rounded px-3 py-2 group focus-within:border-[#409EFF] focus-within:bg-white transition-all">
              <i className="fa-regular fa-calendar text-gray-300 mr-2 text-xs"></i>
              <input type="text" placeholder="开始日期" className="bg-transparent text-xs w-20 outline-none" />
              <span className="mx-2 text-gray-300">-</span>
              <input type="text" placeholder="结束日期" className="bg-transparent text-xs w-20 outline-none" />
            </div>
          </div>

          <div className="flex gap-2 ml-auto">
            <button className="bg-[#409EFF] hover:bg-blue-600 text-white px-8 py-2 rounded text-sm font-bold shadow-md shadow-blue-100 transition-all flex items-center gap-2">
              <i className="fa-solid fa-search"></i> 查询
            </button>
            <button className="bg-white border border-[#dcdfe6] text-gray-600 px-6 py-2 rounded text-sm font-medium hover:text-[#409EFF] hover:border-[#c6e2ff] transition-all">
              重置
            </button>
          </div>
        </div>

        {/* Row 2: Quick Filter Buttons (Status & Categories) */}
        <div className="flex items-center gap-8 pt-4 border-t border-gray-50">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">账号状态:</span>
            <div className="flex p-1 bg-gray-100 rounded-lg">
              {(['All', 'Enabled', 'Banned'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-4 py-1.5 text-xs rounded-md font-medium transition-all ${statusFilter === s ? 'bg-white text-[#409EFF] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {s === 'All' ? '不限' : s === 'Enabled' ? '已启用' : '已封禁'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">快速筛选:</span>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs border border-[#dcdfe6] rounded-full text-gray-600 hover:border-[#409EFF] hover:text-[#409EFF] transition-all">
                今日活跃
              </button>
              <button className="px-3 py-1.5 text-xs border border-[#dcdfe6] rounded-full text-gray-600 hover:border-[#409EFF] hover:text-[#409EFF] transition-all">
                高额消费
              </button>
              <button className="px-3 py-1.5 text-xs border border-red-100 bg-red-50/30 text-red-500 rounded-full hover:bg-red-50 transition-all">
                待审核风控 ({MOCK_USERS.filter(u => u.riskScore > 80).length})
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded border border-[#ebeef5] shadow-sm flex-1 overflow-hidden flex flex-col">
        <div className="overflow-x-auto flex-1 scrollbar-thin">
          <div className="min-w-[1600px] pb-10">
            <DataTable 
              columns={columns} 
              data={MOCK_USERS.filter(u => {
                const matchesSearch = u.nickname.toLowerCase().includes(search.toLowerCase()) || u.id.includes(search);
                const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
                const matchesRole = roleFilter === 'All' || u.role === roleFilter;
                return matchesSearch && matchesStatus && matchesRole;
              })} 
            />
          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <div className="bg-[#fdf6ec] border border-[#faecd8] px-5 py-3 rounded flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-circle-info text-[#e6a23c] text-sm"></i>
          <p className="text-[11px] text-[#e6a23c]">
            当前条件下共有 <span className="font-bold">2</span> 名用户。您可以通过“管理用户”进行设备解绑、会员续期等深度操作。
          </p>
        </div>
        <button className="text-xs font-bold text-[#409EFF] flex items-center gap-1 hover:underline">
          <i className="fa-solid fa-file-export"></i> 导出报表
        </button>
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
