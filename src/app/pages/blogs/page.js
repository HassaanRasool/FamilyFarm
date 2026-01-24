import React from 'react';
import Link from 'next/link';

function Blogs() {
  return (
    <div className="bg-[#fdfbf7] min-h-screen py-24 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-[#1b4332]">Farm Stories</h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto font-medium">
          We're currently harvesting new stories from our farm. 
          Our blog with tips on organic living and farm life is coming soon!
        </p>
        <div className="pt-8">
          <Link
            href="/pages/home"
            className="btn-primary inline-block"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Blogs;