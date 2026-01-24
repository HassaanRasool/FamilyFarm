import React from 'react';
import Image from 'next/image';

function About() {
  return (
    <div className="bg-[#fdfbf7] min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#1b4332] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold">About Us</h1>
          <p className="text-xl md:text-2xl text-[#d97706] font-medium italic">
            "Rooted in tradition, grown for your health."
          </p>
          <div className="w-24 h-1 bg-[#d97706] mx-auto rounded-full mt-6"></div>
        </div>
      </section>

      <div className="px-4 py-16 max-w-7xl mx-auto">
        {/* Main Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1b4332]">A Heaven of Organic Goodness</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              The Family Farm is a labor of love carried out by our dedicated family members. 
              Generations of farming tradition infuse every aspect of our business – from daily 
              operations on the farm to the careful crafting of our products.
            </p>
            <div className="p-6 bg-white rounded-2xl shadow-sm border-l-4 border-[#d97706]">
               <p className="text-[#1b4332] font-semibold italic">
                 "While our roots are in Sahiwal, the love for The Family Farm extends far beyond Pakistan."
               </p>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px]">
             <Image 
               src="/pictures/Welcome to our farm.jpg"
               fill
               className="object-cover"
               alt="Our Farm"
             />
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            {
              title: "Our Mission",
              desc: "To provide the finest organic products, focusing on desi ghee and traditional crafts. We believe in the power of purity and are devoted to 100% organic offerings.",
              icon: "🌱"
            },
            {
              title: "Our Experience",
              desc: "Immerse yourself in the beauty of our dairy and fruit orchards thriving in harmony with nature. Every product is a reflection of the land's natural bounty.",
              icon: "🥛"
            },
            {
              title: "Quality Assurance",
              desc: "Quality is our top priority. From signature desi ghee to every harvest, we ensure the highest standards through every step of production.",
              icon: "🛡️"
            }
          ].map((item) => (
            <div key={item.title} className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center space-y-4">
              <span className="text-4xl">{item.icon}</span>
              <h3 className="text-xl font-heading font-bold text-[#1b4332]">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Nutrition Section */}
        <section className="bg-[#1b4332] rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#d97706]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10 max-w-3xl">
            <h3 className="text-3xl font-heading font-bold mb-6">Health-Conscious & Authentic</h3>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Our offerings are crafted for those who are passionate about organic integrity. 
              Join us on a journey where tradition meets purity, and every product reflects 
              the genuine love we have for our craft.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium border border-white/20">No Preservatives</span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium border border-white/20">100% Organic</span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium border border-white/20">No Artificial Flavors</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
