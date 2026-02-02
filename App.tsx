
import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import EventList from './pages/EventTracking/EventList';
import UserEventList from './pages/EventTracking/UserEventList';
import AdList from './pages/AdManagement/AdList';
import RoleList from './pages/UserManagement/RoleList';
import UserList from './pages/UserManagement/UserList';
import UserGroupList from './pages/UserManagement/UserGroupList';

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path.includes('/tracking/events')) return ['埋点管理', '埋点管理列表'];
    if (path.includes('/tracking/user-logs')) return ['埋点管理', '用户行为日志'];
    if (path.includes('/ads/list')) return ['广告管理', '广告管理列表'];
    if (path.includes('/users/roles')) return ['用户管理', '角色管理'];
    if (path.includes('/users/list')) return ['用户管理', '用户列表'];
    if (path.includes('/users/groups')) return ['用户管理', '用户群组'];
    return ['Dashboard'];
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f0f2f5]">
      <Sidebar collapsed={collapsed} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          collapsed={collapsed} 
          onToggle={() => setCollapsed(!collapsed)} 
          breadcrumbs={getBreadcrumbs()}
        />
        
        <main className="flex-1 overflow-y-auto p-5">
          <div className="max-w-[1600px] mx-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/tracking/events" replace />} />
              <Route path="/tracking/events" element={<EventList />} />
              <Route path="/tracking/user-logs" element={<UserEventList />} />
              <Route path="/ads/list" element={<AdList />} />
              <Route path="/users/roles" element={<RoleList />} />
              <Route path="/users/list" element={<UserList />} />
              <Route path="/users/groups" element={<UserGroupList />} />
              <Route path="*" element={<div className="p-10 text-center text-gray-500 font-mono">404 - 页面未找到</div>} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
