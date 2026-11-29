"use client";

import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface AvatarItem {
  src: string;
  alt?: string;
  label?: string;
  href?: string;
}

export interface AvatarGroupProps {
  avatars: AvatarItem[];
  maxVisible?: number;
  size?: number;
  overlap?: number;
  className?: string;
}

const AvatarGroup = ({
  avatars,
  maxVisible = 5,
  size = 36,
  overlap = 12,
  className = "",
}: AvatarGroupProps) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const visibleAvatars = avatars.slice(0, maxVisible);
  const extraCount = avatars.length - maxVisible;

  return (
    <div className={`flex items-center ${className}`}>
      <div className="flex -space-x-3">
        {visibleAvatars.map((avatar, idx) => {
          const isHovered = hoveredIdx === idx;
          const content = (
            <div
              key={idx}
              className="border border-black/15 rounded-full bg-white transition-all duration-300 relative shadow-sm cursor-pointer p-1.5"
              style={{
                width: size,
                height: size,
                zIndex: isHovered ? 100 : visibleAvatars.length - idx,
                marginLeft: idx === 0 ? 0 : -overlap,
                position: "relative",
                transition:
                  "margin-left 0.3s cubic-bezier(0.4,0,0.2,1), z-index 0s, box-shadow 0.3s cubic-bezier(0.4,0,0.2,1), transform 0.3s cubic-bezier(0.4,0,0.2,1)",
                transform: isHovered ? "translateY(-6px)" : "translateY(0)",
              }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={avatar.src}
                alt={avatar.alt || avatar.label || `Avatar ${idx + 1}`}
                width={size}
                height={size}
                className="object-contain w-full h-full"
                draggable={false}
              />
              <AnimatePresence>
                {isHovered && avatar.label && (
                  <motion.div
                    key="tooltip"
                    initial={{
                      x: "-50%",
                      y: 8,
                      opacity: 0,
                      scale: 0.8,
                    }}
                    animate={{
                      x: "-50%",
                      y: 0,
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      x: "-50%",
                      y: 8,
                      opacity: 0,
                      scale: 0.8,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 24,
                    }}
                    className="absolute z-50 px-2.5 py-1 bg-black text-white text-[11px] rounded shadow-xl whitespace-nowrap pointer-events-none font-medium tracking-tight"
                    style={{
                      top: -size * 0.9,
                      left: "50%",
                    }}
                  >
                    {avatar.label}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );

          if (avatar.href) {
            return (
              <a
                key={idx}
                href={avatar.href}
                target="_blank"
                rel="noreferrer"
                className="inline-block"
              >
                {content}
              </a>
            );
          }

          return content;
        })}

        {extraCount > 0 && (
          <div
            className="flex items-center justify-center bg-black text-white font-semibold border-2 border-white rounded-full shadow-sm"
            style={{
              width: size,
              height: size,
              marginLeft: -overlap,
              zIndex: 0,
              fontSize: size * 0.34,
              transition: "margin-left 0.3s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            +{extraCount}
          </div>
        )}
      </div>
    </div>
  );
};

export { AvatarGroup };
export default AvatarGroup;

