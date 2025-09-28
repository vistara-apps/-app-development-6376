import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  Home, 
  Search, 
  Plus, 
  TrendingUp, 
  User,
  Menu,
  X,
  Play,
  DollarSign
} from 'lucide-react';

export function AppShell({ children, variant = 'default' }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Marketplace', href: '/marketplace', icon: Search },
    { name: 'Create Project', href: '/create', icon: Plus },
    { name: 'My Investments', href: '/lender', icon: TrendingUp },
  ];

  const isTransparent = variant === 'transparentHeader';

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className={`sticky top-0 z-50 ${
        isTransparent ? 'bg-transparent' : 'bg-surface/95 backdrop-blur-sm'
      } border-b border-gray-200`}>
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">LendrVid</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Wallet Connection */}
            <div className="flex items-center space-x-4">
              <ConnectButton />
              
              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 animate-fade-in">
              <nav className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-auto">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
                  <Play className="w-3 h-3 text-white" />
                </div>
                <span className="font-semibold text-text-primary">LendrVid</span>
              </div>
              <p className="text-sm text-text-secondary">
                Fund & Create: Your Collaborative Video Lending Platform
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Platform</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><Link to="/marketplace" className="hover:text-text-primary">Browse Projects</Link></li>
                <li><Link to="/create" className="hover:text-text-primary">Create Project</Link></li>
                <li><Link to="/lender" className="hover:text-text-primary">Invest</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-text-primary">Help Center</a></li>
                <li><a href="#" className="hover:text-text-primary">Documentation</a></li>
                <li><a href="#" className="hover:text-text-primary">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Legal</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-text-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-text-primary">Terms of Service</a></li>
                <li><a href="#" className="hover:text-text-primary">Risk Disclosure</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-text-secondary">
            <p>&copy; 2024 LendrVid. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}