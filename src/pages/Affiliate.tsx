import React, { useState } from 'react';
import { CheckCircle2, TrendingUp, DollarSign, Users, X } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function Affiliate() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="bg-white">

      {/* Terms and Conditions Modal */}
      {showTerms && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={(e) => { e.stopPropagation(); setShowTerms(false); }}>
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col relative animate-in fade-in zoom-in duration-200" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between z-10">
              <h2 className="text-xl font-bold text-gray-900">Affiliate Terms and Conditions</h2>
              <button 
                onClick={() => setShowTerms(false)}
                className="p-2 bg-gray-50 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 md:p-8 space-y-6 text-gray-700 text-sm leading-relaxed">
              <section>
                <h3 className="font-bold text-gray-900 mb-2">1. Enrollment in the Program</h3>
                <p>To begin the enrollment process, you must submit a complete Affiliate Program application via our website. We evaluate applications in good faith and will notify you of your acceptance or rejection. We may reject your application at our sole discretion if we determine that your site or promotional methods are unsuitable for our Program.</p>
              </section>
              <section>
                <h3 className="font-bold text-gray-900 mb-2">2. Commission and Payment</h3>
                <p>Commissions are earned on qualifying purchases made by customers who click through your affiliate links. The standard commission rate is up to 15%. Payments are processed on a monthly basis, provided your account balance meets the minimum payout threshold. Payments are typically made via PayPal or direct bank transfer.</p>
              </section>
              <section>
                <h3 className="font-bold text-gray-900 mb-2">3. Promotion Restrictions</h3>
                <p>You are prohibited from using false, misleading, or deceptive promotional methods. You must not engage in "cookie stuffing," bidding on our trademarked terms in paid search campaigns without prior written consent, or using unsolicited email (SPAM) to promote our products.</p>
              </section>
              <section>
                <h3 className="font-bold text-gray-900 mb-2">4. Term and Termination</h3>
                <p>The term of this Agreement will begin upon our acceptance of your application and will end when terminated by either party. Either you or we may terminate this Agreement at any time, with or without cause, by giving the other party written notice of termination. Upon termination, you must immediately remove all affiliate links and promotional materials from your site.</p>
              </section>
              <section>
                <h3 className="font-bold text-gray-900 mb-2">5. Modification</h3>
                <p>We may modify any of the terms and conditions in this Agreement at any time at our sole discretion. Modifications may include, but are not limited to, changes in the scope of available commission fees, payment procedures, and Program rules. If any modification is unacceptable to you, your only recourse is to terminate this Agreement.</p>
              </section>
            </div>
            <div className="p-4 border-t border-gray-100 flex justify-end">
              <Button onClick={() => setShowTerms(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-gray-50 py-16 sm:py-24 border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-gray-900 mb-6">
            Join the Expro Affiliate Program
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Partner with a premium lifestyle brand and earn competitive commissions by referring customers to our curated collection.
          </p>
          <Button size="lg" asChild>
            <a href="#apply">Apply Now</a>
          </Button>
        </div>
      </div>

      {/* Benefits */}
      <div className="py-16 sm:py-24 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Why Partner With Us?</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">We provide all the tools you need to succeed and monetize your audience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center text-center p-6 border border-gray-100 rounded-lg bg-gray-50/50">
            <div className="h-12 w-12 bg-gray-900 text-white rounded-full flex items-center justify-center mb-6">
              <DollarSign className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-3">Up to 15% Commission</h3>
            <p className="text-gray-600">Earn competitive rates on all qualifying purchases, with higher tiers for top performers.</p>
          </div>

          <div className="flex flex-col items-center text-center p-6 border border-gray-100 rounded-lg bg-gray-50/50">
            <div className="h-12 w-12 bg-gray-900 text-white rounded-full flex items-center justify-center mb-6">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-3">30-Day Cookie</h3>
            <p className="text-gray-600">Get credited for purchases made within 30 days of the customer clicking your affiliate link.</p>
          </div>

          <div className="flex flex-col items-center text-center p-6 border border-gray-100 rounded-lg bg-gray-50/50">
            <div className="h-12 w-12 bg-gray-900 text-white rounded-full flex items-center justify-center mb-6">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-3">Dedicated Support</h3>
            <p className="text-gray-600">Access to a dedicated affiliate manager, custom creative assets, and performance reporting.</p>
          </div>
        </div>
      </div>

      {/* Application Form */}
      <div id="apply" className="bg-gray-50 py-16 sm:py-24 border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <div className="bg-white p-8 sm:p-12 rounded-lg border border-gray-200 shadow-sm">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="flex justify-center mb-6">
                  <CheckCircle2 className="h-16 w-16 text-green-500" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Application Received!</h3>
                <p className="text-gray-600 mb-8">
                  Thank you for applying to the Expro Affiliate Program. Our team will review your application and get back to you within 2-3 business days.
                </p>
                <Button onClick={() => setIsSubmitted(false)}>Submit Another Application</Button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 text-center">Affiliate Application</h2>
                <p className="text-gray-500 text-center mb-8">Fill out the form below to apply. Tell us a bit about your audience and how you plan to promote Expro.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                      <Input required placeholder="Jane" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                      <Input required placeholder="Doe" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <Input type="email" required placeholder="jane@example.com" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Website or Primary Social Media Link</label>
                    <Input type="url" required placeholder="https://instagram.com/yourhandle" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">How do you plan to promote Expro?</label>
                    <textarea 
                      className="flex min-h-[120px] w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2" 
                      required 
                      placeholder="Tell us about your audience and promotional strategies..."
                    ></textarea>
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Submit Application
                  </Button>
                                    <p className="text-xs text-gray-500 text-center mt-4">
                    By submitting this application, you agree to our <button type="button" onClick={() => setShowTerms(true)} className="text-[#007185] hover:underline">Affiliate Terms and Conditions</button>.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
