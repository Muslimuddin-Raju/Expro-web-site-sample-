import React from 'react';
import { Shield, ShieldCheck, Truck, RefreshCw, CreditCard, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function BuyerProtection() {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-[#ff6a00]/10 rounded-full mb-4">
            <Shield className="h-12 w-12 text-[#ff6a00]" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Buyer Protection</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are committed to ensuring you are completely satisfied with every purchase. Our comprehensive Buyer Protection program has you covered from checkout to delivery.
          </p>
        </div>

        {/* Core Promises */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-xl shadow-sm text-center border border-gray-100 transition-shadow hover:shadow-md">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-6">
              <Truck className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">On-Time Delivery Guarantee</h3>
            <p className="text-gray-600">
              Get a coupon for late deliveries. If your order isn't delivered by the estimated date, we'll give you a discount on your next purchase.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm text-center border border-gray-100 transition-shadow hover:shadow-md">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6">
              <RefreshCw className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Refund & Return Policy</h3>
            <p className="text-gray-600">
              Claim a refund if your item doesn't match the description or doesn't arrive. Most items can be returned within 90 days.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm text-center border border-gray-100 transition-shadow hover:shadow-md">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 text-purple-600 mb-6">
              <CreditCard className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Safe & Secure Payments</h3>
            <p className="text-gray-600">
              Your payment information is handled safely and securely. We do not share your credit card details with sellers.
            </p>
          </div>
        </div>

        {/* Detailed Steps */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-16">
          <div className="border-b border-gray-200 bg-gray-50 p-6">
            <h2 className="text-2xl font-bold text-gray-900">How Buyer Protection Works</h2>
          </div>
          <div className="p-8">
            <div className="relative border-l-4 border-[#ff6a00] ml-4 space-y-12 pb-4">
              <div className="relative">
                <div className="absolute -left-[45px] bg-[#ff6a00] text-white font-bold h-8 w-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm">1</div>
                <div className="ml-6">
                  <h4 className="text-lg font-bold text-gray-900">Contact the seller</h4>
                  <p className="text-gray-600 mt-2">If your order hasn't arrived or isn't as described, contact the seller first. Most sellers will quickly resolve your issue to ensure a positive shopping experience.</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-[45px] bg-[#ff6a00] text-white font-bold h-8 w-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm">2</div>
                <div className="ml-6">
                  <h4 className="text-lg font-bold text-gray-900">Open a dispute</h4>
                  <p className="text-gray-600 mt-2">If you were unable to resolve the issue with the seller, you can submit a refund request by opening a dispute. You have up to 90 days after delivery to do this.</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-[45px] bg-[#ff6a00] text-white font-bold h-8 w-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm">3</div>
                <div className="ml-6">
                  <h4 className="text-lg font-bold text-gray-900">Get your refund</h4>
                  <p className="text-gray-600 mt-2">If the seller fails to respond or if you can't reach a mutual agreement, Expro will step in to help. If we find in your favor, you'll receive your refund within 15 days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ & Support */}
        <div className="text-center bg-[#232f3e] rounded-xl p-10 text-white shadow-lg">
          <HelpCircle className="h-12 w-12 mx-auto mb-4 text-[#ff6a00]" />
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Our customer service team is available 24/7 to help you with any issues regarding your orders, returns, or our Buyer Protection program.
          </p>
          <Link to="/contact" className="inline-block bg-[#ff6a00] hover:bg-[#e65c00] text-white font-bold py-3 px-8 rounded-md transition-colors shadow-sm">
            Contact Customer Service
          </Link>
        </div>
      </div>
    </div>
  );
}
