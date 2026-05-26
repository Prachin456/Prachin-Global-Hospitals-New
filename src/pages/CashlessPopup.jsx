import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const CashlessPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let popupShown = false;

    const handleScroll = () => {
      // Show only once after user scrolls
      if (!popupShown && window.scrollY > 100) {
        popupShown = true;
        setShowPopup(true);

        // Auto close after 3 sec
        setTimeout(() => {
          setShowPopup(false);
        }, 3000);

        // Remove scroll listener after showing
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname, location.search]);

  if (!showPopup) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] animate-slideUp">
      <div className="bg-[#c8dded] border border-[#094ca0] rounded-2xl shadow-2xl px-8 py-5 text-center max-w-md w-[90vw]">
        <h2 className="text-xl font-bold text-[#094ca0] mb-2">
          Cashless Facility Available
        </h2>

        <p className="text-gray-700 text-sm">
          We provide hassle-free cashless treatment services.
        </p>

        <button
          onClick={() => setShowPopup(false)}
          className="mt-4 bg-[#094ca0] hover:bg-[#f37721] text-white px-5 py-2 rounded-lg transition"
        >
          Close
        </button>
      </div>

      {/* Animation */}
      <style>
        {`
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translate(-50%, 100px);
            }
            to {
              opacity: 1;
              transform: translate(-50%, 0);
            }
          }

          .animate-slideUp {
            animation: slideUp 0.5s ease-out;
          }
        `}
      </style>
    </div>
  );
};

export default CashlessPopup;