"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

function PaymentPage() {
  const [selectedCartItems, setSelectedCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const storedSelectedItems =
      JSON.parse(localStorage.getItem("selectedCartItems")) || [];
    setSelectedCartItems(storedSelectedItems);

    const total = storedSelectedItems.reduce(
      (acc, item) => acc + item.price * item.quantity * item.packs,
      0
    );
    setTotalAmount(total);
  }, []);

  const handleConfirmOrder = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = cart.filter(
      (item) =>
        !selectedCartItems.some((selectedItem) => selectedItem.id === item.id)
    );

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setOrderConfirmed(true);
  };

  const handleGoBack = () => {
    router.back();
  };

  const closeModal = () => {
    setOrderConfirmed(false);
    router.push("/pages/shopping_cart");
  };

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={handleGoBack}
          className="flex items-center space-x-2 text-[#1b4332] font-bold mb-8 hover:translate-x-1 transition-transform"
        >
          <ArrowBackIcon fontSize="small" />
          <span>Edit Items</span>
        </button>

        <header className="mb-12">
          <h1 className="text-4xl font-heading font-extrabold text-[#1b4332]">Payment Summary</h1>
          <p className="text-gray-500 font-medium">Review your order before final confirmation</p>
        </header>

        {selectedCartItems.length > 0 ? (
          <div className="space-y-8">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-heading font-bold text-[#1b4332] mb-6">Your Selection</h2>
              <ul className="divide-y divide-gray-100">
                {selectedCartItems.map((item) => (
                  <li key={item.id} className="py-6 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="relative w-16 h-16 bg-gray-50 rounded-xl overflow-hidden shadow-inner">
                        <Image 
                          src={item.image || "/pictures/Ghee.webp"} 
                          fill 
                          className="object-contain p-2" 
                          alt={item.name} 
                        />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-500">{item.quantity}kg • {item.packs} Pack(s)</p>
                      </div>
                    </div>
                    <p className="font-extrabold text-[#1b4332]">${(item.price * item.quantity * item.packs).toFixed(2)}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-8 border-t border-gray-100 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-500 uppercase tracking-widest">Grand Total</span>
                <span className="text-4xl font-heading font-extrabold text-[#d97706]">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleConfirmOrder}
                className="btn-primary !px-16 !py-5 text-xl shadow-2xl"
              >
                Confirm & Pay
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No items selected for payment.</p>
          </div>
        )}

        {/* Confirmation Modal */}
        {orderConfirmed && (
          <div className="fixed inset-0 bg-[#1b4332]/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl max-w-lg w-full text-center animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircleOutlineIcon sx={{ fontSize: 48 }} />
              </div>
              <h2 className="text-3xl font-heading font-extrabold text-[#1b4332] mb-4">Order Confirmed!</h2>
              <p className="text-gray-500 mb-8">
                Thank you for your purchase. We're getting your fresh organic products ready for delivery.
              </p>
              
              <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left space-y-3">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest text-center mb-2">Order Summary</p>
                {selectedCartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm font-medium">
                    <span className="text-gray-600">{item.name} ({item.quantity}kg x {item.packs})</span>
                    <span className="text-[#1b4332]">${(item.price * item.quantity * item.packs).toFixed(2)}</span>
                  </div>
                ))}
                <div className="pt-3 border-t border-gray-200 flex justify-between font-bold text-lg">
                  <span className="text-gray-900">Total Paid</span>
                  <span className="text-[#d97706]">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={closeModal}
                className="btn-secondary w-full !py-4"
              >
                Return to Shop
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PaymentPage;
