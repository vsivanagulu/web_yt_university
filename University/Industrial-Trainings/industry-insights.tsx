
import React from 'react';
import { NavProps } from '../../types';
import Navbar from '../../Navbar';

const ActionButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string }> = ({ onClick, children, className }) => (
    <button
        onClick={onClick}
        className={`inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all ${className}`}
    >
        {children}
    </button>
);

const IndustryInsights: React.FC<NavProps> = (props) => {
    // FIX: Replaced non-existent onNavigateToIoTWorkshop with onNavigateToMcuIotWorkshop
    const { onNavigateToMcuIotWorkshop } = props;

    const industries = [
        { icon: 'fas fa-car', name: 'Automotive', description: 'Used in ECUs, infotainment systems, and dashboard controls.' },
        { icon: 'fas fa-industry', name: 'Industrial Automation', description: 'Powers PLCs, motor control systems, and robotic arms.' },
        { icon: 'fas fa-heartbeat', name: 'Medical Devices', description: 'Essential for patient monitoring systems and portable medical equipment.' },
        { icon: 'fas fa-plug', name: 'Consumer Electronics', description: 'Found in smart home devices, wearables, and home appliances.' },
        { icon: 'fas fa-wifi', name: 'IoT & Smart Cities', description: 'Core of sensor nodes, gateways, and smart city infrastructure.' },
        { icon: 'fas fa-robot', name: 'Robotics & Drones', description: 'Manages flight controllers, sensor fusion, and navigation.' },
    ];

    const careerPaths = [
        { icon: 'fas fa-laptop-code', title: 'Embedded Software Engineer' },
        { icon: 'fas fa-code', title: 'Firmware Developer' },
        { icon: 'fas fa-wifi', title: 'IoT Engineer' },
        { icon: 'fas fa-cogs', title: 'Automation Engineer' },
        { icon: 'fas fa-microchip', title: 'Hardware Design Engineer' },
        { icon: 'fas fa-tools', title: 'System Validation Engineer' },
    ];

    return (
        <div className="bg-white text-[#333333] leading-relaxed">
            {/* FIX: Changed `currentPage` from "industry" to "industrial-workshop" to match a valid Page type. */}
            <Navbar {...props} currentPage="industrial-workshop" />

            {/* Hero Section */}
            <section className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-20 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201440%20320%22%3E%3Cpath%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%20d%3D%22M0%2C96L48%2C112C96%2C128%2C192%2C160%2C288%2C160C384%2C160%2C480%2C128%2C576%2C128C672%2C128%2C768%2C160%2C864%2C165.3C960%2C171%2C1056%2C149%2C1152%2C133.3C1248%2C117%2C1344%2C107%2C1392%2C101.3L1440%2C96L1440%2C320L1392%2C320C1344%2C320%2C1248%2C320%2C1152%2C320C1056%2C320%2C960%2C320%2C864%2C320C768%2C320%2C672%2C320%2C576%2C320C480%2C320%2C384%2C320%2C288%2C320C192%2C320%2C96%2C320%2C48%2C320L0%2C320Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-cover bg-bottom opacity-30"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold">STM32F4: The Industry Standard</h1>
                    <p className="text-xl md:text-2xl opacity-90 mt-4 max-w-3xl mx-auto">Discover why STM32F4 skills are critical for a successful career in the modern tech landscape.</p>
                </div>
            </section>
            
            <main className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

                    {/* Industries Section */}
                    <section>
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                                Powering Diverse Industries
                                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed mt-6 max-w-3xl mx-auto">The STM32F4 family is a cornerstone of modern embedded systems, trusted by leading companies worldwide for its performance, scalability, and rich peripheral set.</p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {industries.map(industry => (
                                <div key={industry.name} className="bg-[#f5f5f5] p-8 rounded-2xl text-center border-b-4 border-transparent hover:border-[#00acc1] hover:-translate-y-2 transition-all shadow-sm hover:shadow-lg">
                                    <div className="w-20 h-20 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-full flex items-center justify-center mx-auto mb-4 text-4xl text-white">
                                        <i className={industry.icon}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-[#0d47a1] mb-2">{industry.name}</h3>
                                    <p className="text-gray-600">{industry.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Career Paths Section */}
                    <section>
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                                Your Career Pathway
                                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed mt-6 max-w-3xl mx-auto">Mastering STM32F4 opens doors to a variety of high-demand roles in the technology sector.</p>
                        </div>
                        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6">
                            {careerPaths.map(career => (
                                <div key={career.title} className="bg-white p-6 rounded-xl flex items-center gap-4 shadow-md transition-transform hover:scale-105">
                                    <i className={`${career.icon} text-3xl text-[#ff6f00]`}></i>
                                    <h3 className="font-semibold text-[#0d47a1]">{career.title}</h3>
                                </div>
                            ))}
                        </div>
                    </section>

                     {/* CTA Section */}
                    <section className="bg-[linear-gradient(135deg,_#f5f5f5_0%,_#e0e0e0_100%)] rounded-2xl p-12">
                        <div className="text-center">
                            <h2 className="text-4xl font-bold text-[#1a237e] mb-4">
                                Ready to Build Your Future?
                            </h2>
                             <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-10">
                                Our "Embedded IoT using STM32F4" workshop is your first step towards a rewarding career. Gain the hands-on, practical skills that industries are looking for right now.
                            </p>
                            {/* FIX: Replaced non-existent onNavigateToIoTWorkshop with onNavigateToMcuIotWorkshop */}
                            <ActionButton onClick={onNavigateToMcuIotWorkshop}>
                                View Workshop Details <i className="fas fa-arrow-right ml-2"></i>
                            </ActionButton>
                        </div>
                    </section>

                </div>
            </main>

            {/* Footer */}
            <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center">
                        <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2 text-[#26c6da]"><i className="fas fa-microchip"></i>YoctoTutor</h3>
                        <p className="opacity-90 leading-relaxed max-w-2xl mx-auto">Empowering engineers with cutting-edge embedded systems and IoT training. Building the next generation of embedded systems professionals.</p>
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

export default IndustryInsights;
