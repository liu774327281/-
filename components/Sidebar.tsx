
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MENU_ITEMS, COLORS } from '../constants';

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const location = useLocation();
  // State to track which menus are expanded
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  // Automatically expand the menu containing the active route on initial load
  useEffect(() => {
    const activeParent = MENU_ITEMS.find(item => 
      item.children?.some(child => location.pathname === child.path)
    );
    if (activeParent && !expandedMenus.includes(activeParent.title)) {
      setExpandedMenus(prev => [...prev, activeParent.title]);
    }
  }, [location.pathname]);

  const toggleMenu = (title: string) => {
    setExpandedMenus(prev => 
      prev.includes(title) 
        ? prev.filter(t => t !== title) 
        : [...prev, title]
    );
  };

  return (
    <div 
      className="transition-all duration-300 flex flex-col h-full shadow-lg z-20 overflow-hidden"
      style={{ backgroundColor: COLORS.sidebarBg, width: collapsed ? '64px' : '220px' }}
    >
      {/* Brand Header */}
      <div 
        className="h-16 flex items-center px-5 overflow-hidden whitespace-nowrap border-b border-white/10 shrink-0"
        style={{ backgroundColor: '#2d4a8a' }}
      >
        <div className="w-8 h-8 flex items-center justify-center text-white mr-3 shrink-0">
          <i className="fa-solid fa-tv text-xl"></i>
        </div>
        {!collapsed && (
          <span className="text-white font-bold text-base tracking-wide uppercase truncate">YOKATV Admin</span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide py-3">
        {MENU_ITEMS.map((item, idx) => {
          const hasChildren = item.children && item.children.length > 0;
          const isExpanded = expandedMenus.includes(item.title);
          const isParentActive = item.children?.some(child => location.pathname === child.path);

          return (
            <div key={idx} className="mb-1">
              {/* Parent Item */}
              {!item.path ? (
                <div 
                  onClick={() => !collapsed && toggleMenu(item.title)}
                  className={`flex items-center px-6 py-3 text-white/90 cursor-pointer transition-all duration-200 hover:bg-white/5 ${collapsed ? 'justify-center' : ''}`}
                >
                  <div className={`w-5 flex justify-center text-lg shrink-0 ${isParentActive || isExpanded ? 'text-white' : 'text-white/60'}`}>
                    <i className={item.icon}></i>
                  </div>
                  {!collapsed && (
                    <div className="flex-1 flex items-center justify-between ml-3 overflow-hidden">
                      <span className={`text-[14px] font-semibold truncate ${isParentActive ? 'text-white' : ''}`}>
                        {item.title}
                      </span>
                      <i className={`fa-solid fa-chevron-down text-[10px] text-white/40 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}></i>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  to={item.path}
                  className={({ isActive }) => 
                    `flex items-center px-6 py-3 transition-all duration-200 ${
                      isActive ? 'bg-white/10' : 'hover:bg-white/5'
                    } ${collapsed ? 'justify-center' : ''}`
                  }
                >
                  <div className="w-5 flex justify-center text-lg text-white/80 shrink-0">
                    <i className={item.icon}></i>
                  </div>
                  {!collapsed && (
                    <span 
                      className="ml-3 text-[14px] font-medium truncate"
                      style={{ color: location.pathname === item.path ? COLORS.sidebarActiveText : COLORS.sidebarText }}
                    >
                      {item.title}
                    </span>
                  )}
                </NavLink>
              )}

              {/* Children Items with height transition */}
              {!collapsed && hasChildren && (
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  {item.children.map((child, cIdx) => {
                    const isActive = location.pathname === child.path;
                    return (
                      <NavLink
                        key={cIdx}
                        to={child.path}
                        className={`flex items-center pl-14 pr-6 py-2.5 text-[13px] transition-all duration-200 hover:bg-white/5`}
                      >
                        <span 
                          className={`truncate font-medium transition-colors`}
                          style={{ color: isActive ? COLORS.sidebarActiveText : 'rgba(255,255,255,0.7)' }}
                        >
                          {child.title}
                        </span>
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-white/10 text-white/20 text-[10px] text-center shrink-0">
        {!collapsed && <span className="truncate block">YOKATV CORE SYSTEM v1.2</span>}
      </div>
    </div>
  );
};

export default Sidebar;
