import React, { useState, useEffect } from 'react';
import { useQuote } from '../context/QuoteContext';
import { CATEGORIES_LIST } from '../data/productsData';
import { COMPANY_INFO } from '../data/companyInfo';
import { UploadedDrawing, ProductCategory } from '../types';
import { CADUploadModal } from '../components/ui/CADUploadModal';
import { FileText, Upload, CheckCircle2, Phone, Mail, FileCheck, ShieldCheck } from 'lucide-react';

interface RequestQuotePageProps {
  navigate: (path: string) => void;
  preselectedProduct?: string;
}

export const RequestQuotePage: React.FC<RequestQuotePageProps> = ({
  navigate,
  preselectedProduct,
}) => {
  const { submitQuoteRequest } = useQuote();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productName, setProductName] = useState(preselectedProduct || '');
  const [category, setCategory] = useState<ProductCategory>('PRESS TOOLS');
  const [quantity, setQuantity] = useState<number>(1);
  const [material, setMaterial] = useState('D2 Tool Steel / Custom Alloy');
  const [deliveryDate, setDeliveryDate] = useState('2026-08-30');
  const [techRequirements, setTechRequirements] = useState('');
  const [additionalMsg, setAdditionalMsg] = useState('');

  const [attachedDrawing, setAttachedDrawing] = useState<UploadedDrawing | null>(null);
  const [isCADModalOpen, setIsCADModalOpen] = useState(false);
  const [submittedQuoteId, setSubmittedQuoteId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProduct) setProductName(preselectedProduct);
  }, [preselectedProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !company || !phone || !productName) return;

    const id = submitQuoteRequest({
      customerName: name,
      companyName: company,
      phone,
      email: email || COMPANY_INFO.email,
      productName,
      category,
      quantity,
      material,
      requiredDeliveryDate: deliveryDate,
      technicalRequirements: techRequirements,
      additionalMessage: additionalMsg,
      drawingFile: attachedDrawing || undefined,
    });

    setSubmittedQuoteId(id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 space-y-8 py-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">B2B QUOTATION ENGINE</span>
        <h1 className="text-3xl font-black text-white tracking-tight uppercase">
          REQUEST A CUSTOM MANUFACTURING QUOTE
        </h1>
        <p className="text-gray-300 text-xs max-w-xl mx-auto">
          Submit your 2D/3D CAD drawing, material specs, and volume requirements for rapid engineering review.
        </p>
      </div>

      {submittedQuoteId ? (
        <div className="bg-grp-charcoal p-8 rounded-2xl border border-grp-red/50 shadow-2xl text-center space-y-6 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white uppercase">REQUIREMENT RECEIVED!</h2>
            <p className="text-gray-300 text-sm">
              Thank you. Your quotation requirement has been received by GRP Technology Solution.
            </p>
            <div className="inline-block bg-grp-black px-4 py-2 rounded-xl border border-grp-steel font-mono text-xs text-grp-red font-bold">
              QUOTE ID: {submittedQuoteId}
            </div>
          </div>

          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Our lead engineer <strong className="text-white">Ashok Kumar</strong> will review your technical specifications and contact you at <strong className="text-white">{phone}</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => navigate('/account')}
              className="bg-grp-red hover:bg-grp-redHover text-white px-5 py-2.5 rounded-xl font-bold uppercase text-xs shadow-glow-red"
            >
              VIEW MY QUOTE STATUS
            </button>
            <button
              onClick={() => {
                setSubmittedQuoteId(null);
                setProductName('');
                setTechRequirements('');
              }}
              className="bg-grp-steel text-white px-5 py-2.5 rounded-xl font-bold uppercase text-xs"
            >
              SUBMIT ANOTHER QUOTE
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-grp-charcoal p-6 sm:p-8 rounded-2xl border border-grp-steel space-y-6 shadow-2xl">
          {/* Section 1: Customer Contact */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-grp-red uppercase tracking-wider border-b border-grp-steel pb-2">
              1. CONTACT & COMPANY DETAILS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Sharma"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Your Company Name"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">Contact Phone *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 99157 04424"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">Official Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Technical Product Requirements */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-grp-red uppercase tracking-wider border-b border-grp-steel pb-2">
              2. PRODUCT & TECHNICAL SPECIFICATIONS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">Product / Component Name *</label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. Progressive Die for Washer M8"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProductCategory)}
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
                >
                  {CATEGORIES_LIST.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">Required Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">Material Requirement</label>
                <input
                  type="text"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  placeholder="e.g. D2 Tool Steel / Custom Alloy"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-300 block mb-1">Technical Requirements & Tolerances</label>
              <textarea
                rows={3}
                value={techRequirements}
                onChange={(e) => setTechRequirements(e.target.value)}
                placeholder="Mention press tonnage, sheet thickness, guide pillars, stroke SPM, thermal specs, etc."
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
              />
            </div>
          </div>

          {/* Section 3: CAD Upload & Submission */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-grp-red uppercase tracking-wider border-b border-grp-steel pb-2">
              3. ATTACH CAD / DRAWING FILE
            </h3>

            {attachedDrawing ? (
              <div className="p-3 bg-grp-black rounded-xl border border-grp-steel flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileCheck className="w-5 h-5 text-emerald-400" />
                  <div>
                    <span className="text-white font-bold text-xs block">{attachedDrawing.fileName}</span>
                    <span className="text-gray-400 text-[10px]">{attachedDrawing.fileSize} • {attachedDrawing.fileType}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedDrawing(null)}
                  className="text-xs text-red-400 hover:underline"
                >
                  REMOVE
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsCADModalOpen(true)}
                className="w-full border-2 border-dashed border-grp-steel hover:border-grp-red p-4 rounded-xl bg-grp-black/60 text-center space-y-1 transition-all group cursor-pointer"
              >
                <Upload className="w-6 h-6 text-grp-red mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-white font-bold text-xs block">Attach 2D/3D CAD Drawing (.DWG, .STEP, .PDF, .STP)</span>
                <span className="text-gray-400 text-[10px]">Secure encrypted upload • Max 50 MB</span>
              </button>
            )}

            <button
              type="submit"
              className="w-full bg-grp-red hover:bg-grp-redHover text-white py-3.5 rounded-xl font-black uppercase text-xs tracking-wider shadow-glow-red transition-all transform hover:-translate-y-0.5"
            >
              SUBMIT MANUFACTURING QUOTE REQUIREMENT
            </button>
          </div>
        </form>
      )}

      {/* CAD Upload Modal */}
      <CADUploadModal
        isOpen={isCADModalOpen}
        onClose={() => setIsCADModalOpen(false)}
        onUploadSuccess={(drawing) => setAttachedDrawing(drawing)}
      />
    </div>
  );
};
