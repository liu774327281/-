
export interface EventItem {
  id: string;
  eventName: string;
  eventCode: string;
  category: 'Click' | 'View' | 'Error' | 'Custom';
  status: 'Active' | 'Inactive';
  createTime: string;
  description: string;
}

export interface UserEvent {
  id: string;
  userId: string;
  username: string;
  eventName: string;
  os: string;
  version: string;
  timestamp: string;
  ip: string;
}

export interface UserGroup {
  id: string;
  name: string;
  os: string[]; // ['iOS', 'Android', ...]
  locations: string[]; // ['USA', 'Japan', ...]
  membershipStatus: string[]; // ['Premium', 'None', ...]
  userCount: number;
  createTime: string;
}

export interface AdItem {
  id: string;
  title: string;
  location: string; // 发布位置
  status: 'Published' | 'Draft' | 'Ended';
  budget: number;
  clicks: number;
  conversions: number;
  createTime: string;
  startTime: string; // 上架时间
  endTime: string;   // 下架时间
  targetAudience: string; // 针对人群 (可以是内置名称或群组ID)
  targetSystem: string[]; // 针对系统
  jumpUrl: string; // 跳转地址
}

export interface UserItem {
  // 1. Basic Identity
  id: string;
  nickname: string;
  avatar: string;
  account: string; // Phone/Email
  loginMethod: 'Password' | 'OTP' | 'Google' | 'Apple' | 'Facebook' | 'Guest';
  registrationTime: string;
  referrerId?: string;

  // 2. Subscription & Roles
  role: string;
  subscriptionStatus: 'None' | 'Trial' | 'Premium' | 'Expired' | 'Cancelled';
  membershipLevel: 'Normal' | 'VIP' | 'SVIP' | 'Family';
  startDate?: string;
  expiryDate?: string;
  autoRenewal: boolean;
  ltv: number;

  // 3. Activity & Location
  lastLoginTime: string;
  lastActiveTime: string;
  lastLoginIp: string;
  location: {
    country: string;
    city: string;
  };
  isp: string;
  timezone: string;

  // 4. Device & Environment
  onlineDevicesCount: number;
  maxDevices: number;
  deviceModel: string;
  deviceUuid: string;
  appVersion: string;
  osVersion: string;
  preferredLanguage: string;

  // 5. IPTV Specifics
  totalSources: number;
  favoriteChannels: number;
  watchHistoryCount: number;
  dataUsage: string; // e.g. "1.2 TB"
  avgSessionDuration: string;
  pvrStorageUsed: string;
  pvrStorageLimit: string;

  // 6. Risk & Admin
  status: 'Enabled' | 'Disabled' | 'Banned';
  banReason?: string;
  banExpiry?: string;
  riskScore: number; // 0-100
  adminNotes: string;
  tags: string[];
}

export interface RoleItem {
  id: string;
  roleName: string;
  roleCode: string;
  description: string;
  userCount: number;
  createTime: string;
}
