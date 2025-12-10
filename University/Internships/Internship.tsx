
import React from 'react';
import { NavProps } from '../../types';
import Navbar from '../../Navbar';

const InternshipCard: React.FC<{
    title: string;
    description: string;
    icon: string;
    tags: string[];
    action: () => void;
    isAdvanced?: boolean;
}> = ({ title, description, icon, tags, action, isAdvanced }) => (
    <div className={`bg-white rounded-2xl shadow-lg flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-8 ${isAdvanced ? 'border-indigo-600' : 'border-cyan-500'}`}>
        <div className="p-8 flex-grow">
            {isAdvanced && <div className="absolute top-4 right-[-5px] bg-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-l-full shadow-md">ADVANCED</div>}
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-800 to-cyan-500 rounded-xl flex items-center justify-center text-4xl text-white mb-6 shadow-lg">
                <i className={icon}></i>
            </div>
            <h3 className="text-xl font-bold text-indigo-900 mb-3">{title}</h3>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2 mb-8">
                {tags.map(tag => (
                    <span key={tag} className="bg-gray-100 text-gray-800 font-medium px-3 py-1 rounded-full text-xs">{tag}</span>
                ))}
            </div>
        </div>
        <div className="bg-gray-50 p-6 mt-auto">
            <button
                onClick={action}
                className="w-full inline-block text-white font-bold text-base py-3 px-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 hover:shadow-xl hover:scale-105 transform transition-all"
            >
                Learn More
            </button>
        </div>
    </div>
);


const Internship: React.FC<NavProps> = (props) => {
    const {
        onNavigateToArmCortexMInternship,
        onNavigateToRtosInternship,
        onNavigateToEmbeddedLinuxInternship,
        onNavigateToAiotInternship,
        onNavigateToEmbeddedAiInternship,
    } = props;
    
    const foundationalInternships = [
        {
            title: 'ARM Cortex-M Programming',
            description: 'Master the fundamentals of microcontroller programming, from bare-metal driver development to system architecture on the industry-standard ARM Cortex-M platform.',
            icon: 'fas fa-microchip',
            tags: ['Bare-Metal', 'Cortex-M', 'Drivers', 'STM32'],
            action: onNavigateToArmCortexMInternship
        },
        {
            title: 'Real-Time Operating Systems (RTOS)',
            description: 'Learn to build complex, responsive, and reliable embedded systems by mastering FreeRTOS, the leading real-time operating system for microcontrollers.',
            icon: 'fas fa-tasks',
            tags: ['FreeRTOS', 'Multithreading', 'Mutex', 'Queues'],
            action: onNavigateToRtosInternship
        },
        {
            title: 'AIoT (AI + IoT)',
            description: 'Explore the exciting intersection of AI and IoT. Learn to deploy and run lightweight machine learning models on microcontrollers for intelligent sensing applications.',
            icon: 'fas fa-robot',
            tags: ['TinyML', 'TensorFlow Lite', 'Sensors', 'AI'],
            action: onNavigateToAiotInternship
        },
    ];

    const advancedInternships = [
        {
            title: 'Embedded Linux & Yocto Project',
            description: 'Dive into the world of application processors. Learn board bring-up, kernel configuration, device drivers, and how to build a custom Linux OS with Yocto.',
            icon: 'fab fa-linux',
            tags: ['Yocto', 'Kernel', 'U-Boot', 'Drivers'],
            action: onNavigateToEmbeddedLinuxInternship,
            isAdvanced: true,
        },
        {
            title: 'Embedded AI',
            description: 'An advanced track on deploying complex AI models on powerful edge devices. Work with ML accelerators, computer vision, and high-performance computing.',
            icon: 'fas fa-brain',
            tags: ['Edge AI', 'NVIDIA Jetson', 'Computer Vision', 'MLOps'],
            action: onNavigateToEmbeddedAiInternship,
            isAdvanced: true,
        }
    ];

    return (
        <div className="bg-gray-100 text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="internship" />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-indigo-900 to-gray-800 text-white py-20 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold">Internship Programs</h1>
                    <p className="text-xl md:text-2xl opacity-90 mt-4 max-w-3xl mx-auto">Gain real-world experience and launch your career with our industry-focused internship tracks.</p>
                </div>
            </section>
            
            {/* Main Content */}
            <main className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-indigo-900 mb-2 relative inline-block">
                            Choose Your Specialization
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full"></span>
                        </h2>
                        <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">We offer several focused internship tracks designed to build expertise in high-demand areas of the embedded systems industry.</p>
                    </div>
                    
                    {/* Foundational Tracks */}
                    <div className="mb-20">
                        <h3 className="text-3xl font-bold text-gray-800 mb-10 pl-4 border-l-4 border-cyan-500">Foundational Tracks</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {foundationalInternships.map((internship) => (
                                <InternshipCard key={internship.title} {...internship} />
                            ))}
                        </div>
                    </div>
                    
                    {/* Advanced Specializations */}
                    <div>
                        <h3 className="text-3xl font-bold text-gray-800 mb-10 pl-4 border-l-4 border-indigo-600">Advanced Specializations</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {advancedInternships.map((internship) => (
                                <InternshipCard key={internship.title} {...internship} />
                            ))}
                             {/* Placeholder for visual balance */}
                            <div className="hidden lg:block"></div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center">
                        <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2 text-[#26c6da]"><i className="fas fa-microchip"></i>YoctoTutor</h3>
                        <p className="opacity-90 leading-relaxed max-w-2xl mx-auto">Empowering engineers with cutting-edge embedded systems and IoT training.</p>
                        <div className="flex gap-4 mt-6 justify-center">
                            <a href="#" aria-label="Facebook" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all hover:bg-[#00acc1] hover:-translate-y-1"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="Twitter" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all hover:bg-[#00acc1] hover:-translate-y-1"><i className="fab fa-twitter"></i></a>
                            <a href="#" aria-label="LinkedIn" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all hover:bg-[#00acc1] hover:-translate-y-1"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div className="pt-8 mt-8 border-t border-white/10 text-center text-sm opacity-80">
                        <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Internship;
