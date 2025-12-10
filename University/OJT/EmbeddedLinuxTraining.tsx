
import React, { useState, FormEvent, useEffect, useCallback, useRef } from 'react';
import { NavProps } from '../../types';
import Navbar from '../../Navbar';

// Reusable SectionHeader component
const SectionHeader: React.FC<{title: React.ReactNode; subtitle: string; lightText?: boolean}> = ({ title, subtitle, lightText = false }) => (
    <div className="text-center mb-12">
      <h2 className={`text-4xl font-bold ${lightText ? 'text-white' : 'text-[#1a237e]'} mb-2 relative inline-block`}>
        {title}
        <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 ${lightText ? 'bg-[#ffa726]' : 'bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)]'} rounded-full`}></span>
      </h2>
      <p className={`text-lg ${lightText ? 'text-white/90' : 'text-gray-600'} mt-6 max-w-3xl mx-auto`}>{subtitle}</p>
    </div>
);

// FormField Component for the application form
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

const ContentItem: React.FC<{ item: { title: string; topics: string[] }; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-2 border-gray-200 rounded-xl mb-4 overflow-hidden transition-all duration-300 hover:border-[#00acc1]">
            <button
                onClick={onClick}
                className="w-full p-6 text-left font-semibold text-lg text-[#0d47a1] flex justify-between items-center gap-4 bg-white hover:bg-gray-50 transition-colors"
            >
                <span>{item.title}</span>
                <i className={`fas fa-chevron-down text-xl text-[#00acc1] transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <ul className="p-6 pt-0 space-y-3 bg-white">
                        {item.topics.map((topic, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-700">
                                <i className="fas fa-check-circle text-[#00acc1] mt-1 flex-shrink-0"></i>
                                <span>{topic}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

const FaqItem: React.FC<{ item: { q: string; a: string }; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-2 border-gray-200 rounded-xl mb-4 overflow-hidden transition-all duration-300 hover:border-[#00acc1]">
            <button
                onClick={onClick}
                className="w-full p-6 text-left font-semibold text-lg text-[#0d47a1] flex justify-between items-center gap-4 bg-[#f5f5f5] hover:bg-white transition-colors"
            >
                <span>{item.q}</span>
                <i className={`fas fa-plus text-xl text-[#00acc1] transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-45' : ''}`}></i>
            </button>
            <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="p-6 text-gray-600 leading-relaxed border-t border-gray-200">
                        {item.a}
                    </div>
                </div>
            </div>
        </div>
    );
};

const TestimonialCard: React.FC<{ testimonial: { name: string; role: string; quote: string; } }> = ({ testimonial }) => {
    const initials = testimonial.name.split(' ').map(n => n[0]).join('');
    return (
        <div className="min-w-full px-4 sm:px-8 box-border">
            <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-md max-w-3xl mx-auto relative">
                <div className="absolute top-[-20px] left-8 text-7xl text-[#00acc1] opacity-20 font-serif">"</div>
                <div className="flex items-center gap-6 mb-6">
                    <div className="w-16 h-16 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                        {initials}
                    </div>
                    <div>
                        <h4 className="text-lg font-bold text-[#0d47a1]">{testimonial.name}</h4>
                        <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    </div>
                </div>
                <div className="text-[#ff6f00] text-xl mb-4">
                    {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
                </div>
                <p className="text-gray-700 italic leading-relaxed">"{testimonial.quote}"</p>
            </div>
        </div>
    );
};

const RoadmapItem: React.FC<{ milestone: any; index: number }> = ({ milestone, index }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isOdd = index % 2 !== 0;
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && ref.current) {
            ref.current.classList.remove('opacity-0', 'translate-y-10');
            ref.current.classList.add('opacity-100', 'translate-y-0');
          }
        },
        { threshold: 0.1 }
      );
  
      if (ref.current) {
        observer.observe(ref.current);
      }
  
      return () => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      };
    }, []);
  
    return (
      <div ref={ref} className="relative transition-all duration-700 ease-out opacity-0 translate-y-10">
        <div className={`md:flex items-center ${isOdd ? 'md:flex-row-reverse' : ''} gap-8`}>
          <div className="md:w-1/2">
            <div className={`p-8 rounded-2xl shadow-lg bg-white border-2 ${isOdd ? 'border-[#00acc1]' : 'border-[#ff6f00]'}`}>
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>{milestone.month}</div>
                <h3 className="text-xl font-bold text-[#0d47a1]">{milestone.title}</h3>
              </div>
              <p className="text-gray-600 font-semibold mb-3">Core Focus:</p>
              <ul className="space-y-2 mb-4">
                {milestone.focus.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mt-1"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-gray-100 p-3 rounded-lg">
                <p className="text-sm font-bold text-[#0d47a1]">Expected Outcome:</p>
                <p className="text-sm text-gray-800">{milestone.outcome}</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            {milestone.image && (
              <div className="text-center p-8 bg-gray-100 rounded-2xl shadow-inner">
                <i className={`${milestone.image.icon} text-7xl text-[#1a237e] mb-4`}></i>
                <p className="font-semibold text-lg text-gray-800">{milestone.image.caption}</p>
              </div>
            )}
          </div>
        </div>
        <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white border-4 border-[#1a237e] rounded-full z-10"></div>
      </div>
    );
};


const EmbeddedLinuxTraining: React.FC<NavProps> = (props) => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [errors, setErrors] = useState({ name: '', email: '', phone: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [openContentIndex, setOpenContentIndex] = useState<number | null>(0);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const benefits = [
        { icon: 'fas fa-briefcase', title: 'Real-World Project Experience', description: 'Work on live board bring-up, driver development, and system integration tasks.' },
        { icon: 'fas fa-chalkboard-teacher', title: 'Expert Mentorship', description: 'Receive guidance from senior Embedded Linux engineers with deep industry knowledge.' },
        { icon: 'fas fa-project-diagram', title: 'High-Impact Portfolio', description: 'Build a portfolio with custom kernel builds and device drivers that employers are looking for.' },
        { icon: 'fas fa-trophy', title: 'Placement Assistance', description: 'Get support with resume building, interview preparation, and job placement in top companies.' },
    ];
    
    const trainingContent = [
        { title: 'Module 1: Embedded Linux Fundamentals & Setup', topics: ['Introduction to Embedded Linux vs. RTOS', 'Setting up the Development Environment (VM, essential tools)', 'Cross-Compilation: Building and using a GCC toolchain', 'The Boot Process: From Power-On to init', 'Anatomy of a Linux Root Filesystem (/bin, /etc, /lib, etc.)'] },
        { title: 'Module 2: The U-Boot Bootloader', topics: ['U-Boot Architecture and Source Tree', 'Configuring and Compiling U-Boot for a custom board', 'U-Boot Command Line Interface (CLI)', 'Porting U-Boot: Modifying board files and device tree', 'Hands-on: Booting the kernel from U-Boot'] },
        { title: 'Module 3: The Linux Kernel', topics: ['Kernel Architecture and Source Tree', 'Kernel Configuration (menuconfig, defconfig)', 'Compiling the Kernel and Kernel Modules', 'Kernel Boot Arguments', 'Hands-on: Building a custom kernel for the target board'] },
        { title: 'Module 4: Device Tree', topics: ['Why Device Trees? Platform Data vs. DT', 'Device Tree Syntax and Structure (.dts, .dtsi)', 'Bindings and compatible strings', 'Writing a Device Tree for a custom board from scratch', 'Hands-on: Enabling peripherals (UART, I2C, SPI) via the device tree'] },
        { title: 'Module 5: Building with The Yocto Project', topics: ['Yocto Project Architecture: Layers, Recipes, Classes, Configurations', 'Understanding BitBake: The core of the Yocto Project', 'Creating a Custom Layer for your project', 'Writing Recipes (.bb) for adding software packages', 'Appending Recipes (.bbappend) to modify existing components (e.g., the kernel)', 'Creating a Custom Image Recipe', 'Hands-on: Build a complete custom Linux image using Yocto'] },
        { title: 'Module 6: Kernel Device Drivers I: The Basics', topics: ['The Linux Device Model (kobject, bus, device, driver)', 'Character Drivers: file_operations, cdev', 'Interfacing with Hardware: ioremap, GPIOlib', 'User-space communication: ioctl and sysfs', 'Hands-on: Writing a character driver for an LED'] },
        { title: 'Module 7: Kernel Device Drivers II: Advanced Topics', topics: ['Platform Drivers and the Platform Bus', 'I2C and SPI client drivers', 'Interrupt Handling in the Kernel and deferred work', 'Concurrency and Synchronization (Mutexes, Semaphores)', 'Hands-on: Writing an I2C client driver for a sensor'] },
        { title: 'Module 8: Application Development and System Integration', topics: ['Cross-compiling user-space applications for the target', 'Integrating applications into your Yocto build', 'System Debugging: gdbserver, strace, ftrace', 'Final Project Integration: Combining driver, application, and custom image'] },
    ];
    
    const roadmapMilestones = [
        { 
            month: 'M1', 
            title: 'Linux Foundations & Toolchain', 
            focus: ['Mastering the Linux command line and shell scripting.', 'Deep dive into the Embedded Linux boot process.', 'Setting up a professional cross-compilation toolchain.'], 
            outcome: 'A solid foundation for building and debugging embedded Linux systems.',
            image: { icon: 'fas fa-terminal', caption: 'Command Line Mastery' }
        },
        { 
            month: 'M2', 
            title: 'U-Boot & Kernel Porting', 
            focus: ['Configuring, compiling, and porting the U-Boot bootloader.', 'Configuring and compiling the Linux kernel for a custom board.', 'Understanding kernel modules and the device model.'], 
            outcome: 'Ability to bring up a custom board to the kernel command prompt.',
            image: { icon: 'fas fa-rocket', caption: 'Board Bring-up' }
        },
        { 
            month: 'M3', 
            title: 'Yocto Project & Build Systems', 
            focus: ['Learning the Yocto Project architecture (Layers, Recipes).', 'Creating custom layers and recipes for your software.', 'Building a complete, custom Linux distribution from source.'], 
            outcome: 'Capability to create minimal, production-ready Linux systems for any product.',
            image: { icon: 'fas fa-box-open', caption: 'Custom Linux Distribution' }
        },
        { 
            month: 'M4-5', 
            title: 'Kernel Device Driver Development', 
            focus: ['Writing character, platform, and bus (I2C/SPI) drivers.', 'Authoring and debugging device tree files for custom hardware.', 'Debugging in the kernel using various techniques.'], 
            outcome: 'Ability to write kernel code to make custom hardware work with Linux.',
            image: { icon: 'fas fa-cogs', caption: 'Device Driver Engineering' }
        },
        { 
            month: 'M6', 
            title: 'Capstone Project & System Integration', 
            focus: ['Integrating custom drivers and applications into a Yocto build.', 'Performing system-level debugging and optimization.', 'Intensive interview preparation and placement assistance.'], 
            outcome: 'A complete, demonstrable custom Linux device and readiness for senior job roles.',
            image: { icon: 'fas fa-project-diagram', caption: 'System Integration' }
        },
    ];

    const targetAudience = [
        { icon: 'fas fa-user-graduate', text: 'Recent graduates (B.E/B.Tech/M.Tech in ECE, EEE, CSE) with a strong academic record.' },
        { icon: 'fas fa-laptop-code', text: 'Engineers with 1-2 years of experience in IT or software looking to switch to a core domain.' },
        { icon: 'fas fa-microchip', text: 'MCU developers aiming to transition to high-performance MPU-based systems.' },
        { icon: 'fas fa-brain', text: 'Anyone with a deep passion for Linux, open-source, and low-level system programming.' },
    ];

    const prerequisites = [
        { icon: 'fas fa-code', text: 'Expert-level proficiency in C programming is mandatory.' },
        { icon: 'fas fa-terminal', text: 'Comfortable working in a Linux command-line environment.' },
        { icon: 'fab fa-linux', text: 'Basic understanding of operating system concepts (processes, memory, filesystems).' },
        { icon: 'fas fa-book-reader', text: 'A strong willingness to learn, solve complex problems, and work intensively for 6 months.' },
    ];

    const pricingTiers = [
        { title: 'Upfront Payment', description: 'One-time payment for the full program', price: 'Contact Us', features: ['Full 6-Month OJT Program', 'All Project Materials & Hardware', '1-on-1 Mentorship', '100% Placement Assistance', 'Certificate of Completion'], isPopular: true, badge: 'Best Value' },
        { title: 'EMI Option', description: 'Flexible monthly payments', price: 'Contact Us', features: ['Full 6-Month OJT Program', 'All Project Materials & Hardware', '1-on-1 Mentorship', '100% Placement Assistance', 'Certificate of Completion'], badge: 'Flexible' },
    ];

    const testimonials = [
        { name: 'Sameer Desai', role: 'Placed at NVIDIA', quote: "The OJT program is intense but worth it. The hands-on experience in porting U-boot and writing a device driver for a real board was something I could never learn in college. It directly led to my job." },
        { name: 'Priya Sharma', role: 'Placed at Qualcomm', quote: "I was working in IT but wanted a core job. This OJT was the perfect bridge. The mentorship is top-notch, and building a custom Linux distribution from scratch was a huge confidence booster that impressed my interviewers." },
        { name: 'Ankit Gupta', role: 'Embedded Linux Engineer', quote: "If you are serious about a career in Embedded Linux, this is the place. You work on real industry problems, not just toy examples. The focus on build systems and debugging is what sets this program apart." },
    ];

    const faqItems = [
        { q: "What is the duration of this OJT program?", a: "This is an intensive, full-time program that runs for 6 months." },
        { q: "Is this an online or in-person program?", a: "To provide the best hands-on experience with real hardware and direct mentorship, this is a fully in-person program at our Hyderabad center." },
        { q: "What kind of projects will I work on?", a: "You will work on projects that involve complete board bring-up for custom MPU boards, device driver development for various peripherals, and building custom Linux distributions for specific products like IoT gateways." },
        { q: "Is prior Embedded Linux experience required?", a: "No, but you must be an expert in C programming and comfortable with the Linux command line. We will teach you everything about Embedded Linux from the ground up." },
        { q: "Do you guarantee a job after the program?", a: "We provide 100% placement *assistance*, which includes resume preparation, mock interviews, and connecting you with our network of hiring partners. While we have an excellent placement record, the final job offer depends on your performance in the interviews." },
    ];
    
    const clients = [
      { name: "Qualcomm", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/52/This_is_the_Qualcomm_logo_as_of_2018.svg/200px-This_is_the_Qualcomm_logo_as_of_2018.svg.png"},
      { name: "NVIDIA", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6c/Nvidia_logo.svg/200px-Nvidia_logo.svg.png" },
      { name: "Bosch", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bosch-logo.svg/200px-Bosch-logo.svg.png" },
      { name: "Samsung", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/200px-Samsung_Logo.svg.png" },
      { name: "Intel", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Intel_logo_%282020%2C_dark_blue%29.svg/200px-Intel_logo_%282020%2C_dark_blue%29.svg.png" },
      { name: "AMD", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/AMD_Logo.svg/200px-AMD_Logo.svg.png" },
    ];
    
    const nextTestimonial = useCallback(() => {
        setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, [testimonials.length]);

    useEffect(() => {
        const slideInterval = setInterval(nextTestimonial, 5000);
        return () => clearInterval(slideInterval);
    }, [nextTestimonial]);

    const handleContentClick = (index: number) => {
        setOpenContentIndex(openContentIndex === index ? null : index);
    };

    const handleFaqClick = (index: number) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };
    
    const validate = () => {
        let tempErrors = { name: '', email: '', phone: '', message: '' };
        let isValid = true;
        
        if (!formData.name) {
            isValid = false;
            tempErrors.name = 'Please enter your name';
        }
        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            isValid = false;
            tempErrors.email = 'Please enter a valid email';
        }
        if (!formData.phone || !/^[0-9]{10,}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
            isValid = false;
            tempErrors.phone = 'Please enter a valid 10-digit phone number';
        }
         if (!formData.message) {
            isValid = false;
            tempErrors.message = 'Please tell us why you are interested';
        }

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

    const ProgramDetails: React.FC = () => {
        const details = [
            { icon: 'fas fa-calendar-alt', title: 'Duration', text: '6 Months, Full-Time' },
            { icon: 'fas fa-map-marker-alt', title: 'Location', text: 'In-person, Hyderabad' },
            { icon: 'fas fa-laptop-code', title: 'Format', text: 'Board Bring-up & System Building' },
            { icon: 'fas fa-cogs', title: 'Core Skills', text: 'Yocto, Kernel, U-Boot, Drivers' },
            { icon: 'fas fa-book', title: 'Prerequisites', text: 'Expert in C & Linux CLI' },
            { icon: 'fas fa-graduation-cap', title: 'Outcome', text: 'Job-Ready Skills & Placement Asst.' },
        ];
    
        return (
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader title="Program Details at a Glance" subtitle="Key information about what to expect from this intensive OJT program." />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {details.map((detail) => (
                            <div key={detail.title} className="bg-white p-6 rounded-xl border-l-4 border-[#ff6f00] flex items-center gap-4 shadow-sm hover:shadow-lg transition-shadow">
                                <i className={`${detail.icon} text-3xl text-[#ff6f00] w-12 text-center`}></i>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0d47a1]">{detail.title}</h3>
                                    <p className="text-gray-600">{detail.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    };

    return (
        <div className="bg-white text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="ojt-embedded-linux" />

            {/* Hero Section */}
            <section className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-20 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%2FviewBox%3D%220%200%201440%20320%22%3E%3Cpath%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%20d%3D%22M0%2C96L48%2C112C96%2C128%2C192%2C160%2C288%2C160C384%2C160%2C480%2C128%2C576%2C128C672%2C128%2C768%2C160%2C864%2C165.3C960%2C171%2C1056%2C149%2C1152%2C133.3C1248%2C117%2C1344%2C107%2C1392%2C101.3L1440%2C96L1440%2C320L1392%2C320C1344%2C320%2C1248%2C320%2C1152%2C320C1056%2C320%2C960%2C320%2C864%2C320C768%2C320%2C672%2C320%2C576%2C320C480%2C320%2C384%2C320%2C288%2C320C192%2C320%2C96%2C320%2C48%2C320L0%2C320Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-cover bg-bottom opacity-30"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="text-center md:text-left">
                            <h1 className="text-4xl md:text-5xl font-bold">OJT in Embedded Linux</h1>
                            <p className="text-xl md:text-2xl opacity-90 mt-4 max-w-3xl">Master application processors by building custom Linux systems from the ground up in a real-world, project-based environment.</p>
                        </div>
                        <div className="flex justify-center">
                            <div className="bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl p-8 shadow-lg text-center hover:scale-105 transition-transform duration-300">
                                <div className="w-full h-72 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] rounded-xl flex items-center justify-center text-7xl mb-4 shadow-inner"><i className="fab fa-linux"></i></div>
                                <div className="text-lg font-semibold opacity-95">Custom Board Bring-up</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <main>
                
                {/* Program Overview */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Why Our OJT in Embedded Linux?" subtitle="Our 6-month program is an immersive experience designed to forge expert-level Embedded Linux engineers. You will learn the entire professional workflow, from board bring-up to deploying a final product." />
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {benefits.map(benefit => (
                                <div key={benefit.title} className="bg-[#f5f5f5] p-8 rounded-2xl text-center border-b-4 border-transparent hover:border-[#00acc1] hover:-translate-y-2 transition-all shadow-sm hover:shadow-lg">
                                    <div className="w-20 h-20 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-full flex items-center justify-center mx-auto mb-4 text-4xl text-white">
                                        <i className={benefit.icon}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-[#0d47a1] mb-2">{benefit.title}</h3>
                                    <p className="text-gray-600">{benefit.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <ProgramDetails />

                {/* Who Should Attend */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Who Should Apply?" subtitle="This program is for individuals who are serious about building a high-growth career in Embedded Linux." />
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {targetAudience.map((item) => (
                                <div key={item.text} className="bg-white p-6 rounded-xl border-l-4 border-[#00acc1] flex items-start gap-4 h-full shadow-sm hover:shadow-lg transition-shadow">
                                    <i className={`${item.icon} text-2xl text-[#00acc1] mt-1`}></i>
                                    <p className="font-medium text-[#333333]">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                 {/* Prerequisites Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Prerequisites" subtitle="This is a demanding program. A strong foundation is essential for your success." />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {prerequisites.map((prereq) => (
                                <div key={prereq.text} className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#ff6f00] flex items-start gap-4 h-full">
                                    <i className={`${prereq.icon} text-2xl text-[#ff6f00] mt-1`}></i>
                                    <p className="font-medium text-[#333333]">{prereq.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Project Roadmap */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Your 6-Month Journey" subtitle="A structured roadmap from Linux fundamentals to a complete, custom-built embedded system." />
                        <div className="relative max-w-4xl mx-auto">
                            <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-[#1a237e]/20"></div>
                            <div className="space-y-12 md:space-y-0">
                                {roadmapMilestones.map((milestone, index) => (
                                    <RoadmapItem key={index} milestone={milestone} index={index} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
                
                {/* Training Content Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Detailed Training Content" subtitle="Explore the module-by-module breakdown of our comprehensive Embedded Linux curriculum." />
                        <div className="max-w-4xl mx-auto">
                            {trainingContent.map((item, index) => (
                                <ContentItem
                                    key={index}
                                    item={item}
                                    isOpen={openContentIndex === index}
                                    onClick={() => handleContentClick(index)}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Hiring Partners */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Our Hiring Partners" subtitle="We have strong ties with leading product companies that actively hire our trainees." />
                        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
                            {clients.map(client => (
                                <img key={client.name} src={client.logo} alt={client.name} className="h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all" />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Success Stories" subtitle="Hear from our trainees who have successfully launched their careers." />
                         <div className="relative max-w-4xl mx-auto overflow-hidden">
                            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
                                {testimonials.map((testimonial, index) => (
                                    <TestimonialCard key={index} testimonial={testimonial} />
                                ))}
                            </div>
                            <div className="flex justify-center gap-3 mt-8">
                                {testimonials.map((_, index) => (
                                    <button key={index} onClick={() => setCurrentTestimonial(index)} className={`w-3 h-3 rounded-full transition-all duration-300 ${currentTestimonial === index ? 'bg-[#00acc1] w-8' : 'bg-gray-300'}`}></button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Pricing Section */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Program Investment" subtitle="We offer flexible options to invest in your future career." />
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-center">
                            {pricingTiers.map((tier) => (
                                <div key={tier.title} className={`bg-white border-2 rounded-2xl p-8 text-center transition-all duration-300 relative overflow-hidden ${tier.isPopular ? 'border-[#00acc1] shadow-2xl scale-105' : 'border-gray-200 hover:shadow-xl'}`}>
                                    {tier.badge && (
                                        <div className={`absolute top-4 -right-8 text-white text-xs font-bold px-8 py-1 transform rotate-45 ${tier.isPopular ? 'bg-[linear-gradient(135deg,_#1a237e_0%,_#00acc1_100%)]' : 'bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)]'}`}>{tier.badge}</div>
                                    )}
                                    <h3 className="text-xl font-bold text-[#0d47a1] mb-2">{tier.title}</h3>
                                    <p className="text-gray-500 text-sm mb-4">{tier.description}</p>
                                    <p className="text-4xl font-bold text-[#ff6f00] mb-6">{tier.price}</p>
                                    <ul className="text-left space-y-4 mb-8">
                                        {tier.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-3 text-[#333333]">
                                                <i className="fas fa-check-circle text-[#00acc1] mt-1 flex-shrink-0"></i>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <a href="#apply" className="w-full inline-block text-white font-bold py-3 px-6 rounded-full bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_100%)] hover:shadow-md hover:-translate-y-0.5 transition-transform">Apply Now</a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                
                 {/* FAQ Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Frequently Asked Questions" subtitle="Find answers to common questions about our OJT program." />
                        <div className="max-w-4xl mx-auto">
                            {faqItems.map((item, index) => (
                                <FaqItem key={index} item={item} isOpen={openFaqIndex === index} onClick={() => handleFaqClick(index)} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Application Section */}
                <section id="apply" className="py-20 bg-gray-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <SectionHeader title="Apply Now" subtitle="Ready to launch your career in Embedded Linux? Fill out the form below to apply for our next OJT batch." />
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
                            <FormField label="Why are you interested in this OJT?" name="message" value={formData.message} onChange={handleChange} error={errors.message} required isTextArea />
                            <div>
                                <label htmlFor="resume" className="block mb-2 font-medium text-[#333333]">Upload Your Resume</label>
                                <input type="file" id="resume" name="resume" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#00acc1]/10 file:text-[#00acc1] hover:file:bg-[#00acc1]/20"/>
                            </div>
                            <button type="submit" className="w-full mt-4 text-white font-bold py-4 px-6 rounded-lg bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] hover:shadow-lg hover:-translate-y-1 transition-all text-lg">
                                <i className="fas fa-paper-plane mr-2"></i> Submit Application
                            </button>
                        </form>
                    </div>
                </section>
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

export default EmbeddedLinuxTraining;
