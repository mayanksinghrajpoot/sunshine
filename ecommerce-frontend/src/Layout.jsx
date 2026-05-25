import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', icon: 'dashboard', label: 'Overview' },
    { path: '/products', icon: 'inventory_2', label: 'Products' },
    { path: '/orders', icon: 'shopping_cart', label: 'Orders' },
    { path: '/customers', icon: 'group', label: 'Customers' },
    { path: '/settings', icon: 'settings', label: 'Settings' },
  ];

  return (
    <div className="bg-background text-on-surface font-body-md h-screen overflow-hidden flex">
      {/* SideNavBar */}
      <nav className="hidden md:flex flex-col p-md gap-sm bg-surface-container dark:bg-surface-dim fixed left-0 top-0 h-full w-[280px] z-40 border-r border-outline-variant dark:border-on-surface-variant">
        <div className="flex items-center gap-md mb-lg px-sm pt-sm">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold">
            AS
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-on-surface-variant">AdminStore</h1>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Administrator</p>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-xs">
          {navItems.map(item => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link 
                key={item.path}
                to={item.path} 
                className={`flex items-center gap-md px-md py-sm rounded-lg transition-all duration-150 scale-95 active:scale-100 font-label-md text-label-md ${
                  isActive 
                    ? 'bg-secondary-container dark:bg-secondary text-on-secondary-container dark:text-on-secondary font-bold' 
                    : 'text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-variant'
                }`}
              >
                <span className={`material-symbols-outlined ${isActive ? 'fill' : ''}`}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
        
        <div className="pt-md border-t border-outline-variant space-y-xs">
          <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-variant transition-all duration-150 scale-95 active:scale-100 font-label-md text-label-md" href="#">
            <span className="material-symbols-outlined">help</span>
            <span>Help Center</span>
          </a>
          <a 
            href="#" 
            onClick={handleLogout}
            className="flex items-center gap-md px-md py-sm rounded-lg text-error hover:bg-error-container transition-all duration-150 scale-95 active:scale-100 font-label-md text-label-md"
          >
            <span className="material-symbols-outlined">logout</span>
            <span>Logout</span>
          </a>
        </div>
      </nav>

      {/* Main Canvas */}
      <main className="flex-1 md:ml-[280px] h-full overflow-y-auto bg-background">
        
        {/* Mobile TopAppBar */}
        <header className="md:hidden flex justify-between items-center h-16 px-margin-mobile w-full bg-surface-container-lowest border-b border-outline-variant z-30 sticky top-0">
          <div className="flex items-center gap-sm">
            <button className="text-on-surface-variant">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="font-headline-md text-headline-md font-bold text-primary">AdminPanel</span>
          </div>
        </header>

        {/* Desktop TopNavBar */}
        <header className="hidden md:flex justify-between items-center h-16 px-margin-desktop w-full mx-auto max-w-full bg-surface-container-lowest dark:bg-surface-dim border-b border-outline-variant dark:border-on-surface-variant shadow-sm z-30 sticky top-0">
          <div className="flex items-center gap-lg">
            <div className="relative max-w-md w-full hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-surface-container rounded-full border-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest font-body-sm text-body-sm transition-colors text-on-surface" placeholder="Search across dashboard..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-md">
            <button className="text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer active:opacity-80 p-2 rounded-full hover:bg-surface-container">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer active:opacity-80 p-2 rounded-full hover:bg-surface-container">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <div className="h-8 w-px bg-outline-variant mx-2"></div>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold cursor-pointer">
              AS
            </div>
          </div>
        </header>

        {/* Page Content */}
        {children}
        
      </main>
    </div>
  );
}
