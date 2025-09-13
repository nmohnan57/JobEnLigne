import React from "react";

type MedallionProps = {
  title: string;
  logoSrc?: string;
  href?: string;
  tag?: string;
  reliable?: boolean;
};

export default function Medallion({ title, logoSrc, href = "#", tag, reliable }: MedallionProps) {
  return (
    <a
      href={href}
      className="w-24 sm:w-28 flex flex-col items-center text-center no-underline"
      aria-label={title}
      target="_blank"
      rel="noreferrer"
    >
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-md flex items-center justify-center overflow-hidden transform transition-transform hover:scale-105 hover:shadow-xl animate-float">
        {logoSrc ? (
          <img src={logoSrc} alt={title} className="w-3/4 h-3/4 object-contain" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">
            {title.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>

      <div className="mt-2 text-xs sm:text-sm text-gray-800">{title}</div>
      {tag && <div className="text-xs text-gray-500">{tag}</div>}
      {reliable && <div className="text-[10px] mt-1 px-1 bg-green-100 text-green-800 rounded">Fiable</div>}
    </a>
  );
}