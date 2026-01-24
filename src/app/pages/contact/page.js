import Image from "next/image";
import React from "react";
import SendIcon from "@mui/icons-material/Send";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

function Contact() {
  return (
    <div className="bg-[#fdfbf7] min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-[#1b4332]">Get in Touch</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions about our organic products or want to visit our farm? 
            We'd love to hear from you.
          </p>
          <div className="w-24 h-1 bg-[#d97706] mx-auto rounded-full"></div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Info Section */}
          <div className="space-y-8">
            <div className="relative h-[300px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/pictures/contact.jpg"
                fill
                className="object-cover"
                alt="Contact Us"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b4332]/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-2xl font-heading font-bold">Visit Our Farm</p>
                <p className="text-white/80">Experience nature firsthand</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <LocationOnIcon className="text-[#d97706]" />, title: "Address", content: "Sahiwal, Punjab, Pakistan" },
                { icon: <PhoneIcon className="text-[#d97706]" />, title: "Phone", content: "+1 234 567 890" },
                { icon: <EmailIcon className="text-[#d97706]" />, title: "Email", content: "info@thefamilyfarm.com" },
                { icon: <SendIcon className="text-[#d97706]" />, title: "Working Hours", content: "Mon-Sat: 8am - 6pm" },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4">
                  <div className="bg-[#d97706]/10 p-3 rounded-xl">{item.icon}</div>
                  <div>
                    <p className="font-bold text-[#1b4332] text-sm">{item.title}</p>
                    <p className="text-gray-500 text-sm">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <h3 className="text-2xl font-heading font-bold text-[#1b4332] mb-8">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Your Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#d97706] focus:ring-2 focus:ring-[#d97706]/20 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#d97706] focus:ring-2 focus:ring-[#d97706]/20 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Subject</label>
                <input
                  type="text"
                  placeholder="Inquiry about Ghee"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#d97706] focus:ring-2 focus:ring-[#d97706]/20 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                <textarea
                  placeholder="How can we help you?"
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#d97706] focus:ring-2 focus:ring-[#d97706]/20 outline-none transition-all resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <SendIcon fontSize="small" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
