import Link from 'next/link';
import React from 'react';
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function OrderStatusPage() {
  return (
    <div className="bg-[#fdfbf7] min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-[3rem] p-12 shadow-xl max-w-md w-full text-center space-y-6 border border-gray-100">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
          <CheckCircleIcon sx={{ fontSize: 40 }} />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-heading font-extrabold text-[#1b4332]">Order Confirmed!</h1>
          <p className="text-gray-500 font-medium">
            Your journey with pure health has begun. We've received your order and are processing it now.
          </p>
        </div>
        <div className="pt-4">
          <Link
            href="/pages/shop"
            className="btn-primary inline-block w-full"
          >
            Go Back to Shop
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderStatusPage;
