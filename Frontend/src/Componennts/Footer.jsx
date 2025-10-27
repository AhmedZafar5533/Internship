import {
  Shield,
  Mail,
  Phone,
  MapPin,
  Clock,
  Users,
  Scale,
  ChevronRight,
  Globe,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const legalLinks = [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Disclaimer", href: "/disclaimer" },
  ];

  const supportLinks = [
    { name: "FAQs", href: "/faq" },
    { name: "Contact Support", href: "/support" },
  ];

  return (
    <footer className="bg-gradient-to-t from-blue-900 to-blue-800 text-gray-100">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Organization Info */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 flex items-center justify-center bg-white rounded-lg shadow-md">
              <Shield className="text-blue-800 w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">GovPortal</h2>
              <p className="text-gray-200">Citizen Services</p>
            </div>
          </div>
          <p className="text-gray-200 leading-relaxed">
            Your trusted gateway to government services. Secure, accessible, and
            efficient digital services for all citizens.
          </p>
        </div>

        {/* Support & Help */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <Users className="text-blue-400 mr-2" /> Support & Help
          </h3>
          <ul className="space-y-3 text-gray-200">
            {supportLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="flex items-center hover:text-blue-300 transition-colors"
                >
                  <ChevronRight size={14} className="mr-1 text-gray-400" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <Scale className="text-blue-400 mr-2" /> Legal
          </h3>
          <ul className="space-y-3 text-gray-200">
            {legalLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-blue-300 transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <Globe className="text-blue-400 mr-2" /> Contact
          </h3>
          <div className="space-y-3 text-gray-200 text-sm">
            <div className="flex items-center space-x-2">
              <Phone className="text-blue-400" /> <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="text-blue-400" />{" "}
              <span>support@govportal.gov</span>
            </div>
            <div className="flex items-start space-x-2">
              <MapPin className="text-blue-400 mt-0.5" />
              <span>
                123 Government Street <br />
                Capitol City, ST 12345
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-blue-700"></div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0 text-gray-200">
        <p className="text-sm">
          © {currentYear} GovPortal. All rights reserved.
        </p>
        <div className="flex space-x-6">
          {legalLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-blue-300 text-sm transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
