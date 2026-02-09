import { Facebook, Instagram, Linkedin, Mail, Twitter } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 py-12">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Brand */}
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold text-gray-900 tracking-tight">E-Cell MET</h3>
                    <p className="text-sm text-gray-500 mt-1">Instituting Innovation.</p>
                </div>

                {/* Socials */}
                <div className="flex gap-6">
                    <a href="https://www.instagram.com/ecell.met/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors"><Instagram size={20} /></a>
                    <a href="https://www.linkedin.com/company/ecell-met/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors"><Linkedin size={20} /></a>
                    <a href="https://x.com/Ecell_MetNashik" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors"><Twitter size={20} /></a>
                    <a href="mailto:support@ecellmet.tech" className="text-gray-400 hover:text-gold transition-colors"><Mail size={20} /></a>
                    <a href="https://www.facebook.com/met.ecell.3" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors"><Facebook size={20} /></a>
                </div>

                {/* Copyright */}
                <div className="text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} E-Cell MET. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
