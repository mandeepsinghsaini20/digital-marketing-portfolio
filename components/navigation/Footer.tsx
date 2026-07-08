import Link from 'next/link'
import {
  Mail,
  Phone,
  ArrowRight,
} from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Services: [
      { label: 'AI-Assisted SEO', href: '/services#ai-seo' },
      { label: 'On-Page SEO', href: '/services#on-page' },
      { label: 'Off-Page SEO', href: '/services#off-page' },
      { label: 'Technical SEO', href: '/services#technical' },
    ],
    Resources: [
      { label: 'Blog', href: '/blog' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'FAQ', href: '/services#faq' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Contact', href: '/contact' },
    ],
  }

  const contact = {
    email: 'dmmandeepsingh@gmail.com',
    phone: '+91 8837568784',
  }

  return (
    <footer className="bg-background-cyber border-t border-purple-cyber">
      {/* Newsletter */}
      <div className="border-b border-purple-cyber">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-heading-cyber text-2xl font-bold mb-2">
                Stay Updated
              </h3>
              <p className="text-body-cyber">
                Subscribe to receive latest insights on SEO and digital
                marketing trends.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 gradient-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">MS</span>
              </div>
              <div>
                <p className="text-heading-cyber font-bold text-sm">Mandeep</p>
                <p className="text-body-cyber text-xs">Singh</p>
              </div>
            </Link>
            <p className="text-body-cyber text-sm leading-relaxed">
              Premium AI-assisted SEO and digital marketing services for
              businesses that want to grow online.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-heading-cyber font-semibold text-sm mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-cyber hover:text-[#C084FC] text-sm smooth-transition flex items-center gap-1"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-heading-cyber font-semibold text-sm mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-body-cyber hover:text-[#C084FC] text-sm smooth-transition flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-body-cyber hover:text-[#C084FC] text-sm smooth-transition flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-cyber pt-8 text-center">
          <p className="text-body-cyber text-sm">
            &copy; {currentYear} Mandeep Singh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
