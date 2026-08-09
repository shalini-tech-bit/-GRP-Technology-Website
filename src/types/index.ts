export type ProductType = 'STANDARD_PRODUCT' | 'CUSTOM_QUOTE_PRODUCT';

export type ProductCategory = 
  | 'PRESS TOOLS'
  | 'JIGS & FIXTURES'
  | 'WELDING FIXTURES'
  | 'PRECISION TOOLING';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  type: ProductType;
  price?: number; // Price on Request for CUSTOM_QUOTE_PRODUCT
  sku: string;
  shortDescription: string;
  description: string;
  mainImage: string;
  realPhotos: string[];
  isRealPhoto: boolean; // Flag indicating if image is an actual GRP photo
  model3dKey: string;
  has3dModel: boolean;
  is3dIllustrative: boolean;
  material: string;
  gstRate: number;
  manufacturingProcess: string[];
  applications: string[];
  customizationAvailable: boolean;
  leadTime: string;
  inStock?: boolean;
  featured?: boolean;
  technicalSpecs: Record<string, string>;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedMaterial?: string;
  customNotes?: string;
  uploadedDrawingName?: string;
}

export interface UploadedDrawing {
  id: string;
  fileName: string;
  fileSize: string;
  fileType: string;
  mimeType: string;
  uploadDate: string;
  fileUrl?: string;
}

export type QuoteStatus = 'NEW' | 'UNDER REVIEW' | 'QUOTE SENT' | 'APPROVED' | 'REJECTED' | 'EXPIRED';

export interface QuoteRequest {
  id: string;
  customerName: string;
  companyName: string;
  phone: string;
  email: string;
  productName: string;
  category: ProductCategory;
  quantity: number;
  material: string;
  requiredDeliveryDate: string;
  technicalRequirements: string;
  additionalMessage?: string;
  drawingFile?: UploadedDrawing;
  status: QuoteStatus;
  quotedPrice?: number;
  gstRate?: number;
  gstAmount?: number;
  shippingAmount?: number;
  totalAmount?: number;
  validUntil?: string;
  createdAt: string;
}

export type OrderStatus = 
  | 'Order Received'
  | 'Payment Confirmed'
  | 'Under Review'
  | 'In Production'
  | 'Quality Check'
  | 'Packed'
  | 'Dispatched'
  | 'In Transit'
  | 'Delivered'
  | 'Cancelled';

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  gstin?: string;
  shippingAddress: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  billingAddress: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  items: CartItem[];
  subtotal: number;
  gstAmount: number;
  shippingAmount: number;
  grandTotal: number;
  paymentMethod: string;
  paymentMode: 'RAZORPAY_TEST_MODE' | 'RAZORPAY_LIVE_MODE' | 'CORPORATE_PO';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  orderStatus: OrderStatus;
  trackingNumber?: string;
  courierName?: string;
  estimatedDelivery?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  gstin?: string;
  address?: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  isAdmin?: boolean;
}
