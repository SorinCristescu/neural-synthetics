'use client'

import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="fixed -translate-x-1/2 flex shadow-black/50 transition-all duration-300 hover:border-white/20 hover:shadow-brand-sky/5 mx-6 lg:w-[90%] ml-auto mr-auto z-50 bg-gradient-to-br from-white/10 to-white/0 w-[95%] max-w-7xl ring-white/10 ring-1 rounded-full pt-3 pr-1.5 pb-3 pl-4 top-6 left-1/2 shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] backdrop-blur-xl items-center justify-between">
      {/* Logo Area */}
      <Link href="/" className="flex gap-2.5 font-mono mr-8 ml-4 gap-x-2.5 gap-y-2.5 items-center">
        <div className="relative flex items-center justify-center text-brand-sky">
          <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 35 35" fill="none">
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
      </Link>

      {/* Links (Hidden on small screens) */}
      <div className="hidden md:flex items-center gap-6 mr-8">
        <Link
          href="#services"
          className="text-xs font-medium text-white/50 hover:text-white transition-colors"
        >
          Services
        </Link>
        <Link
          href="#methodology"
          className="text-xs font-medium text-white/50 hover:text-white transition-colors"
        >
          Methodology
        </Link>
        <Link
          href="#studio"
          className="text-xs font-medium text-white/50 hover:text-white transition-colors"
        >
          Studio
        </Link>
        <Link
          href="#blog"
          className="hover:text-white transition-colors text-xs font-medium text-white/50"
        >
          Blog
        </Link>
      </div>

      {/* Mobile menu placeholder - can be enhanced later */}
      <div className="md:hidden" />
    </nav>
  )
}
