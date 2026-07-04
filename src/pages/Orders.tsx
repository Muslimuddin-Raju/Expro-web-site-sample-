import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft, CheckCircle, Truck, Printer } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Price } from '../components/ui/Price';

// Mock orders data
const mockOrders = [
  {
    id: "ORD-93821739",
    date: "2026-06-25",
    total: 299.99,
    status: "Delivered",
    items: [
      {
        id: "p1",
        name: "Wireless ANC Earbuds Pro",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
        price: 199.99,
        quantity: 1
      },
      {
        id: "p3",
        name: "Ergonomic Mechanical Keyboard",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
        price: 100.00,
        quantity: 1
      }
    ]
  },
  {
    id: "ORD-82716492",
    date: "2026-07-01",
    total: 45.00,
    status: "Processing",
    items: [
      {
        id: "p5",
        name: "Minimalist Laptop Stand",
        image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=500&q=80",
        price: 45.00,
        quantity: 1
      }
    ]
  }
];


const OrderProgress = ({ status }: { status: string }) => {
  const steps = [
    { name: 'Processing', icon: Package },
    { name: 'Shipped', icon: Truck },
    { name: 'Delivered', icon: CheckCircle }
  ];

  const currentStepIndex = steps.findIndex(s => s.name === status) >= 0 
    ? steps.findIndex(s => s.name === status) 
    : 0;

  return (
    <div className="py-4 mb-6 border-b border-gray-100">
      <div className="max-w-xl mx-auto">
        <div className="relative">
          {/* Progress bar background */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 rounded-full"></div>
          {/* Active Progress bar */}
          <div 
            className="absolute top-1/2 left-0 h-1 bg-green-500 -translate-y-1/2 rounded-full transition-all duration-500" 
            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          ></div>
          
          <div className="relative flex justify-between items-center w-full">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.name} className="flex flex-col items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-4 relative z-10 bg-white transition-colors duration-300 ${
                      isCompleted 
                        ? 'border-green-500 text-green-600' 
                        : 'border-gray-200 text-gray-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className={`mt-2 text-xs font-semibold ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                    {step.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export function Orders() {
  const [returningItem, setReturningItem] = useState<{orderId: string, itemId: string} | null>(null);
  const [returnReason, setReturnReason] = useState("");
  const [returnSuccess, setReturnSuccess] = useState(false);

  const handleReturnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!returnReason) return;
    
    // Simulate API call
    setTimeout(() => {
      setReturnSuccess(true);
      setReturningItem(null);
    }, 800);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Returns & Orders</h1>
          <p className="text-gray-500 mt-2">View your order history and manage returns</p>
        </div>

        {/* Email Simulation Modal */}
        {returnSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 text-center animate-in fade-in zoom-in duration-200">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Return Request Submitted!</h3>
              <p className="text-gray-600 mb-6">
                Your request has been successfully processed. A confirmation email has been sent to your registered email address with further instructions on how to ship your item back.
              </p>
              <Button 
                className="w-full bg-[#ff6a00] hover:bg-[#e65c00]"
                onClick={() => setReturnSuccess(false)}
              >
                Done
              </Button>
            </div>
          </div>
        )}

        {/* Return Modal */}
        {returningItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Request a Return</h3>
              <form onSubmit={handleReturnSubmit}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Return</label>
                  <select 
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent outline-none"
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    required
                  >
                    <option value="">Select a reason...</option>
                    <option value="defective">Item is defective or doesn't work</option>
                    <option value="wrong_item">Wrong item was sent</option>
                    <option value="not_needed">No longer needed</option>
                    <option value="description_mismatch">Inaccurate website description</option>
                  </select>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Comments (Optional)</label>
                  <textarea 
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent outline-none h-24 resize-none"
                    placeholder="Provide more details..."
                  ></textarea>
                </div>
                <div className="flex gap-3 justify-end">
                  <Button type="button" variant="outline" onClick={() => setReturningItem(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-[#ff6a00] hover:bg-[#e65c00]">
                    Submit Request
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {mockOrders.map((order) => (
            <div key={order.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <div className="bg-gray-100 p-4 border-b border-gray-200 flex flex-wrap justify-between gap-4 text-sm">
                <div className="flex gap-8">
                  <div>
                    <span className="block text-gray-500 uppercase text-xs font-bold mb-1">Order Placed</span>
                    <span className="text-gray-700">{order.date}</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 uppercase text-xs font-bold mb-1">Total</span>
                    <span className="text-gray-700"><Price amount={order.total} /></span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="text-right">
                    <span className="block text-gray-500 uppercase text-xs font-bold mb-1">Order # {order.id}</span>
                    <div className="flex gap-3 justify-end items-center">
                      <button 
                        onClick={() => window.print()}
                        className="text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer flex items-center gap-1 text-sm font-medium"
                      >
                        <Printer className="w-4 h-4" />
                        Print Invoice
                      </button>
                      <span className="text-gray-300">|</span>
                      <Link to="#" className="text-[#007185] hover:text-[#c45500] hover:underline text-sm font-medium">View invoice</Link>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  {order.status === "Delivered" ? (
                    <span className="text-green-600 flex items-center gap-1"><CheckCircle className="w-5 h-5" /> Delivered</span>
                  ) : (
                    <span className="text-[#ff6a00] flex items-center gap-1"><Package className="w-5 h-5" /> {order.status}</span>
                  )}
                </h3>
                <OrderProgress status={order.status} />
                
                <div className="space-y-6">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex flex-col sm:flex-row gap-6 border-t border-gray-100 pt-6 first:border-0 first:pt-0">
                      <div className="w-24 h-24 shrink-0 bg-gray-50 rounded p-2 border border-gray-100 flex items-center justify-center">
                        <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                      </div>
                      <div className="flex-1">
                        <Link to={`/product/${item.id}`} className="font-medium text-lg text-[#007185] hover:text-[#c45500] hover:underline">
                          {item.name}
                        </Link>
                        <div className="text-gray-500 text-sm mt-1">Quantity: {item.quantity}</div>
                        <div className="text-gray-900 font-bold mt-2"><Price amount={item.price} /></div>
                      </div>
                      <div className="flex flex-col gap-2 w-full sm:w-48 shrink-0">
                        <Button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 shadow-sm border border-yellow-400">
                          Track package
                        </Button>
                        {order.status === "Delivered" && (
                          <Button 
                            variant="outline" 
                            className="w-full text-gray-700"
                            onClick={() => setReturningItem({orderId: order.id, itemId: item.id})}
                          >
                            Return Item
                          </Button>
                        )}
                        <Button variant="outline" className="w-full text-gray-700">
                          Write a product review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
