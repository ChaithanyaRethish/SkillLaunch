import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white/70 py-6 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 sm:px-6">
        <p className="text-sm text-slate-600">© 2026 SkillLaunch</p>
        <div className="flex items-center gap-4 text-sm">
          <a
            href="#"
            className="text-slate-600 transition hover:text-slate-900"
          >
            About
          </a>
          <a
            href="#"
            className="text-slate-600 transition hover:text-slate-900"
          >
            Contact
          </a>
          <a
            href="#"
            className="text-slate-600 transition hover:text-slate-900"
          >
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
