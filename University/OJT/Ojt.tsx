
import React from 'react';
import { NavProps } from '../../types';
import Navbar from '../../Navbar';

// New component for the detailed OJT program block
const OjtProgramBlock: React.FC<{
    title: string;
    description: string;
    icon: string;
    skills: string[];
    action: () => void;
    imageRight?: boolean;
}> = ({ title, description, icon, skills, action, imageRight = false }) => (
    <div className={`bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2 items-center gap-8 ${imageRight ? 'md:grid-cols-[2fr_1fr]' : 'md:grid-cols-[1fr_2fr]'}`}>
        <div className={`p-8 text-center bg-gray-100 flex flex-col items-center justify-center h-full ${imageRight ? 'md:order-2' : ''}`}>
            <div className="w-32 h-32 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-full flex items-center justify-center text-6xl text-white mb-4 shadow-lg">
                <i className={icon}></i>
            </div>
            <h3 className="text-3xl font-bold text-[#0d47a1]">{title}</h3>
        </div>
        <div className={`p-8 ${imageRight ? 'md:order-1' : ''}`}>
            <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
            <h4 className="font-bold text-[#1a237e] mb-3">Key Skills You'll Master:</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 mb-8">
                {skills.map(skill => (
                    <li key={skill} className="flex items-start gap-2 text-gray-700">
                        <i className="fas fa-check-circle text-[#00acc1] mt-1"></i>
                        <span>{skill}</span>
                    </li>
                ))}
            </ul>
            <button
                onClick={action}
                className="inline-block text-white font-bold text-base py-3 px-8 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] hover:shadow-xl hover:-translate-y-1 transition-all"
            >
                View Full Curriculum <i className="fas fa-arrow-right ml-2"></i>
            </button>
        </div>
    </div>
);


const Ojt: React.FC<NavProps> = (props) => {
    const { onNavigateToOjtEmbeddedSystems, onNavigateToOjtEmbeddedLinux, onNavigateToContact } = props;
    
    const benefits = [
        { icon: 'fas fa-briefcase', title: 'Real Industry Projects', description: 'Work on live projects that mirror the challenges of a real job in IoT, automotive, and consumer electronics.' },
        { icon: 'fas fa-chalkboard-teacher', title: 'Expert 1-on-1 Mentorship', description: 'Get personalized guidance from experienced industry professionals who have worked at top tech companies.' },
        { icon: 'fas fa-project-diagram', title: 'High-Impact Portfolio', description: 'Build a robust portfolio with projects in RTOS, protocol stacks, and peripheral drivers.' },
        { icon: 'fas fa-trophy', title: '100% Placement Asst.', description: 'We help you with resumes, mock interviews, and connections to our network of hiring partners.' },
    ];
    
    const clients = [
      { name: "Qualcomm", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/52/This_is_the_Qualcomm_logo_as_of_2018.svg/200px-This_is_the_Qualcomm_logo_as_of_2018.svg.png"},
      { name: "NVIDIA", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6c/Nvidia_logo.svg/200px-Nvidia_logo.svg.png" },
      { name: "Bosch", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bosch-logo.svg/200px-Bosch-logo.svg.png" },
      { name: "Samsung", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/200px-Samsung_Logo.svg.png" },
      { name: "Intel", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Intel_logo_%282020%2C_dark_blue%29.svg/200px-Intel_logo_%282020%2C_dark_blue%29.svg.png" },
      { name: "AMD", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/AMD_Logo.svg/200px-AMD_Logo.svg.png" },
    ];

    return (
        <div className="bg-gray-50 text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="ojt" />

            {/* Hero Section */}
            <section className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-20 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%2FviewBox%3D%220%200%201440%20320%22%3E%3Cpath%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%20d%3D%22M0%2C96L48%2C112C96%2C128%2C192%2C160%2C288%2C160C384%2C160%2C480%2C128%2C576%2C128C672%2C128%2C768%2C160%2C864%2C165.3C960%2C171%2C1056%2C149%2C1152%2C133.3C1248%2C117%2C1344%2C107%2C1392%2C101.3L1440%2C96L1440%2C320L1392%2C320C1344%2C320%2C1248%2C320%2C1152%2C320C1056%2C320%2C960%2C320%2C864%2C320C768%2C320%2C672%2C320%2C576%2C320C480%2C320%2C384%2C320%2C288%2C320C192%2C320%2C96%2C320%2C48%2C320L0%2C320Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-cover bg-bottom opacity-30"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold">On-the-Job Training (OJT)</h1>
                    <p className="text-xl md:text-2xl opacity-90 mt-4 max-w-3xl mx-auto">Our 6-month intensive programs are designed to transform you into a job-ready, industry-level embedded engineer.</p>
                </div>
            </section>
            
            {/* Benefits Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                            The YoctoTutor OJT Advantage
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                        </h2>
                        <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">We don't just teach. We build careers by providing the exact skills and experience the industry demands.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map(item => (
                            <div key={item.title} className="bg-gray-50 p-8 rounded-2xl text-center border-b-4 border-transparent hover:border-[#00acc1] hover:-translate-y-2 transition-all shadow-sm hover:shadow-lg">
                                <div className="w-20 h-20 bg-[linear-gradient(135deg,_#1a237e,_#00acc1)] rounded-full flex items-center justify-center mx-auto mb-4 text-4xl text-white">
                                    <i className={item.icon}></i>
                                </div>
                                <h3 className="text-xl font-bold text-[#0d47a1] mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Main Content */}
            <main className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                            Our OJT Programs
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                        </h2>
                        <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">Choose your specialization and become an expert in either microcontroller-based systems or advanced Embedded Linux development.</p>
                    </div>
                    <div className="space-y-16">
                        <OjtProgramBlock 
                            title="OJT in Embedded Systems"
                            description="Dive deep into the world of microcontrollers. This program covers everything from writing bare-metal drivers from scratch to building complex, multi-threaded IoT products using a Real-Time Operating System (RTOS)."
                            icon="fas fa-microchip"
                            skills={['Advanced C', 'Bare-Metal Drivers', 'FreeRTOS', 'IoT Protocols (MQTT)', 'ARM Architecture', 'System Integration']}
                            action={onNavigateToOjtEmbeddedSystems}
                            imageRight={true}
                        />
                        <OjtProgramBlock 
                            title="OJT in Embedded Linux"
                            description="Master the complexities of application processors. This program takes you through the entire professional workflow, from board bring-up and kernel porting to writing device drivers and building custom Linux distributions with Yocto."
                            icon="fab fa-linux"
                            skills={['U-Boot & Kernel', 'Device Drivers', 'Yocto Project', 'Device Tree', 'Board Bring-up', 'System Debugging']}
                            action={onNavigateToOjtEmbeddedLinux}
                        />
                    </div>
                </div>
            </main>
            
            {/* Job Guarantee Section - Full Width Background */}
            <section id="job-guarantee" className="py-20 bg-gradient-to-r from-cyan-100 to-blue-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                        <i className="fas fa-user-tie text-5xl text-[#0d47a1]"></i>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1a237e] mb-4">
                        Looking for a JOB GUARANTEE Program?
                    </h2>
                    <p className="text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
                        We offer specialized, intensive programs with a job guarantee for eligible candidates. These programs have a different curriculum and a rigorous selection process. Contact us to learn more about the eligibility criteria and how to apply.
                    </p>
                    <button
                        onClick={onNavigateToContact}
                        className="inline-block text-white font-bold text-lg py-4 px-12 rounded-full bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                        Contact Us for Details <i className="fas fa-arrow-right ml-2"></i>
                    </button>
                </div>
            </section>

            {/* Hiring Partners Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-[#1a237e] mb-2 relative inline-block">
                            Our Graduates Work At
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] rounded-full"></span>
                        </h2>
                        <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">We have strong connections with top product companies that recognize the value of our intensive training.</p>
                    </div>
                    <div className="flex flex-wrap justify-center items-center gap-x-12 sm:gap-x-16 gap-y-8">
                        {clients.map(client => (
                            <img 
                                key={client.name} 
                                src={client.logo} 
                                alt={`${client.name} logo`}
                                className="h-10 md:h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" 
                            />
                        ))}
                    </div>
                </div>
            </section>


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

export default Ojt;
