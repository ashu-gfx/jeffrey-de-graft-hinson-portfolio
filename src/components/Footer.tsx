import React from "react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "LinkedIn", href: "https://linkedin.com/in/jdghinson" },
    { label: "Instagram", href: "https://www.instagram.com/jdghinson" },
    { label: "Twitter", href: "https://x.com/jdghinson" },
  ];

  return (
    <footer className="border-t border-ink/5 bg-[#fffdf5] py-12 mt-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-2 sm:flex-row sm:justify-between lg:px-10">
        <p className="font-body text-sm text-brown-muted/70">
          &copy; {currentYear} Jeffrey De-Graft Hinson. All rights reserved.
        </p>
        <ul className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm text-brown-muted/80 hover:text-accent transition-colors duration-200 active:scale-[0.97]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};
