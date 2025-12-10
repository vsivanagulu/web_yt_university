
import React from 'react';
import { NavProps } from '../../types';
import Navbar from '../../Navbar';

// A more detailed, premium card for industrial workshops
const IndustrialTrainingCard: React.FC<{
    title: string;
    description: React.ReactNode;
    icon?: string;
    imageUrl?: string;
    tags: string[];
    isFeatured?: boolean;
    isComingSoon?: boolean;
    onClick?: () => void;
}> = ({ title, description, icon, imageUrl, tags, isFeatured, isComingSoon, onClick }) => {
    return (
        <div className={`bg-white rounded-2xl shadow-lg border-l-4 ${isFeatured ? 'border-blue-600' : 'border-blue-400'} transition-all duration-300 flex flex-col h-full group hover:shadow-2xl hover:-translate-y-2`}>
            {imageUrl && (
                <div className="w-full h-48 rounded-t-xl overflow-hidden relative">
                    <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    {isComingSoon && <span className="absolute top-2 right-2 bg-slate-700 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg">COMING SOON</span>}
                </div>
            )}
            
            <div className="p-8 flex flex-col flex-grow">
                 {!imageUrl && icon && (
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center text-4xl text-blue-600 mb-4 shadow-inner"><i className={icon}></i></div>
                 )}
                <h3 className="text-2xl font-bold text-blue-900 mb-3">{title}</h3>
                <div className="text-slate-600 mb-6 text-sm flex-grow">{description}</div>
                
                <div className="flex flex-wrap gap-2 mb-8">
                    {tags.map(tag => (
                        <span key={tag} className="bg-blue-100 text-blue-800 font-medium px-3 py-1 rounded-full text-xs">{tag}</span>
                    ))}
                </div>

                <button
                    onClick={onClick}
                    disabled={isComingSoon}
                    className={`w-full inline-block text-white font-bold text-base py-3 px-8 rounded-full shadow-lg transition-all mt-auto ${isComingSoon ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-xl hover:scale-105 transform'}`}
                >
                    {isComingSoon ? 'Coming Soon' : 'View Details'}
                </button>
            </div>
        </div>
    );
};

const IndustrialTrainings: React.FC<NavProps> = (props) => {
    const { onNavigateToIndustrialWorkshopDetails, onNavigateToRtosAdvancedWorkshop } = props;

    const industrialWorkshops = [
        {
            title: "Advanced STM32F4 for Industrial Control",
            description: <p>Go beyond IoT basics. Master advanced peripherals like DMA, and implement industrial protocols like CAN & Modbus for motor control and automation.</p>,
            imageUrl: "https://images.unsplash.com/photo-1567704279631-c5432c636d82?q=80&w=800&auto=format&fit=crop",
            tags: ['Advanced DMA', 'CAN Bus', 'Modbus', 'Motor Control'],
            isFeatured: true,
            onClick: onNavigateToIndustrialWorkshopDetails
        },
        {
            title: "Advanced RTOS Training",
            description: <p>Go beyond RTOS basics. Learn advanced concepts like design patterns, complex synchronization, memory management, and debugging multi-threaded issues for robust systems.</p>,
            imageUrl: "https://images.unsplash.com/photo-1554497349-98212793a479?q=80&w=800&auto=format&fit=crop",
            tags: ['RTOS Patterns', 'Event Groups', 'Memory', 'Debugging'],
            onClick: onNavigateToRtosAdvancedWorkshop
        }
    ];

    return (
        <div className="bg-slate-100 text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="industrial-workshop" />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-slate-700 to-blue-900 text-white py-24 sm:py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2220%22%20height=%2220%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cdefs%3E%3Cpattern%20id=%22grid%22%20width=%2220%22%20height=%2220%22%20patternUnits=%22userSpaceOnUse%22%3E%3Cpath%20d=%22M%2020%200%20L%200%200%200%2020%22%20fill=%22none%22%20stroke=%22rgba(255,255,255,0.1)%22%20stroke-width=%221%22/%3E%3C/pattern%3E%3C/defs%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20fill=%22url(%23grid)%22/%3E%3C/svg%3E')] opacity-50"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Industrial Trainings</h1>
                    <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
                        Master the technologies powering modern factories, automotive systems, and robotics. From industrial protocols to real-time control, build the skills for a core engineering career.
                    </p>
                </div>
            </section>
            
            {/* Training Paths Section */}
            <section id="training-paths" className="py-20 bg-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-blue-900 mb-2 relative inline-block">
                            Our Industrial Training Paths
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-blue-600 rounded-full"></span>
                        </h2>
                        <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto">Specialized training designed for the demands of industrial, automotive, and safety-critical applications.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {industrialWorkshops.map((workshop, index) => (
                           <IndustrialTrainingCard key={index} {...workshop} />
                       ))}
                    </div>
                </div>
            </section>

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

export default IndustrialTrainings;
