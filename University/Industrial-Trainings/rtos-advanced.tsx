
import React, { useState, useEffect, useCallback, useRef, FormEvent } from 'react';
import { NavProps } from '../../types';
import Navbar from '../../Navbar';

// --- Reusable Components ---

const SectionHeader: React.FC<{title: React.ReactNode; subtitle: string; lightText?: boolean}> = ({ title, subtitle, lightText = false }) => (
    <div className="text-center mb-12">
      <h2 className={`text-4xl font-bold ${lightText ? 'text-white' : 'text-[#1a237e]'} mb-2 relative inline-block`}>
        {title}
        <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 ${lightText ? 'bg-[#ffa726]' : 'bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)]'} rounded-full`}></span>
      </h2>
      <p className={`text-lg ${lightText ? 'text-white/90' : 'text-gray-600'} mt-6`}>{subtitle}</p>
    </div>
);

const FormField: React.FC<{ label: string; name: string; type?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; error?: string; required?: boolean }> = ({ label, name, type = 'text', value, onChange, error, required }) => (
    <div>
        <label htmlFor={name} className="block mb-2 font-medium text-[#333333]">
            {label} {required && <span className="text-[#ff6f00]">*</span>}
        </label>
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className={`w-full p-3 border-2 rounded-lg font-sans transition-all ${error ? 'border-red-500' : 'border-gray-200 focus:border-[#00acc1] focus:ring-2 focus:ring-[#00acc1]/30'}`}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

// --- Page Specific Constants ---

const WORKSHOP_HIGHLIGHTS = [
    { icon: 'fas fa-sitemap', title: 'RTOS Design Patterns', description: 'Learn architectural patterns like Active Object and Monitor for building scalable firmware.' },
    { icon: 'fas fa-sync-alt', title: 'Advanced Synchronization', description: 'Master event groups, stream buffers, and message buffers for complex coordination.' },
    { icon: 'fas fa-memory', title: 'Memory Management', description: 'Deep dive into different heap implementations and strategies to avoid fragmentation.' },
    { icon: 'fas fa-bug', title: 'Advanced Debugging', description: 'Use trace tools and advanced techniques to debug race conditions, deadlocks, and stack overflows.' },
    { icon: 'fas fa-award', title: 'Certification', description: 'Receive a certificate of completion to validate your expert-level RTOS skills.' },
];

const TARGET_AUDIENCE = [
    { icon: 'fas fa-user-graduate', text: 'Experienced embedded engineers with a solid RTOS foundation.' },
    { icon: 'fas fa-laptop-code', text: 'Firmware architects designing complex multi-threaded systems.' },
    { icon: 'fas fa-tools', text: 'Developers struggling with deadlocks, race conditions, or memory issues.' },
    { icon: 'fas fa-rocket', text: 'Engineers looking to qualify for senior or principal firmware roles.' },
];


const SYLLABUS_MODULES = [
    { title: 'Day 1: Advanced Architecture & Synchronization', isHandsOn: true, topics: ['RTOS Design Patterns: Active Object, Monitor, and event-driven architectures.', 'Hands-on: Refactor an application using the Active Object pattern.', 'Advanced Synchronization: Mastering Event Groups for complex state machines.', 'Hands-on: Build a state machine controlled by an Event Group.'] },
    { title: 'Day 2: Data Flow, Memory & Debugging', isHandsOn: true, topics: ['High-throughput Data: Using Stream & Message Buffers.', 'Hands-on: Create a high-speed data logger with Stream Buffers.', 'Memory Management: Deep dive into heap implementations and fragmentation.', 'Advanced Debugging: Using trace tools to find race conditions and deadlocks.', 'Hands-on: Debug a pre-built application with a subtle multi-threading bug.'] },
];

const WORKSHOP_PROJECTS = [
    { icon: 'fas fa-robot', title: 'Active Object-based Controller', description: 'Implement a motor controller or sensor hub using the Active Object design pattern for a clean and scalable architecture.' },
    { icon: 'fas fa-satellite-dish', title: 'High-Speed Data Logger', description: 'Use Stream Buffers to create a high-throughput system that logs data from a fast ADC to a memory card without data loss.' },
    { icon: 'fas fa-traffic-light', title: 'Complex State Machine', description: 'Develop a system (e.g., a traffic light controller) that uses Event Groups to manage multiple complex states and transitions.' },
];

const WORKSHOP_BENEFITS = [
    { icon: 'fas fa-sitemap', text: 'Architect robust, scalable, and maintainable firmware' },
    { icon: 'fas fa-bug', text: 'Debug and solve the most difficult multi-threading issues' },
    { icon: 'fas fa-lightbulb', text: 'Choose the right tool for any synchronization problem' },
    { icon: 'fas fa-certificate', text: 'Validate your expertise with an advanced certification' },
    { icon: 'fas fa-user-graduate', text: 'Think like a senior firmware architect' },
    { icon: 'fas fa-rocket', text: 'Accelerate your career into senior and leadership roles' },
];

const PRICING_TIERS = [
    { title: 'Standard', description: 'Standard Registration', originalPrice: 14999, discountedPrice: 3999, savingsPercentage: 73, features: ['Full 2-day workshop', 'All course materials and code', 'Certificate of completion', 'Lifetime access to recordings', 'Email support for 3 months'], isPopular: true, badge: 'Most Popular' },
];

const TESTIMONIALS = [
    { name: 'Priya Singh', role: 'Senior Firmware Engineer', quote: "I thought I knew FreeRTOS, but this course took my understanding to a whole new level. The design patterns module has completely changed how I architect my projects. Invaluable." },
    { name: 'David Chen', role: 'Robotics Engineer', quote: "The session on debugging race conditions using trace tools was worth the price of admission alone. I was able to solve a bug that had been plaguing my project for weeks." },
];

const FAQ_ITEMS = [
    { q: "Is this course for RTOS beginners?", a: "No, this is an advanced course. You must be very comfortable with basic RTOS concepts like tasks, queues, mutexes, and semaphores. Our 'FreeRTOS IoT' workshops are the recommended prerequisite." },
    { q: "What are RTOS design patterns?", a: "They are proven, reusable solutions to common problems that occur when designing multi-threaded software. Learning them helps you write cleaner, more robust, and more maintainable firmware." },
    { q: "What trace tool will be used?", a: "We will introduce concepts using open-source tools and demonstrate with industry-standard tools like Percepio Tracealyzer to give you a complete picture of professional debugging workflows." },
];

const PREREQUISITES = [
    { icon: 'fas fa-tasks', text: 'Strong hands-on experience with an RTOS (preferably FreeRTOS).' },
    { icon: 'fas fa-code', text: 'Expert proficiency in C programming and data structures.' },
    { icon: 'fas fa-microchip', text: 'Experience with bare-metal microcontroller programming.' },
    { icon: 'fas fa-brain', text: 'A desire to master the art of writing complex, real-time firmware.' },
];

// --- MAIN COMPONENT ---

const RtosAdvancedWorkshop: React.FC<NavProps> = (props) => {
    // State and handlers would be included here
    const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>) => { e.preventDefault(); /* ... scroll logic ... */ };

    return (
        <div className="bg-[#f5f5f5] text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="rtos-advanced-workshop" />
            <main>
                {/* Hero Section */}
                <section id="home" className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-20 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                        <h1 className="text-4xl md:text-5xl font-bold">Advanced RTOS Training</h1>
                        <p className="text-xl md:text-2xl opacity-90 mt-4 max-w-3xl mx-auto">Master RTOS Design Patterns, Advanced Synchronization, and Debugging for Professional Embedded Systems.</p>
                        <a href="#contact" onClick={handleScrollClick} className="mt-8 inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                            Register Now <i className="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                </section>
                
                {/* About Section */}
                <section id="about" className="py-20 bg-white">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader title="About the Workshop" subtitle="Go beyond the basics and learn to architect complex, production-grade real-time systems like a senior engineer." />
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                             <p className="text-gray-600 leading-relaxed mb-4">You know how to create tasks and use mutexes, but are you building scalable, maintainable, and truly robust systems? This 2-day deep-dive workshop is for experienced engineers who want to bridge the gap between knowing RTOS basics and mastering real-time system architecture.</p>
                             <p className="text-gray-600 leading-relaxed">We focus on the concepts that define senior-level firmware development: architectural design patterns, advanced synchronization primitives for complex scenarios, and powerful debugging techniques to find and fix the most elusive multi-threading bugs.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {WORKSHOP_HIGHLIGHTS.map(h => (
                                <div key={h.title} className="bg-[#f5f5f5] p-6 rounded-xl border-l-4 border-[#00acc1]">
                                    <i className={`${h.icon} text-3xl text-[#00acc1] mb-2`}></i>
                                    <h4 className="font-bold text-[#0d47a1] mb-1">{h.title}</h4>
                                    <p className="text-sm text-gray-600">{h.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                  </div>
                </section>

                {/* Syllabus */}
                <section id="syllabus" className="py-20 bg-gray-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="2-Day Advanced Syllabus" subtitle="A deep dive into the topics that separate junior and senior RTOS developers." />
                        {SYLLABUS_MODULES.map((module, index) => (
                             <div key={index} className="relative mb-8 pl-12">
                                <div className="absolute left-0 top-0 w-8 h-8 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_100%)] rounded-full flex items-center justify-center text-white font-bold">{index+1}</div>
                                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
                                <div className="bg-white p-6 rounded-xl shadow-md">
                                    <h3 className="text-lg font-bold text-[#0d47a1]">{module.title}</h3>
                                    {module.isHandsOn && <div className="mt-2 mb-3 inline-block bg-cyan-100 text-cyan-800 text-xs font-semibold px-3 py-1 rounded-full">Hands-on Session</div>}
                                    <ul className="space-y-2 list-disc list-inside text-gray-600">
                                        {module.topics.map((topic, i) => <li key={i}>{topic}</li>)}
                                    </ul>
                                </div>
                             </div>
                        ))}
                    </div>
                </section>
                
                {/* Projects Section */}
                <section id="projects" className="py-20 bg-white">
                   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <SectionHeader title="Workshop Projects" subtitle="Apply advanced patterns and techniques to solve complex real-time problems." />
                     <div className="grid md:grid-cols-3 gap-8">
                        {WORKSHOP_PROJECTS.map(p => (
                            <div key={p.title} className="bg-gray-50 p-8 rounded-xl border-b-4 border-[#00acc1] hover:shadow-xl transition-shadow">
                                <div className="w-20 h-20 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-full flex items-center justify-center text-4xl text-white mx-auto mb-4"><i className={p.icon}></i></div>
                                <h3 className="text-xl font-bold text-[#0d47a1] mb-2">{p.title}</h3>
                                <p className="text-gray-600">{p.description}</p>
                            </div>
                        ))}
                     </div>
                   </div>
                </section>

                 <section id="prerequisites" className="py-20 bg-gray-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Prerequisites" subtitle="This is an advanced course. Please ensure you meet the following requirements." />
                        <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-red-500">
                             <ul className="space-y-4">
                                {PREREQUISITES.map((prereq) => (
                                     <li key={prereq.text} className="flex items-start gap-3">
                                        <i className={`${prereq.icon} text-2xl text-red-500 mt-1`}></i>
                                        <span className="font-medium text-gray-800">{prereq.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>
                
            </main>
            {/* Footer */}
            <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default RtosAdvancedWorkshop;
