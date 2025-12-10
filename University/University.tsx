
import React, { useState } from 'react';
import { NavProps } from '../types';
import Navbar from '../Navbar';
import TrainingsClients from './TrainingsClients';

// --- Consolidated Category Card Component ---
const WorkshopCategoryCard: React.FC<{
    title: string;
    description: string;
    icon: string;
    colorClass: string;
    tracks: { name: string; action: () => void }[];
}> = ({ title, description, icon, colorClass, tracks }) => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
        <div className={`bg-gradient-to-br ${colorClass} p-8 text-white`}>
            <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-3xl backdrop-blur-sm shadow-sm">
                    <i className={icon}></i>
                </div>
                <h3 className="text-2xl font-bold leading-tight">{title}</h3>
            </div>
            <p className="opacity-95 text-sm leading-relaxed font-medium">{description}</p>
        </div>
        <div className="p-8 flex-grow flex flex-col">
            <h4 className="font-bold text-gray-800 mb-6 flex items-center gap-2 text-sm uppercase tracking-wide">
                <i className="fas fa-layer-group text-gray-400"></i> Select Your Platform
            </h4>
            <div className="space-y-4 flex-grow">
                {tracks.map((track, idx) => (
                    <button
                        key={idx}
                        onClick={track.action}
                        className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-[#00acc1] hover:bg-cyan-50/50 hover:shadow-md transition-all duration-200 flex items-center justify-between group"
                    >
                        <span className="font-semibold text-gray-700 group-hover:text-[#0d47a1]">{track.name}</span>
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-[#00acc1] transition-colors">
                            <i className="fas fa-arrow-right text-gray-400 text-sm group-hover:text-white"></i>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    </div>
);

const OjtCard: React.FC<{
    title: string;
    description: string;
    icon: string;
    tags: string[];
    action: () => void;
}> = ({ title, description, icon, tags, action }) => (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border-2 border-transparent hover:border-[#ff6f00] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-2xl flex items-center justify-center text-4xl md:text-5xl text-white flex-shrink-0">
            <i className={icon}></i>
        </div>
        <div className="flex-grow text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#0d47a1] mb-2">{title}</h3>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
                {tags.map(tag => (
                    <span key={tag} className="bg-indigo-100 text-[#0d47a1] font-medium px-3 py-1 rounded-full text-xs">{tag}</span>
                ))}
            </div>
        </div>
        <button
            onClick={action}
            className="w-full md:w-auto inline-block text-white font-bold text-base py-3 px-8 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] hover:shadow-xl transition-all flex-shrink-0"
        >
            View Program
        </button>
    </div>
);

const SectionHeader: React.FC<{title: string; subtitle: string}> = ({ title, subtitle }) => (
    <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-[#1a237e] mb-4 relative inline-block">
            {title}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
        </h2>
        <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">{subtitle}</p>
    </div>
);

const CollaborationCard: React.FC<{icon: string; title: string; description: string}> = ({ icon, title, description }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg text-center border-b-4 border-[#00acc1] hover:-translate-y-2 transition-transform duration-300">
        <div className="w-20 h-20 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-full flex items-center justify-center mx-auto mb-6 text-4xl text-white">
            <i className={icon}></i>
        </div>
        <h3 className="text-xl font-bold text-[#0d47a1] mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-200 last:border-0">
            <button
                className="w-full py-6 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={`text-lg font-semibold ${isOpen ? 'text-[#0d47a1]' : 'text-gray-700'}`}>
                    {question}
                </span>
                <span className={`ml-6 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <i className="fas fa-chevron-down text-[#00acc1]"></i>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pb-6 text-gray-600 leading-relaxed">
                    {answer}
                </div>
            </div>
        </div>
    );
};

const UniversityFaq: React.FC = () => {
    const faqs = [
        { q: "Who can join your programs?", a: "Our programs are designed for engineering students (ECE, EEE, CSE), recent graduates, and working professionals looking to upskill in embedded systems." },
        { q: "Do you offer placement assistance?", a: "Yes, especially for our long-term OJT programs and advanced workshops, we provide placement support including resume building and interview preparation." },
        { q: "Are the sessions hands-on?", a: "Absolutely. We believe in learning by doing. All our workshops and training programs involve working with real hardware and industry-standard tools." },
        { q: "Will I get a certificate?", a: "Yes, upon successful completion of any workshop or training program, you will receive a certificate from YoctoTutor." }
    ];

    return (
        <section id="faq" className="py-10 sm:py-14 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Frequently Asked Questions" subtitle="Common questions about our training and programs." />
                <div className="bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-100">
                    {faqs.map((faq, i) => <FaqItem key={i} question={faq.q} answer={faq.a} />)}
                </div>
            </div>
        </section>
    );
};

const UniversityTestimonials: React.FC = () => {
    const testimonials = [
        {
            name: "Arjun Reddy",
            role: "Embedded Engineer at Qualcomm",
            quote: "The OJT program provided the exact practical exposure I needed. Working on the QCC74x platform gave me a huge advantage in my interviews."
        },
        {
            name: "Priya Sharma",
            role: "Firmware Developer at Bosch",
            quote: "YoctoTutor's RTOS workshop is world-class. The concepts of mutexes and queues were explained so clearly with real hardware demos."
        },
        {
            name: "Karthik N.",
            role: "System Software Engineer at Thales",
            quote: "I was struggling with Embedded Linux build systems. The Yocto training cleared all my doubts and helped me build a custom distro from scratch."
        }
    ];

    return (
        <section className="py-10 sm:py-14 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Success Stories" subtitle="Hear from our students who have transformed their careers." />
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-lg border-t-4 border-[#00acc1] hover:-translate-y-2 transition-transform duration-300">
                            <div className="flex text-[#ff6f00] mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className="fas fa-star text-sm"></i>
                                ))}
                            </div>
                            <p className="text-gray-600 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-[#1a237e] to-[#00acc1] rounded-full flex items-center justify-center text-white font-bold text-xl">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0d47a1]">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const WhatWeDo: React.FC = () => {
    const services = [
        {
            title: "Industrial Training",
            description: "Long-term, intensive On-the-Job Training (OJT) programs designed to bridge the gap between college curriculum and industry requirements.",
            icon: "fas fa-cogs",
            colorClass: "from-blue-500 to-cyan-400",
            items: ["Embedded Systems OJT", "Embedded Linux OJT", "IoT & AIoT Mastery"]
        },
        {
            title: "University Workshops",
            description: "Short-term, high-impact hands-on workshops conducted on college campuses to introduce students to cutting-edge embedded technologies.",
            icon: "fas fa-university",
            colorClass: "from-orange-500 to-amber-400",
            items: ["STM32 & ARM Cortex", "RTOS Real-Time Systems", "Robotics & Drones"]
        },
        {
            title: "Corporate Training",
            description: "Advanced upskilling modules for working professionals, covering niche topics like Embedded Linux, Device Drivers, and RTOS.",
            icon: "fas fa-briefcase",
            colorClass: "from-purple-600 to-indigo-500",
            items: ["Linux Kernel Internals", "Yocto Project", "Secure Boot & OTA"]
        },
        {
            title: "Career Consultancy",
            description: "Dedicated placement support, resume building, and interview preparation to help aspiring engineers land their dream jobs.",
            icon: "fas fa-user-graduate",
            colorClass: "from-emerald-500 to-teal-400",
            items: ["Resume Review", "Technical Mock Interviews", "Company Referrals"]
        }
    ];

    return (
        <section id="what-we-do" className="py-10 sm:py-14 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="What We Do" subtitle="Comprehensive solutions for embedded systems education and career development." />
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden flex flex-col">
                             <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${service.colorClass} opacity-10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110`}></div>
                            
                            <div className={`w-14 h-14 bg-gradient-to-br ${service.colorClass} rounded-xl flex items-center justify-center text-white text-2xl mb-6 shadow-md group-hover:rotate-6 transition-transform`}>
                                <i className={service.icon}></i>
                            </div>
                            
                            <h3 className="text-xl font-bold text-[#1a237e] mb-3">{service.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>
                            
                            {service.items && (
                                <ul className="space-y-2 pt-4 border-t border-gray-100">
                                    {service.items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                                            <i className={`fas fa-check-circle bg-clip-text text-transparent bg-gradient-to-br ${service.colorClass} text-xs`}></i>
                                            <span className="font-medium">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const University: React.FC<NavProps> = (props) => {
    const { 
        onNavigateToIndustrialWorkshopDetails,
        onNavigateToMcuIotWorkshop, 
        onNavigateToQcc74xWorkshop,
        onNavigateToFrdmMcxa344Workshop,
        onNavigateToRtosStm32f4Workshop,
        onNavigateToRtosQcc74xWorkshop,
        onNavigateToRtosFrdmMcxa344Workshop,
        onNavigateToLinuxImx6ullWorkshop,
        onNavigateToLinuxStm32mp2Workshop,
        onNavigateToLinuxQrb5165Workshop,
        onNavigateToLinuxIndustrialWorkshop,
        onNavigateToAbout,
        onNavigateToContact,
        onNavigateToOjtEmbeddedSystems,
        onNavigateToOjtEmbeddedLinux,
        onNavigateToArmCortexMInternship,
        onNavigateToRtosInternship,
        onNavigateToAiotInternship,
        onNavigateToEmbeddedLinuxInternship,
        onNavigateToEmbeddedAiInternship,
        onNavigateToRtosAdvancedWorkshop,
        onNavigateToUniversity,
    } = props;

    // Track Data for Consolidated Blocks
    const baremetalTracks = [
        { name: 'IoT with STM32F4', action: onNavigateToMcuIotWorkshop },
        { name: 'IoT with QCC74x', action: onNavigateToQcc74xWorkshop },
        { name: 'IoT with FRDM-MCXA344', action: onNavigateToFrdmMcxa344Workshop },
    ];

    const rtosTracks = [
        { name: 'RTOS with STM32F4', action: onNavigateToRtosStm32f4Workshop },
        { name: 'RTOS with QCC74x', action: onNavigateToRtosQcc74xWorkshop },
        { name: 'RTOS with FRDM-MCXA344', action: onNavigateToRtosFrdmMcxa344Workshop },
    ];

    const linuxTracks = [
        { name: 'Linux with i.MX 6ULL', action: onNavigateToLinuxImx6ullWorkshop },
        { name: 'Linux with STM32MP2', action: onNavigateToLinuxStm32mp2Workshop },
        { name: 'Linux with QRB5165', action: onNavigateToLinuxQrb5165Workshop },
    ];

    const industrialTracks = [
        { name: 'Advanced STM32F4 Industrial', action: onNavigateToIndustrialWorkshopDetails },
        { name: 'Advanced RTOS Architecture', action: onNavigateToRtosAdvancedWorkshop },
        { name: 'Industrial Linux (Yocto/RT)', action: onNavigateToLinuxIndustrialWorkshop },
    ];

    const internshipTracks = [
        { name: 'ARM Cortex-M Programming', action: onNavigateToArmCortexMInternship },
        { name: 'Real-Time OS (RTOS)', action: onNavigateToRtosInternship },
        { name: 'Embedded Linux & Yocto', action: onNavigateToEmbeddedLinuxInternship },
        { name: 'AIoT (AI + IoT)', action: onNavigateToAiotInternship },
        { name: 'Embedded AI', action: onNavigateToEmbeddedAiInternship },
    ];

    const ojtPrograms = [
        {
            title: 'OJT in Embedded Systems',
            description: 'A 6-month intensive program covering everything from bare-metal drivers to complex RTOS-based IoT products. Become a job-ready embedded systems expert.',
            icon: 'fas fa-microchip',
            tags: ['6 Months', 'Job-Ready', 'Bare-Metal', 'RTOS'],
            action: onNavigateToOjtEmbeddedSystems,
        },
        {
            title: 'OJT in Embedded Linux',
            description: 'Master application processors in this 6-month deep dive. Learn board bring-up, kernel porting, device drivers, and building custom Linux distributions with Yocto.',
            icon: 'fab fa-linux',
            tags: ['6 Months', 'Yocto', 'Kernel', 'Device Drivers'],
            action: onNavigateToOjtEmbeddedLinux,
        },
    ];

    return (
        <div className="bg-white text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="university" />

            {/* Hero Section */}
            <section id="home" className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-12 sm:py-16 lg:py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201440%20320%22%3E%3Cpath%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%20d%3D%22M0%2C96L48%2C112C96%2C128%2C192%2C160%2C288%2C160C384%2C160%2C480%2C128%2C576%2C128C672%2C128%2C768%2C160%2C864%2C165.3C960%2C171%2C1056%2C149%2C1152%2C133.3C1248%2C117%2C1344%2C107%2C1392%2C101.3L1440%2C96L1440%2C320L1392%2C320C1344%2C320%2C1248%2C320%2C1152%2C320C1056%2C320%2C960%2C320%2C864%2C320C768%2C320%2C672%2C320%2C576%2C320C480%2C320%2C384%2C320%2C288%2C320C192%2C320%2C96%2C320%2C48%2C320L0%2C320Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-cover bg-bottom opacity-30"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">Empowering Embedded Engineers</h1>
                    <p className="text-lg sm:text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-10">
                        YoctoTutor provides hands-on, industry-relevant training to help you master cutting-edge embedded systems and IoT technologies.
                    </p>
                    <a 
                        href="#workshops"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('workshops')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-block text-white font-bold text-lg py-3 px-8 sm:py-4 sm:px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all animate-pulse"
                    >
                        Explore Our Programs <i className="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            </section>

            {/* About & Advantage Section - Gray */}
            <section id="about-us" className="py-10 sm:py-14 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Left Column: About Text */}
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a237e] mb-4 relative">
                                About YoctoTutor
                                <span className="absolute -bottom-2 left-0 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                            </h2>
                            <p className="text-gray-600 leading-relaxed mt-8 mb-4">
                                Our mission is to bridge the gap between academic theory and real-world industry demands. We provide high-quality, hands-on training in cutting-edge embedded systems and IoT technologies, empowering the next generation of engineers.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                We believe in learning by doing. Our curriculum, designed and taught by industry veterans, focuses on practical, project-based learning to equip you with the skills top companies are searching for.
                            </p>
                            <button
                                onClick={onNavigateToAbout}
                                className="font-bold text-[#0d47a1] hover:text-[#00acc1] transition-colors text-lg"
                            >
                                Learn More About Our Mission <i className="fas fa-arrow-right ml-1"></i>
                            </button>
                        </div>

                        {/* Right Column: Advantage Cards */}
                        <div className="grid grid-cols-1 gap-6 sm:gap-8">
                             <div className={`p-3 rounded-2xl shadow-lg transition-all duration-300 bg-white border-l-4 border-[#00acc1] hover:shadow-xl hover:translate-x-1`}>
                                <div className="flex items-center gap-3 mb-1">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl text-white shadow-md bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_100%)]`}>
                                        <i className="fas fa-industry"></i>
                                    </div>
                                    <h3 className={`text-lg font-bold text-[#0d47a1]`}>Industry-Focused</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-snug">Curriculum designed by experts to meet current market demands.</p>
                            </div>
                            
                             <div className={`p-3 rounded-2xl shadow-lg transition-all duration-300 bg-amber-50 border-l-4 border-amber-500 scale-105 shadow-amber-200`}>
                                <div className="flex items-center gap-3 mb-1">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl text-white shadow-md bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)]`}>
                                        <i className="fas fa-chalkboard-teacher"></i>
                                    </div>
                                    <h3 className={`text-lg font-bold text-amber-700`}>Expert Mentors</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-snug">Learn directly from professionals with years of R&D experience.</p>
                            </div>

                             <div className={`p-3 rounded-2xl shadow-lg transition-all duration-300 bg-white border-l-4 border-[#00acc1] hover:shadow-xl hover:translate-x-1`}>
                                <div className="flex items-center gap-3 mb-1">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl text-white shadow-md bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_100%)]`}>
                                        <i className="fas fa-hands-helping"></i>
                                    </div>
                                    <h3 className={`text-lg font-bold text-[#0d47a1]`}>Hands-On Labs</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-snug">Practical training with real hardware, sensors, and debuggers.</p>
                            </div>

                             <div className={`p-3 rounded-2xl shadow-lg transition-all duration-300 bg-white border-l-4 border-[#00acc1] hover:shadow-xl hover:translate-x-1`}>
                                <div className="flex items-center gap-3 mb-1">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl text-white shadow-md bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_100%)]`}>
                                        <i className="fas fa-rocket"></i>
                                    </div>
                                    <h3 className={`text-lg font-bold text-[#0d47a1]`}>Career Growth</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-snug">Placement assistance and guidance to help you land your dream job.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do Section - White */}
            <WhatWeDo />

            {/* Academic Partnerships Section - Gray */}
            <section id="partnerships" className="py-10 sm:py-14 bg-gray-50 border-t-2 border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                    <SectionHeader 
                        title="University & Academic Partnerships" 
                        subtitle="Collaborate with YoctoTutor to bring industry-relevant embedded systems training to your campus." 
                    />

                    {/* Collaboration Models */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-[#1a237e] mb-8 text-center">Our Collaboration Models</h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <CollaborationCard icon="fas fa-users" title="Student Workshops" description="Intensive, hands-on workshops (1-5 days) on campus covering topics from IoT basics to advanced Embedded Linux." />
                            <CollaborationCard icon="fas fa-chalkboard-teacher" title="Faculty Development" description="FDPs designed to upskill your faculty in the latest industry trends, tools, and technologies." />
                            <CollaborationCard icon="fas fa-flask" title="Lab Setup & Curriculum" description="Consultancy and support for setting up state-of-the-art embedded systems labs and integrating our curriculum." />
                            <CollaborationCard icon="fas fa-microphone-alt" title="Guest Lectures & Seminars" description="Engaging talks on specialized topics and career opportunities in the embedded systems domain." />
                        </div>
                    </div>
                    
                    {/* Why Partner & CTA - Side by Side */}
                    <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                         {/* Why Partner With Us */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 h-full flex flex-col">
                             <div className="text-center mb-6">
                                <i className="fas fa-handshake text-6xl text-indigo-300"></i>
                            </div>
                             <h2 className="text-2xl font-bold text-[#1a237e] mb-6 text-center">Why Partner with YoctoTutor?</h2>
                             <ul className="space-y-4 flex-grow">
                                <li className="flex items-start gap-3"><i className="fas fa-check-circle text-green-500 mt-1 shrink-0"></i><span><strong>Industry-Standard Curriculum:</strong> Aligned with what top product companies are looking for.</span></li>
                                <li className="flex items-start gap-3"><i className="fas fa-check-circle text-green-500 mt-1 shrink-0"></i><span><strong>Hands-On Approach:</strong> Learning by doing with real hardware, not just simulation.</span></li>
                                <li className="flex items-start gap-3"><i className="fas fa-check-circle text-green-500 mt-1 shrink-0"></i><span><strong>Expert Instructors:</strong> Training delivered by seasoned industry professionals.</span></li>
                                <li className="flex items-start gap-3"><i className="fas fa-check-circle text-green-500 mt-1 shrink-0"></i><span><strong>Enhanced Placements:</strong> Equip students with practical skills for better job opportunities.</span></li>
                            </ul>
                        </div>

                         {/* CTA Section */}
                        <div className="bg-gradient-to-r from-cyan-100 to-blue-200 p-8 rounded-2xl shadow-lg text-center flex flex-col justify-center h-full">
                            <h2 className="text-3xl md:text-4xl font-bold text-[#1a237e] mb-4">
                                Let's Collaborate
                            </h2>
                            <p className="text-gray-700 mb-8 leading-relaxed max-w-md mx-auto">
                                We are passionate about empowering the next generation of engineers. Let's work together to create a skilled, job-ready talent pool. Contact us to discuss a partnership.
                            </p>
                            <button
                                onClick={onNavigateToContact}
                                className="inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all mx-auto"
                            >
                                Contact Us for a Proposal <i className="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Workshops Section - White */}
            <section id="workshops" className="py-10 sm:py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                            Our Workshops & Programs
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                        </h2>
                        <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">We offer specialized training for every skill level, from IoT fundamentals to advanced industrial control.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        
                        {/* IOT using Baremetal */}
                        <WorkshopCategoryCard
                            title="IOT using Baremetal"
                            description="Master microcontroller programming. Control peripherals directly with C for STM32, QCC74x, and NXP."
                            icon="fas fa-microchip"
                            colorClass="from-blue-600 to-cyan-500"
                            tracks={baremetalTracks}
                        />

                        {/* IOT using RTOS */}
                        <WorkshopCategoryCard
                            title="IOT using RTOS"
                            description="Learn multitasking and synchronization for complex IoT apps using FreeRTOS."
                            icon="fas fa-tasks"
                            colorClass="from-indigo-600 to-purple-500"
                            tracks={rtosTracks}
                        />

                        {/* IOT using Embedded Linux */}
                        <WorkshopCategoryCard
                            title="IOT using Embedded Linux"
                            description="Build custom Linux systems, kernel drivers, and high-level apps for application processors."
                            icon="fab fa-linux"
                            colorClass="from-orange-600 to-amber-500"
                            tracks={linuxTracks}
                        />

                        {/* Industrial Training */}
                        <WorkshopCategoryCard
                            title="Industrial Training"
                            description="Deep dives into industrial protocols, real-time systems, and advanced architecture for professionals."
                            icon="fas fa-industry"
                            colorClass="from-emerald-600 to-teal-500"
                            tracks={industrialTracks}
                        />

                    </div>
                </div>
            </section>

            {/* Internship Section - Gray */}
            <section id="internships" className="py-10 sm:py-14 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                            Internship Programs
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                        </h2>
                        <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">Gain real-world experience and launch your career with our 1-month, industry-focused internship tracks. Select a specialization below.</p>
                    </div>
                    
                    {/* Consolidated Internship Block */}
                    <div className="max-w-xl mx-auto">
                        <WorkshopCategoryCard
                            title="Internship Tracks"
                            description="Choose from foundational to advanced tracks designed to build specific, job-ready skills in just one month."
                            icon="fas fa-user-graduate"
                            colorClass="from-pink-600 to-rose-500"
                            tracks={internshipTracks}
                        />
                    </div>
                </div>
            </section>
            
            {/* OJT Section - White */}
            <section id="ojt" className="py-10 sm:py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                            On-the-Job Training (OJT)
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                        </h2>
                        <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">Our 6-month intensive programs are designed to transform you into a job-ready, industry-level embedded engineer.</p>
                    </div>
                    <div className="max-w-5xl mx-auto space-y-8">
                        {ojtPrograms.map((program, i) => <OjtCard key={i} {...program} />)}
                    </div>
                </div>
            </section>

            {/* Job Guarantee Section - Full Width Background */}
            <section id="job-guarantee" className="py-10 sm:py-14 bg-gradient-to-r from-cyan-100 to-blue-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                        <i className="fas fa-user-tie text-4xl sm:text-5xl text-[#0d47a1]"></i>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a237e] mb-4">
                        Looking for a JOB GUARANTEE Program? in Embedded Systems
                    </h2>
                    <p className="text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
                        We offer specialized, intensive programs with a job guarantee for eligible candidates. These programs have a different curriculum and a rigorous selection process. Contact us to learn more about the eligibility criteria and how to apply.
                    </p>
                    <button
                        onClick={onNavigateToContact}
                        className="inline-block text-white font-bold text-lg py-3 px-8 sm:py-4 sm:px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        Contact Us for Details <i className="fas fa-arrow-right ml-2"></i>
                    </button>
                </div>
            </section>
            
             {/* Instructor Section - Gray */}
            <section id="instructor" className="py-10 sm:py-14 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                        Meet Your Instructor
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                    </h2>
                    <p className="text-lg text-gray-600 mt-6 mb-12 max-w-2xl mx-auto">Learn from a seasoned professional with a passion for teaching and a wealth of real-world experience.</p>
                    <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center gap-8 text-left">
                        <div className="w-32 h-32 sm:w-48 sm:h-48 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_100%)] rounded-full flex-shrink-0 flex items-center justify-center text-white text-4xl sm:text-6xl shadow-lg">
                            <i className="fas fa-user-tie"></i>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-[#0d47a1]">Siva V</h3>
                            <p className="text-[#ff6f00] font-semibold text-lg mb-3">Founder & Lead Instructor</p>
                            <p className="text-gray-600 leading-relaxed mb-6">With over a decade of experience in the embedded systems industry, Siva is passionate about sharing his knowledge and empowering the next generation of engineers. His expertise spans across ARM architecture, RTOS, IoT protocols, and system-level design.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section - White */}
            <UniversityTestimonials />

            {/* Clients Section - Custom Background */}
            <TrainingsClients />

            {/* FAQ Section - White */}
            <UniversityFaq />

            {/* Footer */}
            <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8 mt-20">
                <div className="max-w-7xl mx-auto text-center">
                    <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default University;
