


import React, { useState, useMemo } from 'react';
import { NavProps } from '../types';
import Navbar from '../Navbar';

interface Product {
    id: number;
    name: string;
    imageUrl: string;
    description: string;
    features: string[];
    price: number;
    category: 'MicroController' | 'SBC' | 'Component' | 'Sensor' | 'Project Kit';
    subCategory: string; // Brand
}

const allProducts: Product[] = [
    {
        id: 1,
        name: 'MYS-6ULX Development Board',
        imageUrl: 'https://www.myirtech.com/images/MYS-6ULX/MYS-6ULX-S_02.jpg',
        description: 'A versatile single-board computer based on the NXP i.MX 6UL/6ULL processor, ideal for industrial control, IoT gateways, and HMI applications.',
        features: ['ARM Cortex-A7', '512MB DDR3', 'Linux & Android', 'Industrial Grade'],
        price: 4500,
        category: 'SBC',
        subCategory: 'NXP'
    },
    {
        id: 2,
        name: 'PICO-PI-IMX7',
        imageUrl: 'https://www.wandboard.org/wp-content/uploads/2016/11/PICO-PI-IMX7-TOP-1-600x600.jpg',
        description: 'A pico-sized platform featuring the NXP i.MX7 dual-core processor, combining a high-performance Cortex-A7 with a real-time Cortex-M4 core.',
        features: ['ARM Cortex-A7 + M4', 'Low-Power', 'Wi-Fi & Bluetooth', 'Compact'],
        price: 6000,
        category: 'SBC',
        subCategory: 'NXP'
    },
    {
        id: 3,
        name: 'MYS-8MMX-V2 System-On-Module',
        imageUrl: 'https://www.myirtech.com/images/MYS-8MMX-V2/MYS-8MMX-V2_02.jpg',
        description: 'A powerful SOM based on the NXP i.MX 8M Mini, featuring a quad-core Cortex-A53 processor for advanced AI, machine learning, and multimedia applications.',
        features: ['Quad Cortex-A53 + M4', '4K Video', '2GB LPDDR4', 'Yocto & Android'],
        price: 8500,
        category: 'SBC',
        subCategory: 'NXP'
    },
    {
        id: 4,
        name: 'MYD-LD25X Development Board',
        imageUrl: 'https://www.myirtech.com/images/MYD-LD25X/MYD-LD25X_02.jpg',
        description: 'Featuring the ST STM32MP257, this board provides a high-performance platform with dual Cortex-A35 cores and a Cortex-M33 for real-time processing.',
        features: ['Dual Cortex-A35 + M33', 'STM32 Ecosystem', 'Industrial', 'IoT Gateway'],
        price: 12000,
        category: 'SBC',
        subCategory: 'STM32MP'
    },
    {
        id: 5,
        name: 'Qualcomm QCS6490 Dev Kit',
        imageUrl: 'https://www.einfochips.com/media/2022/10/QCS6490-QCS610-SoM-EIC-Q6490-210-2.png',
        description: 'A premium-tier development kit for high-performance IoT, featuring the QCS6490 octa-core Kryo CPU, Wi-Fi 6E, and advanced camera and AI capabilities.',
        features: ['Octa-Core Kryo CPU', 'Wi-Fi 6E', '5G Support', 'Advanced AI Engine'],
        price: 25000,
        category: 'SBC',
        subCategory: 'Qualcomm'
    },
    {
        id: 6,
        name: 'NVIDIA Jetson Nano Developer Kit',
        imageUrl: 'https://developer.nvidia.com/sites/default/files/akamai/embedded/images/jetson-nano-2gb-front-angle.jpg',
        description: 'A small but powerful AI computer that lets you run multiple neural networks in parallel for applications like image classification, object detection, and speech processing.',
        features: ['Quad-core ARM A57', '128-core Maxwell GPU', 'Edge AI', 'Deep Learning'],
        price: 15000,
        category: 'SBC',
        subCategory: 'NVIDIA'
    },
     {
        id: 7,
        name: 'SAMA5D27-SOM1-EK1 Evaluation Kit',
        imageUrl: 'https://www.microchip.com/content/dam/mchp/images/products/dev-kits-and-boards/evaluation-kits/ATSAMA5D27-SOM1-EK1_3qtr.jpg',
        description: 'An evaluation kit for the SAMA5D27 System-On-Module, based on the high-performance, ultra-low-power SAMA5D2 ARM Cortex-A5-based MPU.',
        features: ['SAMA5D27 SiP', 'ARM Cortex-A5', 'Linux OS', 'Secure Boot'],
        price: 12500,
        category: 'SBC',
        subCategory: 'Microchip'
    },
    {
        id: 8,
        name: 'STM32 Nucleo-F401RE',
        imageUrl: 'https://www.st.com/bin/ecommerce/api/image.PF259875.en.feature-description-include-personalized-no-cpn-large.jpg',
        description: 'The classic STM32 Nucleo-64 development board featuring the STM32F401RET6 microcontroller, perfect for learning and prototyping a wide range of applications.',
        features: ['ARM Cortex-M4', 'Arduino Uno R3', 'ST-LINK/V2-1', 'Low-cost'],
        price: 1500,
        category: 'MicroController',
        subCategory: 'STM32'
    },
    {
        id: 9,
        name: 'Raspberry Pi Pico',
        imageUrl: 'https://www.raspberrypi.com/img/pico/pico-top-2000x1333.jpg',
        description: 'A tiny, fast, and versatile board built using RP2040, a brand new microcontroller chip designed by Raspberry Pi.',
        features: ['Dual-core ARM M0+', '264KB SRAM', 'PIO', 'MicroPython/C++'],
        price: 450,
        category: 'MicroController',
        subCategory: 'Microchip'
    },
    {
        id: 10,
        name: 'ESP32-DevKitC V4',
        imageUrl: 'https://docs.espressif.com/projects/esp-idf/en/latest/esp32/_images/esp32-devkitc-v4-front.jpg',
        description: 'A popular and powerful Wi-Fi and Bluetooth enabled microcontroller development board, ideal for a huge variety of IoT projects.',
        features: ['Dual-Core LX6', 'Wi-Fi & BT', 'Arduino/ESP-IDF', 'Cost-Effective'],
        price: 800,
        category: 'MicroController',
        subCategory: 'Infineon'
    },
    {
        id: 11,
        name: 'TI SimpleLink CC3220SF LaunchPad',
        imageUrl: 'https://www.ti.com/content/dam/images/products/software-tools/cc3220sf-launchxl/cc3220sf-launchxl-angle_1.png',
        description: 'A development kit for the CC3220SF, a single-chip wireless microcontroller with user-dedicated ARM Cortex-M4 and an onboard Wi-Fi network processor.',
        features: ['ARM Cortex-M4', 'On-Chip Wi-Fi', 'Secure Sockets', 'Low Power'],
        price: 3500,
        category: 'MicroController',
        subCategory: 'TI'
    },
    {
        id: 12,
        name: 'SiFive HiFive1 Rev B',
        imageUrl: 'https://s3.crowdsupply.com/media/products/123/HiFive1_Rev_B_2_large.jpg',
        description: 'An open-source development board based on the SiFive FE310, a 32-bit RV32IMAC microcontroller. A great entry point into the RISC-V ecosystem.',
        features: ['RISC-V ISA', 'FE310-G002 SoC', 'Arduino Compatible', 'Open-Source'],
        price: 5500,
        category: 'MicroController',
        subCategory: 'RISCV'
    },
     {
        id: 13,
        name: 'Bosch BME280 Sensor',
        imageUrl: 'https://cdn-shop.adafruit.com/970x728/2652-00.jpg',
        description: 'A high-precision environmental sensor that measures temperature, humidity, and barometric pressure. Ideal for weather stations and home automation.',
        features: ['Temperature', 'Humidity', 'Pressure', 'I2C/SPI'],
        price: 650,
        category: 'Sensor',
        subCategory: 'Environmental'
    },
    {
        id: 14,
        name: 'Resistor Kit (500 pcs)',
        imageUrl: 'https://m.media-amazon.com/images/I/71Yiuu2XlJL.jpg',
        description: 'A comprehensive kit of 1/4W metal film resistors with a wide range of values, essential for any electronics project or lab.',
        features: ['1/4 Watt', '1% Tolerance', 'Multiple Values', 'Through-Hole'],
        price: 400,
        category: 'Component',
        subCategory: 'Passive'
    },
    {
        id: 15,
        name: 'STM32 IoT Starter Kit',
        imageUrl: 'https://i.ebayimg.com/images/g/c9UAAOSw~BRk~bFN/s-l1600.jpg',
        description: 'A complete kit to get started with IoT development using the STM32F4. Includes Nucleo board, sensors, and a WiFi module.',
        features: ['STM32F4 Nucleo', 'DHT11 Sensor', 'ESP8266 WiFi', 'Jumper Wires'],
        price: 3500,
        category: 'Project Kit',
        subCategory: 'STM32'
    },
    {
        id: 16,
        name: 'Embedded Linux Gateway Kit',
        imageUrl: 'https://www.embeddedpi.com/image/cache/catalog/products/imx6-quad-sbc/imx6-quad-sbc-main-800x800.jpg',
        description: 'Build your own IoT gateway with this kit featuring a powerful i.MX 6ULL board, enclosure, and necessary peripherals.',
        features: ['i.MX 6ULL Board', 'Ethernet Port', 'USB Hub', 'Acrylic Case'],
        price: 7000,
        category: 'Project Kit',
        subCategory: 'NXP'
    },
    {
        id: 17,
        name: 'NXP FRDM-MCXA153 Board',
        imageUrl: 'https://www.nxp.com/files/product/resized/FRDM-MCXA153-TOP-S.jpg',
        description: 'A compact and low-power development board for the NXP MCX A series, perfect for rapid prototyping of battery-powered and space-constrained IoT applications.',
        features: ['ARM Cortex-M33', 'Low Power', 'Security', 'MCX A Series'],
        price: 2200,
        category: 'MicroController',
        subCategory: 'NXP'
    },
    {
        id: 18,
        name: 'NXP FRDM-MCXN947 Board',
        imageUrl: 'https://i.imgur.com/5V36S2q.jpeg',
        description: 'A high-performance development board for the NXP MCX N series, featuring a powerful ARM Cortex-M33 core and an on-chip Neural Processing Unit (NPU) for AI/ML acceleration.',
        features: ['ARM Cortex-M33', 'AI/ML NPU', 'Advanced Security', 'MCX N Series'],
        price: 4800,
        category: 'MicroController',
        subCategory: 'NXP'
    }
];

const ProductCard: React.FC<Product> = ({ name, imageUrl, description, features, price }) => {
    const handleBuyNow = () => {
        alert(`Thank you for your interest! Adding "${name}" to your cart. We will contact you shortly to complete the purchase.`);
    };

    return (
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
            <div className="w-full h-56 bg-gray-100 p-4 flex items-center justify-center overflow-hidden relative">
                <img src={imageUrl} alt={name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="p-4 sm:p-6 flex-grow flex flex-col">
                <h3 className="text-lg font-bold text-indigo-900 mb-2 flex-grow">{name}</h3>
                <div className="flex flex-wrap gap-1 mb-4">
                    {features.map(tag => (
                        <span key={tag} className="bg-indigo-100 text-indigo-800 font-medium px-2 py-1 rounded-full text-[10px]">{tag}</span>
                    ))}
                </div>
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100">
                    <p className="text-2xl font-bold text-[#1a237e]">₹{price.toLocaleString()}</p>
                     <button
                        onClick={handleBuyNow}
                        className="inline-flex items-center gap-2 text-white font-bold text-sm py-2 px-4 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] hover:shadow-lg hover:-translate-y-0.5 transition-transform"
                        aria-label={`Buy ${name} for ₹${price.toLocaleString()}`}
                    >
                        <i className="fas fa-shopping-cart"></i>
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
};

const FilterDisclosure: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <div className="border-b border-gray-200 pb-4 mb-4">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center py-2">
                <h3 className="font-bold text-lg text-[#0d47a1]">{title}</h3>
                <i className={`fas fa-chevron-down text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pt-4">{children}</div>
            </div>
        </div>
    );
};

const Products: React.FC<NavProps> = (props) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOption, setSortOption] = useState('relevance');
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [filters, setFilters] = useState({
        categories: [] as string[],
        brands: [] as string[],
        price: { min: '', max: '' }
    });

    const categories = useMemo(() => [...new Set(allProducts.map(p => p.category))], []);
    const brands = useMemo(() => [...new Set(allProducts.map(p => p.subCategory))], []);

    const handleFilterChange = (filterType: 'categories' | 'brands', value: string) => {
        setFilters(prev => {
            const currentValues = prev[filterType];
            const newValues = currentValues.includes(value)
                ? currentValues.filter(item => item !== value)
                : [...currentValues, value];
            return { ...prev, [filterType]: newValues };
        });
    };
    
    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({
            ...prev,
            price: { ...prev.price, [name]: value }
        }));
    };

    const clearFilters = () => {
        setFilters({ categories: [], brands: [], price: { min: '', max: '' }});
        setSearchQuery('');
    };

    const filteredAndSortedProducts = useMemo(() => {
        let products = allProducts;

        // Search filter
        if (searchQuery) {
            products = products.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Category filter
        if (filters.categories.length > 0) {
            products = products.filter(p => filters.categories.includes(p.category));
        }

        // Brand filter
        if (filters.brands.length > 0) {
            products = products.filter(p => filters.brands.includes(p.subCategory));
        }
        
        // Price filter
        const minPrice = parseFloat(filters.price.min);
        const maxPrice = parseFloat(filters.price.max);
        if (!isNaN(minPrice)) {
            products = products.filter(p => p.price >= minPrice);
        }
        if (!isNaN(maxPrice)) {
            products = products.filter(p => p.price <= maxPrice);
        }

        // Sorting
        switch (sortOption) {
            case 'price-asc':
                products.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                products.sort((a, b) => b.price - b.price);
                break;
            case 'name-asc':
                products.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                products.sort((a, b) => b.name.localeCompare(a.name));
                break;
            default: // relevance (no sort)
                break;
        }

        return products;
    }, [searchQuery, filters, sortOption]);

    return (
        <div className="bg-gray-50 text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="products" />

            <section className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-16 sm:py-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">Our Products</h1>
                    <p className="text-lg sm:text-xl md:text-2xl opacity-90 mt-4 max-w-3xl mx-auto">A curated selection of powerful development boards and system-on-modules for your next embedded project.</p>
                </div>
            </section>
            
            <main className="py-12 sm:py-20">
                <div className="px-4 sm:px-6 lg:px-8 max-w-[1920px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
                        
                        {/* Mobile Filter Toggle */}
                        <div className="lg:hidden mb-4">
                            <button 
                                onClick={() => setShowMobileFilters(!showMobileFilters)}
                                className="w-full bg-white border-2 border-gray-200 rounded-lg p-3 text-[#0d47a1] font-bold flex justify-between items-center shadow-sm"
                            >
                                <span><i className="fas fa-filter mr-2"></i> Filters & Sorting</span>
                                <i className={`fas fa-chevron-down transition-transform ${showMobileFilters ? 'rotate-180' : ''}`}></i>
                            </button>
                        </div>

                        {/* Sidebar */}
                        <aside className={`bg-white p-6 rounded-2xl shadow-lg h-fit lg:sticky lg:top-24 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-[#1a237e]">Filters</h2>
                                <button onClick={clearFilters} className="text-sm font-semibold text-[#ff6f00] hover:underline">Clear All</button>
                            </div>
                            
                            <FilterDisclosure title="Category">
                                {categories.map(cat => (
                                    <div key={cat} className="flex items-center mb-2">
                                        <input type="checkbox" id={`cat-${cat}`} value={cat} checked={filters.categories.includes(cat)} onChange={() => handleFilterChange('categories', cat)} className="h-4 w-4 rounded border-gray-300 text-[#00acc1] focus:ring-[#00acc1]"/>
                                        <label htmlFor={`cat-${cat}`} className="ml-3 text-sm text-gray-600">{cat}</label>
                                    </div>
                                ))}
                            </FilterDisclosure>

                            <FilterDisclosure title="Brand">
                                {brands.map(brand => (
                                    <div key={brand} className="flex items-center mb-2">
                                        <input type="checkbox" id={`brand-${brand}`} value={brand} checked={filters.brands.includes(brand)} onChange={() => handleFilterChange('brands', brand)} className="h-4 w-4 rounded border-gray-300 text-[#00acc1] focus:ring-[#00acc1]"/>
                                        <label htmlFor={`brand-${brand}`} className="ml-3 text-sm text-gray-600">{brand}</label>
                                    </div>
                                ))}
                            </FilterDisclosure>

                            <FilterDisclosure title="Price">
                                <div className="flex items-center gap-2">
                                    <input type="number" name="min" value={filters.price.min} onChange={handlePriceChange} placeholder="Min" className="w-full p-2 border border-gray-300 rounded-md text-sm"/>
                                    <span className="text-gray-500">-</span>
                                    <input type="number" name="max" value={filters.price.max} onChange={handlePriceChange} placeholder="Max" className="w-full p-2 border border-gray-300 rounded-md text-sm"/>
                                </div>
                            </FilterDisclosure>

                        </aside>

                        {/* Main Content */}
                        <div>
                            <div className="bg-white rounded-2xl shadow-lg p-4 mb-8 flex flex-col md:flex-row gap-4 items-center">
                                <div className="relative flex-grow w-full">
                                    <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                    <input type="search" placeholder="Search products..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full p-3 pl-10 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00acc1]/50 focus:border-[#00acc1] transition-colors"/>
                                </div>
                                <div className="flex items-center gap-2 w-full md:w-auto">
                                    <label htmlFor="sort" className="font-semibold text-gray-600 flex-shrink-0">Sort by:</label>
                                    <select id="sort" value={sortOption} onChange={e => setSortOption(e.target.value)} className="p-3 border-2 border-gray-200 rounded-lg w-full md:w-auto focus:ring-2 focus:ring-[#00acc1]/50 focus:border-[#00acc1] transition-colors">
                                        <option value="relevance">Relevance</option>
                                        <option value="price-asc">Price: Low to High</option>
                                        <option value="price-desc">Price: High to Low</option>
                                        <option value="name-asc">Name: A to Z</option>
                                        <option value="name-desc">Name: Z to A</option>
                                    </select>
                                </div>
                            </div>
                            
                            <p className="text-gray-500 mb-6 font-semibold">{filteredAndSortedProducts.length} products found</p>

                            {filteredAndSortedProducts.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
                                    {filteredAndSortedProducts.map((product) => (
                                        <ProductCard key={product.id} {...product} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center bg-white p-12 rounded-2xl shadow-lg">
                                    <i className="fas fa-box-open text-6xl text-gray-300 mb-4"></i>
                                    <h3 className="text-2xl font-bold text-gray-700">No Products Found</h3>
                                    <p className="text-gray-500 mt-2">Your search and filters did not match any products. Try clearing the filters!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                     <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Products;
