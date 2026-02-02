
export const COLORS = {
  primary: '#4e89ff',
  sidebarBg: '#3b5998', 
  sidebarText: '#ffffff',
  sidebarActiveText: '#ffcc00', 
  sidebarHoverBg: 'rgba(255, 255, 255, 0.1)',
  success: '#67C23A',
  warning: '#E6A23C',
  danger: '#F56C6C',
  info: '#909399',
  border: '#DCDFE6',
  textPrimary: '#303133',
  textRegular: '#606266',
  textSecondary: '#909399',
  bgLighter: '#F5F7FA'
};

export const MENU_ITEMS = [
  {
    title: '首页',
    icon: 'fa-solid fa-house',
    path: '/',
    children: []
  },
  {
    title: '埋点管理',
    icon: 'fa-solid fa-chart-line',
    children: [
      { title: '埋点管理列表', path: '/tracking/events' },
      { title: '用户行为日志', path: '/tracking/user-logs' }
    ]
  },
  {
    title: '广告管理',
    icon: 'fa-solid fa-rectangle-ad',
    children: [
      { title: '广告管理列表', path: '/ads/list' }
    ]
  },
  {
    title: '用户管理',
    icon: 'fa-solid fa-users-gear',
    children: [
      { title: '角色管理', path: '/users/roles' },
      { title: '用户列表', path: '/users/list' },
      { title: '用户群组', path: '/users/groups' }
    ]
  }
];
