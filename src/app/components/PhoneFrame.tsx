/**
 * PhoneFrame Component
 * Wraps images in an iPhone 15 Pro mockup with Dynamic Island
 * Scaled to fit entirely within 16:10 aspect ratio containers
 */

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
}

export function PhoneFrame({ children, className = "" }: PhoneFrameProps) {
  return (
    <div className={`relative flex items-center justify-center h-full ${className}`}>
      {/* iPhone 15 Pro Frame - scaled to fit container */}
      <div className="relative" style={{ width: '180px', height: 'auto' }}>
        {/* Phone Body with rounded corners and bezels */}
        <div className="relative bg-black rounded-[32px] p-2 shadow-2xl">
          {/* Inner screen bezel */}
          <div className="relative bg-white rounded-[26px] overflow-hidden" style={{ aspectRatio: '9/19.5' }}>
            {/* Dynamic Island */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 bg-black rounded-full h-6 w-20 flex items-center justify-center">
              {/* Camera dot */}
              <div className="absolute left-4 w-1.5 h-1.5 rounded-full bg-gray-900/50" />
              {/* Speaker grille simulation */}
              <div className="w-10 h-0.5 rounded-full bg-gray-900/30" />
            </div>

            {/* Screen Content */}
            <div className="relative w-full h-full">
              {children}
            </div>
          </div>

          {/* Side Buttons */}
          {/* Volume buttons (left side) */}
          <div className="absolute left-0 top-16 w-0.5 h-4 bg-gray-800 rounded-r-sm -translate-x-full" />
          <div className="absolute left-0 top-22 w-0.5 h-4 bg-gray-800 rounded-r-sm -translate-x-full" />

          {/* Power button (right side) */}
          <div className="absolute right-0 top-18 w-0.5 h-8 bg-gray-800 rounded-l-sm translate-x-full" />
        </div>
      </div>
    </div>
  );
}
