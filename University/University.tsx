import React, { useState } from 'react';
import { NavProps } from '../types';
import Navbar from '../Navbar';
import TrainingsClients from './TrainingsClients';
import UnivFooter from './UnivFooter';

// --- Consolidated Category Card Component ---
const WorkshopCategoryCard: React.FC<{
    title: string;
    description: string;
    icon: string;
    colorClass: string;
    tracks: { name: string; action: () => void }[];
}> = ({ title, description, icon, colorClass, tracks }) => (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full group">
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
            <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-sm uppercase tracking-wide">
                <i className="fas fa-layer-group text-slate-400"></i> Select Your Platform
            </h4>
            <div className="space-y-4 flex-grow">
                {tracks.map((track, idx) => (
                    <button
                        key={idx}
                        onClick={track.action}
                        className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/50 hover:shadow-md transition-all duration-200 flex items-center justify-between group/btn"
                    >
                        <span className="font-semibold text-slate-700 group-hover/btn:text-teal-700">{track.name}</span>
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover/btn:bg-teal-500 transition-colors">
                            <i className="fas fa-arrow-right text-slate-400 text-sm group-hover/btn:text-white"></i>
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
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-100 hover:border-orange-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-indigo-700 to-teal-500 rounded-2xl flex items-center justify-center text-4xl md:text-5xl text-white flex-shrink-0 shadow-lg">
            <i className={icon}></i>
        </div>
        <div className="flex-grow text-center md:text-left">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">{title}</h3>
            <p className="text-slate-600 mb-4 text-sm leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
                {tags.map(tag => (
                    <span key={tag} className="bg-indigo-50 text-indigo-700 font-medium px-3 py-1 rounded-full text-xs border border-indigo-100">{tag}</span>
                ))}
            </div>
        </div>
        <button
            onClick={action}
            className="w-full md:w-auto inline-block text-white font-bold text-base py-3 px-8 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 hover:shadow-xl transition-all flex-shrink-0"
        >
            View Program
        </button>
    </div>
);

const SectionHeader: React.FC<{title: string; subtitle: string}> = ({ title, subtitle }) => (
    <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4 relative inline-block">
            {title}
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></span>
        </h2>
        <p className="text-lg text-slate-600 mt-4 max-w-3xl mx-auto leading-relaxed">{subtitle}</p>
    </div>
);

const CollaborationCard: React.FC<{icon: string; title: string; description: string}> = ({ icon, title, description }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg text-center border-b-4 border-teal-500 hover:-translate-y-2 transition-transform duration-300">
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-800 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl text-white shadow-md">
            <i className={icon}></i>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
);

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-slate-200 last:border-0">
            <button
                className="w-full py-6 text-left flex justify-between items-center focus:outline-none group"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={`text-lg font-semibold transition-colors ${isOpen ? 'text-indigo-700' : 'text-slate-700 group-hover:text-indigo-600'}`}>
                    {question}
                </span>
                <span className={`ml-6 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <i className={`fas fa-chevron-down ${isOpen ? 'text-indigo-600' : 'text-slate-400'}`}></i>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pb-6 text-slate-600 leading-relaxed">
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
        <section id="faq" className="py-16 sm:py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Frequently Asked Questions" subtitle="Common questions about our training and programs." />
                <div className="bg-slate-50 rounded-2xl p-8 shadow-sm border border-slate-100">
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
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Success Stories" subtitle="Hear from our students who have transformed their careers." />
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-slate-50 p-8 rounded-2xl shadow-lg border-t-4 border-indigo-500 hover:-translate-y-2 transition-transform duration-300">
                            <div className="flex text-amber-500 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className="fas fa-star text-sm"></i>
                                ))}
                            </div>
                            <p className="text-slate-600 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-700 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                                    <p className="text-sm text-slate-500">{testimonial.role}</p>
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
            colorClass: "from-blue-600 to-cyan-500",
            items: ["Embedded Systems OJT", "Embedded Linux OJT", "IoT & AIoT Mastery"]
        },
        {
            title: "University Workshops",
            description: "Short-term, high-impact hands-on workshops conducted on college campuses to introduce students to cutting-edge embedded technologies.",
            icon: "fas fa-university",
            colorClass: "from-orange-500 to-amber-500",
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
            colorClass: "from-emerald-500 to-teal-500",
            items: ["Resume Review", "Technical Mock Interviews", "Company Referrals"]
        }
    ];

    return (
        <section id="what-we-do" className="py-16 sm:py-20 bg-slate-50 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="What We Do" subtitle="Comprehensive solutions for embedded systems education and career development." />
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="group bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden flex flex-col">
                             <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${service.colorClass} opacity-10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110`}></div>
                            
                            <div className={`w-14 h-14 bg-gradient-to-br ${service.colorClass} rounded-xl flex items-center justify-center text-white text-2xl mb-6 shadow-md group-hover:rotate-6 transition-transform`}>
                                <i className={service.icon}></i>
                            </div>
                            
                            <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>
                            
                            {service.items && (
                                <ul className="space-y-2 pt-4 border-t border-slate-100">
                                    {service.items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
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

const FeatureCard: React.FC<{ icon: string; title: string; description: string; isHighlighted?: boolean }> = ({ icon, title, description, isHighlighted }) => (
    <div className={`p-4 rounded-2xl shadow-lg transition-all duration-300 ${isHighlighted ? 'bg-amber-50 border-l-4 border-amber-500 scale-105 shadow-amber-200' : 'bg-white border-l-4 border-teal-500 hover:shadow-xl hover:translate-x-1'}`}>
        <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl text-white shadow-md ${isHighlighted ? 'bg-gradient-to-br from-orange-500 to-amber-500' : 'bg-gradient-to-br from-indigo-700 to-teal-600'}`}>
                <i className={icon}></i>
            </div>
            <h3 className={`text-lg font-bold ${isHighlighted ? 'text-amber-800' : 'text-slate-800'}`}>{title}</h3>
        </div>
        <p className="text-slate-600 text-sm leading-snug">{description}</p>
    </div>
);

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

    const features = [
        { icon: 'fas fa-chalkboard-teacher', title: 'Training by working Developers', description: 'Benefit from the deep industry experience of our professional instructors.', isHighlighted: true },
        { icon: 'fas fa-industry', title: 'Industry-Focused Curriculum', description: 'Our courses are designed to teach you the skills that top companies are looking for right now.' },
        { icon: 'fas fa-hands-helping', title: 'Hands-On From Day One', description: 'Learn by doing with real hardware, building projects that solidify your understanding.' },
        { icon: 'fas fa-rocket', title: 'Career-Focused', description: 'We don\'t just teach tech; we prepare you for a successful career in embedded systems.' },
    ];
    
    return (
        <div className="bg-white text-slate-800 leading-relaxed font-sans">
            <Navbar {...props} currentPage="university" />

            {/* Hero Section */}
            <section id="home" className="bg-gradient-to-br from-indigo-900 via-blue-900 to-teal-800 text-white py-20 sm:py-24 lg:py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201440%20320%22%3E%3Cpath%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%20d%3D%22M0%2C96L48%2C112C96%2C128%2C192%2C160%2C288%2C160C384%2C160%2C480%2C128%2C576%2C128C672%2C128%2C768%2C160%2C864%2C165.3C960%2C171%2C1056%2C149%2C1152%2C133.3C1248%2C117%2C1344%2C107%2C1392%2C101.3L1440%2C96L1440%2C320L1392%2C320C1344%2C320%2C1248%2C320%2C1152%2C320C1056%2C320%2C960%2C320%2C864%2C320C768%2C320%2C672%2C320%2C576%2C320C480%2C320%2C384%2C320%2C288%2C320C192%2C320%2C96%2C320%2C48%2C320L0%2C320Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-cover bg-bottom opacity-20"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(20,184,166,0.2),_transparent_50%)]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 tracking-tight">Empowering <span className="text-teal-400">Embedded</span> Engineers</h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed">
                        YoctoTutor provides hands-on, industry-relevant training to help you master cutting-edge embedded systems and IoT technologies.
                    </p>
                    <a 
                        href="#workshops"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('workshops')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-block text-white font-bold text-lg py-4 px-10 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                    >
                        Explore Our Programs <i className="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            </section>

            {/* About & Advantage Section - White */}
            <section id="about-us" className="py-16 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Left Column: About Text */}
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6 relative">
                                About YoctoTutor
                                <span className="absolute -bottom-2 left-0 w-24 h-1.5 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"></span>
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                                Our mission is to bridge the gap between academic theory and real-world industry demands. We provide high-quality, hands-on training in cutting-edge embedded systems and IoT technologies, empowering the next generation of engineers.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                                We believe in learning by doing. Our curriculum, designed and taught by industry veterans, focuses on practical, project-based learning to equip you with the skills top companies are searching for.
                            </p>
                            <button
                                onClick={onNavigateToAbout}
                                className="font-bold text-indigo-700 hover:text-teal-600 transition-colors text-lg flex items-center gap-2 group"
                            >
                                Learn More About Our Mission <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                            </button>
                        </div>

                        {/* Right Column: Advantage Cards */}
                        <div className="grid grid-cols-1 gap-6">
                            {features.map((feature, i) => <FeatureCard key={i} {...feature} />)}
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do Section - Slate-50 */}
            <WhatWeDo />

            {/* Academic Partnerships Section - White */}
            <section id="partnerships" className="py-16 sm:py-20 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                    <SectionHeader 
                        title="University & Academic Partnerships" 
                        subtitle="Collaborate with YoctoTutor to bring industry-relevant embedded systems training to your campus." 
                    />

                    {/* Collaboration Models */}
                    <div className="space-y-10">
                        <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Our Collaboration Models</h3>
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
                        <div className="bg-slate-50 p-10 rounded-2xl shadow-md border border-slate-100 h-full flex flex-col">
                             <div className="text-center mb-6">
                                <i className="fas fa-handshake text-6xl text-indigo-300"></i>
                            </div>
                             <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Why Partner with YoctoTutor?</h2>
                             <ul className="space-y-4 flex-grow">
                                <li className="flex items-start gap-3"><i className="fas fa-check-circle text-teal-500 mt-1 shrink-0"></i><span className="text-slate-700"><strong>Industry-Standard Curriculum:</strong> Aligned with what top product companies are looking for.</span></li>
                                <li className="flex items-start gap-3"><i className="fas fa-check-circle text-teal-500 mt-1 shrink-0"></i><span className="text-slate-700"><strong>Hands-On Approach:</strong> Learning by doing with real hardware, not just simulation.</span></li>
                                <li className="flex items-start gap-3"><i className="fas fa-check-circle text-teal-500 mt-1 shrink-0"></i><span className="text-slate-700"><strong>Expert Instructors:</strong> Training delivered by seasoned industry professionals.</span></li>
                                <li className="flex items-start gap-3"><i className="fas fa-check-circle text-teal-500 mt-1 shrink-0"></i><span className="text-slate-700"><strong>Enhanced Placements:</strong> Equip students with practical skills for better job opportunities.</span></li>
                            </ul>
                        </div>

                         {/* CTA Section */}
                        <div className="bg-gradient-to-br from-cyan-100 to-blue-200 p-10 rounded-2xl shadow-md text-center flex flex-col justify-center h-full">
                            <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-6">
                                Let's Collaborate
                            </h2>
                            <p className="text-slate-700 mb-10 leading-relaxed max-w-md mx-auto text-lg">
                                We are passionate about empowering the next generation of engineers. Let's work together to create a skilled, job-ready talent pool. Contact us to discuss a partnership.
                            </p>
                            <button
                                onClick={onNavigateToContact}
                                className="inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all mx-auto"
                            >
                                Contact Us for a Proposal <i className="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Workshops Section - Slate-50 */}
            <section id="workshops" className="py-16 sm:py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader title="Our Workshops & Programs" subtitle="We offer specialized training for every skill level, from IoT fundamentals to advanced industrial control." />
                    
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

                    </div>
                </div>
            </section>

            {/* Industrial Training Section - White */}
            <section id="industrial" className="py-16 sm:py-20 bg-white border-t border-slate-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader 
                        title="Industrial Training Programs" 
                        subtitle="Specialized, advanced courses designed for professionals building mission-critical systems." 
                    />
                    
                    <div className="max-w-xl mx-auto">
                        <WorkshopCategoryCard
                            title="Industrial Tracks"
                            description="Master advanced peripherals, RTOS architecture, and Industrial Linux. Designed for professional upskilling."
                            icon="fas fa-industry"
                            colorClass="from-slate-700 to-slate-900"
                            tracks={industrialTracks}
                        />
                    </div>
                </div>
            </section>

            {/* Internship Section - Slate-50 */}
            <section id="internships" className="py-16 sm:py-20 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader 
                        title="Internship Programs" 
                        subtitle="Gain real-world experience and launch your career with our 1-month, industry-focused internship tracks. Select a specialization below." 
                    />
                    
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
            <section id="ojt" className="py-16 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader 
                        title="On-the-Job Training (OJT)" 
                        subtitle="Our 6-month intensive programs are designed to transform you into a job-ready, industry-level embedded engineer." 
                    />
                    <div className="max-w-5xl mx-auto space-y-8">
                        {ojtPrograms.map((program, i) => <OjtCard key={i} {...program} />)}
                    </div>
                </div>
            </section>

            {/* Job Guarantee Section - Full Width Gradient */}
            <section id="job-guarantee" className="py-16 sm:py-20 bg-gradient-to-r from-cyan-100 to-blue-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                        <i className="fas fa-user-tie text-5xl text-indigo-700"></i>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-indigo-900 mb-6">
                        Looking for a JOB GUARANTEE Program? in Embedded Systems
                    </h2>
                    <p className="text-slate-700 mb-10 leading-relaxed max-w-2xl mx-auto text-lg">
                        We offer specialized, intensive programs with a job guarantee for eligible candidates. These programs have a different curriculum and a rigorous selection process. Contact us to learn more about the eligibility criteria and how to apply.
                    </p>
                    <button
                        onClick={onNavigateToContact}
                        className="inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        Contact Us for Details <i className="fas fa-arrow-right ml-2"></i>
                    </button>
                </div>
            </section>
            
            {/* Testimonials Section - White */}
            <UniversityTestimonials />

            {/* Clients Section - Custom Background */}
            <TrainingsClients />

            {/* FAQ Section - White */}
            <UniversityFaq />

            {/* Footer */}
            <UnivFooter />
        </div>
    );
};

export default University;