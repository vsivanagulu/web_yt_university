
import React, { useState, FormEvent } from 'react';
import { NavProps } from '../types';
import Navbar from '../Navbar';

const SectionHeader: React.FC<{title: string; subtitle: string; lightText?: boolean}> = ({ title, subtitle, lightText = false }) => (
    <div className="text-center mb-16">
        <h2 className={`text-4xl font-bold ${lightText ? 'text-white' : 'text-[#1a237e]'} mb-4 relative inline-block`}>
            {title}
            <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 ${lightText ? 'bg-[#ff6f00]' : 'bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)]'} rounded-full`}></span>
        </h2>
        <p className={`text-lg ${lightText ? 'text-gray-200' : 'text-gray-600'} mt-4 max-w-3xl mx-auto`}>{subtitle}</p>
    </div>
);

const DomainCard: React.FC<{ title: string; description: string; icon: string; projects: string[] }> = ({ title, description, icon, projects }) => (
    <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-[#00acc1] hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
        <div className="w-16 h-16 bg-[#e0f7fa] rounded-xl flex items-center justify-center text-3xl text-[#00acc1] mb-6">
            <i className={icon}></i>
        </div>
        <h3 className="text-2xl font-bold text-[#0d47a1] mb-3">{title}</h3>
        <p className="text-gray-600 mb-6 text-sm flex-grow">{description}</p>
        <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-[#1a237e] mb-2 text-sm">Trending Titles:</h4>
            <ul className="space-y-2">
                {projects.map((p, i) => (
                    <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                        <i className="fas fa-angle-right text-[#ff6f00] mt-0.5"></i>
                        <span>{p}</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
);

const FeatureCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md border border-gray-100">
        <div className="w-12 h-12 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_100%)] rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">
            <i className={icon}></i>
        </div>
        <div>
            <h3 className="text-lg font-bold text-[#1a237e] mb-1">{title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
    </div>
);

const HorizontalRoadmapStep: React.FC<{ step: { step: number; title: string; desc: string }; isLast: boolean; index: number }> = ({ step, isLast, index }) => {
    return (
        <div className="relative flex flex-col items-center text-center flex-1 p-2 group">
            {/* Connector Line (Desktop) */}
            {!isLast && (
                <div className="hidden md:block absolute top-6 left-1/2 w-full h-1 bg-gray-200 -z-10">
                    <div className="h-full bg-[#00acc1] w-0 group-hover:w-full transition-all duration-700 ease-out origin-left"></div>
                </div>
            )}
            
            {/* Circle */}
            <div 
                className="w-12 h-12 rounded-full bg-white border-4 border-[#00acc1] text-[#00acc1] font-bold text-xl flex items-center justify-center mb-6 shadow-md z-10 group-hover:bg-[#00acc1] group-hover:text-white group-hover:scale-110 transition-all duration-300 animate-pulse"
                style={{ animationDelay: `${index * 500}ms` }}
            >
                {step.step}
            </div>
            
            {/* Content */}
            <h3 className="font-bold text-lg text-[#0d47a1] mb-2 group-hover:text-[#ff6f00] transition-colors">{step.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed px-2">{step.desc}</p>
        </div>
    );
};

const FinalYearProject: React.FC<NavProps> = (props) => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', department: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
        setFormData({ name: '', email: '', phone: '', department: '', message: '' });
    };

    const domains = [
        {
            title: 'IoT & Cloud Computing',
            description: 'Connect the physical world to the digital realm. Build smart systems using ESP32, NodeMCU, Raspberry Pi, and cloud platforms like AWS IoT or Azure.',
            icon: 'fas fa-cloud',
            projects: [
                'Smart Agriculture Monitoring using LoRaWAN',
                'IoT Based Health Monitoring System',
                'Smart Energy Meter with Theft Detection',
                'Home Automation using Google Assistant'
            ]
        },
        {
            title: 'Embedded Systems',
            description: 'Deep dive into core electronics. Work with ARM Cortex, STM32, PIC, and AVR microcontrollers to build robust, standalone systems.',
            icon: 'fas fa-microchip',
            projects: [
                'Advanced Vehicle Tracking System',
                'Biometric Attendance System',
                'Industrial Process Automation using PLC',
                'Solar Power Charge Controller'
            ]
        },
        {
            title: 'Robotics & Drones',
            description: 'Bring machines to life. Design and build autonomous robots, drones, and robotic arms using sensors, actuators, and control algorithms.',
            icon: 'fas fa-robot',
            projects: [
                'Autonomous Fire Fighting Robot',
                'Gesture Controlled Robotic Arm',
                'Obstacle Avoidance Drone',
                'Line Follower Robot with PID Control'
            ]
        },
        {
            title: 'AI & Computer Vision',
            description: 'Implement intelligence at the edge. Use Raspberry Pi or Jetson Nano to run machine learning models for vision and audio processing.',
            icon: 'fas fa-brain',
            projects: [
                'Face Recognition Attendance System',
                'Traffic Sign Recognition for Autonomous Vehicles',
                'Pest Detection in Crops using Image Processing',
                'Smart Surveillance System with Intrusion Detection'
            ]
        }
    ];

    const workflow = [
        { step: 1, title: 'Topic Selection', desc: 'Choose an IEEE standard or innovative custom idea.' },
        { step: 2, title: 'Training', desc: 'Learn the required technology stack from experts.' },
        { step: 3, title: 'Design & Assembly', desc: 'Circuit design, PCB layout, and hardware assembly.' },
        { step: 4, title: 'Coding & Testing', desc: 'Firmware development and rigorous testing.' },
        { step: 5, title: 'Documentation', desc: 'Assistance with Synopsis, PPTs, and Thesis.' },
        { step: 6, title: 'Final Review', desc: 'Mock viva and project demonstration.' }
    ];

    return (
        <div className="bg-gray-50 text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="final-year-project" />

            {/* Hero Section */}
            <section className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=\'60\'%20height=\'60\'%20viewBox=\'0%200%2060%2060\'%20xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg%20fill=\'none\'%20fill-rule=\'evenodd\'%3E%3Cg%20fill=\'%23ffffff\'%20fill-opacity=\'0.05\'%3E%3Cpath%20d=\'M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Final Year Engineering Projects</h1>
                    <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto mb-8">
                        Transform your innovative ideas into working prototypes. We provide complete guidance for BE, B.Tech, and M.Tech students in ECE, EEE, CSE, and Mechatronics.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="#domains" className="bg-[#ff6f00] hover:bg-[#ffa726] text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all transform hover:-translate-y-1">
                            Explore Domains
                        </a>
                        <a href="#contact" className="bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all">
                            Get Project List
                        </a>
                    </div>
                </div>
            </section>

            {/* Roadmap/Workflow - Horizontal Layout */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader title="How It Works" subtitle="A structured journey from idea to successful execution." />
                    
                    {/* Horizontal Container */}
                    <div className="relative mt-16">
                        {/* Continuous Background Line for Desktop */}
                        <div className="hidden md:block absolute top-6 left-0 w-full h-1 bg-gray-100 rounded-full"></div>

                        <div className="grid grid-cols-1 md:grid-cols-6 gap-8 md:gap-4">
                            {workflow.map((step, index) => (
                                <HorizontalRoadmapStep 
                                    key={step.step} 
                                    step={step} 
                                    isLast={index === workflow.length - 1} 
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader title="Why Build With Us?" subtitle="We don't sell projects; we build engineers. Experience the difference of learning by doing." />
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <FeatureCard 
                            icon="fas fa-tools" 
                            title="Real Hardware" 
                            description="No pure simulations. Work with real sensors, motors, and controllers to build tangible prototypes." 
                        />
                        <FeatureCard 
                            icon="fas fa-code" 
                            title="Code from Scratch" 
                            description="Understand every line of code. We teach you the logic, ensuring you can answer any viva question." 
                        />
                        <FeatureCard 
                            icon="fas fa-book-reader" 
                            title="Full Documentation" 
                            description="We assist with synopsis preparation, block diagrams, PPTs, and the final thesis report." 
                        />
                        <FeatureCard 
                            icon="fas fa-chalkboard-teacher" 
                            title="Expert Mentorship" 
                            description="Get guided by industry professionals who have years of R&D experience in embedded systems." 
                        />
                    </div>
                </div>
            </section>

            {/* Domains */}
            <section id="domains" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader title="Project Domains" subtitle="Choose from a wide range of cutting-edge technologies tailored to current industry trends." />
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {domains.map((domain, index) => (
                            <DomainCard key={index} {...domain} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact / Registration */}
            <section id="contact" className="py-20 bg-[linear-gradient(135deg,_#00acc1_0%,_#00838f_100%)]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Start Your Project Today!</h2>
                    <div className="bg-white rounded-2xl p-8 shadow-2xl text-left">
                        <h3 className="text-2xl font-bold text-[#1a237e] mb-6 text-center">Get Free Consultation & Project List</h3>
                        {isSubmitted ? (
                            <div className="bg-green-100 text-green-800 p-4 rounded-lg text-center">
                                <i className="fas fa-check-circle text-2xl mb-2"></i>
                                <p className="font-bold">Request Sent!</p>
                                <p>Our team will contact you shortly with the project details.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                        <input type="text" required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00acc1] outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                        <input type="tel" required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00acc1] outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                        <input type="email" required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00acc1] outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                                        <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00acc1] outline-none" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}>
                                            <option value="">Select Department</option>
                                            <option value="ECE">ECE</option>
                                            <option value="EEE">EEE</option>
                                            <option value="CSE">CSE/IT</option>
                                            <option value="Mechatronics">Mechatronics</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Any Specific Domain or Idea?</label>
                                    <textarea rows={3} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00acc1] outline-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
                                </div>
                                <button type="submit" className="w-full bg-[#ff6f00] hover:bg-[#e65100] text-white font-bold py-4 rounded-lg shadow-md transition-all text-lg">
                                    Submit Request
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
            
            {/* Footer */}
            <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2 text-[#26c6da]"><i className="fas fa-microchip"></i>YoctoTutor</h3>
                    <p className="opacity-90 leading-relaxed max-w-2xl mx-auto">Building the next generation of embedded engineers through hands-on training and projects.</p>
                    <div className="pt-8 mt-8 border-t border-white/10 text-center text-sm opacity-80">
                        <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default FinalYearProject;
