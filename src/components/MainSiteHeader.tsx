import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, Heart } from 'lucide-react';

export function MainSiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleDropdownToggle = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 bg-black text-white shadow-lg h-20">
      <div className="container mx-auto px-4 h-full max-w-7xl">
        <div className="flex items-center justify-between h-full gap-4">
          {/* Logo */}
          <a href="https://desktopcommander.app" className="flex items-center flex-shrink-0">
            <img 
              src="/dc-logo-dark.png" 
              alt="DesktopCommander Logo" 
              height="35" 
              className="h-8"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            <a href="https://desktopcommander.app/#use-cases" className="text-white hover:text-gray-300 transition-colors text-base">
              Use Cases
            </a>

            {/* Prompts Link - current page */}
            <a href="/" className="text-white hover:text-gray-300 transition-colors text-base">
              Prompts
            </a>

            <a href="https://desktopcommander.app/#community" className="text-white hover:text-gray-300 transition-colors text-base">
              Community
            </a>

            {/* Resources Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('resources')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                className="flex items-center text-white hover:text-gray-300 transition-colors text-base"
                onClick={() => handleDropdownToggle('resources')}
              >
                Resources
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`absolute top-full left-0 mt-2 bg-gray-800 rounded-lg shadow-xl py-3 min-w-[160px] transition-all duration-200 ${
                  activeDropdown === 'resources' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                }`}
              >
                <a href="https://desktopcommander.app/#blog" className="block px-4 py-3 text-left text-white hover:bg-gray-700 transition-colors text-base">
                  Blog
                </a>
                <a href="https://desktopcommander.app/#faq" className="block px-4 py-3 text-left text-white hover:bg-gray-700 transition-colors text-base">
                  FAQ
                </a>
                <a href="https://github.com/wonderwhy-er/DesktopCommanderMCP" target="_blank" rel="noopener" className="block px-4 py-3 text-left text-white hover:bg-gray-700 transition-colors text-base">
                  GitHub
                </a>
              </div>
            </div>
          </nav>

          {/* CTA Button and Mobile Menu */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            {/* Desktop CTA Button */}
            <a 
              href="https://desktopcommander.app#installation" 
              className="hidden xl:inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-light transition-colors whitespace-nowrap"
            >
              Install Desktop Commander
            </a>
            
            {/* Large Tablet CTA Button - Medium text */}
            <a 
              href="https://desktopcommander.app#installation" 
              className="hidden lg:inline-block xl:hidden bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm font-light transition-colors whitespace-nowrap"
            >
              Install DC
            </a>
            
            {/* Small Tablet CTA Button - Short text */}
            <a 
              href="https://desktopcommander.app#installation" 
              className="hidden md:inline-block lg:hidden bg-blue-600 hover:bg-blue-700 text-white px-2 py-2 rounded-md text-xs font-light transition-colors whitespace-nowrap"
            >
              Install
            </a>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMobileMenu}
              className="md:hidden p-2 ml-2"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-black border-t border-gray-800 py-4">
            <div className="flex flex-col space-y-4">
              {/* Mobile CTA Button - First in menu */}
              <a 
                href="https://desktopcommander.app#installation" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-md text-center font-medium transition-colors"
              >
                Install Desktop Commander
              </a>
              
              <div className="border-t border-gray-700 pt-4">
                <a href="https://desktopcommander.app/#use-cases" className="block text-left hover:text-gray-300 transition-colors py-2">Use Cases</a>
                <a href="/" className="block text-left hover:text-gray-300 transition-colors py-2">Prompts</a>
                <a href="https://desktopcommander.app/#community" className="block text-left hover:text-gray-300 transition-colors py-2">Community</a>
                
                {/* Resources Section */}
                <div className="border-t border-gray-700 mt-4 pt-4">
                  <div className="text-gray-400 text-sm mb-2 px-2">Resources</div>
                  <a href="https://desktopcommander.app/#blog" className="block text-left hover:text-gray-300 transition-colors py-2 pl-4">Blog</a>
                  <a href="https://desktopcommander.app/#faq" className="block text-left hover:text-gray-300 transition-colors py-2 pl-4">FAQ</a>
                  <a href="https://github.com/wonderwhy-er/DesktopCommanderMCP" target="_blank" rel="noopener" className="block text-left hover:text-gray-300 transition-colors py-2 pl-4">GitHub</a>
                </div>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
