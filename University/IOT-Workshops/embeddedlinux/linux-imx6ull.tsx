
import React, { useState, useEffect, useCallback, useRef, FormEvent } from 'react';
import { NavProps } from '../../../types';
import Navbar from '../../../Navbar';

// --- TYPES START ---
interface Highlight {
  icon: string;
  title: string;
  description: string;
}
interface Audience {
  icon: string;
  text: string;
}
interface SyllabusModule {
  title: string;
  isHandsOn?: boolean;
  topics: string[];
  image?: {
    icon: string;
    caption: string;
  };
}
interface Project {
  icon: string;
  title: string;
  description: string;
}
interface Benefit {
    icon: string;
    text: string;
}
interface PricingTier {
    title: string;
    description: string;
    originalPrice: number;
    discountedPrice: number;
    savingsPercentage: number;
    features: string[];
    isPopular?: boolean;
    badge?: string;
}
interface Testimonial {
    name: string;
    role: string;
    quote: string;
}
interface FaqItem {
    q: string;
    a: string;
}
interface Prerequisite {
    icon: string;
    text: string;
}
// --- TYPES END ---

// --- CONSTANTS START ---

const WORKSHOP_HIGHLIGHTS: Highlight[] = [
    { icon: 'fas fa-cogs', title: 'Custom Build Systems', description: 'Build a custom, production-grade Linux distribution from source code.' },
    { icon: 'fas fa-cogs', title: 'U-Boot & Kernel', description: 'Port the U-Boot bootloader and configure/compile the Linux kernel for a custom board.' },
    { icon: 'fas fa-sitemap', title: 'Device Tree', description: 'Learn to describe your hardware to the Linux kernel using the device tree.' },
    { icon: 'fas fa-code-branch', title: 'Device Drivers', description: 'Write and debug a simple character device driver to control hardware from user-space.' },
    { icon: 'fas fa-microchip', title: 'i.MX 6ULL Deep Dive', description: 'Work with NXP\'s powerful and popular i.MX 6ULL application processor.' },
    { icon: 'fas fa-award', title: 'Certification', description: 'Receive a certificate of completion to showcase your advanced skills.' },
];

const TARGET_AUDIENCE: Audience[] = [
    { icon: 'fas fa-user-graduate', text: 'Embedded engineers transitioning from MCUs to MPUs' },
    { icon: 'fas fa-laptop-code', text: 'Software developers wanting to learn Embedded Linux' },
    { icon: 'fas fa-hard-hat', text: 'Hardware engineers involved in board bring-up' },
    { icon: 'fab fa-linux', text: 'Linux system administrators moving into the embedded space' },
    { icon: 'fas fa-microchip', text: 'Firmware developers aiming to upskill for senior roles' },
    { icon: 'fas fa-user-tie', text: 'Professionals building complex IoT gateways and edge devices' },
];

const SYLLABUS_MODULES: SyllabusModule[] = [
    { title: 'Day 1: Toolchain, Bootloader, and Kernel', isHandsOn: true, topics: ['Embedded Linux Overview', 'Setting up the Cross-Compilation Toolchain', 'The Boot Process: U-Boot Deep Dive', 'Configuring and Compiling the Linux Kernel', 'Hands-on: Compile U-Boot and Kernel for i.MX 6ULL'] },
    { title: 'Day 2: Filesystems and Build Systems', isHandsOn: true, topics: ['Root Filesystem Fundamentals', 'Introduction to Embedded Build Systems', 'Configuring a Build System', 'Hands-on: Build a minimal custom Linux image'], image: { icon: '📦', caption: 'Custom Linux Build' } },
    { title: 'Day 3: Device Tree and Board Bring-up', isHandsOn: true, topics: ['Device Tree Syntax and Best Practices', 'Writing a Device Tree for a custom board', 'Peripheral Configuration (UART, I2C, SPI)', 'Hands-on: Create a device tree to enable a peripheral'], image: { icon: '🌳', caption: 'Device Tree' } },
    { title: 'Day 4: Kernel Device Drivers', isHandsOn: true, topics: ['Linux Device Model', 'Character Device Drivers', 'Interfacing with hardware (GPIOs)', 'User-space interaction via /dev', 'Hands-on: Write a simple LED device driver'], image: { icon: '🔌', caption: 'Character Driver' } },
    { title: 'Day 5: Application Development & Debugging', isHandsOn: true, topics: ['Cross-compiling user-space applications', 'System-level debugging with GDB', 'Networking and system services', 'Final Project: Integrate a driver and application into your custom image', 'Hands-on: Final Project Integration'] },
];

const WORKSHOP_PROJECTS: Project[] = [
    { icon: '🚀', title: 'Custom U-Boot Port', description: 'Learn the first step of board bring-up by configuring and compiling the U-Boot bootloader for our target hardware.' },
    { icon: '📦', title: 'Custom Linux Image', description: 'Build a complete, bootable Linux image from scratch using a build system, adding custom packages and configurations.' },
    { icon: '💡', title: 'LED Character Driver', description: 'Write a Linux kernel module that acts as a character driver, allowing user-space programs to control an LED.' },
    { icon: '⚙️', title: 'Integrated Control Application', description: 'Develop a C application that interacts with your custom device driver, and integrate it into your custom build.' },
];

const WORKSHOP_BENEFITS: Benefit[] = [
    { icon: 'fab fa-linux', text: 'Build complete, custom Linux systems for any embedded device' },
    { icon: 'fas fa-industry', text: 'Master industry-standard embedded build systems' },
    { icon: 'fas fa-sitemap', text: 'Understand the full software stack from bootloader to application' },
    { icon: 'fas fa-certificate', text: 'Certificate of completion for a high-demand, advanced topic' },
    { icon: 'fas fa-user-graduate', text: 'Expert guidance on debugging kernel and user-space issues' },
    { icon: 'fas fa-project-diagram', text: 'Build a powerful portfolio project that stands out to employers' },
    { icon: 'fas fa-rocket', text: 'Qualify for high-paying senior embedded Linux roles' },
];

const PRICING_TIERS: PricingTier[] = [
    { title: 'Early Bird', description: 'Early Bird Special', originalPrice: 24999, discountedPrice: 4999, savingsPercentage: 80, features: ['Full 5-day workshop', 'Course materials and code examples', 'Certificate of completion', 'Welcome kit with resources'], badge: 'Limited Slots' },
    { title: 'Standard', description: 'Standard Registration', originalPrice: 29999, discountedPrice: 5999, savingsPercentage: 80, features: ['Full 5-day workshop', 'Course materials and code examples', 'Certificate of completion', 'Welcome kit with resources', 'Lifetime access to workshop recordings', 'Email support for 3 months'], isPopular: true, badge: 'Most Popular' },
    { title: 'Premium', description: 'Premium Package', originalPrice: 34999, discountedPrice: 6999, savingsPercentage: 80, features: ['Full 5-day workshop', 'Course materials and code examples', 'Certificate of completion', 'Welcome kit with resources', 'Lifetime access to workshop recordings', 'Email support for 6 months', 'One-on-one mentoring session (1 hour)', 'Additional advanced topics resources', 'Priority access to future workshops'], badge: 'Premium' },
];

const TESTIMONIALS: Testimonial[] = [
    { name: 'Sameer Desai', role: 'Senior Embedded Engineer', quote: "This is the best Embedded Linux course I have ever taken. It connects all the dots from U-Boot to the final image. The hands-on device driver module was exceptional. A truly professional-level training." },
    { name: 'Anjali Gupta', role: 'Hardware Engineer', quote: "As a hardware person, I was always intimidated by Linux. This workshop demystified everything, especially the device tree. I now feel confident bringing up my own custom boards." },
    { name: 'Michael Chen', role: 'IoT Gateway Developer', quote: "The build system section alone was worth the price. I went from being confused by the complexity to building my own custom distribution in a few days. Highly recommended!" },
];

const FAQ_ITEMS: FaqItem[] = [
    { q: "Is this workshop for beginners in embedded systems?", a: "No, this is an advanced course. It's designed for developers who are already proficient in C programming and comfortable with the Linux command line. Experience with microcontrollers is helpful but not mandatory." },
    { q: "What is the difference between Embedded Linux and an RTOS like FreeRTOS?", a: "Embedded Linux is a full-fledged operating system with memory protection, multitasking, and a rich set of features, ideal for complex applications like IoT gateways. An RTOS is much smaller and designed for deterministic, real-time control tasks on microcontrollers." },
    { q: "Why learn to build a custom Linux distribution instead of using a pre-built one like Raspberry Pi OS?", a: "While pre-built distributions are great for hobby projects, building your own allows you to create a minimal, customized, and fully reproducible Linux distribution specifically for your product. This is the standard for professional, production-grade embedded Linux devices." },
    { q: "Do I need to buy an i.MX 6ULL board?", a: "No, we provide all the necessary hardware, including a custom i.MX 6ULL development board, for you to use during the workshop." },
    { q: "What should I bring to the workshop?", a: "Please bring a laptop, preferably running a native Linux OS (like Ubuntu) or with a virtual machine. We will provide detailed setup instructions before the workshop begins." },
];

const PREREQUISITES: Prerequisite[] = [
    { icon: 'fas fa-code', text: 'Strong proficiency in C programming' },
    { icon: 'fas fa-terminal', text: 'Comfortable working in a Linux command-line environment' },
    { icon: 'fas fa-bolt', text: 'Good understanding of basic electronics concepts' },
    { icon: 'fas fa-brain', text: 'A strong desire to learn the full stack of embedded Linux development' },
];
// --- CONSTANTS END ---


// Reusable SectionHeader component
const SectionHeader: React.FC<{title: React.ReactNode; subtitle: string; lightText?: boolean}> = ({ title, subtitle, lightText = false }) => (
    <div className="text-center mb-12">
      <h2 className={`text-4xl font-bold ${lightText ? 'text-white' : 'text-[#1a237e]'} mb-2 relative inline-block`}>
        {title}
        <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 ${lightText ? 'bg-[#ffa726]' : 'bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)]'} rounded-full`}></span>
      </h2>
      <p className={`text-lg ${lightText ? 'text-white/90' : 'text-gray-600'} mt-6`}>{subtitle}</p>
    </div>
);


// --- Component Definitions Start ---

const Hero: React.FC = () => {
  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;
    
    const targetElement = document.querySelector(href);
    if (targetElement) {
        const navbarHeight = document.querySelector('nav')?.offsetHeight || 80;
        const elementPosition = (targetElement as HTMLElement).offsetTop;
        const offsetPosition = elementPosition - navbarHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
        });
    }
  };

  return (
    <section id="home" className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white pt-20 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201440%20320%22%3E%3Cpath%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%20d%3D%22M0%2C96L48%2C112C96%2C128%2C192%2C160%2C288%2C160C384%2C160%2C480%2C128%2C576%2C128C672%2C128%2C768%2C160%2C864%2C165.3C960%2C171%2C1056%2C149%2C1152%2C133.3C1248%2C117%2C1344%2C107%2C1392%2C101.3L1440%2C96L1440%2C320L1392%2C320C1344%2C320%2C1248%2C320%2C1152%2C320C1056%2C320%2C960%2C320%2C864%2C320C768%2C320%2C672%2C320%2C576%2C320C480%2C320%2C384%2C320%2C288%2C320C192%2C320%2C96%2C320%2C48%2C320L0%2C320Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-cover bg-bottom opacity-30"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Embedded Linux using Custom i.MX 6ULL</h1>
            <p className="text-2xl md:text-3xl text-[#26c6da] font-medium mb-4">5-Day Hands-on Workshop</p>
            <p className="text-xl mb-8 opacity-95">From Bootloader to a Custom Linux Distribution Built from Source</p>
            
            <div className="flex justify-center md:justify-start flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <i className="fas fa-cogs text-[#ffa726]"></i>
                <span>Build Systems</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <i className="fas fa-cogs text-[#ffa726]"></i>
                <span>Kernel & Drivers</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <i className="fas fa-microchip text-[#ffa726]"></i>
                <span>Board Bring-up</span>
              </div>
            </div>
            
            <a href="#contact" onClick={handleScrollClick} className="inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
              Register Now <i className="fas fa-arrow-right ml-2"></i>
            </a>
          </div>
          
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl p-8 shadow-lg text-center hover:scale-105 transition-transform duration-300">
              <div className="w-full h-72 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] rounded-xl flex items-center justify-center text-7xl mb-4 shadow-inner"><i className="fab fa-linux"></i></div>
              <div className="text-lg font-semibold opacity-95">Custom i.MX 6ULL Board</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="About the Workshop" subtitle="Master the complete workflow for creating professional Embedded Linux systems." />
        
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
          <div className="space-y-4 text-gray-600 leading-8">
            <p>Go beyond running pre-built images on development kits. This intensive 5-day workshop immerses you in the professional world of Embedded Linux development. You will learn the entire process of bringing up a custom Linux system on an application processor, from the bootloader to a fully customized user-space.</p>
            <p>Using the powerful NXP i.MX 6ULL processor and an industry-standard build system, you will build your own Linux distribution from source. We cover critical, real-world skills like kernel configuration, device tree authoring for custom hardware, and writing kernel device drivers to control peripherals.</p>
            <p>This is not a theoretical course. You will spend most of your time with hands-on labs, compiling code, debugging issues, and seeing your custom system come to life on real hardware. You will leave this workshop with the skills and confidence to tackle complex Embedded Linux projects, making you a highly valuable asset in the industry.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {WORKSHOP_HIGHLIGHTS.map((highlight, index) => (
              <div key={index} className="bg-[#f5f5f5] p-6 rounded-xl border-l-4 border-[#00acc1] hover:shadow-lg hover:translate-x-1 transition-all">
                <i className={`${highlight.icon} text-3xl text-[#00acc1] mb-2`}></i>
                <h4 className="font-bold text-[#0d47a1] mb-2">{highlight.title}</h4>
                <p className="text-sm text-gray-600">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-12 bg-[#f5f5f5] p-8 rounded-xl">
          <h3 className="text-2xl font-bold text-[#0d47a1] mb-4 flex items-center gap-3"><i className="fas fa-users"></i> Who Should Attend?</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {TARGET_AUDIENCE.map((audience, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <i className={`${audience.icon} text-[#ff6f00]`}></i>
                <span>{audience.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

const TimelineItem: React.FC<{ module: SyllabusModule; index: number }> = ({ module, index }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && ref.current) {
          ref.current.classList.remove('opacity-0', 'translate-y-5');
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
    <div ref={ref} className="relative mb-8 pl-12 opacity-0 translate-y-5 transition-all duration-700 ease-out">
      <div className="absolute left-0 top-0 w-8 h-8 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] rounded-full flex items-center justify-center text-white font-bold shadow-md">{index + 1}</div>
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[#00acc1]"></div>

      <div className={`grid gap-8 ${module.image ? 'md:grid-cols-[1fr_300px]' : ''}`}>
        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md hover:translate-x-1 transition-all">
          <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
            <h3 className="text-lg font-bold text-[#0d47a1]">{module.title}</h3>
          </div>
          {module.isHandsOn && (
            <div className="mb-4 inline-flex items-center gap-2 bg-[#00acc1] text-white text-xs font-bold px-4 py-2 rounded-full">
              <i className="fas fa-hand-point-right"></i> Hands-on Session
            </div>
          )}
          <ul className="space-y-2 list-none">
            {module.topics.map((topic, i) => (
              <li key={i} className="pl-6 relative text-gray-600">
                <span className="absolute left-0 text-[#00acc1] font-bold">▸</span>
                {topic}
              </li>
            ))}
          </ul>
        </div>
        {module.image && (
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="w-full h-48 bg-[linear-gradient(135deg,_#00acc1_0%,_#0d47a1_100%)] rounded-xl flex items-center justify-center text-6xl mb-3">{module.image.icon}</div>
            <p className="text-sm font-semibold text-gray-700">{module.image.caption}</p>
          </div>
        )}
      </div>
    </div>
  );
};
const Syllabus: React.FC = () => {
  return (
    <section id="syllabus" className="py-20 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="5-Day Detailed Syllabus" subtitle="A week-long, immersive journey into professional Embedded Linux development." />
        <div className="max-w-4xl mx-auto">
          {SYLLABUS_MODULES.map((module, index) => (
            <TimelineItem key={index} module={module} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
    const ref = useRef<HTMLDivElement>(null);
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && ref.current) {
            ref.current.classList.remove('opacity-0', 'translate-y-5');
            ref.current.classList.add('opacity-100', 'translate-y-0');
            ref.current.style.transitionDelay = `${index * 100}ms`;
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
    }, [index]);

    return (
        <div ref={ref} className="bg-white border-2 border-gray-200 rounded-xl p-8 text-center transition-all duration-500 ease-out hover:border-[#00acc1] hover:-translate-y-2 hover:shadow-xl opacity-0 translate-y-5">
            <div className="w-20 h-20 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-xl flex items-center justify-center mx-auto mb-4 text-4xl shadow-md text-white">
                {project.icon}
            </div>
            <h3 className="text-xl font-bold text-[#0d47a1] mb-3">{project.title}</h3>
            <p className="text-gray-600 leading-relaxed">{project.description}</p>
        </div>
    );
};
const Projects: React.FC = () => {
    return (
        <section id="projects" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Workshop Projects" subtitle="Apply your knowledge with these key, real-world projects." />
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {WORKSHOP_PROJECTS.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const BenefitItem: React.FC<{ benefit: Benefit; index: number }> = ({ benefit, index }) => {
    const ref = useRef<HTMLDivElement>(null);
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && ref.current) {
            ref.current.classList.remove('opacity-0', 'translate-y-5');
            ref.current.classList.add('opacity-100', 'translate-y-0');
            ref.current.style.transitionDelay = `${index * 100}ms`;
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
    }, [index]);

    return (
        <div ref={ref} className="bg-white p-6 rounded-xl flex items-start gap-4 shadow-sm transition-all duration-500 ease-out hover:shadow-md hover:-translate-y-1 opacity-0 translate-y-5">
            <div className="w-12 h-12 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] rounded-full flex items-center justify-center text-white text-xl flex-shrink-0">
                <i className={benefit.icon}></i>
            </div>
            <div className="flex-1 font-medium text-[#333333] pt-1">
                {benefit.text}
            </div>
        </div>
    );
};
const Benefits: React.FC = () => {
    return (
        <section id="benefits" className="py-20 bg-[#f5f5f5]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Workshop Benefits" subtitle="What you'll gain from this intensive training" />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {WORKSHOP_BENEFITS.map((benefit, index) => (
                        <BenefitItem key={index} benefit={benefit} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const PricingCard: React.FC<{ tier: PricingTier }> = ({ tier }) => {
    const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (!href) return;
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            const navbarHeight = document.querySelector('nav')?.offsetHeight || 80;
            const elementPosition = (targetElement as HTMLElement).offsetTop;
            const offsetPosition = elementPosition - navbarHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            });
        }
    };

    return (
        <div className={`bg-white border-2 rounded-2xl p-8 text-center transition-all duration-300 relative overflow-hidden ${tier.isPopular ? 'border-[#00acc1] shadow-2xl scale-105' : 'border-gray-200 hover:shadow-xl hover:-translate-y-2'}`}>
            {tier.badge && (
                <div className={`absolute top-5 -right-8 text-white text-xs font-bold px-8 py-1 transform rotate-45 ${tier.isPopular ? 'bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)]' : 'bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)]'}`}>
                    {tier.badge}
                </div>
            )}
            <h3 className="text-xl font-bold text-[#0d47a1] mb-2">{tier.title}</h3>
            <p className="text-gray-500 text-sm mb-4">{tier.description}</p>
            <p className="text-lg text-gray-400 line-through">₹{tier.originalPrice.toLocaleString()}</p>
            <p className="text-5xl font-bold text-[#ff6f00] mb-4">
                <span className="text-3xl align-super">₹</span>{tier.discountedPrice.toLocaleString()}
            </p>
            <div className={`p-4 rounded-xl mb-6 text-white ${tier.isPopular ? 'bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)]' : 'bg-gradient-to-r from-green-500 to-green-400'}`}>
                <p className="text-lg font-bold tracking-wider">SAVE {tier.savingsPercentage}%</p>
                <p className="text-sm opacity-95">You Save ₹{(tier.originalPrice - tier.discountedPrice).toLocaleString()}</p>
            </div>
            <ul className="text-left space-y-4 mb-8">
                {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-[#333333]">
                        <i className="fas fa-check-circle text-[#00acc1] mt-1 flex-shrink-0"></i>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
            <a href="#contact" onClick={handleScrollClick} className="w-full inline-block text-white font-bold py-3 px-6 rounded-full bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] hover:shadow-md hover:-translate-y-0.5 transition-transform">
                Register Now
            </a>
        </div>
    );
};
const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader 
                    title={<span>Workshop Pricing <span className="animate-pulse">🔥</span></span>}
                    subtitle="Choose the perfect package for your learning journey - Limited time discounts!"
                />
                <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
                    {PRICING_TIERS.map((tier, index) => (
                        <PricingCard key={index} tier={tier} />
                    ))}
                </div>
                 <div className="text-center mt-12 p-8 bg-[linear-gradient(135deg,_rgba(255,111,0,0.1)_0%,_rgba(0,172,193,0.1)_100%)] rounded-xl border-2 border-[#ff6f00] text-[#333333] max-w-4xl mx-auto">
                    <p className="text-lg leading-relaxed">
                        <strong className="text-[#ff6f00] text-xl">⏰ Limited Time Offer!</strong> Prices valid until December 31, 2025 or until slots are full. Register now to lock in your discounted rate!
                        <br /><br />
                        <span className="text-sm"><strong>Note:</strong> GST extra | Group discounts available | Hardware not included | All prices in INR</span>
                    </p>
                </div>
            </div>
        </section>
    );
};

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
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
const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex(prev => (prev + 1) % TESTIMONIALS.length);
    }, []);

    const prevSlide = () => {
        setCurrentIndex(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    };

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 5000);
        return () => clearInterval(slideInterval);
    }, [nextSlide]);

    return (
        <section id="testimonials" className="py-20 bg-[#f5f5f5]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="What Our Participants Say" subtitle="Real feedback from workshop attendees" />
                <div className="relative max-w-4xl mx-auto overflow-hidden">
                    <div
                        className="flex transition-transform duration-500 ease-in-out"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {TESTIMONIALS.map((testimonial, index) => (
                            <TestimonialCard key={index} testimonial={testimonial} />
                        ))}
                    </div>

                    <div className="flex justify-center items-center gap-4 mt-8">
                         <button onClick={prevSlide} className="w-12 h-12 bg-white border-2 border-[#00acc1] rounded-full flex items-center justify-center text-[#00acc1] hover:bg-[#00acc1] hover:text-white transition-all text-lg hover:scale-110">
                            <i className="fas fa-chevron-left"></i>
                        </button>
                        <div className="flex justify-center gap-3">
                            {TESTIMONIALS.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-[#00acc1] w-8' : 'bg-gray-300'}`}
                                ></button>
                            ))}
                        </div>
                        <button onClick={nextSlide} className="w-12 h-12 bg-white border-2 border-[#00acc1] rounded-full flex items-center justify-center text-[#00acc1] hover:bg-[#00acc1] hover:text-white transition-all text-lg hover:scale-110">
                            <i className="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        </section>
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
const Faq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Frequently Asked Questions" subtitle="Everything you need to know about the workshop" />
                <div className="max-w-4xl mx-auto">
                    {FAQ_ITEMS.map((item, index) => (
                        <FaqItem
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

const CtaBlock: React.FC = () => {
    const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (!href) return;
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            const navbarHeight = document.querySelector('nav')?.offsetHeight || 80;
            const elementPosition = (targetElement as HTMLElement).offsetTop;
            const offsetPosition = elementPosition - navbarHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] p-8 sm:p-12 rounded-2xl shadow-xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="flex justify-center">
                            <div className="bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl p-8 shadow-lg text-center">
                                <div className="w-full h-64 bg-white/15 rounded-xl flex items-center justify-center mb-4 shadow-inner overflow-hidden p-2">
                                  <img src="https://www.st.com/bin/ecommerce/api/image.PF259875.en.feature-description-include-personalized-no-cpn-large.jpg" alt="STM32 Nucleo F4 Discovery" className="w-full h-full object-contain" />
                                </div>
                                <div className="text-lg font-semibold opacity-95 text-white">STM32 Nucleo F4 Discovery</div>
                            </div>
                        </div>
                        <div className="text-white text-center md:text-left">
                            <h2 className="text-4xl font-bold mb-4">Ready to Master Embedded Linux?</h2>
                            <p className="text-xl mb-8 opacity-95">
                                Join our intensive 5-day workshop and gain hands-on experience with industry-standard Embedded Linux development. Limited seats available!
                            </p>
                            <a href="#contact" onClick={handleScrollClick} className="inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                                Register Now <i className="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Prerequisites: React.FC = () => {
    return (
        <section id="prerequisites" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Prerequisites" subtitle="What you need to bring and know" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {PREREQUISITES.map((prereq, index) => (
                        <div key={index} className="bg-[#f5f5f5] p-6 rounded-xl border-l-4 border-[#ff6f00] flex items-start gap-4 h-full">
                            <i className={`${prereq.icon} text-2xl text-[#ff6f00] mt-1`}></i>
                            <p className="font-medium text-[#333333]">{prereq.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const InfoItem: React.FC<{ icon: string; label: string; value: React.ReactNode }> = ({ icon, label, value }) => (
    <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-[#ff6f00] rounded-full flex items-center justify-center text-xl flex-shrink-0">
            <i className={icon}></i>
        </div>
        <div>
            <h4 className="text-sm opacity-90">{label}</h4>
            <p className="text-lg font-medium">{value}</p>
        </div>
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
const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', organization: '' });
    const [errors, setErrors] = useState({ name: '', email: '', phone: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = () => {
        let tempErrors = { name: '', email: '', phone: '' };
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

        setErrors(tempErrors);
        return isValid;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log('Form submitted:', formData);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', phone: '', organization: '' });
            setTimeout(() => setIsSubmitted(false), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <section id="contact" className="py-20 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader title="Register Now" subtitle="Secure your spot in this exclusive workshop" lightText />
                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl text-white">
                        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <InfoItem icon="fas fa-building" label="Company" value="YoctoTutor" />
                            <InfoItem icon="fas fa-envelope" label="Email" value={<a href="mailto:siva.v@yoctotutor.com" className="hover:underline">siva.v@yoctotutor.com</a>} />
                        </div>
                        <div className="mt-8 bg-[#ff6f00] p-4 rounded-lg flex items-center gap-4">
                            <i className="fas fa-exclamation-circle text-2xl"></i>
                            <div>
                                <strong className="block">Limited Seats!</strong>
                                <span className="text-sm">Register early to secure your spot!</span>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="bg-white p-8 rounded-xl shadow-2xl">
                        {isSubmitted && (
                             <div className="mb-4 bg-[#00acc1] text-white p-4 rounded-lg flex items-center gap-3">
                                <i className="fas fa-check-circle"></i>
                                Thank you for registering! We'll contact you shortly.
                            </div>
                        )}
                        <div className="space-y-6">
                            <FormField label="Full Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} required />
                            <FormField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required />
                            <FormField label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} error={errors.phone} required />
                            <FormField label="Organization/College" name="organization" value={formData.organization} onChange={handleChange} />
                        </div>
                        <button type="submit" className="w-full mt-8 text-white font-bold py-3 px-6 rounded-lg bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] hover:shadow-lg hover:-translate-y-0.5 transition-all">
                            <i className="fas fa-paper-plane mr-2"></i> Submit Registration
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

const FooterLinkSection: React.FC<{ title: string; links: { href: string; label: string }[] }> = ({ title, links }) => {
    const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const href = e.currentTarget.getAttribute('href');
        if (!href || !href.startsWith('#') || href.length < 2) return;
        
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
            const navbarHeight = document.querySelector('nav')?.offsetHeight || 80;
            const elementPosition = (targetElement as HTMLElement).offsetTop;
            const offsetPosition = elementPosition - navbarHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            });
        }
    };

    return (
        <div>
            <h3 className="text-lg font-bold mb-4 text-[#26c6da]">{title}</h3>
            <ul className="space-y-3">
                {links.map(link => (
                    <li key={link.href}>
                        <a href={link.href} onClick={handleScrollClick} className="opacity-90 hover:opacity-100 hover:text-[#26c6da] hover:pl-1 transition-all">
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};
const Footer: React.FC = () => {
    const quickLinks = [
        { href: "#about", label: "About Workshop" },
        { href: "#syllabus", label: "Syllabus" },
        { href: "#projects", label: "Projects" },
        { href: "#contact", label: "Contact Us" },
    ];
    
    const legalLinks = [
        { href: "#", label: "Privacy Policy" },
        { href: "#", label: "Terms of Service" },
        { href: "#", label: "Refund Policy" },
    ];

    const socialLinks = [
        { href: "#", icon: "fab fa-facebook-f", label: "Facebook" },
        { href: "#", icon: "fab fa-twitter", label: "Twitter" },
        { href: "#", icon: "fab fa-linkedin-in", label: "LinkedIn" },
        { href: "#", icon: "fab fa-instagram", label: "Instagram" },
    ];

    return (
        <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-2 lg:col-span-1">
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#26c6da]"><i className="fas fa-microchip"></i>YoctoTutor</h3>
                        <p className="opacity-90 leading-relaxed">Empowering engineers with cutting-edge embedded systems and IoT training. Building the next generation of embedded systems professionals.</p>
                        <div className="flex gap-4 mt-6">
                            {socialLinks.map(link => (
                                <a key={link.label} href={link.href} aria-label={link.label} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all hover:bg-[#00acc1] hover:-translate-y-1">
                                    <i className={link.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>
                    <FooterLinkSection title="Quick Links" links={quickLinks} />
                    <FooterLinkSection title="Legal" links={legalLinks} />
                </div>
                <div className="pt-8 border-t border-white/10 text-center text-sm opacity-80">
                    <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

// --- Component Definitions End ---


const LinuxImx6ullWorkshop: React.FC<NavProps> = (props) => {
  return (
    <div className="bg-[#f5f5f5] text-[#333333] leading-relaxed">
      <Navbar {...props} currentPage="linux-imx6ull-workshop" />
      <main>
        <Hero />
        <About />
        <Syllabus />
        <Projects />
        <Benefits />
        <Prerequisites />
        <Pricing />
        <Testimonials />
        <CtaBlock />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default LinuxImx6ullWorkshop;
