import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-white/5 border-t pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Logo Column */}
          <div className="flex flex-col gap-4">
            <div className="flex gap-2.5 items-center">
              <div className="text-brand-sky">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="35"
                  height="35"
                  viewBox="0 0 35 35"
                  fill="none"
                >
                  <ellipse cx="26.7016" cy="8.3208" rx="5.93091" ry="5.93091" fill="#38BDF8" />
                  <ellipse cx="8.24985" cy="26.6261" rx="5.93091" ry="5.93091" fill="#38BDF8" />
                  <path
                    d="M22.4704 30.7544C24.7866 33.0706 28.4383 33.1742 30.7544 30.858C33.0706 28.5418 33.0706 24.7866 30.7544 22.4704C29.4631 21.1791 27.7245 20.6077 26.0373 20.7563L20.7563 26.0374C20.6077 27.7245 21.1791 29.4631 22.4704 30.7544Z"
                    fill="#38BDF8"
                  />
                  <path
                    d="M4.19376 4.19379C1.87759 6.50995 1.87759 10.2652 4.19375 12.5814C5.62535 14.013 7.60672 14.5597 9.45824 14.2216L14.2216 9.45828C14.5597 7.60675 14.0129 5.62538 12.5813 4.19379C10.2652 1.87762 6.50992 1.87762 4.19376 4.19379Z"
                    fill="#38BDF8"
                  />
                  <path
                    d="M18.0426 16.8C14.8699 13.5237 14.2382 7.50739 14.2382 7.50739L7.50739 14.2382C7.50739 14.2382 12.9517 14.2978 16.8 18.0426C20.6483 21.7873 20.7618 27.4926 20.7618 27.4926L27.4926 20.7618C27.4926 20.7618 21.2153 20.0762 18.0426 16.8Z"
                    fill="#38BDF8"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium text-white tracking-wider font-mono">
                NEURAL SYNTHETICS
              </span>
            </div>
            <p className="text-white/30 text-sm max-w-xs">
              Building the neural infrastructure for the autonomous enterprise.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <h4 className="text-white text-sm font-medium">Company</h4>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                About
              </Link>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                Careers
              </Link>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                Blog
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white text-sm font-medium">Services</h4>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                AI Agents
              </Link>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                Workflows
              </Link>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                Consulting
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white text-sm font-medium">Social</h4>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                Twitter
              </Link>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                LinkedIn
              </Link>
              <Link href="#" className="text-white/40 text-sm hover:text-brand-sky transition-colors">
                GitHub
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-xs text-white/20 font-mono">
            © 2026 Neural Synthetics LLC. All rights reserved.
          </span>
          <div className="flex gap-6">
            <Link href="#" className="text-white/20 text-xs hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-white/20 text-xs hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
