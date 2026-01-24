"use client";
import React, { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation';
import Image from "next/image";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";

const safeParse = (data) => {
    try {
        return JSON.parse(data);
    } catch (e) {
        console.error("Error parsing JSON:", e);
        return [];
    }
};

const incrementCartCountByOne = () => {
    const currentCount = parseInt(localStorage.getItem("cartItemCount")) || 0;
    const updatedCount = currentCount + 1;
    localStorage.setItem("cartItemCount", updatedCount.toString());
    window.dispatchEvent(new Event('cartUpdated'));
};

export function AddtoCart(product, quantity = 1, packCount = 1, router) {
    console.log("Adding to cart:", product.name, "Quantity:", quantity, "Pack Count:", packCount);

    const existingCart = safeParse(localStorage.getItem("cart")) || [];

    const existingItem = existingCart.find(
        (item) => item.name === product.name && item.quantity === quantity
    );

    let updatedCart;
    if (existingItem) {
        updatedCart = existingCart.map((item) =>
            item.name === product.name && item.quantity === quantity
                ? { ...item, packs: item.packs + packCount }
                : item
        );
    } else {
        const newCartItem = { ...product, quantity, packs: packCount, id: uuidv4() };
        updatedCart = [...existingCart, newCartItem];
        incrementCartCountByOne();
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    router.push('/pages/shopping_cart');
}

function Shop() {
    const router = useRouter();

    const shop = [
        { id: 1, name: "Desi Ghee", price: 60, category: "Dairy", tags: ["Organic", "Pure"], image: "/pictures/Ghee.webp" },
        { id: 2, name: "Organic Honey", price: 15, category: "Sweeteners", tags: ["Raw", "Natural"], image: "/pictures/Ghee.webp" },
        { id: 3, name: "Almond Oil", price: 25, category: "Oils", tags: ["Cold-Pressed", "Healthy"], image: "/pictures/Ghee.webp" },
        { id: 4, name: "Pure Milk", price: 40, category: "Dairy", tags: ["Fresh", "Organic"], image: "/pictures/Ghee.webp" },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedQuantities, setSelectedQuantities] = useState({});

    const filteredShop = shop.filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesSearch;
    });

    const handleQuantitySelect = (productId, quantity, packCount) => {
        setSelectedQuantities((prev) => ({
            ...prev,
            [productId]: { quantity, packCount },
        }));
    };

    return (
        <div className="bg-[#fdfbf7] min-h-screen py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header & Search */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="space-y-2">
                        <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-[#1b4332]">Our Shop</h1>
                        <p className="text-gray-500 font-medium">Fresh from the farm, delivered to your door.</p>
                    </div>
                    <div className="relative max-w-md w-full">
                        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search our products..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm focus:border-[#d97706] focus:ring-2 focus:ring-[#d97706]/20 outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredShop.length > 0 ? (
                        filteredShop.map((product) => {
                            const selectedQuantity = selectedQuantities[product.id]?.quantity || 1;
                            const selectedPackCount = selectedQuantities[product.id]?.packCount || 1;
                            const totalPrice = product.price * selectedQuantity;

                            return (
                                <div
                                    key={product.id}
                                    className="group bg-white rounded-[2.5rem] p-6 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-50 flex flex-col"
                                >
                                    <div className="relative aspect-square mb-6 overflow-hidden rounded-[2rem] bg-[#fdfbf7]">
                                        <Image
                                            src={product.image}
                                            fill
                                            alt={product.name}
                                            className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                                            {product.tags.map((tag, idx) => (
                                                <span key={idx} className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#1b4332] shadow-sm">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex-grow space-y-4">
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-xl font-heading font-bold text-gray-900">{product.name}</h3>
                                            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{product.category}</span>
                                        </div>
                                        
                                        <div className="space-y-2">
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Select Weight</p>
                                            <div className="flex gap-2">
                                                {["1", "2", "5"].map((q) => (
                                                    <button
                                                        key={q}
                                                        onClick={() => handleQuantitySelect(product.id, parseInt(q), selectedPackCount)}
                                                        className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all border ${
                                                            selectedQuantity === parseInt(q) 
                                                                ? "bg-[#1b4332] text-white border-[#1b4332] shadow-md" 
                                                                : "bg-gray-50 text-gray-500 border-gray-100 hover:border-[#1b4332]/30"
                                                        }`}
                                                    >
                                                        {q}kg
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 flex items-center justify-between">
                                        <span className="text-3xl font-extrabold text-[#d97706]">${totalPrice}</span>
                                        <button
                                            onClick={() => AddtoCart(product, selectedQuantity, selectedPackCount, router)}
                                            className="btn-primary !px-5 !py-3 flex items-center space-x-2"
                                        >
                                            <ShoppingCartIcon fontSize="small" />
                                            <span className="text-sm">Add</span>
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-span-full py-20 text-center space-y-4">
                            <div className="text-6xl text-gray-200">🔍</div>
                            <p className="text-xl text-gray-500 font-medium">
                                No products found matching "{searchQuery}"
                            </p>
                            <button 
                                onClick={() => setSearchQuery("")}
                                className="text-[#d97706] font-bold hover:underline"
                            >
                                Clear search
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Shop;
