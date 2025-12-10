




import React, { useState, FormEvent } from 'react';
import { NavProps } from '../../types';
import Navbar from '../../Navbar';

const SectionHeader: React.FC<{title: string; subtitle: string}> = ({ title, subtitle }) => (
    <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-blue-400 mb-4 relative inline-block">
            {title}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-blue-500 rounded-full"></span>
        </h2>
        <p className="text-lg text-slate-400 mt-8 max-w-3xl mx-auto">{subtitle}</p>
    </div>
);

const TimelineItem: React.FC<{ day: number; title: string; topics: string[]; }> = ({ day, title, topics }) => (
    <div className="relative mb-10 pl-12 md:pl-14">
        <div className="absolute left-0 top-0 w-10 h-10 bg-slate-700 border-2 border-blue-500 rounded-full flex items-center justify-center text-blue-400 font-bold shadow-md z-10">{day}</div>
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-600"></div>
        <div className="bg-slate-900 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-blue-500/20 transition-shadow">
            <h3 className="text-xl font-bold text-blue-400 mb-3">{title}</h3>
            <ul className="space-y-2">
                {topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-3">
                        <i className="fas fa-terminal text-blue-500 mt-1"></i>
                        <span>{topic}</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
);

const AdvancedLinuxTraining: React.FC<NavProps> = (props) => {
    const skills = [
        { icon: 'fas fa-memory', skill: 'Memory Management' },
        { icon: 'fas fa-tasks', skill: 'Process Scheduling' },
        { icon: 'fas fa-phone-alt', skill: 'System Call Interface' },
        { icon: 'fas fa-bug', skill: 'Kernel Debugging (ftrace, kprobes)' },
        { icon: 'fas fa-sync-alt', skill: 'Concurrency & Locking' },
        { icon: 'fas fa-bolt', skill: 'Interrupt Handling' },
    ];

    const projects = [
        { icon: 'fas fa-eye', title: 'Page Table Walker', description: 'Write a kernel module to inspect the page tables of a running process, understanding virtual to physical memory translation.' },
        { icon: 'fas fa-plus-circle', title: 'Custom System Call', description: 'Implement a new system call in the Linux kernel and write a user-space application to test it.' },
        { icon: 'fas fa-tachometer-alt', title: 'Performance Tracing', description: 'Use ftrace and tracepoints to identify a performance bottleneck in a kernel subsystem or device driver.' },
    ];

    return (
        <div className="bg-slate-900 text-slate-300 font-sans">
            <Navbar {...props} currentPage="advanced-linux-training" />

            {/* Hero Section */}
            <section className="bg-slate-900 text-white py-24 relative overflow-hidden border-b-2 border-blue-800">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(29,78,216,0.15),_transparent_40%)]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Advanced Linux: Kernel Internals & Debugging</h1>
                    <p className="text-xl md:text-2xl text-slate-300 mt-4 max-w-3xl mx-auto">Unravel the complexities of the Linux kernel. Master the skills to debug, trace, and optimize any Linux-based system.</p>
                     <div className="flex justify-center flex-wrap gap-4 mt-8">
                        <span className="bg-blue-500/10 border border-blue-800 text-blue-300 px-4 py-2 rounded-full">Kernel Internals</span>
                        <span className="bg-blue-500/10 border border-blue-800 text-blue-300 px-4 py-2 rounded-full">ftrace & kprobes</span>
                        <span className="bg-blue-500/10 border border-blue-800 text-blue-300 px-4 py-2 rounded-full">Performance Tuning</span>
                    </div>
                </div>
            </section>
            
            <main className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

                    {/* Program Overview */}
                    <section>
                         <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="bg-slate-800 p-8 rounded-2xl shadow-lg">
                                 <h3 className="text-3xl font-bold text-blue-400 mb-6 text-center">Core Skills Mastered</h3>
                                 <div className="grid grid-cols-2 gap-4">
                                     {skills.map(s => (
                                        <div key={s.skill} className="bg-slate-900 p-4 rounded-lg flex items-center gap-3 border border-slate-700">
                                            <i className={`${s.icon} text-blue-400`}></i>
                                            <span className="font-medium text-slate-300">{s.skill}</span>
                                        </div>
                                     ))}
                                 </div>
                            </div>
                             <div>
                                <h2 className="text-3xl font-bold text-blue-400 mb-4">Why Go Deeper?</h2>
                                <p className="text-slate-400 leading-relaxed mb-4">In the world of embedded systems, the most challenging problems—performance bottlenecks, elusive bugs, and hardware integration issues—often originate deep within the operating system. This advanced training is designed for experienced engineers who need to move beyond user-space application development and master the core of the OS itself.</p>
                                <p className="text-slate-400 leading-relaxed">By understanding the kernel's internal workings, you gain the ability to solve the "unsolvable" problems, optimize system performance at a fundamental level, and write highly efficient and robust device drivers. This is the skill set that defines a senior or principal-level embedded Linux engineer.</p>
                            </div>
                         </div>
                    </section>
                    
                    {/* Syllabus */}
                    <section>
                        <SectionHeader title="5-Day Immersive Syllabus" subtitle="A week-long journey into the core of the Linux kernel, packed with hands-on labs." />
                        <div className="max-w-3xl mx-auto">
                            <TimelineItem day={1} title="Kernel Architecture & Memory Management" topics={['Virtual Memory and Page Tables', 'The SLUB Allocator', 'The Buddy System', 'Hands-on: Inspecting memory layouts with /proc']} />
                            <TimelineItem day={2} title="Process Scheduling & System Calls" topics={['The Completely Fair Scheduler (CFS)', 'Scheduler Classes & Policies', 'The System Call Interface', 'Hands-on: Adding a custom system call']} />
                            <TimelineItem day={3} title="Kernel Tracing & Debugging" topics={['Dynamic Tracing with ftrace and tracepoints', 'Dynamic Probing with kprobes and kretprobes', 'Analyzing kernel crash dumps', 'Hands-on: Using ftrace to debug a driver']} />
                            <TimelineItem day={4} title="Concurrency & Interrupts" topics={['Kernel Locking Primitives (Spinlocks, Mutexes, Semaphores)', 'Interrupt Handling and Bottom Halves (Tasklets, Workqueues)', 'Preventing and debugging deadlocks', 'Hands-on: Write a driver with proper locking']} />
                            <TimelineItem day={5} title="Advanced Driver & System Topics" topics={['Direct Memory Access (DMA) APIs', 'Power Management Framework', 'Integrating subsystems with the Device Tree', 'Hands-on: Debugging a complex, multi-component system']} />
                        </div>
                    </section>
                    
                    {/* Potential Projects */}
                    <section>
                        <SectionHeader title="Hands-On Kernel Projects" subtitle="Apply your knowledge to projects that explore the kernel's core functionality." />
                         <div className="grid md:grid-cols-3 gap-8">
                            {projects.map(p => (
                                <div key={p.title} className="bg-slate-800 p-8 rounded-2xl shadow-lg border-t-4 border-blue-500 hover:shadow-blue-500/20 transition-shadow">
                                     <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-3xl text-blue-400 mx-auto mb-4"><i className={p.icon}></i></div>
                                    <h3 className="text-xl font-bold text-center text-blue-400 mb-2">{p.title}</h3>
                                    <p className="text-slate-400 text-center">{p.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 border-t-2 border-blue-800 text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8 mt-20">
                <div className="max-w-7xl mx-auto text-center">
                    <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default AdvancedLinuxTraining;
