"use client";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";

function Navbar() {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    const updateCartCount = () => {
      const count = parseInt(localStorage.getItem("cartItemCount")) || 0;
      setCartCount(count);
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const StyledBadge = styled(Badge)(({ theme }) => ({
    "& .MuiBadge-badge": {
      backgroundColor: "#d97706",
      color: "#fff",
      border: `2px solid #1b4332`,
    },
  }));

  const navigationLinks = [
    { href: "/pages/home", label: "Home" },
    { href: "/pages/blogs", label: "Blogs" },
    { href: "/pages/shop", label: "Shop" },
    { href: "/pages/about", label: "About" },
    { href: "/pages/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1b4332]/90 backdrop-blur-md shadow-lg py-1"
          : "bg-[#1b4332] py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <IconButton
              onClick={toggleSidebar}
              className="text-white hover:bg-white/10"
              aria-label="Toggle Menu"
            >
              {isSidebarOpen ? (
                <CloseIcon className="text-white" />
              ) : (
                <MenuIcon className="text-white" />
              )}
            </IconButton>
          </div>

          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/pages/home" className="flex items-center space-x-2">
              <Image
                src="/pictures/Logo.webp"
                width={50}
                height={50}
                alt="Family Farm Logo"
                className="h-10 w-auto hover:rotate-6 transition-transform"
              />
              <span className="hidden lg:block text-white font-heading font-bold text-xl tracking-tight">
                Family Farm
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 text-sm font-medium transition-colors hover:text-[#d97706] ${
                  pathname === href
                    ? "text-[#d97706] border-b-2 border-[#d97706]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Shopping Cart */}
          <div className="flex items-center">
            <Link href="/pages/shopping_cart">
              <IconButton aria-label="cart" className="text-white hover:bg-white/10">
                <StyledBadge badgeContent={cartCount}>
                  <ShoppingCartIcon className="text-white" />
                </StyledBadge>
              </IconButton>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 md:hidden ${
          isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeSidebar}
      >
        <div
          className={`fixed top-0 left-0 h-full w-72 bg-[#1b4332] shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="text-white font-heading font-bold text-2xl">
                Menu
              </span>
              <IconButton onClick={closeSidebar} className="text-white">
                <CloseIcon />
              </IconButton>
            </div>
            <div className="flex flex-col space-y-4">
              {navigationLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeSidebar}
                  className={`block px-4 py-3 rounded-lg text-lg font-medium transition-all ${
                    pathname === href
                      ? "bg-[#d97706] text-white shadow-md"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div className="absolute bottom-10 left-6 text-white/40 text-xs">
            © {new Date().getFullYear()} Family Farm
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
