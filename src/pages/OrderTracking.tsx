import React, { useState } from 'react';
import { Package, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';

// Mock data for tracking
const mockTrackingData = {
  orderId: 'ORD-123456789',
  status: 'shipped', // placed, processing, shipped, out-for-delivery, delivered
  carrier: 'Global Express',
  trackingNumber: 'GE9876543210',
  estimatedDelivery: 'Oct 25, 2026',
  events: [
    { date: 'Oct 25, 2026', status: 'Delivered', location: 'Destination', completed: false },
    { date: 'Oct 24, 2026 07:30 AM', status: 'Out for Delivery', location: 'Local Distribution', completed: false },
    { date: 'Oct 22, 2026 08:15 AM', status: 'Shipped', location: 'Logistics Center', completed: true },
    { date: 'Oct 21, 2026 14:22 PM', status: 'Processing', location: 'Warehouse', completed: true },
    { date: 'Oct 20, 2026 09:41 AM', status: 'Order Placed', location: 'Online', completed: true }
  ]
};

export function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [trackingResult, setTrackingResult] = useState<typeof mockTrackingData | null>(null);
  const [error, setError] = useState('');

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId || !email) {
      setError('Please enter both Order ID and Email Address.');
      return;
    }
    
    setIsSearching(true);
    setError('');
    
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      // For demo, just accept any non-empty values
      setTrackingResult({
        ...mockTrackingData,
        orderId: orderId.toUpperCase()
      });
    }, 1200);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 bg-gray-900 rounded-full mb-4 text-white">
            <Package className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Your Order</h1>
          <p className="text-gray-500">Enter your order ID and email to see real-time shipping status.</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="p-6 sm:p-8">
            <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-1">Order ID</label>
                <input
                  type="text"
                  id="orderId"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="e.g. ORD-123456"
                  className="w-full border-gray-300 rounded-md focus:ring-gray-900 focus:border-gray-900"
                />
              </div>
              <div className="flex-1">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email used for the order"
                  className="w-full border-gray-300 rounded-md focus:ring-gray-900 focus:border-gray-900"
                />
              </div>
              <div className="flex items-end">
                <Button type="submit" disabled={isSearching} className="w-full md:w-auto px-8">
                  {isSearching ? 'Searching...' : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Track
                    </>
                  )}
                </Button>
              </div>
            </form>
            {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
          </div>
        </div>

        {trackingResult && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">Order #{trackingResult.orderId}</p>
                <h2 className="text-2xl font-bold">Estimated Delivery: {trackingResult.estimatedDelivery}</h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-gray-400 text-sm mb-1">Shipped via {trackingResult.carrier}</p>
                <p className="font-medium tracking-wider text-lg">{trackingResult.trackingNumber}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-8">Tracking History</h3>
              
              <div className="relative border-l-2 border-gray-100 ml-4 space-y-8 pb-4">
                {trackingResult.events.map((event, index) => (
                  <div key={index} className="relative pl-8">
                    <div className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-white \${event.completed ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                      <div>
                        <h4 className={`font-bold \${event.completed ? 'text-gray-900' : 'text-gray-400'}`}>{event.status}</h4>
                        <p className="text-sm text-gray-500">{event.location}</p>
                      </div>
                      <span className="text-sm text-gray-400 font-medium whitespace-nowrap">{event.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
