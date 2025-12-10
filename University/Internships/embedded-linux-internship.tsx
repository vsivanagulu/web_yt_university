
import React, { useState, FormEvent } from 'react';
import { NavProps } from '../../types';
import Navbar from '../../Navbar';

const SectionHeader: React.FC<{title: string; subtitle: string}> = ({ title, subtitle }) => (
    <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
            {title}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
        </h2>
        <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">{subtitle}</p>
    </div>
);

const SkillPill: React.FC<{icon: string, skill: string}> = ({icon, skill}) => (
    <div className="bg-white p-4 rounded-lg flex items-center gap-3 shadow-sm">
        <i className={`${icon} text-[#00acc1]`}></i>
        <span className="font-medium text-gray-700">{skill}</span>
    </div>
);

const FormField: React.FC<{ label: string; name: string; type?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; error?: string; required?: boolean, isTextArea?: boolean }> = ({ label, name, type = 'text', value, onChange, error, required, isTextArea }) => (
    <div>
        <label htmlFor={name} className="block mb-2 font-medium text-[#333333]">
            {label} {required && <span className="text-[#ff6f00]">*</span>}
        </label>
        {isTextArea ? (
            <textarea
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                rows={4}
                className={`w-full p-3 border-2 rounded-lg font-sans transition-all ${error ? 'border-red-500' : 'border-gray-300 focus:border-[#00acc1] focus:ring-2 focus:ring-[#00acc1]/30'}`}
                placeholder={`Your ${label.toLowerCase()}`}
            />
        ) : (
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                className={`w-full p-3 border-2 rounded-lg font-sans transition-all ${error ? 'border-red-500' : 'border-gray-300 focus:border-[#00acc1] focus:ring-2 focus:ring-[#00acc1]/30'}`}
                placeholder={`Enter your ${label.toLowerCase()}`}
            />
        )}
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

const EmbeddedLinuxInternship: React.FC<NavProps> = (props) => {
    
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [errors, setErrors] = useState({ name: '', email: '', phone: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = () => {
        let tempErrors = { name: '', email: '', phone: '', message: '' };
        let isValid = true;
        
        if (!formData.name) { isValid = false; tempErrors.name = 'Please enter your name'; }
        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) { isValid = false; tempErrors.email = 'Please enter a valid email'; }
        if (!formData.phone || !/^[0-9]{10,}$/.test(formData.phone.replace(/[\s-]/g, ''))) { isValid = false; tempErrors.phone = 'Please enter a valid 10-digit phone number'; }
        if (!formData.message) { isValid = false; tempErrors.message = 'Please tell us why you are interested'; }

        setErrors(tempErrors);
        return isValid;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log('Form submitted:', formData);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setIsSubmitted(false), 5000);
        }
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const skills = [
        { icon: "fab fa-linux", skill: "Linux System Architecture" },
        { icon: "fas fa-cogs", skill: "U-Boot & Kernel Porting" },
        { icon: "fas fa-box-open", skill: "Yocto Project Builds" },
        { icon: "fas fa-sitemap", skill: "Device Tree Authoring" },
        { icon: "fas fa-code-branch", skill: "Kernel Device Drivers" },
        { icon: "fas fa-bug", skill: "System-Level Debugging" },
    ];
    
    const projects = [
        { title: "Custom Board Bring-Up", description: "Take a new MPU-based board and bring it up from scratch: porting U-Boot, configuring the kernel, and writing a device tree." },
        { title: "Custom Linux Distribution", description: "Use the Yocto Project to build a minimal, custom Linux image for an embedded product, complete with custom applications and configurations." },
        { title: "Platform Device Driver", description: "Write a complete kernel driver for a custom peripheral on your board, interfacing it with user-space through the sysfs filesystem." },
    ];

    const audience = [
        "Engineers looking to transition from microcontrollers (MCUs) to microprocessors (MPUs).",
        "Computer science students with a strong Linux background who want to work with hardware.",
        "Aspiring system-level software engineers for IoT gateways, automotive, and networking products."
    ];

    const prerequisites = [
        "Expert proficiency in the C programming language.",
        "Strong experience with the Linux command line and shell scripting.",
        "A solid understanding of operating system concepts."
    ];

    return (
        <div className="bg-gray-50 text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="internship" />

            {/* Hero Section */}
            <section className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold">Internship in Embedded Linux & Yocto Project</h1>
                    <p className="text-xl md:text-2xl opacity-90 mt-4 max-w-3xl mx-auto">Build and customize an entire Linux operating system for embedded hardware. The ultimate skill for a senior embedded engineer.</p>
                     <div className="flex justify-center flex-wrap gap-4 mt-8">
                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full text-lg">
                            <i className="fas fa-calendar-alt text-[#ffa726]"></i>
                            <span>Duration: 1 Month</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full text-lg">
                            <i className="fas fa-rupee-sign text-[#ffa726]"></i>
                            <span>Fee: ₹10,000</span>
                        </div>
                    </div>
                </div>
            </section>
            
            <main className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

                    {/* Program Overview */}
                    <section>
                         <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-bold text-[#1a237e] mb-4">Program Overview</h2>
                                <p className="text-gray-600 leading-relaxed mb-4">This advanced internship tackles the most challenging and rewarding area of embedded systems: building custom Linux distributions for application processors. You will learn the complete, professional workflow used in top companies to create tailored Linux systems for products like IoT gateways, routers, and automotive infotainment systems.</p>
                                <p className="text-gray-600 leading-relaxed">Starting with a custom board, you'll learn to port the bootloader (U-Boot), configure and compile the Linux kernel, write device trees to describe your hardware, and finally, use the Yocto Project to build a reproducible Linux image from source.</p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl shadow-lg">
                                 <h3 className="text-2xl font-bold text-[#0d47a1] mb-6 text-center">What You'll Learn</h3>
                                 <div className="grid grid-cols-2 gap-4">
                                     {skills.map(s => <SkillPill key={s.skill} {...s} />)}
                                 </div>
                            </div>
                         </div>
                    </section>
                    
                    {/* Potential Projects */}
                    <section>
                        <SectionHeader title="Potential Projects" subtitle="These are not simple exercises; they are comprehensive projects that mirror real-world engineering tasks." />
                         <div className="grid md:grid-cols-3 gap-8">
                            {projects.map(p => (
                                <div key={p.title} className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-[#00acc1]">
                                    <h3 className="text-xl font-bold text-[#0d47a1] mb-2">{p.title}</h3>
                                    <p className="text-gray-600">{p.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                    
                    {/* Audience & Prerequisites */}
                     <section className="grid md:grid-cols-2 gap-12">
                        <div>
                             <h2 className="text-3xl font-bold text-[#1a237e] mb-6">Who Should Apply?</h2>
                             <ul className="space-y-4">
                                {audience.map(a => (
                                    <li key={a} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
                                        <i className="fas fa-check-circle text-green-500 mt-1"></i>
                                        <span>{a}</span>
                                    </li>
                                ))}
                             </ul>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-[#1a237e] mb-6">Prerequisites</h2>
                            <ul className="space-y-4">
                                {prerequisites.map(p => (
                                     <li key={p} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
                                        <i className="fas fa-exclamation-triangle text-yellow-500 mt-1"></i>
                                        <span>{p}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                     </section>

                     {/* Application Section */}
                    <section id="apply" className="py-20 bg-gray-50">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                            <SectionHeader title="Apply Now" subtitle="Ready to start your career in embedded systems? Fill out the form below to apply for our next internship batch." />
                            <form onSubmit={handleSubmit} noValidate className="bg-white p-8 rounded-xl shadow-2xl space-y-6">
                                {isSubmitted && (
                                    <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4" role="alert">
                                        <p className="font-bold">Application Received!</p>
                                        <p>Thank you for your interest. We will review your application and get back to you shortly.</p>
                                    </div>
                                )}
                                <FormField label="Full Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} required />
                                <FormField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required />
                                <FormField label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} error={errors.phone} required />
                                <FormField label="Why are you interested in this internship?" name="message" value={formData.message} onChange={handleChange} error={errors.message} required isTextArea />
                                
                                <button type="submit" className="w-full mt-4 text-white font-bold py-4 px-6 rounded-lg bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] hover:shadow-lg hover:-translate-y-1 transition-all text-lg">
                                    <i className="fas fa-paper-plane mr-2"></i> Submit Application
                                </button>
                            </form>
                        </div>
                    </section>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8 mt-20">
                <div className="max-w-7xl mx-auto text-center">
                    <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default EmbeddedLinuxInternship;
