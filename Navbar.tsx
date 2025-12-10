
import React, { useState } from 'react';
import { NavProps, Page } from './types';

// New recursive types for multi-level navigation
interface NavMenuItem {
    label: string;
    page?: Page;
    action?: () => void;
    children?: NavMenuItem[];
}

interface NavItem extends NavMenuItem {
    parentPage: Page;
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

    const navItems: NavItem[] = [
        {
            label: 'University',
            parentPage: 'university',
            children: [
                { label: 'University Programs', page: 'university', action: onNavigateToUniversity },
                { label: 'Final Year Projects', page: 'final-year-project', action: onNavigateToFinalYearProject },
                {
                    label: 'OJT',
                    children: [
                        { label: 'OJT Overview', page: 'ojt', action: onNavigateToOjt },
                        { label: 'Embedded Systems', page: 'ojt-embedded-systems', action: onNavigateToOjtEmbeddedSystems },
                        { label: 'Embedded Linux', page: 'ojt-embedded-linux', action: onNavigateToOjtEmbeddedLinux },
                    ]
                },
                {
                    label: 'Industrial Trainings',
                    children: [
                        { label: 'Industrial Overview', page: 'industrial-workshop', action: onNavigateToIndustrialWorkshop },
                        { label: 'Advanced STM32F4', page: 'industrial-workshop-details', action: onNavigateToIndustrialWorkshopDetails },
                        { label: 'Advanced RTOS', page: 'rtos-advanced-workshop', action: onNavigateToRtosAdvancedWorkshop },
                        { label: 'Industrial Linux', page: 'linux-industrial-workshop', action: onNavigateToLinuxIndustrialWorkshop },
                    ]
                },
                {
                    label: 'IoT Workshops',
                    children: [
                        {
                            label: 'Baremetal',
                            children: [
                                { label: 'IoT with STM32F4', page: 'mcu-iot-workshop', action: onNavigateToMcuIotWorkshop },
                                { label: 'IoT with QCC74x', page: 'qcc74x-iot-workshop', action: onNavigateToQcc74xWorkshop },
                                { label: 'IoT with FRDM-MCXA344', page: 'frdm-mcxa344-iot-workshop', action: onNavigateToFrdmMcxa344Workshop },
                            ]
                        },
                        {
                            label: 'RTOS',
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
                        },
                        {
                            label: 'AI',
                            children: [
                                { label: 'AI with QRB5165', page: 'linux-qrb5165-workshop', action: onNavigateToLinuxQrb5165Workshop },
                            ]
                        }
                    ]
                },
                {
                    label: 'Internships',
                    children: [
                        { label: 'Internships Overview', page: 'internship', action: onNavigateToInternship },
                        { label: 'ARM Cortex-M', page: 'arm-cortex-m-internship', action: onNavigateToArmCortexMInternship },
                        { label: 'RTOS', page: 'rtos-internship', action: onNavigateToRtosInternship },
                        { label: 'Embedded Linux', page: 'embedded-linux-internship', action: onNavigateToEmbeddedLinuxInternship },
                        { label: 'AIoT', page: 'aiot-internship', action: onNavigateToAiotInternship },
                        { label: 'Embedded AI', page: 'embedded-ai-internship', action: onNavigateToEmbeddedAiInternship },
                    ]
                }
            ]
        },
    ];
    
    const pageGroups: { [key: string]: Page[] } = {
        university: [
            'university', 'final-year-project',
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

    return (
      <nav className="bg-white shadow-md sticky w-full top-0 z-50 border-b-3 border-[#00acc1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 relative">
            {/* Logo */}
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToUniversity(); }} className="flex-shrink-0 flex items-center gap-2 text-[#0d47a1] font-bold text-2xl font-['Poppins']">
              <i className="fas fa-microchip text-[#00acc1]"></i>
              YoctoTutor
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="flex items-baseline space-x-4">
                {navItems.map(item => {
                  const isCurrent = (pageGroups[item.parentPage] || []).includes(currentPage);
                  const baseClasses = `px-3 py-2 rounded-md text-lg font-bold transition-colors whitespace-nowrap`;
                  const activeClasses = `text-[#0d47a1]`;
                  const inactiveClasses = `text-[#333333] hover:text-[#00acc1]`;
                  
                  if (item.children) {
                    return (
                      <div key={item.label} className="relative group">
                        <button className={`${baseClasses} ${isCurrent ? activeClasses : inactiveClasses} flex items-center`}>
                          {item.label}
                          <i className="fas fa-chevron-down ml-2 text-xs"></i>
                        </button>
                        <div className="absolute left-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                          <div className="py-1" role="menu" aria-orientation="vertical">
                            {item.children.map(child => {
                                if (child.children) { // This is an L2 item with an L3 menu
                                    return (
                                        <div key={child.label} className="relative group/l2">
                                            <button className="flex justify-between items-center w-full text-left px-4 py-2 text-base text-gray-700 hover:bg-gray-100 hover:text-gray-900" role="menuitem">
                                                <span>{child.label}</span>
                                                <i className="fas fa-chevron-right text-xs"></i>
                                            </button>
                                            <div className="absolute left-full top-0 -mt-1 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover/l2:opacity-100 group-hover/l2:visible transition-all duration-300">
                                                <div className="py-1">
                                                    {child.children.map(grandchild => {
                                                        if (grandchild.children) { // This is an L3 item with an L4 menu
                                                            return (
                                                                <div key={grandchild.label} className="relative group/l3">
                                                                    <button className="flex justify-between items-center w-full text-left px-4 py-2 text-base text-gray-700 hover:bg-gray-100 hover:text-gray-900" role="menuitem">
                                                                        <span>{grandchild.label}</span>
                                                                        <i className="fas fa-chevron-right text-xs"></i>
                                                                    </button>
                                                                    <div className="absolute left-full top-0 -mt-1 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover/l3:opacity-100 group-hover/l3:visible transition-all duration-300">
                                                                        <div className="py-1">
                                                                            {grandchild.children.map(l4child => (
                                                                                <button
                                                                                    key={l4child.label}
                                                                                    onClick={l4child.action}
                                                                                    className="block w-full text-left px-4 py-2 text-base text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                                                                                    role="menuitem"
                                                                                >
                                                                                    {l4child.label}
                                                                                </button>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )
                                                        }
                                                        return (
                                                            <button
                                                                key={grandchild.label}
                                                                onClick={grandchild.action}
                                                                className="block w-full text-left px-4 py-2 text-base text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                                                                role="menuitem"
                                                            >
                                                                {grandchild.label}
                                                            </button>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                } else { // This is a regular L2 item
                                    return (
                                        <button
                                            key={child.label}
                                            onClick={child.action}
                                            className="block w-full text-left px-4 py-2 text-base text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                                            role="menuitem"
                                        >
                                            {child.label}
                                        </button>
                                    );
                                }
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  } else {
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
                className="inline-flex items-center justify-center p-2 rounded-md text-[#0d47a1] hover:text-white hover:bg-[#0d47a1] focus:outline-none"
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
        <div className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'} absolute top-20 left-0 bg-white w-full h-[calc(100vh-80px)] shadow-lg overflow-y-auto`} id="mobile-menu">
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
                        setOpenSubMenuL3(null); // Close L3 menu when toggling L2
                      }}
                      className={`w-full flex justify-between items-center px-3 py-2 rounded-md text-xl font-bold ${isCurrent ? 'text-[#0d47a1]' : 'text-[#333333] hover:text-[#00acc1]'}`}
                    >
                      <span>{item.label}</span>
                      <i className={`fas fa-chevron-down text-sm transition-transform ${isSubMenuOpen ? 'rotate-180' : ''}`}></i>
                    </button>
                    <div className={`pl-4 overflow-hidden transition-all duration-300 ${isSubMenuOpen ? 'max-h-[1000px]' : 'max-h-0'}`}>
                      {item.children.map(child => {
                          if (child.children) {
                            const isSubMenuL3Open = openSubMenuL3 === child.label;
                            return (
                                <div key={child.label}>
                                    <button
                                        onClick={() => setOpenSubMenuL3(openSubMenuL3 === child.label ? null : child.label)}
                                        className="w-full flex justify-between items-center px-3 py-2 rounded-md text-xl font-medium text-gray-700 hover:bg-gray-100"
                                    >
                                        <span>{child.label}</span>
                                        <i className={`fas fa-chevron-down text-xs transition-transform ${isSubMenuL3Open ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    <div className={`pl-4 overflow-hidden transition-all duration-300 ${isSubMenuL3Open ? 'max-h-[1000px]' : 'max-h-0'}`}>
                                        {child.children.map(grandchild => {
                                             if (grandchild.children) {
                                                return (
                                                    <div key={grandchild.label} className="pl-4">
                                                        <p className="px-3 py-2 text-lg font-semibold text-gray-500">{grandchild.label}</p>
                                                        {grandchild.children.map(l4child => (
                                                             <button
                                                                key={l4child.label}
                                                                onClick={() => {
                                                                    if(l4child.action) l4child.action();
                                                                    setIsMobileMenuOpen(false);
                                                                    setOpenSubMenu(null);
                                                                    setOpenSubMenuL3(null);
                                                                }}
                                                                className="block px-3 py-2 rounded-md text-lg font-medium text-gray-600 hover:bg-gray-100 w-full text-left"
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
                                                    className="block px-3 py-2 rounded-md text-lg font-medium text-gray-600 hover:bg-gray-100 w-full text-left"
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
                                    className="block px-3 py-2 rounded-md text-xl font-medium text-gray-700 hover:bg-gray-100 w-full text-left"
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
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      if (item.action) item.action();
                      setIsMobileMenuOpen(false);
                      setOpenSubMenu(null);
                    }}
                    className={`block w-full text-left px-3 py-2 rounded-md text-xl font-bold ${isCurrent ? 'text-[#0d47a1]' : 'text-[#333333] hover:text-[#00acc1]'}`}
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
