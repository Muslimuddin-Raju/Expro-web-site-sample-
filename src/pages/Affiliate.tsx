import React, { useState } from 'react';
import { CheckCircle2, TrendingUp, DollarSign, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function Affiliate() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="bg-white">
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
                    By submitting this application, you agree to our Affiliate Terms and Conditions.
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
