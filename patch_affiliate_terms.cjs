const fs = require('fs');
let content = fs.readFileSync('src/pages/Affiliate.tsx', 'utf-8');

const importX = "import { CheckCircle2, TrendingUp, DollarSign, Users, X } from 'lucide-react';";
content = content.replace("import { CheckCircle2, TrendingUp, DollarSign, Users } from 'lucide-react';", importX);

const stateCode = `  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showTerms, setShowTerms] = useState(false);`;
content = content.replace("  const [isSubmitted, setIsSubmitted] = useState(false);", stateCode);

const termsModal = `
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
`;

content = content.replace('    <div className="bg-white">', '    <div className="bg-white">\n' + termsModal);

const termsText = `                  <p className="text-xs text-gray-500 text-center mt-4">
                    By submitting this application, you agree to our <button type="button" onClick={() => setShowTerms(true)} className="text-[#007185] hover:underline">Affiliate Terms and Conditions</button>.
                  </p>`;

content = content.replace(
  '<p className="text-xs text-gray-500 text-center mt-4">\n                    By submitting this application, you agree to our Affiliate Terms and Conditions.\n                  </p>',
  termsText
);

fs.writeFileSync('src/pages/Affiliate.tsx', content);
