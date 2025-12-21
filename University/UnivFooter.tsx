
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
        <footer className="bg-[#1a237e] text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8 mt-auto">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-2 lg:col-span-1">
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#26c6da]">
                            <i className="fas fa-microchip"></i>YoctoTutor
                        </h3>
                        <p className="opacity-90 leading-relaxed">
                            Empowering engineers with cutting-edge embedded systems and IoT training. Building the next generation of embedded systems professionals.
                        </p>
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
                    <div>
                        <h3 className="text-lg font-bold mb-4 text-[#26c6da]">Contact Us</h3>
                        <ul className="space-y-3 opacity-90 text-sm">
                            <li className="flex items-start gap-3">
                                <i className="fas fa-map-marker-alt mt-1 text-[#26c6da]"></i>
                                <span>3rd floor, Plot#14, F92J+HQG, Rohini Layout Road, Behind Mehfil Restaurant, Hyderabad, Telangana 500081</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <i className="fas fa-phone-alt text-[#26c6da]"></i>
                                <span>+91 99666 35319</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <i className="fas fa-envelope text-[#26c6da]"></i>
                                <a href="mailto:info@yoctotutor.com" className="hover:text-[#26c6da] transition-colors">info@yoctotutor.com</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/10 text-center text-sm opacity-80">
                    <p>&copy; {new Date().getFullYear()} YoctoTutor. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default UnivFooter;
