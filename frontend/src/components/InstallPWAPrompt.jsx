import { useState, useEffect } from 'react';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import { X } from 'lucide-react'; // If you have lucide-react, otherwise use any icon

export default function InstallPWAPrompt() {
  const { isInstallable, promptInstall } = useInstallPrompt();
  const [showPrompt, setShowPrompt] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if user already dismissed the prompt
    const dismissed = localStorage.getItem('pwa-install-dismissed');
    if (dismissed) {
      setIsDismissed(true);
      return;
    }

    // Show prompt after 5 seconds if installable
    if (isInstallable && !isDismissed) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isInstallable, isDismissed]);

  const handleInstall = async () => {
    const accepted = await promptInstall();
    if (accepted) {
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('pwa-install-dismissed', 'true');
    setIsDismissed(true);
  };

  const handleLater = () => {
    setShowPrompt(false);
    // Don't set dismissed flag, so it can show again later
  };

  if (!showPrompt || !isInstallable) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:bottom-4 md:left-4 md:right-auto md:max-w-sm">
      <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4 relative">
        <button
          onClick={handleDismiss}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="flex items-start gap-3">
          <img
            src="/images/logo.webp"
            alt="LUMOS - A Division of Animika Studios"
            className="h-12 w-auto max-w-[120px] rounded-lg object-contain"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">
              Install Our App
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Get quick access to schedule Lumos appointments on the go!
            </p>

            <div className="flex gap-2">
              <button
                onClick={handleInstall}
                className="flex-1 rounded-full bg-gradient-to-tr from-[#c9561a] via-[#f28c33] to-[#ffbb55] hover:from-[#b84d16] hover:via-[#e07b28] hover:to-[#f5a623] text-white px-4 py-2 text-sm font-semibold transition-all uppercase tracking-wider shadow-md shadow-orange-500/30 hover:shadow-lg hover:-translate-y-px border-0"
              >
                Install
              </button>
              <button
                onClick={handleLater}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
