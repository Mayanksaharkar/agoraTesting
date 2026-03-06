import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const quickLinks = [
  { label: 'Home', path: '/user/home' },
  { label: 'Astrologers', path: '/user/astrologers' },
  { label: 'Horoscope', path: '/user/horoscope' },
  { label: 'Blogs', path: '/user/blogs' },
];

const legalLinks = [
  { label: 'Privacy Policy', path: '#' },
  { label: 'Terms of Service', path: '#' },
  { label: 'Refund Policy', path: '#' },
];

const serviceLinks = [
  { label: 'Voice Call', path: '/user/astrologers' },
  { label: 'Video Call', path: '/user/astrologers' },
  { label: 'Chat', path: '/user/chat' },
  { label: 'Remedies', path: '/user/remedies' },
];

export default function UserFooter() {
  const navigate = useNavigate();

  return (
    <footer className="bg-emerald-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg">Ek Bhavishya</span>
            </div>
            <p className="text-emerald-300 text-sm leading-relaxed">
              India's trusted astrology platform. Get guidance from expert astrologers.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-4">
              {['facebook', 'twitter', 'instagram', 'youtube'].map(s => (
                <div key={s} className="w-8 h-8 rounded-full bg-emerald-800 flex items-center justify-center hover:bg-emerald-700 cursor-pointer transition-colors">
                  <span className="text-xs text-emerald-300 capitalize">{s[0].toUpperCase()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-3 text-emerald-200">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(l => (
                <li key={l.label}>
                  <button
                    onClick={() => navigate(l.path)}
                    className="text-sm text-emerald-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm mb-3 text-emerald-200">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map(l => (
                <li key={l.label}>
                  <button
                    onClick={() => navigate(l.path)}
                    className="text-sm text-emerald-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm mb-3 text-emerald-200">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map(l => (
                <li key={l.label}>
                  <button
                    onClick={() => navigate(l.path)}
                    className="text-sm text-emerald-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <h4 className="font-semibold text-sm mb-2 text-emerald-200">Contact</h4>
              <p className="text-sm text-emerald-400">support@ekbhavishya.com</p>
              <p className="text-sm text-emerald-400">+91 98765 43210</p>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-800 mt-8 pt-6 text-center">
          <p className="text-sm text-emerald-500">
            &copy; {new Date().getFullYear()} Ek Bhavishya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
