import { Link } from 'react-router-dom';
import { RiCarLine } from 'react-icons/ri';
import { FiGithub, FiTwitter, FiInstagram, FiMail } from 'react-icons/fi';

const Footer = () => (
  <footer className="bg-slate-900 border-t border-slate-700/50 mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <RiCarLine className="text-white text-lg" />
            </div>
            <span className="text-xl font-bold text-gradient">DriveEase</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Premium car rental experience. Explore our fleet of luxury and everyday vehicles — rent with confidence.
          </p>
          <div className="flex gap-4 mt-6">
            {[FiGithub, FiTwitter, FiInstagram, FiMail].map((Icon, i) => (
              <button key={i} className="w-9 h-9 bg-slate-700/50 hover:bg-blue-600/30 border border-slate-600/50 hover:border-blue-500/50 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-400 transition-all duration-200">
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {['Home', 'Browse Cars', 'My Bookings', 'About Us'].map((l) => (
              <li key={l}>
                <Link to="/" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h4>
          <ul className="space-y-2">
            {['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact Us'].map((l) => (
              <li key={l}>
                <Link to="/" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">{l}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-xs">© {new Date().getFullYear()} DriveEase. All rights reserved.</p>
        <p className="text-slate-500 text-xs">Built with ❤️ using React & Tailwind CSS</p>
      </div>
    </div>
  </footer>
);

export default Footer;
