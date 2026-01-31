
import React from 'react';

interface HeaderProps {
  collapsed: boolean;
  onToggle: () => void;
  breadcrumbs: string[];
}

const Header: React.FC<HeaderProps> = ({ collapsed, onToggle, breadcrumbs }) => {
  return (
    <header className="h-14 bg-white shadow-sm flex items-center justify-between px-4 z-10 border-b border-[#e6e6e6]">
      <div className="flex items-center">
        <button 
          onClick={onToggle}
          className="p-2 mr-4 hover:bg-gray-100 rounded transition-colors text-gray-500"
        >
          <i className={`fa-solid ${collapsed ? 'fa-indent' : 'fa-outdent'} text-lg`}></i>
        </button>
        
        <nav className="flex items-center text-sm">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              <span className={`${index === breadcrumbs.length - 1 ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                {crumb}
              </span>
              {index < breadcrumbs.length - 1 && (
                <span className="mx-2 text-gray-300">/</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden md:flex items-center gap-4 text-gray-500">
          <i className="fa-solid fa-magnifying-glass cursor-pointer hover:text-blue-500"></i>
          <i className="fa-solid fa-expand cursor-pointer hover:text-blue-500"></i>
          <i className="fa-solid fa-bell cursor-pointer hover:text-blue-500"></i>
        </div>
        
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="text-right">
            <p className="text-sm font-medium leading-none text-gray-700">Admin User</p>
            <p className="text-xs text-gray-400 mt-1">Super Admin</p>
          </div>
          <img 
            src="https://picsum.photos/seed/admin/40/40" 
            alt="avatar" 
            className="w-9 h-9 rounded-full ring-2 ring-gray-100 group-hover:ring-blue-100 transition-all"
          />
          <i className="fa-solid fa-caret-down text-gray-300 group-hover:text-blue-400 transition-colors"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
