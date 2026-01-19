/**
 * BrowserFrame Component
 * Wraps images in a modern browser window mockup
 */

interface BrowserFrameProps {
  children: React.ReactNode;
  className?: string;
  url?: string;
}

export function BrowserFrame({ children, className = "", url }: BrowserFrameProps) {
  return (
    <div className={`relative flex items-center justify-center h-full ${className}`}>
      {/* Browser Window */}
      <div className="relative w-full max-w-4xl">
        {/* Browser Chrome */}
        <div className="relative bg-white rounded-t-lg shadow-2xl border border-gray-300">
          {/* Top Bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 rounded-t-lg border-b border-gray-300">
            {/* Window Controls */}
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>

            {/* Address Bar */}
            <div className="flex-1 mx-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-md border border-gray-300 text-xs text-gray-600">
                <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="truncate">{url || 'app.example.com'}</span>
              </div>
            </div>

            {/* Browser Icons (minimal) */}
            <div className="flex gap-1">
              <div className="w-6 h-6 rounded bg-gray-200" />
              <div className="w-6 h-6 rounded bg-gray-200" />
            </div>
          </div>

          {/* Content Area */}
          <div className="relative bg-white rounded-b-lg overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
