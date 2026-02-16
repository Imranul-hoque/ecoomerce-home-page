"use client"

import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react"

const BackToTop = () => {

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 400);
        window.addEventListener("scroll", onScroll, { passive : true });
        return () => {
            window.removeEventListener("scroll", onScroll);
        }
    }, []);

    if (!visible) {
        return null
    }

  return (
    <button
     onClick={() => window.scrollTo({ top : 0, behavior : "smooth" })}
     className="fixed bottom-6 right-6 size-10 bg-black z-10 flex items-center justify-center cursor-pointer"
    >
        <ChevronUp size={24} className="text-white" />
    </button>
  )
}

export default BackToTop