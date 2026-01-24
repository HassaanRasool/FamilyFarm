import Image from "next/image";
import Link from "next/link";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

const products = [
  { src: "/pictures/Ghee.webp", alt: "Cow Ghee", name: "Cow Ghee", price: "$15.00" },
  { src: "/pictures/Ghee.webp", alt: "Buffalo Ghee", name: "Buffalo Ghee", price: "$18.00" },
  { src: "/pictures/Ghee.webp", alt: "Butter", name: "Pure Butter", price: "$12.00" },
];

export default function ProductList() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1b4332] mb-4">
            Our Purest Products
          </h2>
          <div className="w-24 h-1 bg-[#d97706] mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Hand-crafted with love, directly from our farm to your kitchen. 
            Experience the difference of organic purity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <div
              key={index}
              className="group relative bg-gray-50 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-black/5"
            >
              <div className="relative aspect-square mb-6 overflow-hidden rounded-xl bg-white shadow-inner">
                <Image
                  src={product.src}
                  fill
                  alt={product.alt}
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-heading font-bold text-gray-900 group-hover:text-[#1b4332] transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#d97706]">{product.price}</span>
                  <Link 
                    href="/pages/shop"
                    className="flex items-center space-x-2 text-[#1b4332] font-bold text-sm hover:underline"
                  >
                    <span>View Shop</span>
                    <ShoppingBagIcon fontSize="small" />
                  </Link>
                </div>
              </div>

              <div className="absolute top-4 right-4 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
                <span className="bg-[#1b4332] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  Organic
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/pages/shop"
            className="btn-secondary inline-block"
          >
            Explore Full Shop
          </Link>
        </div>
      </div>
    </section>
  );
}
