import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl text-center text-sm text-zinc-600 dark:text-zinc-400">
        © {new Date().getFullYear()} Mailer. All rights reserved.
      </div>
    </footer>
  );
};
