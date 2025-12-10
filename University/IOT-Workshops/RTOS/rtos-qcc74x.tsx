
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
    { icon: 'fas fa-tasks', title: 'FreeRTOS Mastery', description: 'Understand the core principles of an RTOS on a low-power wireless SoC' },
    { icon: 'fab fa-bluetooth-b', title: 'Multi-Threaded BLE', description: 'Learn to manage the Bluetooth LE stack in a dedicated task for robust applications' },
    { icon: 'fas fa-sync-alt', title: 'Synchronization Primitives', description: 'Master mutexes and semaphores to manage shared resources like BLE characteristics' },
    { icon: 'fas fa-battery-half', title: 'Low-Power RTOS Design', description: 'Implement task-based designs that work with the SoC\'s deep sleep modes' },
    { icon: 'fas fa-award', title: 'Certification', description: 'Receive a certificate of completion to enhance your professional profile' },
    { icon: 'fas fa-cogs', title: 'Qualcomm SDK', description: 'Become proficient with the FreeRTOS integration in the Qualcomm SDK' },
];

const TARGET_AUDIENCE: Audience[] = [
    { icon: 'fas fa-user-graduate', text: 'Engineers with QCC74x bare-metal experience' },
    { icon: 'fas fa-laptop-code', text: 'Embedded developers building complex BLE devices' },
    { icon: 'fas fa-mobile-alt', text: 'Wearable and smart device engineers' },
    { icon: 'fas fa-broadcast-tower', text: 'Wireless firmware developers' },
    { icon: 'fas fa-battery-full', text: 'Developers of battery-powered IoT products' },
    { icon: 'fas fa-user-tie', text: 'Professionals seeking to master low-power RTOS' },
];

const SYLLABUS_MODULES: SyllabusModule[] = [
    { title: 'Module 1: Introduction to Real-Time Operating Systems (RTOS)', topics: ['Why RTOS is crucial for complex wireless applications', 'Bare-metal vs. RTOS for BLE', 'Key concepts: tasks, scheduling, preemption'] },
    { title: 'Module 2: Setting up FreeRTOS with Qualcomm SDK', isHandsOn: true, topics: ['Integrating FreeRTOS into a QCC74x project', 'Configuration for low-power operation', 'Hands-on: Get the FreeRTOS kernel running on the QCC74x'] },
    { title: 'Module 3: Task Management for Low Power', isHandsOn: true, topics: ['Creating and managing tasks', 'Task priorities and scheduling', 'Designing tasks to allow for deep sleep', 'Hands-on: Run multiple tasks concurrently while monitoring power consumption'], image: { icon: '🚦', caption: 'Task Scheduling' } },
    { title: 'Module 4: Resource Management with Mutexes', isHandsOn: true, topics: ['The critical section problem in BLE', 'Using mutexes to protect access to shared data and peripherals', 'Hands-on: Safely update a BLE characteristic from multiple tasks'], image: { icon: '🔒', caption: 'Synchronization' } },
    { title: 'Module 5: Inter-Task Communication with Queues', isHandsOn: true, topics: ['Decoupling tasks with message queues', 'Sending sensor data from a hardware task to a BLE task', 'Buffer management with queues', 'Hands-on: A sensor task sends data to a BLE notification task'], image: { icon: '📨', caption: 'Data Queues' } },
    { title: 'Module 6: Managing the BLE Stack in a Task', topics: ['Best practices for running protocol stacks in an RTOS', 'Handling BLE events (connect, disconnect, notifications)', 'Isolating application logic from the BLE stack'] },
    { title: 'Module 7: Software Timers & Interrupt Management', isHandsOn: true, topics: ['Using FreeRTOS software timers for periodic events', 'Managing hardware interrupts in an RTOS environment', 'Hands-on: Use a software timer to periodically send a BLE notification'] },
    { title: 'Module 8: System-Level Power Management', isHandsOn: true, topics: ['How FreeRTOS Tickless Idle works', 'Coordinating tasks to maximize sleep time', 'Debugging power consumption issues in a multi-threaded system', 'Hands-on: Build and measure a truly low-power, multi-threaded BLE sensor'], image: { icon: '🔋', caption: 'Tickless Idle Mode' } },
    { title: 'Module 9: Final Project: Real-Time Low-Power BLE Sensor', isHandsOn: true, topics: ['Design and build a complete multi-threaded BLE device', 'Integrate sensors, low-power modes, and RTOS primitives', 'System-level debugging and validation'] },
];

const WORKSHOP_PROJECTS: Project[] = [
    { icon: '💡', title: 'Multi-Tasking BLE Peripheral', description: 'Build a BLE device where one task handles advertising and connections, while another task blinks an LED independently.' },
    { icon: '🔒', title: 'Thread-Safe BLE Characteristic', description: 'Use a mutex to allow multiple tasks to safely read from and write to a single BLE characteristic without data corruption.' },
    { icon: '📨', title: 'Sensor-to-BLE Data Queue', description: 'Create a system where a high-priority task reads a sensor and sends the data to a lower-priority task that handles BLE notifications.' },
    { icon: '📊', title: 'Low-Power Real-Time BLE Sensor', description: 'The final project: a battery-optimized, multi-threaded device that sleeps when idle, wakes on events, and manages BLE communication.' },
];

const WORKSHOP_BENEFITS: Benefit[] = [
    { icon: 'fas fa-sitemap', text: 'Ability to architect complex, low-power wireless firmware' },
    { icon: 'fab fa-bluetooth-b', text: 'Master a critical skill for advanced BLE product development' },
    { icon: 'fas fa-certificate', text: 'Certificate of completion to boost your resume' },
    { icon: 'fas fa-book', text: 'Course materials and complete code examples for QCC74x' },
    { icon: 'fas fa-user-graduate', text: 'Expert guidance on debugging multi-threaded wireless systems' },
    { icon: 'fas fa-project-diagram', text: 'Build a portfolio with a sophisticated low-power RTOS project' },
    { icon: 'fas fa-rocket', text: 'Accelerate your career in the competitive wearables and IoT markets' },
];

const PRICING_TIERS: PricingTier[] = [
    { title: 'Early Bird', description: 'Early Bird Special', originalPrice: 7999, discountedPrice: 1999, savingsPercentage: 75, features: ['Full 1-day workshop', 'Course materials and code examples', 'Certificate of completion', 'Welcome kit with resources'], badge: 'Limited Slots' },
    { title: 'Standard', description: 'Standard Registration', originalPrice: 9999, discountedPrice: 2499, savingsPercentage: 75, features: ['Full 1-day workshop', 'Course materials and code examples', 'Certificate of completion', 'Welcome kit with resources', 'Lifetime access to workshop recordings', 'Email support for 1 month'], isPopular: true, badge: 'Most Popular' },
    { title: 'Premium', description: 'Premium Package', originalPrice: 12999, discountedPrice: 2999, savingsPercentage: 77, features: ['Full 1-day workshop', 'Course materials and code examples', 'Certificate of completion', 'Welcome kit with resources', 'Lifetime access to workshop recordings', 'Email support for 6 months', 'One-on-one mentoring session (1 hour)', 'Additional advanced topics resources', 'Priority access to future workshops'], badge: 'Premium' },
];

const TESTIMONIALS: Testimonial[] = [
    { name: 'Aditi Rao', role: 'Wearables Firmware Engineer', quote: "Finally, an RTOS course that understands the challenges of low-power wireless. Learning to manage the BLE stack in a task while optimizing for battery was a game-changer. Excellent content!" },
    { name: 'Ben Carter', role: 'Smart Sensor Developer', quote: "I was struggling with managing multiple sensors and BLE on a single-threaded application. This workshop provided the exact architecture I needed. The hands-on projects were incredibly practical." },
    { name: 'Chen Wei', role: 'IoT Solutions Architect', quote: "Understanding how FreeRTOS and Tickless Idle work on a real wireless SoC is invaluable. This is a must-attend course for anyone serious about professional IoT product development." },
];

const FAQ_ITEMS: FaqItem[] = [
    { q: "Do I need the 'Embedded IoT using QCC74x' workshop first?", a: "Yes, it is highly recommended. This is an advanced course that assumes you are already comfortable with the QCC74x SDK, basic peripherals, and bare-metal BLE concepts covered in our introductory workshop." },
    { q: "How does an RTOS affect battery life?", a: "When used correctly with features like Tickless Idle, an RTOS can actually improve battery life. It allows the system to efficiently manage tasks and enter deep sleep modes whenever there is no work to be done, which is harder to orchestrate in a bare-metal super-loop." },
    { q: "Is it difficult to manage a BLE stack within an RTOS?", a: "It introduces new concepts, but it's a much more robust way to build applications. We dedicate a module to the best practices for isolating the BLE stack in its own task, which makes the rest of your application code cleaner and more reliable." },
    { q: "What hardware is used?", a: "We will use the same Qualcomm QCC74x development boards as the introductory workshop, so you can build upon what you've learned." },
    { q: "What should I bring to the workshop?", a: "Please bring your own laptop. All software tools (Qualcomm SDK) are free and we will help with setup. All hardware will be provided for use during the workshop." },
];

const PREREQUISITES: Prerequisite[] = [
    { icon: 'fas fa-code', text: 'Strong knowledge of C programming' },
    { icon: 'fab fa-bluetooth-b', text: 'Hands-on experience with QCC74x bare-metal programming and BLE' },
    { icon: 'fas fa-book', text: 'Completion of our "Embedded IoT using QCC74x" workshop is highly recommended' },
    { icon: 'fas fa-brain', text: 'A desire to build more complex and robust wireless IoT devices' },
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Advanced FreeRTOS for IoT with QCC74x</h1>
            <p className="text-xl mb-8 opacity-95">Master FreeRTOS for Complex, Low-Power BLE Applications</p>
            
            <div className="flex justify-center md:justify-start flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <i className="fas fa-tasks text-[#ffa726]"></i>
                <span>FreeRTOS</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <i className="fab fa-bluetooth-b text-[#ffa726]"></i>
                <span>Bluetooth LE</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <i className="fas fa-battery-half text-[#ffa726]"></i>
                <span>Low-Power</span>
              </div>
            </div>
            
            <a href="#contact" onClick={handleScrollClick} className="inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
              Register Now <i className="fas fa-arrow-right ml-2"></i>
            </a>
          </div>
          
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl p-8 shadow-lg text-center hover:scale-105 transition-transform duration-300">
              <div className="w-full h-72 bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] rounded-xl flex items-center justify-center text-7xl mb-4 shadow-inner"><i className="fas fa-sitemap"></i></div>
              <div className="text-lg font-semibold opacity-95">Real-Time Wireless Systems</div>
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
        <SectionHeader title="About the Workshop" subtitle="Go beyond basic BLE and build sophisticated, multi-threaded wireless applications." />
        
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
          <div className="space-y-4 text-gray-600 leading-8">
            <p>This advanced 1-day workshop is for engineers who want to build complex, battery-powered IoT devices. We focus on using a Real-Time Operating System (RTOS) to manage the complexities of wireless communication and application logic on the power-efficient Qualcomm QCC74x platform.</p>
            <p>You'll learn how to structure your application into independent tasks, manage the Bluetooth LE stack without blocking your main code, and use RTOS features to maximize battery life. We'll cover essential concepts like mutexes for protecting shared data and queues for reliable communication between tasks.</p>
             <p>Our expert instructors will guide you through building a complete, multi-threaded BLE sensor node. You will leave this workshop with the ability to architect robust, scalable firmware for the next generation of wearables, smart sensors, and other low-power IoT products.</p>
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
        <SectionHeader title="Detailed Syllabus" subtitle="From RTOS theory to a complete, low-power multi-threaded BLE application" />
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
                <SectionHeader title="Workshop Projects" subtitle="Apply RTOS concepts with these hands-on BLE projects" />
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
                                <div className="w-full h-64 bg-white/15 rounded-xl flex items-center justify-center text-8xl mb-4 shadow-inner">🚀</div>
                                <div className="text-lg font-semibold opacity-95 text-white">NXP FRDM-MCXA344</div>
                            </div>
                        </div>
                        <div className="text-white text-center md:text-left">
                            <h2 className="text-4xl font-bold mb-4">Ready to Build Secure RTOS Systems?</h2>
                            <p className="text-xl mb-8 opacity-95">
                                Elevate your skills by learning to build complex, secure, multi-threaded embedded systems. Limited seats available for this advanced workshop!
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


const RtosFrdmMcxa344Workshop: React.FC<NavProps> = (props) => {
  return (
    <div className="bg-[#f5f5f5] text-[#333333] leading-relaxed">
      <Navbar {...props} currentPage="rtos-frdm-mcxa344-workshop" />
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

export default RtosFrdmMcxa344Workshop;
