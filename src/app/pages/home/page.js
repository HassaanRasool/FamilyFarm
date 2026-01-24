import ProductList from "@/app/components/ProductList";
import Link from "next/link";
import React from "react";
import Image from "next/image";

function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/pictures/Front_Image.jpeg"
            fill
            className="object-cover"
            priority
            alt="Farm Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1 rounded-full bg-[#d97706] text-sm font-bold tracking-widest uppercase">
                Premium Organic Farm
              </span>
              <h1 className="text-5xl sm:text-7xl font-heading font-extrabold leading-tight">
                Experience the Essence of
                <span className="block text-[#d97706]">Pure Health & Flavor</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/80 max-w-xl">
                Bridging the gap between our traditional family farm and your modern table. Pure, organic, and rooted in nature.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/pages/shop"
                className="btn-secondary"
              >
                Shop Now
              </Link>
              <Link
                href="/pages/about"
                className="px-8 py-3 rounded-full font-bold border-2 border-white text-white hover:bg-white hover:text-black transition-all"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section - Split Layout */}
      <section className="py-24 bg-[#fdfbf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#d97706]/10 rounded-full blur-3xl"></div>
               <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-1">
                 <Image 
                   src="/pictures/Welcome to our farm.jpg"
                   width={600}
                   height={400}
                   className="object-cover w-full h-[400px]"
                   alt="Welcome to our farm"
                 />
               </div>
               <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg border border-gray-100 hidden sm:block">
                 <p className="text-[#1b4332] font-bold text-xl">100% Organic</p>
                 <p className="text-gray-500 text-sm">Certified Purity</p>
               </div>
            </div>
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-4xl font-heading font-bold text-[#1b4332]">
                Welcome to Our Family-Owned Endeavor
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Family Farm, we believe that health begins with what you put on your plate. 
                Our journey started generations ago, and today we continue the legacy by bringing 
                the purest, organic products straight to your home.
              </p>
              <ul className="space-y-4">
                {[
                  "No artificial preservatives or chemicals",
                  "Traditional farming methods",
                  "Sustainable and ethical practices",
                  "Direct from farm to table"
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3 text-[#1b4332] font-medium">
                    <span className="w-5 h-5 flex items-center justify-center bg-[#d97706] rounded-full text-white text-xs">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlight Section */}
      <section className="relative py-24 bg-[#1b4332]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 text-center mb-12">
             <h2 className="text-white text-4xl font-heading font-bold">Featured Production</h2>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image 
               src="/pictures/Ghee.webp"
               width={1200}
               height={600}
               className="w-full h-[500px] object-cover"
               alt="Ghee Production"
            />
          </div>
        </div>
      </section>

      {/* Main Product List */}
      <ProductList />
    </div>
  );
}

export default Home;
