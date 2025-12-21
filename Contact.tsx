
import React, { useState, FormEvent } from 'react';
import { NavProps } from './types';
import Navbar from './Navbar';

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
            />
        ) : (
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                className={`w-full p-3 border-2 rounded-lg font-sans transition-all ${error ? 'border-red-500' : 'border-gray-300 focus:border-[#00acc1] focus:ring-2 focus:ring-[#00acc1]/30'}`}
            />
        )}
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);


const Contact: React.FC<NavProps> = (props) => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    const validate = () => {
        let tempErrors = { name: '', email: '', subject: '', message: '' };
        let isValid = true;
        
        if (!formData.name) {
            isValid = false;
            tempErrors.name = 'Please enter your name';
        }
        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            isValid = false;
            tempErrors.email = 'Please enter a valid email';
        }
         if (!formData.subject) {
            isValid = false;
            tempErrors.subject = 'Please enter a subject';
        }
        if (!formData.message) {
            isValid = false;
            tempErrors.message = 'Please enter your message';
        }

        setErrors(tempErrors);
        return isValid;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log('Form submitted:', formData);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setIsSubmitted(false), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="bg-white text-[#333333] leading-relaxed">
            <Navbar {...props} currentPage="contact" />

            {/* Hero Section */}
            <section className="bg-[linear-gradient(135deg,_#1a237e_0%,_#0d47a1_50%,_#00acc1_100%)] text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201440%20320%22%3E%3Cpath%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%20d%3D%22M0%2C96L48%2C112C96%2C128%2C192%2C160%2C288%2C160C384%2C160%2C480%2C128%2C576%2C128C672%2C128%2C768%2C160%2C864%2C165.3C960%2C171%2C1056%2C149%2C1152%2C133.3C1248%2C117%2C1344%2C107%2C1392%2C101.3L1440%2C96L1440%2C320L1392%2C320C1344%2C320%2C1248%2C320%2C1152%2C320C1056%2C320%2C960%2C320%2C864%2C320C768%2C320%2C672%2C320%2C576%2C320C480%2C320%2C384%2C320%2C288%2C320C192%2C320%2C96%2C320%2C48%2C320L0%2C320Z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-cover bg-bottom opacity-30"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold">Get In Touch</h1>
                    <p className="text-xl md:text-2xl opacity-90 mt-4 max-w-3xl mx-auto">We'd love to hear from you. Reach out with any questions, partnership proposals, or workshop inquiries.</p>
                </div>
            </section>
            
            {/* Main Content */}
            <main className="py-20 bg-[#f5f5f5]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <h2 className="text-3xl font-bold text-[#1a237e] mb-6">Contact Information</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <i className="fas fa-map-marker-alt text-2xl text-[#ff6f00] mt-1"></i>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0d47a1]">Our Office</h3>
                                    <p className="text-gray-600">
                                        3rd floor, Plot#14, F92J+HQG,<br/>
                                        Rohini Layout Road, Behind Mehfil Restaurant,<br/>
                                        Hyderabad, Telangana 500081
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <i className="fas fa-envelope text-2xl text-[#ff6f00] mt-1"></i>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0d47a1]">Email Us</h3>
                                    <a href="mailto:info@yoctotutor.com" className="text-gray-600 hover:text-[#00acc1] transition-colors">info@yoctotutor.com</a>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <i className="fas fa-phone-alt text-2xl text-[#ff6f00] mt-1"></i>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0d47a1]">Call Us</h3>
                                    <p className="text-gray-600">+91 99666 35319</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 rounded-xl overflow-hidden shadow-md">
                            <iframe 
                                src="https://maps.google.com/maps?q=3rd+floor+Plot%2314+F92J%2BHQG+Rohini+Layout+Road,+Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                                width="100%" 
                                height="250" 
                                style={{ border: 0 }} 
                                allowFullScreen={false} 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Office Location"
                            ></iframe>
                        </div>
                    </div>
                    <form onSubmit={handleSubmit} noValidate className="bg-white p-8 rounded-2xl shadow-lg">
                        <h2 className="text-3xl font-bold text-[#1a237e] mb-6">Send Us a Message</h2>
                         {isSubmitted && (
                             <div className="mb-4 bg-green-100 border-l-4 border-green-500 text-green-700 p-4" role="alert">
                                <p className="font-bold">Message Sent!</p>
                                <p>Thank you for reaching out. We'll get back to you shortly.</p>
                            </div>
                        )}
                        <div className="space-y-6">
                            <FormField label="Full Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} required />
                            <FormField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required />
                            <FormField label="Subject" name="subject" value={formData.subject} onChange={handleChange} error={errors.subject} required />
                            <FormField label="Your Message" name="message" value={formData.message} onChange={handleChange} error={errors.message} required isTextArea />
                        </div>
                        <button type="submit" className="w-full mt-8 text-white font-bold py-4 px-6 rounded-lg bg-[linear-gradient(135deg,_#ff6f00_0%,_#ffa726_100%)] hover:shadow-lg hover:-translate-y-1 transition-all text-lg">
                            <i className="fas fa-paper-plane mr-2"></i> Send Message
                        </button>
                    </form>
                </div>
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

export default Contact;
