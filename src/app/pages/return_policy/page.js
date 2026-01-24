import React from 'react';

function ReturnPolicyPage() {
  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-[3rem] p-8 md:p-16 shadow-sm border border-gray-100">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-heading font-extrabold text-[#1b4332]">Return Policy</h1>
          <div className="w-24 h-1 bg-[#d97706] mx-auto rounded-full mt-4"></div>
        </header>

        <div className="space-y-8 text-gray-600 leading-relaxed text-lg">
          <p>
            At <span className="text-[#1b4332] font-bold">The Family Farm</span>, we take immense pride in the purity and quality of our organic products. We understand that transparency and trust are the cornerstones of our relationship with you.
          </p>

          <div className="p-8 bg-gray-50 rounded-2xl border-l-4 border-[#d97706]">
            <p className="font-medium italic">
              "If you have any doubts regarding the purity of our ghee, we encourage you to have it tested in a certified laboratory."
            </p>
          </div>

          <p>
            Should any discrepancies arise from a lab report, we kindly request the documented findings. Upon verification, if a report confirms any deviation from our strict quality standards, we will <span className="text-[#1b4332] font-bold underline">gladly offer you a full refund</span> for your purchase.
          </p>

          <p>
            Your satisfaction and confidence in our products are of paramount importance to us. We strive to ensure a seamless and trustworthy experience for all our customers.
          </p>

          <div className="pt-8 border-t border-gray-100">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Need Assistance?</p>
            <p className="text-gray-700">
              For any inquiries regarding returns and refunds, please don’t hesitate to contact our customer service team. We are here to assist you every step of the way.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReturnPolicyPage;
