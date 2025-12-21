
import React from 'react';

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
        <div className="w-full">
            <h3 className="text-lg font-bold mb-6 text-[#26c6da] border-b border-white/10 pb-2">{title}</h3>
            <ul className="space-y-4">
                {links.map(link => (
                    <li key={link.href}>
                        <a href={link.href} onClick={handleScrollClick} className="text-gray-300 hover:text-[#26c6da] transition-all duration-200 flex items-center group">
                            <span className="w-0 group-hover:w-2 h-0.5 bg-[#26c6da] mr-0 transition-all duration-200"></span>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const UnivFooter: React.FC = () => {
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
        <footer className="bg-[#0a0f2c] text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-white/5 mt-auto">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="flex flex-col w-full">
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#26c6da]">
                            <i className="fas fa-microchip"></i>YoctoTutor
                        </h3>
                        <p className="text-gray-300 leading-relaxed text-base mb-8 w-full">
                            Empowering engineers with cutting-edge embedded systems and IoT training. We bridge the gap between academic theory and industry reality through hands-on mastery of modern hardware platforms.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map(link => (
                                <a key={link.label} href={link.href} aria-label={link.label} className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center transition-all duration-300 hover:bg-[#26c6da] hover:text-[#0a0f2c] hover:-translate-y-1 border border-white/10 hover:border-[#26c6da]">
                                    <i className={link.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links 1 */}
                    <FooterLinkSection title="Explore" links={quickLinks} />

                    {/* Links 2 */}
                    <FooterLinkSection title="Support" links={legalLinks} />

                    {/* Contact Section */}
                    <div className="w-full">
                        <h3 className="text-lg font-bold mb-6 text-[#26c6da] border-b border-white/10 pb-2">Contact Us</h3>
                        <ul className="space-y-5 text-gray-300 text-sm">
                            <li className="flex items-start gap-4">
                                <div className="w-8 h-8 bg-white/5 rounded-md flex items-center justify-center flex-shrink-0 mt-1">
                                    <i className="fas fa-map-marker-alt text-[#26c6da]"></i>
                                </div>
                                <span className="leading-relaxed">3rd floor, Plot#14, F92J+HQG, Rohini Layout Road, Hyderabad, Telangana 500081</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-8 h-8 bg-white/5 rounded-md flex items-center justify-center flex-shrink-0">
                                    <i className="fas fa-phone-alt text-[#26c6da]"></i>
                                </div>
                                <span className="font-medium">+91 99666 35319</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-8 h-8 bg-white/5 rounded-md flex items-center justify-center flex-shrink-0">
                                    <i className="fas fa-envelope text-[#26c6da]"></i>
                                </div>
                                <a href="mailto:info@yoctotutor.com" className="hover:text-[#26c6da] transition-colors break-all">info@yoctotutor.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} YoctoTutor. Built for the next generation of engineers.</p>
                </div>
            </div>
        </footer>
    );
};

export default UnivFooter;
