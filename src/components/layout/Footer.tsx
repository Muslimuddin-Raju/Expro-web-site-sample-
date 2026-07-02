import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="text-white mt-10">
      {/* Back to top */}
      <button 
        onClick={scrollToTop}
        className="w-full bg-[#37475a] hover:bg-[#485769] py-4 text-sm font-medium transition-colors cursor-pointer"
      >
        Back to top
      </button>

      {/* Main Footer Links */}
      <div className="bg-[#232f3e] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-base mb-3 text-white">Get to Know Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="#" className="hover:underline">Careers</Link></li>
              <li><Link to="#" className="hover:underline">Blog</Link></li>
              <li><Link to="#" className="hover:underline">About Expro</Link></li>
              <li><Link to="#" className="hover:underline">Investor Relations</Link></li>
              <li><Link to="#" className="hover:underline">Expro Devices</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-base mb-3 text-white">Make Money with Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="#" className="hover:underline">Sell products on Expro</Link></li>
              <li><Link to="#" className="hover:underline">Sell on Expro Business</Link></li>
              <li><Link to="/affiliate" className="hover:underline">Become an Affiliate</Link></li>
              <li><Link to="#" className="hover:underline">Advertise Your Products</Link></li>
              <li><Link to="#" className="hover:underline">Self-Publish with Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-base mb-3 text-white">Expro Payment Products</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="#" className="hover:underline">Expro Business Card</Link></li>
              <li><Link to="#" className="hover:underline">Shop with Points</Link></li>
              <li><Link to="#" className="hover:underline">Reload Your Balance</Link></li>
              <li><Link to="#" className="hover:underline">Expro Currency Converter</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-base mb-3 text-white">Let Us Help You</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="#" className="hover:underline">Expro and COVID-19</Link></li>
              <li><Link to="#" className="hover:underline">Your Account</Link></li>
              <li><Link to="#" className="hover:underline">Your Orders</Link></li>
              <li><Link to="#" className="hover:underline">Shipping Rates & Policies</Link></li>
              <li><Link to="#" className="hover:underline">Returns & Replacements</Link></li>
              <li><Link to="#" className="hover:underline">Manage Your Content and Devices</Link></li>
              <li><Link to="#" className="hover:underline">Help</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-[1000px] mx-auto mt-12 pt-8 border-t border-gray-700 flex flex-col items-center">
          <Link to="/" className="flex items-center mb-6 border border-transparent hover:border-white rounded-sm p-1">
            <span className="font-bold text-2xl tracking-tighter text-white">Expro</span>
            <span className="text-[#ffa41c] text-xs font-bold leading-3 -mt-3 ml-0.5">.com</span>
          </Link>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-300">
            <Link to="#" className="hover:underline">English</Link>
            <Link to="#" className="hover:underline">$ USD - U.S. Dollar</Link>
            <Link to="#" className="hover:underline">United States</Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-[#131921] py-8 text-center text-xs text-gray-300 px-4">
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-2">
          <Link to="#" className="hover:underline">Conditions of Use</Link>
          <Link to="#" className="hover:underline">Privacy Notice</Link>
          <Link to="#" className="hover:underline">Consumer Health Data Privacy Disclosure</Link>
          <Link to="#" className="hover:underline">Your Ads Privacy Choices</Link>
        </div>
        <p>&copy; {new Date().getFullYear()}, Expro.com, Inc. or its affiliates</p>
        <div className="mt-2 flex justify-center">
           <a href="https://www.exprogt.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
             <span className="h-3 w-3 shrink-0">🌐</span> Visit Corporate Site: www.exprogt.com
           </a>
        </div>
      </div>
    </footer>
  );
}
