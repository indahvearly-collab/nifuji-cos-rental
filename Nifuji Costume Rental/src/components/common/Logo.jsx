import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Sparkles } from 'lucide-react';

export function Logo({ size = 'md' }) {
  const isLarge = size === 'lg';

  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div
        className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-sky-primary to-sky-accent shadow-soft-blue transition-transform duration-300 group-hover:scale-105 ${
          isLarge ? 'w-12 h-12' : 'w-10 h-10'
        }`}
      >
        <Cloud className={`${isLarge ? 'w-6 h-6' : 'w-5 h-5'} text-white fill-white/90`} />
        <Sparkles
          className={`absolute -top-1 -right-1 ${
            isLarge ? 'w-4 h-4' : 'w-3.5 h-3.5'
          } text-dark-navy fill-soft-lavender`}
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-bold tracking-tight text-dark-navy ${
            isLarge ? 'text-xl' : 'text-lg'
          }`}
        >
          Nifuji
        </span>
        <span className="text-[11px] font-semibold tracking-wider uppercase text-sky-deep">
          Costume Rental
        </span>
      </div>
    </Link>
  );
}
