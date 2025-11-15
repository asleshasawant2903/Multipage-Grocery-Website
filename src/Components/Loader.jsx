import React, { useEffect, useState } from "react";

const Loader = () => {
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    let interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return prev + 1;
        clearInterval(interval);
        return 100;
      });
    }, 20); // speed of counting
  }, []);

  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-[9999]">
      <div className="relative">
        {/* animated spinner */}
        <div className="w-20 h-20 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>

        {/* percentage number */}
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-orange-600">
          {progress}%
        </span>
      </div>
    </div>
  );
};

export default Loader;
