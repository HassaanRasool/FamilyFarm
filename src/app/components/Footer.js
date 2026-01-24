import { Facebook, Instagram, WhatsApp } from "@mui/icons-material";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1b4332] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/pages/home" className="inline-block">
              <Image
                src="/pictures/Logo.webp"
                width={80}
                height={80}
                alt="Family Farm Logo"
                className="brightness-0 invert h-16 w-auto"
              />
            </Link>
            <p className="text-white/70 leading-relaxed text-sm">
              Dedicated to bringing the purest, organic products from our family to your table. Experience health and flavor in every bite.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-[#d97706] transition-colors">
                <WhatsApp fontSize="small" />
              </Link>
              <Link href="#" className="hover:text-[#d97706] transition-colors">
                <Facebook fontSize="small" />
              </Link>
              <Link href="#" className="hover:text-[#d97706] transition-colors">
                <Instagram fontSize="small" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-[#d97706]">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "/pages/home" },
                { label: "Shop", href: "/pages/shop" },
                { label: "Blogs", href: "/pages/blogs" },
                { label: "About Us", href: "/pages/about" },
                { label: "Contact", href: "/pages/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all inline-block text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-[#d97706]">Service</h3>
            <ul className="space-y-4">
              {[
                { label: "Return Policy", href: "/pages/return_policy" },
                { label: "Order Status", href: "/pages/orderstatus" },
                { label: "Shipping Info", href: "#" },
                { label: "Privacy Policy", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-[#d97706]">Get in Touch</h3>
            <div className="space-y-4 text-sm text-white/70">
              <p>Email: info@thefamilyfarm.com</p>
              <p>Phone: +1 234 567 890</p>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs italic">"Rooted in tradition, grown for your health."</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-white/40 text-xs tracking-widest uppercase">
            © {currentYear} The Family Farm. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
