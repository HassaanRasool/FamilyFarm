"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [total, setTotal] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const allItemIds = storedCart.map(item => item.id);
    setCartItems(storedCart);
    setSelectedItems(allItemIds);
    updateCartCount(storedCart.length);
    calculateTotal(storedCart, allItemIds);
    localStorage.setItem("selectedItems", JSON.stringify(allItemIds));
  }, []);

  const updateCartCount = (count) => {
    setCartItemCount(count);
    localStorage.setItem("cartItemCount", count.toString());
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const calculateTotal = (items, selected) => {
    const totalAmount = items
      .filter(item => selected.includes(item.id))
      .reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1) * (item.packs || 1), 0);
    setTotal(totalAmount);
  };

  const handleRemoveItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    const updatedSelectedItems = selectedItems.filter(itemId => itemId !== id);
    setCartItems(updatedCart);
    setSelectedItems(updatedSelectedItems);
    updateCartCount(updatedCart.length);
    calculateTotal(updatedCart, updatedSelectedItems);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    localStorage.setItem("selectedItems", JSON.stringify(updatedSelectedItems));
  };

  const handleSelectItem = (id) => {
    const updatedSelectedItems = selectedItems.includes(id)
      ? selectedItems.filter(itemId => itemId !== id)
      : [...selectedItems, id];
    setSelectedItems(updatedSelectedItems);
    calculateTotal(cartItems, updatedSelectedItems);
    localStorage.setItem("selectedItems", JSON.stringify(updatedSelectedItems));
  };

  const handleCheckout = () => {
    const selectedCartItems = cartItems.filter(item => selectedItems.includes(item.id));
    localStorage.setItem("selectedCartItems", JSON.stringify(selectedCartItems));
    router.push("/pages/payment");
  };

  const clearCart = () => {
    if (confirm("Do you want to clear the entire cart?")) {
      localStorage.removeItem("cart");
      localStorage.removeItem("selectedItems");
      setCartItems([]);
      setSelectedItems([]);
      updateCartCount(0);
      setTotal(0);
    }
  };

  const handlePackChange = (id, type) => {
    const updatedCartItems = cartItems.map(item => {
      if (item.id === id) {
        const updatedPacks = type === "increase" ? item.packs + 1 : Math.max(item.packs - 1, 1);
        return { ...item, packs: updatedPacks };
      }
      return item;
    });
    
    setCartItems(updatedCartItems);
    localStorage.setItem("cart", JSON.stringify(updatedCartItems));
    calculateTotal(updatedCartItems, selectedItems);
  };

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-12">
          <div className="space-y-1">
            <h1 className="text-4xl font-heading font-extrabold text-[#1b4332]">Shopping Cart</h1>
            <p className="text-gray-500 font-medium">{cartItemCount} items selected for checkout</p>
          </div>
          {cartItems.length > 0 && (
            <button 
              onClick={clearCart}
              className="text-red-500 hover:text-red-700 font-bold text-sm tracking-widest uppercase transition-colors"
            >
              Clear Cart
            </button>
          )}
        </header>

        {cartItems.length > 0 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50 flex flex-col sm:flex-row items-center gap-8 group transition-all hover:shadow-xl">
                  {/* Selector */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => handleSelectItem(item.id)}
                      className="w-6 h-6 rounded-full text-[#1b4332] focus:ring-[#1b4332] border-gray-200 cursor-pointer"
                    />
                  </div>

                  {/* Image */}
                  <div className="relative w-24 h-24 bg-[#fdfbf7] rounded-2xl overflow-hidden shadow-inner flex-shrink-0">
                    <Image 
                      src={item.image || "/pictures/Ghee.webp"} 
                      fill 
                      className="object-contain p-2" 
                      alt={item.name} 
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-grow space-y-2 text-center sm:text-left">
                    <h3 className="text-xl font-heading font-bold text-gray-900">{item.name}</h3>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-sm text-gray-500 font-medium">
                      <span>Weight: <span className="text-[#1b4332] font-bold">{item.quantity}kg</span></span>
                      <span>Unit Price: <span className="text-[#d97706] font-bold">${item.price}</span></span>
                    </div>
                  </div>

                  {/* Pack Controls */}
                  <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl border border-gray-100">
                    <button
                      onClick={() => handlePackChange(item.id, "decrease")}
                      className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-[#1b4332] hover:bg-[#1b4332] hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#1b4332]"
                      disabled={item.packs === 1}
                    >
                      <RemoveIcon fontSize="small" />
                    </button>
                    <span className="w-12 text-center font-bold text-lg">{item.packs}</span>
                    <button
                      onClick={() => handlePackChange(item.id, "increase")}
                      className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-[#1b4332] hover:bg-[#1b4332] hover:text-white transition-all"
                    >
                      <AddIcon fontSize="small" />
                    </button>
                  </div>

                  {/* Pricing & Removal */}
                  <div className="flex flex-col items-end gap-2 pr-4 min-w-[120px]">
                    <span className="text-2xl font-extrabold text-[#1b4332]">
                      ${(item.price * item.quantity * item.packs).toFixed(2)}
                    </span>
                    <button 
                      onClick={() => handleRemoveItem(item.id)} 
                      className="flex items-center space-x-1 text-red-400 hover:text-red-600 transition-colors"
                    >
                      <DeleteOutlineIcon fontSize="small" />
                      <span className="text-xs font-bold uppercase tracking-tighter">Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-12 bg-[#1b4332] rounded-[3rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
              <div className="space-y-1 text-center md:text-left">
                <p className="text-white/60 font-bold uppercase tracking-widest text-xs">Recommended Total</p>
                <h2 className="text-5xl font-heading font-extrabold text-white">
                  ${total.toFixed(2)}
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-4 w-full md:w-auto">
                <Link 
                  href="/pages/shop"
                  className="px-8 py-4 rounded-full font-bold border-2 border-white/20 text-white hover:bg-white/10 transition-all text-center flex-1 sm:flex-none"
                >
                  Continue Shopping
                </Link>
                <button 
                  onClick={handleCheckout} 
                  disabled={selectedItems.length === 0} 
                  className="btn-secondary !px-10 !py-4 flex-1 sm:flex-none disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] py-24 px-8 text-center border border-gray-100 shadow-sm animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-[#fdfbf7] rounded-full flex items-center justify-center mx-auto mb-8 border border-gray-50 shadow-inner">
              <ShoppingBagIcon className="text-gray-200" sx={{ fontSize: 40 }} />
            </div>
            <h2 className="text-3xl font-heading font-bold text-[#1b4332] mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto">
              Looks like you haven't added anything to your cart yet. 
              Let's find something fresh for you!
            </p>
            <Link 
              href="/pages/shop" 
              className="btn-primary inline-block"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
