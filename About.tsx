import React from 'react';
import { NavProps } from './types';
import Navbar from './Navbar';

const About: React.FC<NavProps> = (props) => {
    return (
        <div className="bg-white text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="about" />

            {/* Hero Section */}
            <section className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-20 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201440%20320%22%3E%3Cpath%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%20d%3D%22M0%2C96L48%2C112C96%2C128%2C192%2C160%2C288%2C160C384%2C160%2C480%2C128%2C576%2C128C672%2C128%2C768%2C160%2C864%2C165.3C960%2C171%2C1056%2C149%2C1152%2C133.3C1248%2C117%2C1344%2C107%2C1392%2C101.3L1440%2C96L1440%2C320L1392%2C320C1344%2C320%2C1248%2C320%2C1152%2C320C1056%2C320%2C960%2C320%2C864%2C320C768%2C320%2C672%2C320%2C576%2C320C480%2C320%2C384%2C320%2C288%2C320C192%2C320%2C96%2C320%2C48%2C320L0%2C320Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-cover bg-bottom opacity-30"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold">About YoctoTutor</h1>
                    <p className="text-xl md:text-2xl opacity-90 mt-4 max-w-3xl mx-auto">Empowering the next generation of embedded engineers through practical, hands-on learning.</p>
                </div>
            </section>
            
            {/* Main Content */}
            <main className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                    <div className="text-center">
                        <h2 className="text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                            Our Mission
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mt-6">To bridge the gap between academic knowledge and industry demands by providing high-quality, hands-on training in cutting-edge embedded systems and IoT technologies. We believe in learning by doing, equipping engineers with the practical skills they need to innovate and succeed in their careers.</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-8 rounded-2xl">
                         <h2 className="text-3xl font-bold text-[#1a237e] mb-8 text-center">Why Choose YoctoTutor?</h2>
                         <div className="grid md:grid-cols-2 gap-8">
                            <div className="flex items-start gap-4">
                                <i className="fas fa-industry text-3xl text-[#00acc1] mt-1"></i>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0d47a1]">Industry-Relevant Curriculum</h3>
                                    <p className="text-gray-600">Our courses are designed in collaboration with industry experts to ensure you learn the most in-demand skills.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <i className="fas fa-hands-helping text-3xl text-[#00acc1] mt-1"></i>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0d47a1]">Hands-On Approach</h3>
                                    <p className="text-gray-600">We emphasize project-based learning, so you build real-world applications and gain practical experience.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <i className="fas fa-chalkboard-teacher text-3xl text-[#00acc1] mt-1"></i>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0d47a1]">Expert Instructors</h3>
                                    <p className="text-gray-600">Learn from professionals with years of experience in the embedded systems industry.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <i className="fas fa-users text-3xl text-[#00acc1] mt-1"></i>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0d47a1]">Small Batch Sizes</h3>
                                    <p className="text-gray-600">We ensure personalized attention and effective mentorship in a small group setting.</p>
                                </div>
                            </div>
                         </div>
                    </div>

                    <div className="text-center">
                        <h2 className="text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                            Meet Our Founder
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                        </h2>
                        <div className="mt-8 flex flex-col sm:flex-row items-center gap-8 bg-white p-8 rounded-2xl shadow-lg">
                             <div className="w-40 h-40 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_100%)] rounded-full flex-shrink-0 flex items-center justify-center text-white text-5xl">
                                <i className="fas fa-user-tie"></i>
                            </div>
                            <div className="text-left">
                                <h3 className="text-2xl font-bold text-[#0d47a1]">Siva V</h3>
                                <p className="text-[#ff6f00] font-medium mb-2">Founder & Lead Instructor</p>
                                <p className="text-gray-600 leading-relaxed">With over a decade of experience in the embedded systems industry, Siva is passionate about sharing his knowledge and empowering the next generation of engineers. His expertise spans across ARM architecture, RTOS, IoT protocols, and system-level design. He founded YoctoTutor to create a platform for practical, industry-focused embedded education.</p>
                            </div>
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

export default About;