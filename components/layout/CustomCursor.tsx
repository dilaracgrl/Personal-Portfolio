"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;
    setMounted(true);
    document.body.classList.add("custom-cursor-active");
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onOver = (e: MouseEvent) =>
      setHover(!!(e.target as Element)?.closest("a, button, [role='button'], input, textarea"));
    const onOut = () => setHover(false);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  if (!mounted || typeof window === "undefined") return null;

  return (
    <motion.div
      className={`cursor-dot ${hover ? "hover" : ""}`}
      style={{ left: pos.x, top: pos.y, x: "-50%", y: "-50%" }}
      animate={{ scale: hover ? 2 : 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
    />
  );
}
