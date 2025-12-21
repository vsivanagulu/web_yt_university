import React, { useState, useEffect } from 'react';
import { NavProps, Page } from './types';

// Types for multi-level navigation
interface NavMenuItem {
    label: string;
    page?: Page;
    href?: string; // Added to support external links
    action?: () => void;
    children?: NavMenuItem[];
    description?: string; // Added for rich content in mega menu
}

interface NavItem extends NavMenuItem {
    parentPage: string; // Changed from Page to string to allow 'home' key
}

interface NavbarProps extends NavProps {
    currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = (props) => {
    const { 
        onNavigateToOjt, onNavigateToIndustrialWorkshop, 
        onNavigateToInternship, 
        onNavigateToAbout, onNavigateToContact,
        onNavigateToProducts,
        onNavigateToBlogs,
        // Sub-item navigators
        onNavigateToOjtEmbeddedSystems, onNavigateToOjtEmbeddedLinux,
        onNavigateToIndustrialWorkshopDetails,
        onNavigateToRtosAdvancedWorkshop,
        onNavigateToMcuIotWorkshop, onNavigateToQcc74xWorkshop,
        onNavigateToFrdmMcxa344Workshop, onNavigateToRtosStm32f4Workshop,
        onNavigateToRtosQcc74xWorkshop,
        onNavigateToRtosFrdmMcxa344Workshop,
        onNavigateToLinuxImx6ullWorkshop, onNavigateToLinuxStm32mp2Workshop,
        onNavigateToLinuxQrb5165Workshop,
        onNavigateToLinuxIndustrialWorkshop,
        onNavigateToArmCortexMInternship, onNavigateToRtosInternship,
        onNavigateToEmbeddedLinuxInternship, onNavigateToAiotInternship,
        onNavigateToEmbeddedAiInternship,
        onNavigateToUniversity,
        onNavigateToFinalYearProject,
        currentPage 
    } = props;
    
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
    const [openSubMenuL3, setOpenSubMenuL3] = useState<string | null>(null);
    
    // State for the desktop Mega Menu active tab
    const [activeCategory, setActiveCategory] = useState<string>('IoT Workshops');

    const navItems: NavItem[] = [
        { label: 'Home', parentPage: 'home', action: onNavigateToUniversity },
        {
            label: 'University',
            parentPage: 'university',
            children: [
                {
                    label: 'IoT Workshops',
                    description: 'Hands-on workshops on Baremetal, RTOS, and Linux.',
                    children: [
                        {
                            label: 'Baremetal Programming',
                            children: [
                                { label: 'IoT with STM32F4', page: 'mcu-iot-workshop', action: onNavigateToMcuIotWorkshop },
                                { label: 'IoT with QCC74x', page: 'qcc74x-iot-workshop', action: onNavigateToQcc74xWorkshop },
                                { label: 'IoT with FRDM-MCXA344', page: 'frdm-mcxa344-iot-workshop', action: onNavigateToFrdmMcxa344Workshop },
                            ]
                        },
                        {
                            label: 'Real-Time OS (RTOS)',
                            children: [
                                { label: 'RTOS with STM32F4', page: 'rtos-stm32f4-workshop', action: onNavigateToRtosStm32f4Workshop },
                                { label: 'RTOS with QCC74x', page: 'rtos-qcc74x-workshop', action: onNavigateToRtosQcc74xWorkshop },
                                { label: 'RTOS with FRDM-MCXA344', page: 'rtos-frdm-mcxa344-workshop', action: onNavigateToRtosFrdmMcxa344Workshop },
                            ]
                        },
                        {
                            label: 'Embedded Linux',
                            children: [
                                { label: 'Linux with i.MX 6ULL', page: 'linux-imx6ull-workshop', action: onNavigateToLinuxImx6ullWorkshop },
                                { label: 'Linux with STM32MP2', page: 'linux-stm32mp2-workshop', action: onNavigateToLinuxStm32mp2Workshop },
                                { label: 'Linux with QRB5165', page: 'linux-qrb5165-workshop', action: onNavigateToLinuxQrb5165Workshop },
                            ]
                        }
                    ]
                },
                {
                    label: 'OJT Programs',
                    description: '6-Month Intensive On-the-Job Training.',
                    children: [
                        { label: 'OJT Overview', page: 'ojt', action: onNavigateToOjt },
                        { label: 'Embedded Systems OJT', page: 'ojt-embedded-systems', action: onNavigateToOjtEmbeddedSystems },
                        { label: 'Embedded Linux OJT', page: 'ojt-embedded-linux', action: onNavigateToOjtEmbeddedLinux },
                    ]
                },
                {
                    label: 'Industrial Trainings',
                    description: 'Advanced courses for professionals.',
                    children: [
                        { label: 'Industrial Overview', page: 'industrial-workshop', action: onNavigateToIndustrialWorkshop },
                        { label: 'Advanced STM32F4', page: 'industrial-workshop-details', action: onNavigateToIndustrialWorkshopDetails },
                        { label: 'Advanced RTOS', page: 'rtos-advanced-workshop', action: onNavigateToRtosAdvancedWorkshop },
                        { label: 'Industrial Linux', page: 'linux-industrial-workshop', action: onNavigateToLinuxIndustrialWorkshop },
                    ]
                },
                {
                    label: 'Internships',
                    description: '1-Month Skill Building Internships.',
                    children: [
                        { label: 'Internships Overview', page: 'internship', action: onNavigateToInternship },
                        { label: 'ARM Cortex-M', page: 'arm-cortex-m-internship', action: onNavigateToArmCortexMInternship },
                        { label: 'RTOS', page: 'rtos-internship', action: onNavigateToRtosInternship },
                        { label: 'Embedded Linux', page: 'embedded-linux-internship', action: onNavigateToEmbeddedLinuxInternship },
                        { label: 'AIoT', page: 'aiot-internship', action: onNavigateToAiotInternship },
                        { label: 'Embedded AI', page: 'embedded-ai-internship', action: onNavigateToEmbeddedAiInternship },
                    ]
                },
                { 
                    label: 'Academic Programs',
                    description: 'Collaborations and Final Year Projects.',
                    children: [
                        { label: 'University Programs', page: 'university', action: onNavigateToUniversity },
                        { label: 'Final Year Projects', page: 'final-year-project', action: onNavigateToFinalYearProject },
                    ]
                }
            ]
        },
        { label: 'Blogs', parentPage: 'blogs', href: 'https://yoctotutor.com/blogs/univ' },
        { label: 'Hardware', parentPage: 'hardware', href: 'https://yoctotutor.com/hardware' },
        { label: 'Certificate', parentPage: 'certificate', href: 'https://yoctotutor.com/certificate' },
        { label: 'About Us', parentPage: 'about', action: onNavigateToAbout },
        { label: 'Contact', parentPage: 'contact', action: onNavigateToContact },
    ];
    
    const pageGroups: { [key: string]: Page[] } = {
        home: ['university'],
        university: [
            'final-year-project',
            'ojt', 'ojt-embedded-systems', 'ojt-embedded-linux',
            'industrial-workshop', 'industrial-workshop-details', 'rtos-advanced-workshop', 'linux-industrial-workshop',
            'mcu-iot-workshop', 'qcc74x-iot-workshop', 'frdm-mcxa344-iot-workshop', 'rtos-stm32f4-workshop', 'rtos-qcc74x-workshop', 'rtos-frdm-mcxa344-workshop', 'linux-imx6ull-workshop', 'linux-stm32mp2-workshop', 'linux-qrb5165-workshop',
            'internship', 'arm-cortex-m-internship', 'rtos-internship', 'embedded-linux-internship', 'aiot-internship', 'embedded-ai-internship'
        ],
        products: ['products'],
        about: ['about'],
        blogs: ['blogs'],
        contact: ['contact']
    };

    // --- Render Content for Active Tab (Right Side) ---
    const renderActiveContent = (categoryLabel: string, items: NavMenuItem[]) => {
        const category = items.find(item => item.label === categoryLabel);
        if (!category || !category.children) return null;

        // Check if children are simple links or grouped (Level 4)
        const hasGroups = category.children.some(child => child.children);

        if (hasGroups) {
            // Render Columns (e.g., IoT Workshops -> Baremetal, RTOS, Linux)
            return (
                <div className="grid grid-cols-3 gap-8">
                    {category.children.map(group => (
                        <div key={group.label} className="space-y-4">
                            <h4 className="font-bold text-slate-800 text-lg border-b border-slate-100 pb-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                                {group.label}
                            </h4>
                            <div className="flex flex-col space-y-2">
                                {group.children?.map(link => (
                                    <button
                                        key={link.label}
                                        onClick={link.action}
                                        className="text-left text-sm text-slate-600 hover:text-indigo-700 hover:bg-slate-50 px-3 py-2 rounded-lg transition-all flex items-center gap-2 group/link"
                                    >
                                        <i className="fas fa-chevron-right text-[10px] text-slate-300 group-hover/link:text-indigo-500"></i>
                                        {link.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            );
        } else {
            // Render Simple Grid (e.g., OJT, Internships)
            return (
                <div className="grid grid-cols-2 gap-6">
                    {category.children.map(link => (
                        <button
                            key={link.label}
                            onClick={link.action}
                            className="text-left group/card p-4 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all shadow-sm hover:shadow-md bg-white"
                        >
                            <div className="font-bold text-slate-800 group-hover/card:text-indigo-700 mb-1 flex justify-between items-center">
                                {link.label}
                                <i className="fas fa-arrow-right opacity-0 group-hover/card:opacity-100 text-indigo-500 transition-opacity transform -translate-x-2 group-hover/card:translate-x-0"></i>
                            </div>
                            <div className="text-xs text-slate-500">Click to view details</div>
                        </button>
                    ))}
                </div>
            );
        }
    };

    return (
      <nav className="bg-white shadow-md sticky w-full top-0 z-50 border-b-2 border-indigo-500 font-sans">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 relative">
            {/* Logo */}
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToUniversity(); }} className="flex-shrink-0 flex items-center gap-2 text-indigo-800 font-bold text-2xl font-['Poppins']">
              <i className="fas fa-microchip text-teal-500"></i>
              YoctoTutor
            </a>
            
            {/* Desktop Menu - Full Width Mega Menu */}
            <div className="hidden md:flex flex-1 justify-center mx-4">
              <div className="flex items-center space-x-8">
                {navItems.map(item => {
                  const isCurrent = (pageGroups[item.parentPage] || []).includes(currentPage);
                  const baseClasses = `px-4 py-2 rounded-full text-base font-bold transition-all duration-200 whitespace-nowrap flex items-center gap-1`;
                  const activeClasses = `text-indigo-700 bg-indigo-50`;
                  const inactiveClasses = `text-slate-600 hover:text-teal-600 hover:bg-slate-50`;
                  
                  if (item.children) {
                    return (
                      <div key={item.label} className="group static"> 
                        <button className={`${baseClasses} ${isCurrent ? activeClasses : inactiveClasses}`}>
                          {item.label}
                          <i className="fas fa-chevron-down text-xs transition-transform group-hover:rotate-180 opacity-60"></i>
                        </button>
                        
                        {/* Full Width Dropdown Container */}
                        <div className="absolute left-0 top-full w-full bg-white shadow-2xl border-t border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 origin-top z-50">
                            {/* Mega Menu Layout: Left Sidebar + Right Content */}
                            <div className="max-w-[1920px] mx-auto flex h-[500px]">
                                {/* Left Sidebar (Level 2) */}
                                <div className="w-1/4 bg-slate-50 border-r border-slate-200 py-6 pr-2">
                                    <div className="flex flex-col gap-1 px-4">
                                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 pl-3">Categories</h3>
                                        {item.children.map(child => (
                                            <button
                                                key={child.label}
                                                onMouseEnter={() => setActiveCategory(child.label)}
                                                className={`text-left px-4 py-4 rounded-xl transition-all duration-200 flex justify-between items-center group/item ${activeCategory === child.label ? 'bg-white shadow-md text-indigo-700 border border-indigo-100' : 'text-slate-600 hover:bg-white hover:text-indigo-600'}`}
                                            >
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-base">{child.label}</span>
                                                    {child.description && <span className="text-[10px] text-slate-400 font-normal mt-1 hidden xl:block">{child.description}</span>}
                                                </div>
                                                <i className={`fas fa-chevron-right text-xs transition-transform ${activeCategory === child.label ? 'text-indigo-500 translate-x-1' : 'text-slate-300 opacity-0 group-hover/item:opacity-100'}`}></i>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Content Area (Level 3+) */}
                                <div className="w-3/4 p-10 bg-white overflow-y-auto">
                                    <div className="h-full">
                                        <div className="mb-8">
                                            <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                                                {activeCategory}
                                                <span className="h-px flex-grow bg-slate-100"></span>
                                            </h3>
                                        </div>
                                        {renderActiveContent(activeCategory, item.children)}
                                    </div>
                                </div>
                            </div>
                            
                            {/* Bottom Strip */}
                            <div className="bg-indigo-900 text-white py-2 text-center text-xs font-medium tracking-wide">
                                Expert-led training for the next generation of embedded engineers.
                            </div>
                        </div>
                      </div>
                    );
                  } else {
                    if (item.href) {
                      return (
                        <a 
                          key={item.label} 
                          href={item.href} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className={`${baseClasses} ${inactiveClasses}`}
                        >
                          {item.label}
                        </a>
                      );
                    }
                    return (
                      <button key={item.label} onClick={item.action} className={`${baseClasses} ${isCurrent ? activeClasses : inactiveClasses}`}>
                        {item.label}
                      </button>
                    );
                  }
                })}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-indigo-700 hover:text-white hover:bg-indigo-700 focus:outline-none transition-colors"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <span className="sr-only">Open main menu</span>
                <div className="w-6 h-6 flex flex-col justify-around items-center">
                    <span className={`block w-full h-0.5 bg-current transform transition duration-300 ease-in-out ${isMobileMenuOpen ? 'rotate-45 translate-y-[5px]' : ''}`}></span>
                    <span className={`block w-full h-0.5 bg-current transition duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`block w-full h-0.5 bg-current transform transition duration-300 ease-in-out ${isMobileMenuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'} absolute top-20 left-0 bg-white w-full h-[calc(100vh-80px)] shadow-lg overflow-y-auto z-50`} id="mobile-menu">
          <div className="px-2 pt-2 pb-8 space-y-1 sm:px-3">
            {navItems.map(item => {
              const isCurrent = (pageGroups[item.parentPage] || []).includes(currentPage);
              const isSubMenuOpen = openSubMenu === item.label;

              if (item.children) {
                return (
                  <div key={item.label}>
                    <button
                      onClick={() => {
                        setOpenSubMenu(openSubMenu === item.label ? null : item.label);
                        setOpenSubMenuL3(null);
                      }}
                      className={`w-full flex justify-between items-center px-3 py-3 rounded-md text-lg font-bold ${isCurrent ? 'text-indigo-700 bg-indigo-50' : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'}`}
                    >
                      <span>{item.label}</span>
                      <i className={`fas fa-chevron-down text-sm transition-transform ${isSubMenuOpen ? 'rotate-180' : ''}`}></i>
                    </button>
                    <div className={`pl-4 overflow-hidden transition-all duration-300 ${isSubMenuOpen ? 'max-h-[2000px]' : 'max-h-0'}`}>
                      {item.children.map(child => {
                          if (child.children) {
                            const isSubMenuL3Open = openSubMenuL3 === child.label;
                            return (
                                <div key={child.label}>
                                    <button
                                        onClick={() => setOpenSubMenuL3(openSubMenuL3 === child.label ? null : child.label)}
                                        className="w-full flex justify-between items-center px-3 py-3 rounded-md text-base font-semibold text-slate-700 hover:bg-slate-50 border-l-2 border-transparent hover:border-teal-500"
                                    >
                                        <span>{child.label}</span>
                                        <i className={`fas fa-chevron-down text-xs transition-transform ${isSubMenuL3Open ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    <div className={`pl-4 overflow-hidden transition-all duration-300 ${isSubMenuL3Open ? 'max-h-[1000px]' : 'max-h-0'}`}>
                                        {child.children.map(grandchild => {
                                             if (grandchild.children) {
                                                return (
                                                    <div key={grandchild.label} className="pl-4 border-l border-slate-100 ml-2 mb-2">
                                                        <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wide">{grandchild.label}</p>
                                                        {grandchild.children.map(l4child => (
                                                             <button
                                                                key={l4child.label}
                                                                onClick={() => {
                                                                    if(l4child.action) l4child.action();
                                                                    setIsMobileMenuOpen(false);
                                                                    setOpenSubMenu(null);
                                                                    setOpenSubMenuL3(null);
                                                                }}
                                                                className="block px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 w-full text-left"
                                                            >
                                                                {l4child.label}
                                                            </button>
                                                        ))}
                                                    </div>
                                                )
                                             }
                                             return (
                                                <button
                                                    key={grandchild.label}
                                                    onClick={() => {
                                                        if(grandchild.action) grandchild.action();
                                                        setIsMobileMenuOpen(false);
                                                        setOpenSubMenu(null);
                                                        setOpenSubMenuL3(null);
                                                    }}
                                                    className="block px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 w-full text-left"
                                                >
                                                    {grandchild.label}
                                                </button>
                                            )
                                        })}
                                    </div>
                                </div>
                            )
                          } else {
                            return (
                                <button
                                    key={child.label}
                                    onClick={() => {
                                        if (child.action) child.action();
                                        setIsMobileMenuOpen(false);
                                        setOpenSubMenu(null);
                                    }}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 w-full text-left"
                                >
                                    {child.label}
                                </button>
                            )
                          }
                      })}
                    </div>
                  </div>
                );
              } else {
                if (item.href) {
                  return (
                    <a 
                      key={item.label} 
                      href={item.href} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-left px-3 py-3 rounded-md text-lg font-bold text-slate-700 hover:text-teal-600 hover:bg-slate-50"
                    >
                      {item.label}
                    </a>
                  );
                }
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      if (item.action) item.action();
                      setIsMobileMenuOpen(false);
                      setOpenSubMenu(null);
                    }}
                    className={`block w-full text-left px-3 py-3 rounded-md text-lg font-bold ${isCurrent ? 'text-indigo-700 bg-indigo-50' : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'}`}
                  >
                    {item.label}
                  </button>
                );
              }
            })}
          </div>
        </div>
      </nav>
    );
};

export default Navbar;