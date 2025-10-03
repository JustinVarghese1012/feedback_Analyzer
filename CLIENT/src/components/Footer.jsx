import React from "react";

export default function Footer() {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-black/90 text-white/80 p-4">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by OpinIQ
        </p>
      </aside>
    </footer>
  );
}
