// Pacific Admin — TypeScript Type Definitions

export type AdminView =
  | 'dashboard'
  | 'analytics'
  | 'products'
  | 'product-categories'
  | 'customers'
  | 'vendors'
  | 'purchase-orders'
  | 'proforma-invoices'
  | 'sales-quotations'
  | 'sales-orders'
  | 'packing-lists'
  | 'issue-lists'
  | 'payments'
  | 'followups'
  | 'qr-center'
  | 'company-settings'
  | 'audit-logs'
  | 'leads'
  | 'invoices'
  | 'cms-blogs'
  | 'cms-gallery'
  | 'cms-hero-slides'
  | 'cms-catalogs'
  | 'cms-faqs'
  | 'cms-testimonials'
  | 'board-inventory'
  | 'locker-inventory'
  | 'ump-inventory'
  | 'store-inventory'
  | 'hardware-inventory'
  | 'installer-payments'
  | 'installer-payments-new'
  | 'up-expenses'
  | 'wacrm'
  | 'mail'
  | 'settings';

export type UserRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'SALES_MANAGER'
  | 'WAREHOUSE_MANAGER'
  | 'FINANCE_OFFICER'
  | 'PROCUREMENT_MANAGER'
  | 'EXPORT_MANAGER'
  | 'COMMERCIAL_OPERATIONS_EXECUTIVE'
  | 'EDITOR'
  | 'VIEWER';

export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
  mustChangePassword?: boolean;
  twoFactorEnabled?: boolean;
  isTwoFactorPending?: boolean;
  lastLoginAt?: string;
  lastLoginIp?: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  sessionToken?: string;
  user: AdminUser;
}

export interface AdminSession {
  id: string;
  sessionToken: string;
  ipAddress?: string | null;
  browser?: string | null;
  os?: string | null;
  deviceType?: 'desktop' | 'mobile' | 'tablet';
  lastActiveAt: string;
  createdAt: string;
  expiresAt: string;
  isCurrent?: boolean;
}

export interface TwoFactorSetupData {
  secret: string;
  qrCodeUrl: string;
  recoveryCodes: string[];
}

// ─── RBAC & User Management ──────────────────────────────────────────────────

export interface Permission {
  id: string;
  code: string;
  module: string;
  submodule?: string | null;
  action?: string | null;
  category?: string | null;
  description: string;
  createdAt?: string;
}

export interface RoleManagementItem {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  department?: string | null;
  category?: string | null;
  status?: string | null;
  isSystem: boolean;
  permissionCount?: number;
  assignedUsersCount?: number;
  permissions?: Permission[];
  users?: AdminUserManagementItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface GroupedPermissionsResponse {
  total: number;
  modules: string[];
  grouped: Record<string, any>;
  all: Permission[];
}

export interface AdminUserManagementItem {
  id: string;
  adminId: string;
  profilePhoto?: string | null;
  email: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  mobileNumber?: string | null;
  department: string;
  designation: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING' | string;
  role: string;
  isSuperAdmin?: boolean;
  isActive: boolean;
  mustChangePassword?: boolean;
  twoFactorEnabled?: boolean;
  isTwoFactorPending?: boolean;
  lastLoginAt?: string;
  lastLoginIp?: string;
  createdById?: string | null;
  createdBy?: string | null;
  roles?: RoleManagementItem[];
  customRoles?: RoleManagementItem[];
  effectivePermissions?: Permission[];
  effectivePermissionCodes?: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface CreateAdminUserPayload {
  adminId?: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  profilePhoto?: string | null;
  mobileNumber?: string | null;
  department?: string;
  designation?: string;
  status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING' | string;
  role?: string;
  roleIds?: string[];
  isActive?: boolean;
  mustChangePassword?: boolean;
}

export interface UpdateAdminUserPayload {
  firstName?: string;
  lastName?: string;
  profilePhoto?: string | null;
  mobileNumber?: string | null;
  department?: string;
  designation?: string;
  status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING' | string;
  role?: string;
  isActive?: boolean;
  roleIds?: string[];
  mustChangePassword?: boolean;
}

export interface CreateRolePayload {
  name: string;
  code?: string;
  description?: string;
  department?: string;
  category?: string;
  permissionIds?: string[];
}

export interface UpdateRolePayload {
  name?: string;
  description?: string;
  department?: string;
  category?: string;
  status?: string;
  permissionIds?: string[];
}

export interface AdminActivityLogItem {
  id: string;
  actorId: string;
  actor?: {
    id: string;
    adminId?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    profilePhoto?: string | null;
    role?: string;
  };
  targetType: string;
  targetId?: string | null;
  action: string;
  details?: string | null;
  previousState?: any;
  newState?: any;
  ipAddress?: string | null;
  userAgent?: string | null;
  createdAt: string;
}


// ─── Multi-Entity & Company ──────────────────────────────────────────────────

export interface CompanyProfile {
  id: string;
  companyName: string;
  legalName: string;
  entityCode: string;
  country: string;
  currency: string;
  taxRegime: string;
  gstin?: string;
  pan?: string;
  vatNumber?: string;
  state?: string;
  stateCode?: string;
  phone?: string;
  email?: string;
  website?: string;
  logoUrl?: string;
  signatureUrl?: string;
  status: string;
  addresses?: CompanyAddress[];
  bankAccounts?: CompanyBankAccount[];
  signatories?: CompanySignatory[];
  terms?: CompanyTerm[];
  createdAt: string;
}

export interface CompanyAddress {
  id: string;
  companyProfileId: string;
  type: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  stateCode?: string;
  postalCode: string;
  phone?: string;
  gstin?: string;
  pan?: string;
  isDefault: boolean;
}

export interface CompanyBankAccount {
  id: string;
  companyProfileId: string;
  bankName: string;
  accountNumber: string;
  ifscCode?: string;
  swiftCode?: string;
  branch?: string;
  iban?: string;
  isDefault: boolean;
}

export interface CompanySignatory {
  id: string;
  companyProfileId: string;
  name: string;
  designation: string;
  signatureUrl?: string;
  isDefault: boolean;
}

export interface CompanyTerm {
  id: string;
  companyProfileId: string;
  documentType: string;
  title: string;
  content: string;
  sortOrder: number;
  isDefault: boolean;
}

// ─── Business Parties (CRM & Vendors) ────────────────────────────────────────

export type PartyType = 'CUSTOMER' | 'VENDOR' | 'BOTH';

export interface BusinessParty {
  id: string;
  companyProfileId?: string;
  partyType: PartyType;
  legalName: string;
  tradeName?: string;
  gstin?: string;
  pan?: string;
  email?: string;
  phone?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  status: string;
  notes?: string;
  customerProfile?: CustomerProfile;
  exportCustomerProfile?: ExportCustomerProfile;
  vendorProfile?: VendorProfile;
  contacts?: PartyContact[];
  addresses?: PartyAddress[];
  purchaseOrders?: PurchaseOrder[];
  payments?: Payment[];
  materialSupplies?: MaterialSupplyItem[];
  summary?: {
    totalPoValue?: number;
    totalPaidValue?: number;
    outstandingBalance?: number;
    totalPoCount?: number;
    totalPaymentsCount?: number;
    totalMaterialTypesCount?: number;
  };
  _count?: {
    exportOrders?: number;
    exportQuotations?: number;
    exportRfqs?: number;
    salesOrders?: number;
    salesQuotations?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CustomerProfile {
  id: string;
  partyId: string;
  customerType: string;
  creditLimit?: number;
  paymentTermsDays: number;
  status: string;
}

export interface VendorProfile {
  id: string;
  partyId: string;
  vendorType: string;
  paymentTermsDays: number;
  status: string;
}

export interface PartyContact {
  id: string;
  partyId: string;
  name: string;
  designation?: string;
  department?: string;
  phone?: string;
  email?: string;
  isPrimary: boolean;
}

export interface PartyAddress {
  id: string;
  partyId: string;
  addressType: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  stateCode?: string;
  country: string;
  postalCode?: string;
  gstin?: string;
  isDefaultBilling: boolean;
  isDefaultShipping: boolean;
}

export interface MaterialSupplyItem {
  description: string;
  finish?: string;
  thickness?: string;
  cuttingSize?: string;
  unit: string;
  totalQuantity: number;
  lastRate: number;
  lastSuppliedDate: string;
  poCount: number;
  poNumbers: string[];
}

export interface Customer360Data {
  customer: BusinessParty;
  kpis: {
    totalPurchaseValue?: number;
    totalQuotedValue?: number;
    totalOrderedValue?: number;
    totalDispatchedValue?: number;
    totalInvoiced: number;
    totalPaid: number;
    outstandingBalance: number;
    advanceBalance: number;
    overdueBalance: number;
    openInvoicesCount: number;
    conversionRatePercent?: number;
    lastPurchaseDate?: string;
    lastPaymentDate?: string;
  };
  recentProformaInvoices: ProformaInvoice[];
  recentOrders?: SalesOrder[];
  recentQuotations?: SalesQuotation[];
  recentPackingLists?: PackingList[];
  recentPayments: Payment[];
  activeFollowups: PaymentFollowup[];
  timeline?: OrderDocumentTimelineItem[];
}

// ─── Products Master Extended ────────────────────────────────────────────────

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
}

export interface ProductSubcategory {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductMaterial {
  id: string;
  name: string;
  code?: string;
}

export interface ProductFinish {
  id: string;
  name: string;
  code?: string;
}

export interface ProductUnit {
  id: string;
  code: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  shortDesc?: string;
  sku?: string;
  barcode?: string;
  hsnSac?: string;
  categoryId: string;
  category?: ProductCategory;
  subcategoryId?: string;
  subcategory?: ProductSubcategory;
  materialId?: string;
  material?: ProductMaterial;
  finishId?: string;
  finish?: ProductFinish;
  unitId?: string;
  unit?: ProductUnit;
  thickness?: string;
  cuttingSize?: string;
  gstRate?: number;
  basePrice?: number;
  costPrice?: number;
  isFeatured: boolean;
  isActive: boolean;
  images: string[];
  specifications: Record<string, any>;
  tags: string[];
  boqUrl?: string;
  boqFileName?: string;
  boqFileSize?: number;
  brochureUrl?: string;
  brochureFileName?: string;
  brochureFileSize?: number;
  drawingUrl?: string;
  drawingFileName?: string;
  drawingFileSize?: number;
  metaTitle?: string;
  metaDescription?: string;
  qrCodes?: QrCode[];
  createdAt: string;
  updatedAt: string;
}

// ─── Purchase Orders (Procurement) ───────────────────────────────────────────

export type POStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'ORDERED' | 'PARTIALLY_RECEIVED' | 'RECEIVED' | 'CANCELLED';

export interface PurchaseOrderItem {
  id?: string;
  serialNumber: number;
  productId?: string;
  description: string;
  finish?: string;
  thickness?: string;
  cuttingSize?: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
  gstRate?: number;
  gstAmount?: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  companyProfileId: string;
  companyProfile?: CompanyProfile;
  vendorId: string;
  vendor?: BusinessParty;
  poDate: string;
  subject?: string;
  description?: string;
  deliveryAddressJson: any;
  billingAddressJson: any;
  paymentTerms?: string;
  deliveryTerms?: string;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  currency: string;
  status: POStatus;
  items: PurchaseOrderItem[];
  createdById?: string;
  approvedById?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Proforma Invoices (Sales) ───────────────────────────────────────────────

export type PIStatus = 'DRAFT' | 'ISSUED' | 'CONVERTED' | 'CANCELLED';

export interface ProformaInvoiceParty {
  id?: string;
  partyRole: string; // BILL_TO, SHIP_TO
  partyName: string;
  gstin?: string;
  addressLine: string;
  state: string;
  stateCode?: string;
  phone?: string;
  email?: string;
}

export interface ProformaInvoiceItem {
  id?: string;
  serialNumber: number;
  productId?: string;
  product?: Product;
  description: string;
  hsnSac?: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
  gstRate: number;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalAmount: number;
  make?: string;
  customModelName?: string;
  modelName?: string;
  isCustom?: boolean;
  itemType?: 'cubicle' | 'hardware' | 'custom' | string;
  systemCategory?: 'cubicle' | 'ump' | 'locker' | 'board' | 'hardware' | 'custom' | string;
  boardType?: string;
  boardThickness?: string;
  boardColor?: string;
  cubicleSize?: string;
  doorSize?: string;
  overallHeight?: string;
  hardwarePackage?: string;
}

export interface ProformaInvoiceTaxSummary {
  gstRate: number;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
}

export interface ProformaInvoice {
  id: string;
  piNumber: string;
  piDate: string;
  companyProfileId: string;
  companyProfile?: CompanyProfile;
  customerId: string;
  customer?: BusinessParty;
  placeOfSupply: string;
  placeOfSupplyStateCode: string;
  reverseCharge: boolean;
  modeOfTransport?: string;
  vehicleNumber?: string;
  grLrNumber?: string;
  linkedPoNumber?: string;
  linkedPoDate?: string;
  paymentTerms?: string;
  deliveryTerms?: string;
  notes?: string;
  termsAndConditions?: string;
  subtotal: number;
  installationCharge?: number;
  installationRatePerCubicle?: number;
  installationCubicleCount?: number;
  installationOption?: 'Included' | 'Extra to Pay' | 'Client Scope' | 'Not Applicable' | 'Custom' | string;
  installationCustomNote?: string;
  freightAmount: number;
  freightTerms?: 'Extra as Actual / To pay' | 'Included' | 'Fixed' | 'Client Scope' | 'Custom' | string;
  freightCustomNote?: string;
  taxableAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalTaxAmount: number;
  roundingAdjustment: number;
  grandTotal: number;
  amountInWords?: string;
  currency: string;
  revisionNumber?: number;
  status: PIStatus;
  quotationId?: string | null;
  quotationRef?: string | null;
  orderId?: string | null;
  advancePercentage?: number;
  advanceRequiredAmount?: number;
  advanceReceivedAmount?: number;
  advancePaymentStatus?: 'PENDING' | 'PARTIAL' | 'FULLY_RECEIVED';
  advancePaymentDate?: string | null;
  advancePaymentReference?: string | null;
  advancePaymentMode?: string | null;
  convertedOrderId?: string | null;
  revisions?: DocumentRevision[];
  parties?: ProformaInvoiceParty[];
  items?: ProformaInvoiceItem[];
  taxSummary?: ProformaInvoiceTaxSummary[];
  terms?: { clauseNumber: number; text: string }[];
  qrCodes?: QrCode[];
  paymentAllocations?: PaymentAllocation[];
  statusHistory?: Array<{
    id: string;
    fromStatus: string;
    toStatus: string;
    comment?: string;
    changedById?: string;
    changedBy?: { firstName?: string; lastName?: string };
    createdAt: string;
  }>;
  followups?: Array<{
    id: string;
    followupStatus: string;
    priority: string;
    nextFollowupDate?: string;
    promisedPaymentDate?: string;
    promisedAmount?: number;
    notes?: string;
    communicationChannel: string;
    createdAt: string;
    logs?: Array<{
      id: string;
      notes: string;
      channel: string;
      status: string;
      actionDate: string;
    }>;
  }>;
  createdAt: string;
  updatedAt: string;
}

// ─── Finance, Payments & Follow-ups ──────────────────────────────────────────

export type PaymentType = 'CUSTOMER_PAYMENT' | 'VENDOR_PAYMENT' | 'ADVANCE' | 'REFUND';
export type PaymentMethod = 'NEFT_RTGS' | 'IMPS' | 'UPI' | 'CHEQUE' | 'CASH' | 'CARD';

export interface PaymentAllocation {
  id?: string;
  paymentId?: string;
  payment?: Payment;
  documentType: string;
  documentId: string;
  proformaInvoiceId?: string;
  proformaInvoice?: ProformaInvoice;
  allocatedAmount: number;
  amount?: number;
  allocatedAt?: string;
  createdAt?: string;
  notes?: string;
}

export interface Payment {
  id: string;
  companyProfileId: string;
  partyId: string;
  party?: BusinessParty;
  paymentType: PaymentType;
  paymentMethod: PaymentMethod;
  referenceNumber?: string;
  paymentDate: string;
  amount: number;
  unallocatedAmount: number;
  currency: string;
  notes?: string;
  status: string;
  allocations?: PaymentAllocation[];
  createdAt: string;
}

export interface ReceivableEntry {
  id: string;
  customerId: string;
  customer?: CustomerProfile & { party?: BusinessParty };
  proformaInvoiceId?: string;
  proformaInvoice?: ProformaInvoice;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  dueDate?: string;
  status: 'OPEN' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE';
  createdAt: string;
}

export interface PayableEntry {
  id: string;
  vendorId: string;
  vendor?: VendorProfile & { party?: BusinessParty };
  purchaseOrderId?: string;
  purchaseOrder?: PurchaseOrder;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  dueDate?: string;
  status: 'OPEN' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE';
  createdAt: string;
}

export interface LedgerSummary {
  receivables: { total: number; collected: number; outstanding: number };
  payables: { total: number; paid: number; outstanding: number };
  monthlyCollections: number;
}

export interface PaymentFollowup {
  id: string;
  customerId: string;
  customer?: BusinessParty;
  proformaInvoiceId?: string;
  proformaInvoice?: ProformaInvoice;
  outstandingAmount: number;
  dueDate?: string;
  followupStatus: 'PENDING' | 'CONTACTED' | 'PROMISED_TO_PAY' | 'DISPUTED' | 'RESOLVED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  assignedUserId?: string;
  assignedUser?: { id: string; firstName: string; lastName: string; email: string };
  nextFollowupDate?: string;
  promisedPaymentDate?: string;
  promisedAmount?: number;
  notes?: string;
  communicationChannel: string;
  logs?: Array<{ id: string; notes: string; response?: string; createdAt: string; user?: { firstName: string; lastName: string } }>;
  createdAt: string;
  updatedAt: string;
}

export interface RecoveryDashboardStats {
  totalOutstanding: number;
  overdueAmount: number;
  dueTodayCount: number;
  dueThisWeekCount: number;
  promiseToPayCount: number;
  promiseToPayAmount: number;
  pendingFollowupsCount: number;
  collectedToday: number;
}

export interface CustomerLedgerEntry {
  id: string;
  serialNo: number;
  date: string;
  docType: 'PI' | 'SALES_ORDER' | 'PAYMENT' | 'OPENING';
  docRef: string;
  description: string;
  dueDate?: string | null;
  daysOverdue?: number;
  debit: number;
  credit: number;
  runningBalance: number;
  status?: string;
  notes?: string;
}

export interface CustomerLedgerStatement {
  customer: {
    id: string;
    legalName: string;
    tradeName?: string | null;
    gstin?: string | null;
    pan?: string | null;
    email?: string | null;
    phone?: string | null;
    paymentTermsDays: number;
    creditLimit?: number | null;
    customerType?: string | null;
    status: string;
    billingAddress?: any;
    primaryContact?: any;
  };
  company?: {
    legalName: string;
    tradeName?: string;
    gstin?: string;
    pan?: string;
    email?: string;
    phone?: string;
    address?: string;
    bankAccount?: {
      bankName: string;
      accountNumber: string;
      ifscCode: string;
      swiftCode?: string;
      branch: string;
    };
    signatory?: {
      name: string;
      designation: string;
      signatureUrl?: string | null;
    };
  };
  summary: {
    openingBalance: number;
    periodDebits: number;
    periodCredits: number;
    closingBalance: number;
    overdueAmount: number;
    daysOverdue: number;
    earliestDueDate: string | null;
    paymentTermsDays: number;
    currency: string;
    totalTransactions: number;
  };
  cadence: {
    currentStage: 'CURRENT' | 'REMINDER_1' | 'REMINDER_2' | 'REMINDER_3' | 'FINAL_NOTICE' | 'MANUAL_FOLLOWUP';
    lastReminderDate: string | null;
    nextReminderDate: string | null;
    followupStatus: string;
    priority: string;
    promisedPaymentDate?: string | null;
    promisedAmount?: number | null;
    notes?: string | null;
  };
  entries: CustomerLedgerEntry[];
  logs: Array<{
    id: string;
    notes: string;
    response?: string;
    createdAt: string;
    user?: { id: string; firstName: string; lastName: string };
  }>;
}

export interface FollowupTouchpointInput {
  channel: 'PHONE' | 'WHATSAPP' | 'VISIT' | 'EMAIL';
  notes: string;
  customerResponse?: string;
  promisedPaymentDate?: string;
  promisedAmount?: number;
  nextFollowupDate?: string;
  followupStatus?: string;
}

export interface SendLedgerEmailInput {
  to?: string | string[];
  cc?: string[];
  subject?: string;
  notes?: string;
  stage?: 'REMINDER_1' | 'REMINDER_2' | 'REMINDER_3' | 'FINAL_NOTICE' | 'MANUAL_EMAIL' | 'STATEMENT';
}

export interface ManualLedgerEntryInput {
  entryType: 'DEBIT' | 'CREDIT';
  nature?: 'OPENING_BALANCE' | 'PAST_INVOICE' | 'PAST_PAYMENT' | 'ADJUSTMENT';
  date: string;
  docRef: string;
  description: string;
  amount: number;
  paymentMethod?: string;
  dueDate?: string;
}

// ─── QR Code Subsystem ───────────────────────────────────────────────────────

export interface QrCode {
  id: string;
  entityType: string;
  entityId: string;
  token: string;
  qrData: string;
  status: string;
  createdAt: string;
}

export interface QrScanResult {
  success: boolean;
  type?: string;
  entityId?: string;
  token?: string;
  targetRoute?: string;
  data?: any;
  message?: string;
}

export interface PublicVerificationData {
  valid: boolean;
  message: string;
  document?: {
    documentType: string;
    documentNumber: string;
    companyName: string;
    partyName: string;
    date: string;
    currency: string;
    maskedAmount: string;
    status: string;
    verifiedAt: string;
  };
  quotation?: any;
  proformaInvoice?: any;
  order?: any;
  invoice?: any;
  packingList?: any;
  pdfDownloadUrl?: string;
}

// ─── Audit Log ────────────────────────────────────────────────────────────────

export interface AuditLog {
  id: string;
  userId?: string;
  user?: { id: string; email: string; firstName: string; lastName: string };
  action: string;
  module: string;
  entityType: string;
  entityId: string;
  oldData?: any;
  newData?: any;
  ipAddress?: string;
  timestamp: string;
}

// ─── Legacy & CMS Types (Maintained for backward compatibility) ───────────────

export type LeadStatus =
  | 'NEW'
  | 'CONTACTED'
  | 'REQUIREMENT_GATHERED'
  | 'INTERESTED'
  | 'QUOTATION_SENT'
  | 'QUALIFIED'
  | 'PROPOSAL_SENT'
  | 'NEGOTIATING'
  | 'WON'
  | 'LOST'
  | 'INACTIVE';

export type LeadSource =
  | 'WEBSITE'
  | 'CONFIGURATOR'
  | 'DIRECT_CALL'
  | 'WHATSAPP'
  | 'ARCHITECT_SPEC'
  | 'EXHIBITION'
  | 'REFERRAL'
  | 'DIRECT'
  | 'SOCIAL'
  | 'EMAIL'
  | 'PHONE'
  | 'OTHER';

export type LeadProductCategory =
  | 'RESTROOM_CUBICLE'
  | 'KIDS_CUBICLE'
  | 'LOCKER_SYSTEM'
  | 'URINAL_PARTITION'
  | 'COMBO_WASHROOM'
  | 'CUSTOM_SOLUTION';

export type LeadPriority = 'HOT' | 'WARM' | 'COLD';

export type LeadClientType =
  | 'ARCHITECT'
  | 'CONTRACTOR'
  | 'CORPORATE_CLIENT'
  | 'GOVERNMENT'
  | 'DEALER'
  | 'INDIVIDUAL'
  | 'BUILDER';

export type LeadFollowupChannel =
  | 'PHONE_CALL'
  | 'WHATSAPP'
  | 'EMAIL'
  | 'SITE_VISIT'
  | 'MEETING';

export interface LeadFollowup {
  id: string;
  leadId: string;
  channel: LeadFollowupChannel;
  status: 'COMPLETED' | 'SCHEDULED' | 'PENDING';
  outcome?: string;
  discussionNotes: string;
  nextFollowupDate?: string | null;
  nextFollowupTime?: string | null;
  contactPerson?: string;
  contactPhone?: string;
  contactEmail?: string;
  performedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CubicleLeadSpecs {
  doorsCount?: number;
  cubicleModel?: string; // e.g. "Pacific Classic", "Pacific Designer", "Pacific Floor-Anchored"
  boardThickness?: string; // e.g. "12mm", "18mm", "13mm"
  boardType?: string; // e.g. "Compact HPL", "Boilo HDHMR"
  hardwarePackage?: string; // e.g. "SS 304 Premium", "Nylon Black Matt", "Shoe Box Aluminium"
  colorPreference?: string; // e.g. "Woodgrain Walnut", "Frost Grey", "Charcoal"
}

export interface LockerLeadSpecs {
  lockerTiers?: string; // e.g. "1-Tier", "2-Tier", "3-Tier", "4-Tier", "Z-Locker"
  compartmentsCount?: number; // e.g. 24, 40, 60
  lockType?: string; // e.g. "Key Cam Lock", "Digital Number Code", "RFID Smart Card"
  material?: string; // e.g. "12mm Compact HPL", "Aluminium Profile Frame"
  ventilationType?: string; // e.g. "Laser Slits", "Perforated Mesh"
}

export interface UrinalLeadSpecs {
  screensCount?: number; // e.g. 6, 12, 18
  screenDimensions?: string; // e.g. "450 x 900 mm", "400 x 900 mm", "500 x 1200 mm"
  mountingType?: string; // e.g. "Wall-hung with SS Brackets", "Floor Mounted with Legs"
  boardType?: string; // e.g. "12mm Compact Laminate", "18mm Boilo"
}

export interface LeadItem {
  id: string;
  category: LeadProductCategory;
  productId?: string;
  productName: string; // e.g. "Pacific Classic Restroom Cubicle", "2-Tier Modular Locker"
  model?: string;
  quantity: number;
  unit?: string; // "Doors", "Screens", "Compartments", "Units", "Sets"
  estimatedRate?: number;
  estimatedAmount?: number;
  boardThickness?: string;
  boardType?: string;
  hardwarePackage?: string;
  colorPreference?: string;
  specificationsNotes?: string;
}

export interface Lead {
  id: string;
  leadNumber?: string;
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  company?: string;
  city?: string;
  address?: string;
  clientType?: LeadClientType;
  productCategory?: LeadProductCategory;
  cubicleSpecs?: CubicleLeadSpecs;
  lockerSpecs?: LockerLeadSpecs;
  urinalSpecs?: UrinalLeadSpecs;
  items?: LeadItem[]; // Multiple items or products requested by the customer
  estimatedQuantity?: number;
  estimatedValue?: number;
  source: LeadSource;
  status: LeadStatus;
  priority?: LeadPriority;
  assignedTo?: string;
  message?: string;
  notes?: string;
  tags: string[];
  // Linked Quotation
  quotationId?: string;
  quotationNumber?: string; // e.g. "PPS/D/26-27/824"
  quotationAmount?: number;
  quotationDate?: string;
  quotationStatus?: string;
  // Follow-up Tracking
  lastFollowupDate?: string;
  nextFollowupDate?: string;
  followupCount?: number;
  followups?: LeadFollowup[];
  createdAt: string;
  updatedAt: string;
}

export type ConfiguratorStatus = 'DRAFT' | 'SUBMITTED' | 'QUOTED' | 'CONVERTED';

export interface ConfiguratorDesign {
  id: string;
  designName?: string;
  configuration: Record<string, any>;
  estimatedPrice?: number;
  status: ConfiguratorStatus;
  leadId?: string;
  lead?: Pick<Lead, 'id' | 'firstName' | 'lastName' | 'email' | 'phone'>;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type QuotationStatus = 'DRAFT' | 'SENT' | 'VIEWED' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED' | 'CONVERTED';

export interface QuotationItem {
  id: string;
  productId?: string;
  product?: Pick<Product, 'id' | 'name'>;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  notes?: string;
}

export interface Quotation {
  id: string;
  quoteNumber: string;
  leadId?: string;
  lead?: Pick<Lead, 'id' | 'firstName' | 'lastName' | 'email'>;
  designId?: string;
  status: QuotationStatus;
  validUntil?: string;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  currency: string;
  notes?: string;
  terms?: string;
  items: QuotationItem[];
  createdAt: string;
  updatedAt: string;
}

export type ProjectStatus = 'INQUIRY' | 'DESIGN' | 'PROPOSAL' | 'APPROVED' | 'IN_PROGRESS' | 'INSTALLATION' | 'COMPLETED' | 'ON_HOLD' | 'CANCELLED';

export interface CommercialProject {
  id: string;
  title: string;
  clientName: string;
  clientCompany?: string;
  description?: string;
  location?: string;
  status: ProjectStatus;
  budget?: number;
  startDate?: string;
  endDate?: string;
  completedAt?: string;
  images: string[];
  tags: string[];
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export type InvoiceStatus = 'DRAFT' | 'SENT' | 'VIEWED' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE' | 'CANCELLED';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  quotationId?: string;
  projectId?: string;
  orderId?: string;
  proformaInvoiceId?: string;
  status: InvoiceStatus;
  issueDate: string;
  dueDate?: string;
  paidAt?: string;
  subtotal: number;
  installationCharge?: number;
  installationRatePerCubicle?: number;
  installationCubicleCount?: number;
  taxAmount: number;
  totalAmount: number;
  currency: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  items?: any[];
  billTo?: any;
  shipTo?: any;
  transport?: any;
  freightAmount?: number;
  roundingAdjustment?: number;
  advanceReceived?: number;
  balanceDue?: number;
  effectiveStatus?: string;
  linkedPi?: any;
  paymentAllocations?: any[];
  customer?: any;
  companyProfile?: any;
  order?: any;
  quotation?: any;
  metadata?: any;
}

export type BlogStatus = 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED';
export type BlogPublicationStatus = BlogStatus;

export interface BlogMetadata {
  seoTitle?: string;
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  readingTime?: string;
  isFeatured?: boolean;
  scheduledAt?: string | null;
  status?: BlogPublicationStatus;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  cover_image_url?: string;
  coverImageUrl?: string;
  alt_text?: string | null;
  altText?: string | null;
  author?: string;
  category?: string;
  tags: string[];
  published?: boolean;
  status?: BlogStatus;
  published_at?: string | null;
  publishedAt?: string;
  scheduled_at?: string | null;
  scheduledAt?: string | null;
  reading_time?: string;
  readingTime?: string;
  is_featured?: boolean;
  isFeatured?: boolean;
  seo_title?: string;
  meta_title?: string;
  metaTitle?: string;
  meta_description?: string;
  metaDescription?: string;
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  viewCount?: number;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
}

export interface GalleryImage {
  id: string;
  title?: string;
  description?: string;
  imageUrl: string;
  category?: string;
  tags: string[];
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
}

export interface Catalog {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  coverUrl?: string;
  category?: string;
  downloadCount: number;
  isActive: boolean;
  createdAt: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  company?: string;
  designation?: string;
  message: string;
  rating?: number;
  avatarUrl?: string;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface DashboardStats {
  overview: {
    totalProducts: number;
    totalLeads: number;
    newLeads: number;
    totalQuotations: number;
    totalSalesQuotations?: number;
    totalProformaInvoices?: number;
    pendingQuotations: number;
    totalProjects: number;
    activeProjects: number;
    totalInvoices: number;
    paidInvoices: number;
    configuratorDesigns: number;
    totalCustomers?: number;
  };
  cmsCounts?: Record<string, number>;
  revenue: {
    paid: number;
    pending: number;
  };
  recentLeads: Lead[];
  recentDesigns: ConfiguratorDesign[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: { field: string; message: string }[];
}

// ─── Sales Quotation Letter System ──────────────────────────────────────────

export type SalesQuotationStatus = 'DRAFT' | 'SENT' | 'ACCEPTED' | 'REJECTED' | 'CONVERTED' | 'EXPIRED';

export interface SalesQuotationItem {
  id?: string;
  serialNumber: number;
  itemDescription: string;
  specifications?: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  taxableAmount: number;
  gstRate: number;
  gstAmount: number;
  totalAmount: number;
  hsnCode?: string;
  boardType?: string;
  cubicleSize?: string;
  boardColor?: string;
  boardThickness?: string;
  doorSize?: string;
  overallHeight?: string;
  hardwarePackage?: string;
  make?: string;
  customModelName?: string;
  modelName?: string;
  modelImageUrl?: string;
  systemCategory?: string;
  customSpecsJson?: any;
}

export type DocumentRevisionStatus = 'CURRENT' | 'SUPERSEDED' | 'ORIGINAL';

export interface DocumentRevision {
  id: string;
  documentId: string;
  documentType: 'QUOTATION' | 'PI';
  documentNumber?: string;
  customerName?: string;
  revisionNumber: number;
  revisionCode: string; // e.g. "REV-01", "REV-02"
  status: DocumentRevisionStatus;
  grandTotal: number;
  subtotal: number;
  taxAmount: number;
  itemCount: number;
  pdfFileName: string;
  pdfUrl: string;
  reason?: string;
  createdAt: string;
  createdBy?: {
    id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
  } | null;
  snapshotJson?: any;
}

export interface SalesQuotationRevision {
  id: string;
  revisionNumber: number;
  date?: string;
  totalAmount?: number;
  grandTotal?: number;
  subtotal?: number;
  taxAmount?: number;
  itemCount?: number;
  status?: DocumentRevisionStatus;
  pdfFileName?: string;
  pdfUrl?: string;
  snapshotData?: any;
  snapshotJson?: any;
  reason?: string;
  createdAt: string;
  createdBy?: {
    id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
  } | null;
}

export interface QuotationContentTemplate {
  id: string;
  category: 'BODY_PARAGRAPH' | 'SPECIFICATION' | 'ACCESSORY_NOTE' | 'TERMS_CONDITION';
  title: string;
  content: string;
  sortOrder: number;
  isDefault: boolean;
  isActive: boolean;
}

export type QuotationScope = 'CUBICLE' | 'BOARD' | 'HARDWARE' | 'CUSTOM_ITEM';
export type QuotationType = 'cubicle' | 'custom_board' | 'custom_hardware' | 'custom_item';

export function scopeToType(scope?: QuotationScope | string): QuotationType {
  const s = String(scope || '').toUpperCase();
  if (s === 'HARDWARE' || s === 'CUSTOM_HARDWARE') return 'custom_hardware';
  if (s === 'BOARD' || s === 'CUSTOM_BOARD') return 'custom_board';
  if (s === 'CUSTOM_ITEM' || s === 'CUSTOM') return 'custom_item';
  return 'cubicle';
}

export function typeToScope(type?: string): QuotationScope {
  const t = String(type || '').toLowerCase();
  if (t === 'custom_hardware' || t === 'hardware') return 'HARDWARE';
  if (t === 'custom_board' || t === 'board') return 'BOARD';
  if (t === 'custom_item' || t === 'custom') return 'CUSTOM_ITEM';
  return 'CUBICLE';
}

export interface SalesQuotation {
  id: string;
  quotationNumber: string;
  referenceNumber?: string;
  revisionNumber: number;
  quotationScope?: QuotationScope;
  quotationType?: QuotationType;
  date: string;
  validUntil?: string;
  customerId: string;
  customer?: BusinessParty;
  companyProfileId: string;
  companyProfile?: CompanyProfile;
  preparedById?: string;
  preparedBy?: AdminUser;
  staffName?: string;
  staffDesignation?: string;
  staffPhone?: string;
  staffEmail?: string;
  siteName?: string;
  siteAddress?: string;
  projectName?: string;
  recipientSalutation?: string;
  recipientName?: string;
  recipientCompany?: string;
  recipientAddress?: string;
  recipientEmail?: string;
  recipientPhone?: string;
  subject: string;
  salutation: string;
  openingParagraph?: string;
  closingParagraph?: string;
  basicPrice?: number;
  installationCharge?: number;
  installationRatePerCubicle?: number;
  installationCubicleCount?: number;
  installationOption?: 'Included' | 'Extra to Pay' | 'Client Scope' | 'Not Applicable' | 'Custom' | string;
  installationCustomNote?: string;
  freightTerms?: string;
  freightAmount?: number;
  gstRate?: number;
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  gstAmount?: number;
  totalTax: number;
  grandTotal: number;
  currency: string;
  isSez: boolean;
  isSezExempt?: boolean;
  sezCertificateRef?: string;
  sezDeclarationNote?: string;
  specificationNotes?: string;
  accessoriesNotes?: string;
  paymentTerms?: string;
  deliveryTerms?: string;
  warrantyText?: string;
  accessoriesText?: string;
  generalTerms?: string;
  otherTerms?: string;
  termsAndConditions?: string;
  notes?: string;
  drawingUrl?: string;
  drawingFileName?: string;
  drawingFileId?: string;
  status: SalesQuotationStatus;
  sentAt?: string;
  convertedAt?: string;
  convertedOrderId?: string;
  convertedPiId?: string | null;
  items: SalesQuotationItem[];
  revisions?: SalesQuotationRevision[];
  nextFollowupDate?: string;
  followupStatus?: string;
  lastFollowupDate?: string;
  followupCount?: number;
  verificationToken?: string;
  followups?: QuotationFollowup[];
  createdAt: string;
  updatedAt: string;
}

export type QuotationFollowupChannel = 'CALL' | 'WHATSAPP' | 'EMAIL' | 'SMS' | 'IN_PERSON' | 'OTHER';
export type QuotationFollowupStatus = 'PENDING' | 'SCHEDULED' | 'COMPLETED' | 'NO_ANSWER' | 'INTERESTED' | 'PRICE_NEGOTIATION' | 'ORDER_CONFIRMED' | 'DROPPED' | 'CALLBACK_REQUESTED' | 'PAUSED';

export interface QuotationFollowup {
  id: string;
  quotationId: string;
  channel: QuotationFollowupChannel;
  status: QuotationFollowupStatus;
  discussionNotes: string;
  nextFollowupDate?: string | null;
  contactPerson?: string | null;
  contactPhone?: string | null;
  contactEmail?: string | null;
  performedById?: string | null;
  performedByName?: string | null;
  createdAt: string;
  updatedAt: string;
}

// ─── Legacy Sales Orders ────────────────────────────────────────────────────

export type SalesOrderStatus =
  | 'PENDING'
  | 'PENDING_APPROVAL'
  | 'WAITING_FOR_ADVANCE'
  | 'APPROVED'
  | 'PI_ISSUED'
  | 'IN_PRODUCTION'
  | 'PARTIALLY_DISPATCHED'
  | 'FULLY_DISPATCHED'
  | 'COMPLETED'
  | 'CANCELLED';

export type SalesOrderSource =
  | 'FROM_QUOTATION'
  | 'CONVERTED_QUOTATION'
  | 'CONVERTED_PROFORMA'
  | 'DIRECT'
  | 'DIRECT_ENTRY'
  | 'B2B_SELF_SERVICE'
  | 'CUSTOMER_PO_UPLOAD';

export interface SalesOrderItem {
  id?: string;
  serialNumber: number;
  productId?: string;
  description?: string;
  itemDescription?: string;
  quantity: number;
  dispatchedQuantity?: number;
  remainingQuantity?: number;
  unit: string;
  rate?: number;
  unitPrice?: number;
  taxableAmount?: number;
  gstRate?: number;
  gstAmount?: number;
  amount?: number;
  totalAmount?: number;
  boardType?: string;
  cubicleSize?: string;
  boardColor?: string;
  boardThickness?: string;
  doorSize?: string;
  overallHeight?: string;
  hardwarePackage?: string;
  make?: string;
  specsJson?: any;
}

export interface SalesOrderStatusHistory {
  id: string;
  fromStatus: string;
  toStatus: string;
  comment?: string;
  reason?: string;
  changedById?: string;
  changedBy?: { firstName: string; lastName: string };
  createdAt: string;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  orderDate: string;
  customerId: string;
  customer?: BusinessParty;
  companyProfileId: string;
  companyProfile?: CompanyProfile;
  quotationId?: string;
  quotationRef?: string;
  quotation?: { id: string; quotationNumber?: string; referenceNumber?: string };
  source: SalesOrderSource;
  clientPoNumber?: string;
  clientPoDate?: string;
  customerPoNumber?: string;
  customerPoDate?: string;
  siteName?: string;
  siteAddress?: string;
  placeOfSupply?: string;
  placeOfSupplyStateCode?: string;
  subtotal: number;
  installationCharge?: number;
  installationRatePerCubicle?: number;
  installationCubicleCount?: number;
  freightAmount?: number;
  discountAmount?: number;
  taxableAmount?: number;
  cgstAmount?: number;
  sgstAmount?: number;
  igstAmount?: number;
  taxAmount?: number;
  totalTax?: number;
  grandTotal: number;
  totalAmount?: number;
  advancePercentage?: number;
  advanceRequiredAmount?: number;
  advanceReceivedAmount?: number;
  advancePaymentStatus?: string;
  currency?: string;
  status: SalesOrderStatus;
  statusReason?: string;
  approvedAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  notes?: string;
  accessoriesText?: string | null;
  termsJson?: any;
  termsAndConditions?: string;
  billingAddressSnapshot?: any;
  shippingAddressSnapshot?: any;
  siteContactSnapshot?: any;
  proformaInvoiceId?: string | null;
  piNumber?: string | null;
  items: SalesOrderItem[];
  proformaInvoices?: ProformaInvoice[];
  packingLists?: PackingList[];
  hardwareIssueLists?: HardwareIssueList[];
  dispatchRecords?: DispatchRecord[];
  invoices?: any[];
  statusHistory?: SalesOrderStatusHistory[];
  nextFollowupDate?: string | null;
  followupStatus?: string | null;
  lastFollowupDate?: string | null;
  followupCount?: number;
  followups?: SalesOrderFollowup[];
  createdAt: string;
  updatedAt: string;
}

export type OrderDocumentTimelineType =
  | 'QUOTATION'
  | 'PI'
  | 'ORDER'
  | 'INVOICE'
  | 'PACKING_LIST'
  | 'DISPATCH'
  | 'HARDWARE_ISSUE'
  | 'PAYMENT';

export interface OrderDocumentTimelineItem {
  id: string;
  type: OrderDocumentTimelineType;
  stageNumber?: number;
  referenceNumber: string;
  title: string;
  date: string;
  status: string;
  amount?: number;
  pdfUrl?: string;
  metadata?: Record<string, any>;
}

export interface DispatchRecord {
  id: string;
  dispatchNumber: string;
  orderId?: string | null;
  packingListId?: string | null;
  customerId?: string | null;
  transporterName?: string | null;
  vehicleNumber?: string | null;
  driverName?: string | null;
  driverPhone?: string | null;
  lrNumber?: string | null;
  lrDate?: string | null;
  ewayBillNumber?: string | null;
  dispatchDate: string;
  totalPackages?: number | null;
  status: 'DISPATCHED' | 'IN_TRANSIT' | 'DELIVERED' | 'ACKNOWLEDGED' | string;
  termsAndConditions?: string | null;
  notes?: string | null;
  createdAt?: string;
  updatedAt?: string;
  order?: SalesOrder;
  packingList?: PackingList;
}

export type SalesOrderFollowupChannel = 'CALL' | 'WHATSAPP' | 'EMAIL' | 'SMS' | 'IN_PERSON' | 'OTHER';

export type SalesOrderFollowupStatus =
  | 'PENDING'
  | 'SCHEDULED'
  | 'COMPLETED'
  | 'SITE_MEASUREMENT_PENDING'
  | 'ADVANCE_PAYMENT_PENDING'
  | 'PRODUCTION_HOLD'
  | 'FABRICATION_IN_PROGRESS'
  | 'READY_FOR_DISPATCH'
  | 'DISPATCHED'
  | 'DELIVERY_CONFIRMED'
  | 'CANCELLED';

export interface SalesOrderFollowup {
  id: string;
  orderId: string;
  channel: SalesOrderFollowupChannel;
  status: SalesOrderFollowupStatus;
  discussionNotes: string;
  nextFollowupDate?: string | null;
  contactPerson?: string | null;
  contactPhone?: string | null;
  contactEmail?: string | null;
  performedById?: string | null;
  performedByName?: string | null;
  createdAt: string;
  updatedAt: string;
}

// ─── Packing List System ───────────────────────────────────────────────────

export interface PackingListItem {
  id?: string;
  serialNumber: number;
  description: string;
  size?: string;
  designNo?: string;
  quantity: number;
  noOfPackets?: number;
  natureOfPacket?: string;
}

export interface PacketNatureLookup {
  id: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
}

export interface PackingList {
  id: string;
  packingListNumber: string;
  orderId?: string;
  order?: { id: string; orderNumber: string; status: string };
  proformaInvoiceId?: string;
  proformaInvoice?: { id: string; piNumber: string };
  customerId: string;
  customer?: BusinessParty;
  companyProfileId: string;
  date: string;
  consignorName: string;
  consignorAddress: string;
  shipToName: string;
  shipToAddress: string;
  siteContactName?: string;
  siteContactPhone?: string;
  isPartialDispatch: boolean;
  isStandalone: boolean;
  totalQuantity: number;
  totalPackages?: number;
  receiptStatus: 'DISPATCHED' | 'DELIVERED' | 'ACKNOWLEDGED';
  checkedByName?: string;
  authorisedSignatoryName?: string;
  digitalAckToken?: string;
  receivedByName?: string;
  receivedByPhone?: string;
  receivedAt?: string;
  receiptSignatureData?: string;
  notes?: string;
  items: PackingListItem[];
  createdAt: string;
  updatedAt: string;
}

// ─── Hardware Catalog & Issue Lists ─────────────────────────────────────────

export interface HardwareCatalogItem {
  id: string;
  name: string;
  category: string;
  defaultSize?: string;
  defaultColor?: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
}

export interface HardwareIssueListItem {
  id?: string;
  serialNumber: number;
  hardwareCatalogItemId?: string;
  catalogItem?: HardwareCatalogItem;
  description: string;
  category: string;
  color?: string;
  size?: string;
  quantity: number;
  remarks?: string;
  isCustomItem: boolean;
}

export interface HardwareIssueList {
  id: string;
  issueNumber: string;
  date: string;
  customerId: string;
  customer?: BusinessParty;
  orderId?: string;
  order?: { id: string; orderNumber: string };
  proformaInvoiceId?: string;
  proformaInvoice?: { id: string; piNumber: string };
  buyerName: string;
  buyerAddress: string;
  projectName?: string;
  status: 'ISSUED' | 'CHECKED' | 'VERIFIED';
  storeKeeperName?: string;
  storeKeeperSignedAt?: string;
  packedByName?: string;
  packedBySignedAt?: string;
  checkedByName?: string;
  checkedBySignedAt?: string;
  inchargeName?: string;
  inchargeSignedAt?: string;
  items: HardwareIssueListItem[];
  createdAt: string;
  updatedAt: string;
}

// ─── Customer Deduplication & Merge Logs ────────────────────────────────────

export interface CustomerMergeLog {
  id: string;
  canonicalCustomerId: string;
  mergedCustomerId: string;
  mergedPartySnapshot: any;
  reason?: string;
  mergedById?: string;
  createdAt: string;
}

// ─── Export & International Trade Management Module Types ─────────────────────

export interface ExportCountry {
  id: string;
  countryCode: string;
  name: string;
  region?: string;
  currencyCode?: string;
  dialCode?: string;
  requiresCoo: boolean;
  requiresLegalization: boolean;
  inspectionAgency?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  rules?: ExportCountryRule[];
  ports?: ExportPort[];
  _count?: { ports?: number; customerProfiles?: number; orders?: number };
}

export interface ExportCountryRule {
  id: string;
  countryId: string;
  country?: ExportCountry;
  ruleType: string;
  ruleKey: string;
  ruleValue?: string;
  requiredDocChecklist: any;
  restrictedHsCodes: any;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExportPort {
  id: string;
  countryId?: string;
  country?: ExportCountry;
  portCode: string;
  name: string;
  portType: 'SEA' | 'AIR' | 'LAND';
  unLocode?: string;
  customsStationCode?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExportIncoterm {
  id: string;
  code: string;
  name: string;
  freightResponsibility?: string;
  insuranceResponsibility?: string;
  riskTransferPoint?: string;
  customsExportResponsibility?: string;
  customsImportResponsibility?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExportCurrency {
  id: string;
  currencyCode: string;
  name: string;
  symbol?: string;
  isBase: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  rates?: ExportExchangeRate[];
}

export interface ExportExchangeRate {
  id: string;
  currencyId: string;
  currency?: ExportCurrency;
  rateToInr: number;
  rateToUsd: number;
  effectiveDate: string;
  source: string;
  createdAt: string;
}

export interface ExportHsCode {
  id: string;
  hsCode: string;
  description: string;
  chapter?: string;
  dutyRate: number;
  rodtepRate: number;
  drawbackRate: number;
  gstRate: number;
  requiresInspection: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExportCustomerProfile {
  id: string;
  partyId: string;
  party?: BusinessParty;
  countryId?: string;
  country?: ExportCountry;
  foreignTaxId?: string;
  vatTrn?: string;
  defaultIncotermId?: string;
  defaultIncoterm?: ExportIncoterm;
  defaultCurrency: string;
  defaultDestinationPortId?: string;
  defaultDestinationPort?: ExportPort;
  creditTermsDays: number;
  creditLimitUsd: number;
  riskRating: 'LOW' | 'MEDIUM' | 'HIGH';
  complianceStatus: 'VERIFIED' | 'PENDING' | 'RESTRICTED';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportCustomerBankAccount {
  id: string;
  partyId: string;
  bankName: string;
  swiftBic?: string;
  iban?: string;
  accountNumberMasked?: string;
  routingNumber?: string;
  currency: string;
  countryId?: string;
  country?: ExportCountry;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExportCustomer360 {
  party: BusinessParty & {
    exportCustomerProfile?: ExportCustomerProfile;
    exportBankAccounts?: ExportCustomerBankAccount[];
    contacts?: PartyContact[];
    addresses?: PartyAddress[];
    exportOrders?: ExportOrder[];
    exportQuotations?: ExportQuotation[];
    exportRfqs?: ExportRfq[];
    exportEmails?: ExportEmailLog[];
  };
  tradeMetrics: {
    totalOrdersCount: number;
    lifetimeTradeValueUsd: number;
    lifetimeFobValueUsd: number;
    lifetimeRealizedUsd: number;
    outstandingBalanceUsd: number;
  };
}

export interface ExportRfqItem {
  id?: string;
  productId?: string;
  itemDescription: string;
  quantity: number;
  unit: string;
  targetRate?: number;
  notes?: string;
}

export interface ExportRfq {
  id: string;
  rfqNumber: string;
  partyId: string;
  party?: BusinessParty;
  countryId?: string;
  country?: ExportCountry;
  incotermId?: string;
  incoterm?: ExportIncoterm;
  destinationPortId?: string;
  destinationPort?: ExportPort;
  targetDeliveryDate?: string;
  currency: string;
  estimatedValue: number;
  status: 'RECEIVED' | 'ANALYSIS' | 'QUOTED' | 'WON' | 'LOST' | 'EXPIRED';
  notes?: string;
  items?: ExportRfqItem[];
  _count?: { quotations?: number };
  createdAt: string;
  updatedAt: string;
}

export interface ExportQuotationItem {
  id?: string;
  productId?: string;
  hsCodeId?: string;
  itemCode?: string;
  description: string;
  quantity: number;
  unit: string;
  unitRate: number;
  totalAmount: number;
  cbm?: number;
  grossWeightKg?: number;
  netWeightKg?: number;
}

export interface ExportQuotation {
  id: string;
  quotationNumber: string;
  rfqId?: string;
  rfq?: ExportRfq;
  partyId: string;
  party?: BusinessParty;
  companyProfileId?: string;
  companyProfile?: CompanyProfile;
  countryId?: string;
  country?: ExportCountry;
  incotermId?: string;
  incoterm?: ExportIncoterm;
  portOfLoadingId?: string;
  portOfLoading?: ExportPort;
  portOfDestinationId?: string;
  portOfDestination?: ExportPort;
  currency: string;
  exchangeRate: number;
  subtotal: number;
  freightCharges: number;
  insuranceCharges: number;
  otherCharges: number;
  totalAmount: number;
  fobValue: number;
  validUntil?: string;
  paymentTerms?: string;
  deliveryTerms?: string;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'SENT' | 'ACCEPTED' | 'REJECTED' | 'CONVERTED';
  notes?: string;
  items?: ExportQuotationItem[];
  createdAt: string;
  updatedAt: string;
}

export type ExportOrderStage =
  | 'ORDER_CONFIRMED'
  | 'ADVANCE_RECEIVED'
  | 'IN_PRODUCTION'
  | 'PACKED'
  | 'CUSTOMS_CLEARED'
  | 'ON_BOARD'
  | 'IN_TRANSIT'
  | 'ARRIVED'
  | 'DELIVERED'
  | 'REALIZED'
  | 'CLOSED'
  | 'CANCELLED';

export interface ExportPaymentMilestone {
  id: string;
  exportOrderId: string;
  milestoneName: string;
  percentage: number;
  amount: number;
  currency: string;
  dueDate?: string;
  isPaid: boolean;
  paidAmount?: number;
  paidDate?: string;
  paymentId?: string;
  payment?: Payment;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportLc {
  id: string;
  exportOrderId: string;
  lcNumber: string;
  issuingBank: string;
  advisingBank?: string;
  amount: number;
  currency: string;
  issueDate?: string;
  expiryDate?: string;
  latestShipmentDate?: string;
  tolerancePercentage: number;
  lcType: string;
  status: string;
  discrepancyNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportContainer {
  id: string;
  shipmentId: string;
  containerNumber: string;
  containerType: string;
  sealNumber?: string;
  tareWeightKg: number;
  payloadWeightKg: number;
  grossWeightKg: number;
  cbm: number;
  stuffingDate?: string;
  gateInDate?: string;
  qrCodeId?: string;
  qrCode?: QrCode;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportShippingEvent {
  id: string;
  shipmentId: string;
  containerId?: string;
  eventType: string;
  eventLocation?: string;
  eventTimestamp: string;
  source: string;
  notes?: string;
  createdAt: string;
}

export interface ExportShipment {
  id: string;
  shipmentNumber: string;
  exportOrderId: string;
  exportOrder?: ExportOrder;
  shippingLine?: string;
  forwarderPartnerId?: string;
  forwarderPartner?: BusinessParty;
  bookingNumber?: string;
  vesselName?: string;
  voyageNumber?: string;
  blAwbNumber?: string;
  blType: string;
  blDate?: string;
  etd?: string;
  eta?: string;
  actualDeparture?: string;
  actualArrival?: string;
  portOfLoadingId?: string;
  portOfLoading?: ExportPort;
  portOfDestinationId?: string;
  portOfDestination?: ExportPort;
  freightTerm: string;
  status: string;
  notes?: string;
  containers?: ExportContainer[];
  shippingEvents?: ExportShippingEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface ExportShippingBill {
  id: string;
  exportOrderId: string;
  customsRecordId?: string;
  sbNumber: string;
  sbDate?: string;
  portCode?: string;
  fobValueInr: number;
  drawbackClaimed: number;
  rodtepClaimed: number;
  leoDate?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportCustomsRecord {
  id: string;
  exportOrderId: string;
  countryId?: string;
  country?: ExportCountry;
  filingType: string;
  chaPartnerId?: string;
  chaPartner?: BusinessParty;
  status: string;
  assessmentDate?: string;
  examDate?: string;
  letExportOrderDate?: string;
  customsOfficerNotes?: string;
  shippingBills?: ExportShippingBill[];
  createdAt: string;
  updatedAt: string;
}

export interface ExportComplianceCheck {
  id: string;
  exportOrderId: string;
  partyId?: string;
  party?: BusinessParty;
  screeningType: string;
  status: 'PASSED' | 'REVIEW_REQUIRED' | 'BLOCKED' | 'OVERRIDDEN';
  matchedList?: string;
  riskScore: number;
  reviewedById?: string;
  reviewedBy?: { id: string; firstName: string; lastName: string };
  reviewNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportCertificate {
  id: string;
  exportOrderId: string;
  certificateType: string;
  certificateNumber?: string;
  issuingAuthority?: string;
  issueDate?: string;
  expiryDate?: string;
  fileUrl?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportExpense {
  id: string;
  exportOrderId: string;
  shipmentId?: string;
  shipment?: ExportShipment;
  expenseType: string;
  vendorId?: string;
  vendor?: BusinessParty;
  amount: number;
  currency: string;
  exchangeRate: number;
  amountInr: number;
  invoiceNumber?: string;
  isPaid: boolean;
  paidDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportIrm {
  id: string;
  bankRealizationId: string;
  irmNumber: string;
  irmDate?: string;
  amount: number;
  currency: string;
  remitterName?: string;
  swiftRef?: string;
  createdAt: string;
}

export interface ExportEbrc {
  id: string;
  bankRealizationId: string;
  ebrcNumber: string;
  ebrcDate?: string;
  dgftStatus: string;
  fobValueRealized: number;
  createdAt: string;
}

export interface ExportBankRealization {
  id: string;
  exportOrderId: string;
  exportOrder?: { id: string; exportOrderNumber: string; party?: { legalName: string } };
  invoiceNumber?: string;
  paymentId?: string;
  payment?: Payment;
  realizedAmount: number;
  currency: string;
  realizedAmountInr: number;
  realizationDate?: string;
  adBankCode?: string;
  adBankName?: string;
  bankRefNumber?: string;
  status: string;
  notes?: string;
  irms?: ExportIrm[];
  ebrcs?: ExportEbrc[];
  createdAt: string;
  updatedAt: string;
}

export interface ExportDocument {
  id: string;
  entityType: string;
  entityId: string;
  documentType: string;
  title: string;
  fileUrl: string;
  fileSize: number;
  version: number;
  status: string;
  uploadedById?: string;
  uploadedBy?: { id: string; firstName: string; lastName: string };
  createdAt: string;
  updatedAt: string;
}

export interface ExportTask {
  id: string;
  entityType: string;
  entityId: string;
  title: string;
  department: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  dueDate?: string;
  slaHours: number;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
  assignedToUserId?: string;
  assignedToUser?: { id: string; firstName: string; lastName: string };
  createdAt: string;
  updatedAt: string;
}

export interface ExportEmailTemplate {
  id: string;
  templateCode: string;
  name: string;
  subjectTemplate: string;
  bodyTemplateHtml: string;
  variables: string[];
  isDefault: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExportEmailLog {
  id: string;
  exportOrderId?: string;
  exportOrder?: { exportOrderNumber: string };
  partyId?: string;
  party?: { legalName: string };
  recipientEmail: string;
  ccEmails?: string;
  bccEmails?: string;
  subject: string;
  bodyHtml: string;
  templateCode?: string;
  status: 'QUEUED' | 'SENT' | 'DELIVERED' | 'FAILED';
  provider: string;
  providerMessageId?: string;
  errorMessage?: string;
  attachments: Array<{ filename: string }>;
  sentByUserId?: string;
  sentByUser?: { id: string; firstName: string; lastName: string; email: string };
  sentAt: string;
  createdAt: string;
}

export interface ExportProfitability {
  revenueUsd: number;
  subtotalUsd: number;
  freightCostUsd: number;
  insuranceCostUsd: number;
  revenueInr: number;
  totalExpensesInr: number;
  netProfitInr: number;
  netProfitMarginPct: number;
  exchangeRate: number;
}

export interface ExportOrder {
  id: string;
  exportOrderNumber: string;
  salesOrderId?: string;
  salesOrder?: SalesOrder;
  partyId: string;
  party?: BusinessParty;
  companyProfileId?: string;
  companyProfile?: CompanyProfile;
  countryId?: string;
  country?: ExportCountry;
  incotermId?: string;
  incoterm?: ExportIncoterm;
  portOfLoadingId?: string;
  portOfLoading?: ExportPort;
  portOfDestinationId?: string;
  portOfDestination?: ExportPort;
  currency: string;
  exchangeRate: number;
  subtotal: number;
  freightCost: number;
  insuranceCost: number;
  totalOrderValue: number;
  fobValue: number;
  commercialInvoiceNumber?: string;
  buyerPoNumber?: string;
  buyerPoDate?: string;
  paymentMethod: string;
  stage: ExportOrderStage;
  status: string;
  notes?: string;
  paymentMilestones?: ExportPaymentMilestone[];
  lcs?: ExportLc[];
  shipments?: ExportShipment[];
  customsRecords?: ExportCustomsRecord[];
  shippingBills?: ExportShippingBill[];
  complianceChecks?: ExportComplianceCheck[];
  certificates?: ExportCertificate[];
  expenses?: ExportExpense[];
  bankRealizations?: ExportBankRealization[];
  emailLogs?: ExportEmailLog[];
  _count?: {
    shipments?: number;
    paymentMilestones?: number;
    expenses?: number;
    bankRealizations?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ExportOrder360 {
  order: ExportOrder;
  profitability: ExportProfitability;
  realizationProgress: {
    totalRealizedUsd: number;
    outstandingUsd: number;
    realizationPercentage: number;
  };
}

export interface ExportDashboardStats {
  totalOrders: number;
  activeOrders: number;
  totalOrderValueUsd: number;
  fobValueUsd: number;
  realizedAmountUsd: number;
  realizedAmountInr: number;
  countriesCount: number;
  totalContainers: number;
  inTransitShipments: number;
  pendingTasks: number;
  ordersByStage: Array<{ stage: string; _count: { id: number }; _sum: { totalOrderValue: number; fobValue: number } }>;
  recentRealizations: ExportBankRealization[];
  recentEmails: ExportEmailLog[];
}

// ─── Products & Models Management Catalog Types ──────────────────────────────

export type ProductCategoryType = 'Cubicle' | 'Lockers' | 'Urinal Partitions' | 'Kids Toilet';

export type HardwareMaterialType = 'SS Hardware' | 'Nylon Hardware' | 'Aluminium Profile' | 'Standard' | 'Both';

export type SSHardwareColor = 'golden' | 'Black' | 'stainless steel';

export interface ModelHardwareOption {
  material: HardwareMaterialType;
  enabled: boolean;
  colors?: SSHardwareColor[];
}

export interface ModelHardwareItem {
  id: string;
  name: string;
  quantity?: number;
  unit?: string;
  material?: HardwareMaterialType;
  notes?: string;
  isExtraLeg?: boolean;
}

export interface ProductModelColor {
  name: string;
  imageUrl: string;
}

export interface ProductCatalogModel {
  id: string;
  slug: string;
  title: string;
  category: ProductCategoryType;
  subtitle: string;
  description: string;
  imageUrl: string;
  additionalImages?: string[];
  videos?: string[];
  videoUrls?: string[];
  colors?: ProductModelColor[];
  hardwareOptions?: ModelHardwareOption[];
  hardwareList: ModelHardwareItem[];
  specifications: Array<{ label: string; value: string }>;
  features?: string[];
  applications?: string[];
  hasExtraLeg?: boolean;
  tierCount?: number | string;
  height?: string | number;
  depth?: string | number;
  width?: string | number;
  boardThickness?: string;
  columnCount?: number | string;
  rowCount?: number | string;
  sortOrder?: number;
  published?: boolean;
  isFeatured?: boolean;
  boqUrl?: string;
  boqFileName?: string;
  boqFileSize?: number;
  brochureUrl?: string;
  brochureFileName?: string;
  brochureFileSize?: number;
  drawingUrl?: string;
  drawingFileName?: string;
  drawingFileSize?: number;
  metaTitle?: string;
  metaDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TopProductCategory {
  id: string;
  key: ProductCategoryType;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  modelCount: number;
}

// ─── Board Inventory Management System ───────────────────────────────────────

export type BoardMovementType =
  | 'INWARD'
  | 'ISSUE_AUTO'
  | 'ISSUE_MANUAL'
  | 'ADJUSTMENT_ADD'
  | 'ADJUSTMENT_SUB'
  | 'RETURN_VENDOR';

export interface BoardInventoryItem {
  id: string;
  itemCode: string;
  serialNumber: number;
  category?: 'RESTROOM_CUBICLE' | 'LOCKER_BOARD' | 'URINAL_PARTITION' | 'STORE_HARDWARE' | string;
  warehouse?: 'DELHI' | 'KOLKATA' | string;
  designNo: string;
  designName?: string | null;
  size: string;
  thickness: string;
  boardType: string;
  vendorId: string;
  vendorName?: string | null;
  openingStock: number | string;
  currentStock: number | string;
  totalInward: number | string;
  totalIssued: number | string;
  reorderLevel: number | string;
  unit: string;
  unitCost?: number | string | null;
  locationRack?: string | null;
  status: 'ACTIVE' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'DISCONTINUED';
  notes?: string | null;
  lastAlertSentAt?: string | null;
  createdAt: string;
  updatedAt: string;
  vendor?: {
    id: string;
    partyId: string;
    party: {
      legalName: string;
      tradeName?: string | null;
      phone?: string | null;
      email?: string | null;
    };
  };
  movements?: BoardStockMovement[];
}

export interface BoardStockMovement {
  id: string;
  movementNumber: string;
  inventoryItemId: string;
  warehouse?: string;
  movementType: BoardMovementType;
  movementDate: string;
  quantity: number | string;
  stockBefore: number | string;
  stockAfter: number | string;
  supplierInvoiceNo?: string | null;
  supplierInvoiceDate?: string | null;
  batchLotNo?: string | null;
  unitCost?: number | string | null;
  totalValue?: number | string | null;
  issueListId?: string | null;
  issueListNumber?: string | null;
  dispatchRecordId?: string | null;
  packingListId?: string | null;
  orderId?: string | null;
  issueReference?: string | null;
  issuedToPerson?: string | null;
  notes?: string | null;
  createdById?: string | null;
  createdAt: string;
  inventoryItem?: {
    id: string;
    itemCode: string;
    designNo: string;
    designName?: string | null;
    size: string;
    thickness: string;
    boardType: string;
    vendorName?: string | null;
  };
}

export interface BoardSupplier {
  id: string;
  partyId: string;
  name: string;
  legalName: string;
  vendorType: string;
  contactPerson?: string | null;
  phone?: string | null;
  email?: string | null;
  totalSkus: number;
  totalSheets: number;
}

export interface BoardAnalyticsSummary {
  totalSkus: number;
  totalSheets: number;
  totalValuation: number;
  lowStockCount: number;
  outOfStockCount: number;
  periodInward: number;
  periodIssued: number;
  supplierDistribution: Record<string, { skus: number; sheets: number; valuation: number }>;
  thicknessDistribution: Record<string, number>;
  boardTypeDistribution: Record<string, number>;
}

export interface InwardStockInput {
  inventoryItemId: string;
  quantity: number;
  supplierInvoiceNo?: string;
  supplierInvoiceDate?: string;
  batchLotNo?: string;
  unitCost?: number;
  notes?: string;
  createdById?: string;
}

export interface ManualIssueInput {
  inventoryItemId: string;
  quantity: number;
  issueReference?: string;
  issuedToPerson?: string;
  notes?: string;
  createdById?: string;
}

export interface AutoDeductInput {
  issueListId: string;
  issueListNumber: string;
  orderId?: string;
  packingListId?: string;
  dispatchRecordId?: string;
  issueReference?: string;
  issuedToPerson?: string;
  items: Array<{
    designNo: string;
    thickness?: string;
    size?: string;
    quantity: number;
  }>;
  createdById?: string;
}

export interface CreateBoardItemInput {
  category?: 'RESTROOM_CUBICLE' | 'LOCKER_BOARD' | 'URINAL_PARTITION' | 'STORE_HARDWARE' | string;
  warehouse?: 'DELHI' | 'KOLKATA' | string;
  designNo: string;
  designName?: string;
  size: string;
  thickness: string;
  boardType: string;
  vendorId: string;
  vendorName?: string;
  openingStock?: number;
  reorderLevel?: number;
  unitCost?: number;
  locationRack?: string;
  notes?: string;
}

export interface UpdateBoardItemInput {
  category?: string;
  warehouse?: string;
  vendorId?: string;
  vendorName?: string;
  designNo?: string;
  designName?: string;
  size?: string;
  thickness?: string;
  boardType?: string;
  openingStock?: number;
  currentStock?: number;
  totalInward?: number;
  totalIssued?: number;
  reorderLevel?: number;
  unitCost?: number;
  locationRack?: string;
  status?: string;
  notes?: string;
}

export interface BoardInventoryFilterParams {
  page?: number;
  limit?: number;
  search?: string;
  vendorId?: string;
  vendorName?: string;
  boardType?: string;
  size?: string;
  thickness?: string;
  status?: string;
  warehouse?: string;
  category?: string;
}

export interface BulkInwardStockPayload {
  items: InwardStockInput[];
}

export interface BulkIssueStockPayload {
  items: ManualIssueInput[];
}

export interface BulkCreateBoardItemPayload {
  items: CreateBoardItemInput[];
}

export interface BulkInwardResult {
  count: number;
  items: BoardInventoryItem[];
  movements: BoardStockMovement[];
}

export interface BulkIssueResult {
  count: number;
  items: BoardInventoryItem[];
  movements: BoardStockMovement[];
}

export interface BulkCreateBoardResult {
  count: number;
  items: BoardInventoryItem[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Hardware Inventory & Dynamic Multi-Branch Management
// ─────────────────────────────────────────────────────────────────────────────

export type HardwareInventoryMaterial =
  | 'STAINLESS_STEEL'
  | 'ALUMINIUM'
  | 'NYLON'
  | 'CUSTOM'
  | (string & {});

export type HardwareStandardUnit = "No's" | 'Meters' | "Set's" | string;

export interface HardwareBranch {
  id: string;
  code: string; // e.g. 'DELHI', 'KOLKATA', 'MUMBAI', etc.
  name: string; // e.g. 'Delhi Main Plant & Central Warehouse'
  city: string;
  state: string;
  address?: string;
  phone?: string;
  contactPerson?: string;
  isDefault?: boolean;
  isActive: boolean;
  createdAt?: string;
}

export interface HardwareVendor {
  id: string;
  name: string;
  legalName?: string;
  contactPerson?: string;
  phone: string;
  email?: string;
  gstin?: string;
  city?: string;
  address?: string;
  materialCategories: string[]; // e.g. ['STAINLESS_STEEL', 'ALUMINIUM', 'NYLON']
  totalSkus?: number;
  isActive: boolean;
  createdAt?: string;
}

export interface HardwareInventoryItem {
  id: string;
  sku: string; // Manually entered by user
  name: string; // e.g. 'Gravity Hinge (Pair)', 'Indicator Thumbturn Lock', 'Top Rail / Headrail'
  category?: string;
  material: HardwareInventoryMaterial;
  color: string; // SS: 'Black' | 'Golden' | 'Stainless Steel'; Aluminium: 'Black' | 'Aluminium colour'; Nylon: 'Black'
  unit: HardwareStandardUnit; // "No's" | "Meters" | "Set's" | custom
  hsnCode: string; // e.g. '8302', '7610', '3926'
  warehouse: string; // 'DELHI' | 'KOLKATA' | dynamic branch code
  vendorId?: string;
  vendorName?: string;
  openingStock: number;
  currentStock: number;
  totalInward: number;
  totalIssued: number;
  reorderLevel: number;
  unitCost: number;
  locationRack?: string;
  dia?: string; // Optional diameter e.g. "25mm", "32mm", "38mm"
  length?: string; // Optional length e.g. "100mm", "150mm", "2.5m"
  width?: string; // Optional width e.g. "50mm", "100mm"
  imageUrl?: string; // Optional ImageKit public URL for SKU photo
  status: 'ACTIVE' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'DISCONTINUED';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type HardwareMovementType =
  | 'INWARD'
  | 'ISSUE'
  | 'ADJUSTMENT_ADD'
  | 'ADJUSTMENT_SUB'
  | 'RETURN_VENDOR';

export interface HardwareStockMovement {
  id: string;
  movementNumber: string;
  hardwareItemId: string;
  sku: string;
  hardwareName: string;
  material: string;
  warehouse: string;
  movementType: HardwareMovementType;
  movementDate: string;
  quantity: number;
  stockBefore: number;
  stockAfter: number;
  unit: string;
  supplierInvoiceNo?: string;
  supplierInvoiceDate?: string;
  batchLotNo?: string;
  unitCost?: number;
  totalValue?: number;
  dia?: string;
  length?: string;
  width?: string;
  issueReference?: string;
  issuedToPerson?: string;
  purchasedBy?: string;
  vendorId?: string;
  vendorName?: string;
  notes?: string;
  createdById?: string;
  createdAt: string;
}

export interface HardwareAnalyticsSummary {
  totalSkus: number;
  totalUnits: number;
  totalValuation: number;
  lowStockCount: number;
  outOfStockCount: number;
  periodInward: number;
  periodIssued: number;
  materialDistribution: Record<string, { skus: number; units: number; valuation: number }>;
  branchDistribution: Record<string, { skus: number; units: number; valuation: number }>;
  colorDistribution: Record<string, number>;
  unitDistribution: Record<string, number>;
}

export interface CreateHardwareItemInput {
  sku: string;
  name: string;
  material: string;
  color: string;
  unit: string;
  hsnCode?: string;
  warehouse: string;
  vendorId?: string;
  vendorName?: string;
  openingStock?: number;
  reorderLevel?: number;
  unitCost?: number;
  locationRack?: string;
  dia?: string;
  length?: string;
  width?: string;
  imageUrl?: string;
  notes?: string;
}

export interface UpdateHardwareItemInput {
  sku?: string;
  name?: string;
  category?: string;
  material?: string;
  color?: string;
  unit?: string;
  hsnCode?: string;
  warehouse?: string;
  vendorId?: string;
  vendorName?: string;
  openingStock?: number;
  currentStock?: number;
  totalInward?: number;
  totalIssued?: number;
  reorderLevel?: number;
  unitCost?: number;
  locationRack?: string;
  dia?: string;
  length?: string;
  width?: string;
  imageUrl?: string;
  status?: 'ACTIVE' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'DISCONTINUED';
  notes?: string;
}

export interface HardwareInwardInput {
  hardwareItemId: string;
  quantity: number;
  warehouse: string;
  movementDate?: string;
  inwardDate?: string;
  vendorId?: string;
  vendorName?: string;
  purchasedBy: string;
  supplierInvoiceNo: string;
  supplierInvoiceDate: string;
  issuedToPerson: string;
  batchLotNo?: string;
  unitCost?: number;
  locationRack?: string;
  notes?: string;
}

export interface HardwareIssueInput {
  hardwareItemId: string;
  quantity: number;
  warehouse: string;
  movementDate?: string;
  issueDate?: string;
  purchasedBy: string;
  supplierInvoiceNo: string;
  supplierInvoiceDate: string;
  issueReference?: string;
  issuedToPerson: string;
  notes?: string;
}

export interface HardwareAdjustInput {
  hardwareItemId: string;
  adjustedQuantity: number;
  type: 'ADD' | 'SUB';
  reason: string;
  notes?: string;
}

export interface CreateHardwareVendorInput {
  name: string;
  legalName?: string;
  contactPerson?: string;
  phone: string;
  email?: string;
  gstin?: string;
  city?: string;
  address?: string;
  materialCategories?: string[];
}

export interface CreateHardwareBranchInput {
  code: string;
  name: string;
  city: string;
  state: string;
  address?: string;
  phone?: string;
  contactPerson?: string;
}

// ─── Local SEO & Regional Landing Page System ────────────────────────────────

export interface LocationPageFaq {
  question: string;
  answer: string;
}

export interface LocationLogisticsInfo {
  deliveryTime: string;
  dispatchMode: string;
  coverageHubs: string[];
}

export interface LocationSeoMetadata {
  title: string;
  description: string;
  keywords?: string;
}

export interface LocationPageRecord {
  id: string;
  slug: string;
  canonicalSlug: string;
  city: string;
  stateName: string;
  region: string;
  targetKeyword: string;
  h1: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  whatsapp: string;
  mapSrc?: string;
  geoRegion: string;
  geoPlacename: string;
  logisticsInfo: LocationLogisticsInfo;
  meta: LocationSeoMetadata;
  services?: Array<{ title: string; desc: string }>;
  industries?: Array<{ name: string; icon: string }>;
  projects?: string[];
  whyChoose?: Array<{ title: string; desc: string }>;
  faqs: LocationPageFaq[];
  heroImage: string;
  heroImages?: string[];
  galleryImages: string[];
  published: boolean;
  indexable: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export * from './installerPayment';
export * from './employee';





/* ─── UP Daily Cash Expense Module Interfaces ────────────────────────────── */

export interface UPExpense {
  id: string;
  expenseDate: string;
  amount: number;
  categoryId: string;
  categoryName: string;
  paymentMode: string;
  paidTo: string;
  note?: string | null;
  receiptPath?: string | null;
  verified: boolean;
  verifiedBy?: string | null;
  verifiedByName?: string | null;
  verifiedAt?: string | null;
  createdBy: string;
  createdByName?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UPCategory {
  id: string;
  name: string;
  active: boolean;
  sortOrder: number;
  expenseCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface UPCashDay {
  id?: string;
  cashDate: string;
  openingBalance: number;
  cashExpenses: number;
  floatReceived?: number;
  expectedClosingBalance: number;
  actualClosing: number | null;
  closingBalance?: number | null;
  difference: number | null;
  notes?: string | null;
  closed: boolean;
  closedBy?: string | null;
  closedByName?: string | null;
  closedAt?: string | null;
}

export interface UPAuditRecord {
  id: string;
  expenseId: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'VERIFY' | 'UNVERIFY' | string;
  changedBy: string;
  changedByName?: string;
  beforeJson?: any;
  afterJson?: any;
  createdAt: string;
}

export interface UPDashboardData {
  kpis: {
    currentMonthTotal: number;
    todayTotal: number;
    previousMonthTotal: number;
    previousPeriodTotal: number;
    verifiedTotal: number;
    unverifiedTotal: number;
    rangeTotal: number;
    transactionCount: number;
    highestExpense: number;
    highestExpenseDate?: string | null;
    highestExpensePaidTo?: string | null;
    highestExpenseCategory?: string | null;
    averageDailyExpense: number;
    topCategory: string;
  };
  categoryBreakdown: Array<{
    id: string;
    name: string;
    total: number;
    count: number;
    percentage: number;
  }>;
  trend: Array<{
    date: string;
    total: number;
    count: number;
  }>;
  topExpenses: Array<{
    id: string;
    amount: number;
    expenseDate: string;
    paidTo: string;
    note?: string | null;
    paymentMode: string;
    verified: boolean;
    categoryName: string;
  }>;
  range: {
    type: string;
    startDate: string;
    endDate: string;
    diffDays: number;
  };
}

export interface CreateUpExpenseInput {
  expenseDate: string;
  amount: number;
  categoryId: string;
  paymentMode?: string;
  paidTo: string;
  note?: string | null;
  receiptPath?: string | null;
}

export interface UpdateUpExpenseInput {
  expenseDate?: string;
  amount?: number;
  categoryId?: string;
  paymentMode?: string;
  paidTo?: string;
  note?: string | null;
  receiptPath?: string | null;
}

export interface CreateUpCategoryInput {
  name: string;
  sortOrder?: number;
}

export interface UpdateUpCategoryInput {
  name?: string;
  active?: boolean;
  sortOrder?: number;
}

export interface ReconcileCashInput {
  cashDate: string;
  openingBalance?: number;
  actualClosing?: number | null;
  notes?: string | null;
  closed?: boolean;
}

// ─── WhatsApp CRM (WACRM) Models ──────────────────────────────────────────────

export interface WacrmTag {
  id: string;
  name: string;
  color: string;
}

export interface WacrmContact {
  id: string;
  phone: string;
  phone_normalized?: string;
  name: string;
  email?: string | null;
  company?: string | null;
  avatarUrl?: string | null;
  notes?: string | null;
  status: 'lead' | 'customer' | 'archived';
  createdAt: string;
  updatedAt: string;
  conversationId?: string | null;
  conversationStatus?: 'open' | 'pending' | 'closed' | null;
  lastMessageText?: string | null;
  lastMessageAt?: string | null;
  tags?: WacrmTag[];
  deals?: {
    id: string;
    title: string;
    value: number;
    stageName: string;
    stageColor: string;
  }[];
}

export interface WacrmConversation {
  id: string;
  contactId: string;
  status: 'open' | 'pending' | 'closed';
  assignedAgentName?: string | null;
  lastMessageText?: string | null;
  lastMessageAt?: string | null;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
  contactName: string;
  contactPhone: string;
  contactCompany?: string | null;
  contactAvatar?: string | null;
  tags?: WacrmTag[];
}

export interface WacrmMessage {
  id: string;
  conversationId: string;
  senderType: 'customer' | 'agent' | 'bot';
  senderName?: string | null;
  contentType: 'text' | 'image' | 'document' | 'audio' | 'template' | 'location' | 'interactive';
  contentText?: string | null;
  mediaUrl?: string | null;
  templateName?: string | null;
  messageId?: string | null;
  status: 'sending' | 'sent' | 'delivered' | 'read' | 'failed';
  reaction?: string | null;
  interactivePayload?: any;
  aiGenerated?: boolean;
  createdAt: string;
}

export interface WacrmPipelineStage {
  id: string;
  pipelineId: string;
  name: string;
  position: number;
  color: string;
}

export interface WacrmDeal {
  id: string;
  pipelineId: string;
  stageId: string;
  contactId?: string | null;
  conversationId?: string | null;
  title: string;
  value: number;
  currency: string;
  notes?: string | null;
  expectedCloseDate?: string | null;
  status: string;
  createdAt: string;
  contactName?: string | null;
  contactPhone?: string | null;
  contactCompany?: string | null;
}

export interface WacrmPipeline {
  id: string;
  name: string;
}

export interface WacrmTemplate {
  id: string;
  name: string;
  category: string;
  language: string;
  bodyText: string;
  buttons?: any;
  status: string;
}

export interface WacrmBroadcast {
  id: string;
  name: string;
  templateName: string;
  templateLanguage: string;
  status: string;
  totalRecipients: number;
  sentCount: number;
  deliveredCount: number;
  readCount: number;
  repliedCount: number;
  failedCount: number;
  scheduledAt?: string | null;
  createdAt: string;
}

export interface WacrmConfig {
  status: string;
  phoneNumberId?: string | null;
  wabaId?: string | null;
  verifyToken?: string | null;
  webhookUrl?: string | null;
  connectedAt?: string | null;
}

export interface WacrmDashboardData {
  totalContacts: number;
  activeConversations: number;
  unreadMessages: number;
  activeDeals: number;
  pipelineValue: number;
  totalBroadcasts: number;
  whatsappStatus: string;
  connectedPhoneId?: string | null;
  connectedAt?: string | null;
  recentMessages?: {
    id: string;
    sender_type: string;
    content_text: string;
    created_at: string;
    contact_name: string;
    phone: string;
  }[];
}

export interface CreateWacrmContactInput {
  phone: string;
  name: string;
  email?: string | null;
  company?: string | null;
  notes?: string | null;
  status?: 'lead' | 'customer' | 'archived';
  tags?: string[];
}

export interface SendWacrmMessageInput {
  conversationId?: string;
  contactId?: string;
  phone?: string;
  contentType?: 'text' | 'image' | 'document' | 'audio' | 'template' | 'location';
  contentText?: string | null;
  mediaUrl?: string | null;
  templateName?: string | null;
}

export interface CreateWacrmDealInput {
  pipelineId: string;
  stageId: string;
  contactId?: string | null;
  conversationId?: string | null;
  title: string;
  value?: number;
  currency?: string;
  notes?: string | null;
  expectedCloseDate?: string | null;
  status?: string;
}

export interface WacrmAutomation {
  id: string;
  name: string;
  description?: string | null;
  triggerType: string;
  triggerConfig: any;
  isActive: boolean;
  executionCount: number;
  lastExecutedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface WacrmAutomationLog {
  id: string;
  automationId: string;
  contactId?: string | null;
  triggerEvent: string;
  stepsExecuted: any[];
  status: string;
  errorMessage?: string | null;
  createdAt: string;
  contactName?: string | null;
  contactPhone?: string | null;
}

export interface WacrmFlow {
  id: string;
  name: string;
  description?: string | null;
  status: string;
  triggerType: string;
  runsCount: number;
  nodes: any[];
  edges: any[];
  createdAt: string;
  updatedAt: string;
}

export interface WacrmQuickReply {
  id: string;
  shortcut: string;
  title: string;
  kind: 'text' | 'interactive';
  contentText?: string | null;
  interactivePayload?: any;
  createdAt: string;
}

export interface WacrmAiConfig {
  id?: string;
  provider: string;
  model: string;
  systemPrompt: string;
  temperature: number;
  autoReplyEnabled: boolean;
  maxAutoRepliesPerThread: number;
  knowledgeBase: { title: string; content: string }[];
  updatedAt?: string;
}

// ─── Pacific Mail Types ────────────────────────────────────────────────────────

export type MailFolder = 'INBOX' | 'SENT' | 'DRAFTS' | 'ARCHIVE' | 'SPAM' | 'TRASH';
export type MailViewFolder = MailFolder | 'STARRED';

export interface MailAddress {
  id: string;
  userId: string;
  localPart: string;
  domain: string;
  displayName: string | null;
  isPrimary: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  fullAddress: string;
}

export interface MailRecipient {
  id: string;
  type: 'TO' | 'CC' | 'BCC';
  rawEmail: string;
  userId: string | null;
  displayName?: string | null;
}

export interface MailAttachment {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  storagePath: string;
  isInline: boolean;
  contentId: string | null;
}

export interface MailMessageDetail {
  id: string;
  threadId: string;
  parentId: string | null;
  fromAddressId: string;
  senderUserId: string;
  subject: string;
  bodyText: string | null;
  bodyHtml: string | null;
  contentType: string;
  isDraft: boolean;
  sentAt: string | null;
  sizeBytes: number;
  messageIdHeader: string | null;
  inReplyTo: string | null;
  references: string[];
  idempotencyKey?: string | null;
  createdAt: string;
  updatedAt: string;
  fromAddress: {
    id: string;
    localPart: string;
    domain: string;
    displayName: string | null;
  };
  recipients: MailRecipient[];
  bccRecipients?: MailRecipient[];
  attachments: MailAttachment[];
}

export interface MailThreadSummary {
  id: string;
  subject: string;
  lastMessageAt: string;
  messageCount: number;
  snippet: string | null;
  fromDisplayName: string | null;
  fromEmail: string;
  isRead: boolean;
  isStarred: boolean;
  folder: MailFolder;
  hasAttachments: boolean;
  labels: string[];
  mailboxItemId: string;
}

export interface MailFolderCounts {
  inbox: { total: number; unread: number };
  sent: { total: number; unread: number };
  drafts: { total: number; unread: number };
  archive: { total: number; unread: number };
  spam: { total: number; unread: number };
  trash: { total: number; unread: number };
  starred: { total: number; unread: number };
}

export interface SendMailRequest {
  draftId?: string;
  threadId?: string;
  parentId?: string;
  subject?: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  bodyText?: string;
  bodyHtml?: string;
  attachmentIds?: string[];
  isDraft?: boolean;
  idempotencyKey?: string;
}

export interface CreateDraftRequest {
  threadId?: string;
  parentId?: string;
  subject?: string;
  to?: string[];
  cc?: string[];
  bcc?: string[];
  bodyText?: string;
  bodyHtml?: string;
  attachmentIds?: string[];
}

export interface ReplyMailRequest {
  to?: string[];
  cc?: string[];
  bcc?: string[];
  bodyText?: string;
  bodyHtml?: string;
  replyAll?: boolean;
  attachmentIds?: string[];
  idempotencyKey?: string;
}

export interface ForwardMailRequest {
  to: string[];
  cc?: string[];
  bcc?: string[];
  bodyText?: string;
  bodyHtml?: string;
  forwardAttachments?: boolean;
  idempotencyKey?: string;
}

export interface UpdateMailboxItemRequest {
  isRead?: boolean;
  isStarred?: boolean;
  folder?: MailFolder;
  labels?: string[];
  snoozedUntil?: string | null;
}

export interface BulkMailboxActionRequest {
  itemIds: string[];
  action: 'markRead' | 'markUnread' | 'star' | 'unstar' | 'archive' | 'spam' | 'trash' | 'delete' | 'restore';
}

export interface MailSearchQuery {
  q?: string;
  from?: string;
  to?: string;
  subject?: string;
  folder?: MailFolder;
  since?: string;
  until?: string;
  page?: number;
  limit?: number;
}

export interface MailOperationalMetrics {
  totalMessagesSent: number;
  totalActiveAddresses: number;
  pendingOutboxCount: number;
  failedOutboxCount: number;
  completedOutboxCount: number;
  recentFailures24h: number;
  deliverySuccessRate: number;
}

export interface MailOutboxFailure {
  id: string;
  messageId: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'RETRY';
  transport: string;
  attempts: number;
  maxAttempts: number;
  lastError: string | null;
  nextAttemptAt: string;
  createdAt: string;
  updatedAt: string;
  subject: string;
  senderAddress: string;
}

export type MailAddressStatus =
  | 'INTERNAL_ONLY'
  | 'PENDING_VERIFICATION'
  | 'VERIFIED'
  | 'EXTERNAL_ROUTABLE';

export interface MailAdminAddressSummary {
  id: string;
  userId: string | null;
  localPart: string;
  domain: string;
  fullAddress: string;
  displayName: string | null;
  isActive: boolean;
  isPrimary: boolean;
  userEmail?: string | null;
  userName?: string | null;
  createdAt: string;
  hourlyQuota: number;
  verificationStatus?: MailAddressStatus;
  maxStorageBytes?: number;
  dailySendQuota?: number;
  isShared?: boolean;
  assignedAt?: string | null;
  aliasCount?: number;
}

export interface MailAddressAssignment {
  id: string;
  addressId: string;
  userId: string;
  assignedBy: string | null;
  assignedAt: string;
  unassignedAt: string | null;
  reason: string | null;
  createdAt: string;
  userEmail?: string;
  assignedByEmail?: string;
}

export interface MailAlias {
  id: string;
  addressId: string;
  aliasLocalPart: string;
  aliasDomain: string;
  displayName: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DnsReadinessReport {
  domain: string;
  inspectedAt: string;
  hasMx: boolean;
  currentMx: Array<{ exchange: string; priority: number }>;
  hasSpf: boolean;
  currentSpf: string | null;
  hasDmarc: boolean;
  currentDmarc: string | null;
  isGoogleWorkspaceActive: boolean;
  isExternalSendingReady: boolean;
  isExternalReceivingReady: boolean;
  proposedChangesPlan: {
    status: 'PROPOSED_NOT_APPLIED';
    subdomainOutbound: string;
    subdomainInbound: string;
    requiredRecords: Array<{
      type: 'MX' | 'TXT' | 'CNAME';
      host: string;
      value: string;
      purpose: string;
      priority?: number;
    }>;
    notes: string[];
  };
}

export interface CreateAddressAdminInput {
  localPart: string;
  domain?: string;
  displayName?: string;
  userId?: string;
  maxStorageBytes?: number;
  dailySendQuota?: number;
  isShared?: boolean;
}

export interface AssignAddressInput {
  userId: string;
  reason?: string;
}

export interface UpdateAddressQuotasInput {
  maxStorageBytes?: number;
  dailySendQuota?: number;
}

export interface CreateAliasInput {
  addressId: string;
  aliasLocalPart: string;
  aliasDomain?: string;
  displayName?: string;
}

export interface AttachmentUploadResponse {
  id: string;
  messageId: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  checksumSha256: string | null;
  uploadedAt: string;
}

export interface LatencyStats {
  count: number;
  min: number;
  max: number;
  avg: number;
  p50: number;
  p90: number;
  p95: number;
  p99: number;
}

export interface MailOperationalDiagnostics {
  uptimeSeconds: number;
  throughputReqPerSec: number;
  counters: {
    messagesAccepted: number;
    messagesDelivered: number;
    messagesFailed: number;
    transactionsFailed: number;
    authFailures: number;
    rateLimitHits: number;
    totalHttpRequests: number;
    http4xxErrors: number;
    http5xxErrors: number;
  };
  latencies: Record<string, LatencyStats>;
  queue: {
    depth: number;
    oldestPendingJobSeconds: number;
    failedJobs: number;
  };
  storage: {
    attachmentDirBytes: number;
    attachmentCount: number;
  };
  database: {
    status: 'CONNECTED' | 'DISCONNECTED';
    pingLatencyMs: number;
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Real-time Currency Converter & Forex Exchange API Types
// ─────────────────────────────────────────────────────────────────────────────

export interface ExchangeRateApiResponse {
  result: string;
  documentation: string;
  terms_of_use: string;
  time_last_update_unix: number;
  time_last_update_utc: string;
  time_next_update_unix: number;
  time_next_update_utc: string;
  base_code: string;
  conversion_rates: Record<string, number>;
}

export interface CurrencyMetadata {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  country: string;
}

export interface ConvertedCurrencyResult {
  from: string;
  to: string;
  amount: number;
  result: number;
  rate: number;
  inverseRate: number;
  lastUpdated: string;
}

// ==========================================
// 163. ADVANCED REPORTING PERIODS & ANALYTICS
// ==========================================

export type ReportingPeriodType =
  | 'DAILY'
  | 'WEEKLY'
  | 'MONTHLY'
  | 'QUARTERLY'
  | 'HALF_YEARLY'
  | 'YEARLY'
  | 'FINANCIAL_YEAR'
  | 'CUSTOM';

export type ComparisonMode = 'PREVIOUS_PERIOD' | 'MANUAL_CUSTOM' | 'NONE';

export interface ReportingPeriodSelection {
  periodType: ReportingPeriodType;
  customStart?: string;
  customEnd?: string;
  compareCustomStart?: string;
  compareCustomEnd?: string;
  comparisonMode?: ComparisonMode;
}

export interface ResolvedDateRange {
  periodType: ReportingPeriodType;
  label: string;
  current: {
    startDate: string;
    endDate: string;
    label: string;
  };
  previous: {
    startDate: string;
    endDate: string;
    label: string;
  } | null;
  bucketType: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY';
  subPeriods: Array<{
    startDate: string;
    endDate: string;
    label: string;
  }>;
}

export interface ComparisonResult {
  current: number;
  previous: number;
  absoluteDiff: number;
  percentageChange: number | null;
  trend: 'INCREASE' | 'DECREASE' | 'NEUTRAL';
}

export interface DashboardAnalyticsResponse {
  resolvedPeriod: ResolvedDateRange;
  kpis: {
    revenue: ComparisonResult;
    purchases: ComparisonResult;
    grossProfit: ComparisonResult;
    marginPct: number;
    prevMarginPct: number;
    collections: ComparisonResult;
    netReceivables: number;
    netPayables: number;
    quotationsCount: ComparisonResult;
    quoteConversionPct: number;
    ordersCount: ComparisonResult;
  };
  charts: {
    revenueTrend: Array<{
      bucket: string;
      label: string;
      revenue: number;
      purchases: number;
      profit: number;
      collections: number;
    }>;
    categoryDistribution: Array<{
      category: string;
      amount: number;
      percentage: number;
    }>;
    agingBreakdown: Array<{
      bucket: string;
      label: string;
      amount: number;
      count: number;
    }>;
  };
  topCustomers: Array<{
    id: string;
    name: string;
    revenue: number;
    ordersCount: number;
  }>;
  topSuppliers: Array<{
    id: string;
    name: string;
    spend: number;
    ordersCount: number;
  }>;
  cached: boolean;
  serverTimingMs: number;
}

export interface TransactionLedgerItem {
  id: string;
  docNumber: string;
  type: 'SALES' | 'PURCHASE' | 'PAYMENT';
  date: string;
  partyName: string;
  amount: number;
  taxAmount: number;
  grandTotal: number;
  status: string;
}

export interface TransactionLedgerResponse {
  transactions: TransactionLedgerItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  summary: {
    totalSales: number;
    totalPurchases: number;
    totalPayments: number;
  };
}

export interface AsyncReportJob {
  id: string;
  idempotencyKey?: string;
  reportType: 'SALES_SUMMARY' | 'PURCHASE_SUMMARY' | 'TRANSACTIONS' | 'PROFIT_LOSS' | 'OUTSTANDING_RECEIVABLES' | 'GST_RECONCILIATION';
  format: 'xlsx' | 'csv' | 'pdf';
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  progress: number;
  startDate: string;
  endDate: string;
  companyProfileId?: string;
  userId?: string;
  fileName?: string;
  filePath?: string;
  fileSizeBytes?: number;
  downloadToken?: string;
  downloadUrl?: string;
  expiresAt?: string;
  error?: string;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
}

export interface DailySalesPurchaseLineItem {
  id?: string;
  name: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
}

export interface DailySalesPurchaseItem {
  id: string;
  entryDate: string;
  type: 'SALES' | 'PURCHASE';
  amount: number;
  taxAmount: number;
  totalAmount: number;
  referenceNo?: string | null;
  partyName?: string | null;
  customerId?: string | null;
  customer?: {
    id: string;
    party: {
      id: string;
      tradeName?: string | null;
      legalName?: string | null;
      gstin?: string | null;
      phone?: string | null;
      email?: string | null;
    };
  } | null;
  vendorId?: string | null;
  vendor?: {
    id: string;
    party: {
      id: string;
      tradeName?: string | null;
      legalName?: string | null;
      gstin?: string | null;
      phone?: string | null;
      email?: string | null;
    };
  } | null;
  category?: string | null;
  description?: string | null;
  items?: DailySalesPurchaseLineItem[] | null;
  paymentMode: string;
  paymentStatus: string;
  companyProfileId?: string | null;
  createdBy?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDailySalesPurchasePayload {
  entryDate: string;
  type: 'SALES' | 'PURCHASE';
  amount: number;
  taxAmount?: number;
  totalAmount?: number;
  referenceNo?: string;
  partyName?: string;
  customerId?: string;
  vendorId?: string;
  category?: string;
  description?: string;
  items?: DailySalesPurchaseLineItem[];
  paymentMode?: string;
  paymentStatus?: string;
  companyProfileId?: string;
}

export interface DailySalesPurchaseSummaryResponse {
  totalSales: number;
  salesCount: number;
  totalPurchases: number;
  purchaseCount: number;
  grossProfit: number;
  marginPct: number;
  dailyBreakdown: Array<{
    date: string;
    sales: number;
    purchases: number;
    netProfit: number;
  }>;
  categoryBreakdown: Array<{
    name: string;
    amount: number;
    percentage: number;
  }>;
}

export interface DailySalesPurchaseListResponse {
  items: DailySalesPurchaseItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ─── Dynamic Branch & Debit/Credit Ledger Types ─────────────────────────────

export interface BranchItem {
  id: string;
  code: string;
  name: string;
  city: string;
  state: string;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  contactPerson?: string | null;
  bankName?: string | null;
  accountNumber?: string | null;
  accountName?: string | null;
  ifscCode?: string | null;
  bankBranch?: string | null;
  upiId?: string | null;
  openingBalance: number;
  currentBalance: number;
  totalCredits?: number;
  totalDebits?: number;
  netFlow?: number;
  transactionCount?: number;
  isDefault: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBranchPayload {
  name: string;
  code?: string;
  city: string;
  state: string;
  address?: string;
  phone?: string;
  email?: string;
  contactPerson?: string;
  bankName?: string;
  accountNumber?: string;
  accountName?: string;
  ifscCode?: string;
  bankBranch?: string;
  upiId?: string;
  openingBalance?: number;
  isDefault?: boolean;
  isActive?: boolean;
}

export interface BranchTransactionItem {
  id: string;
  branchId: string;
  branchName?: string;
  branchCode?: string;
  branchCity?: string;
  entryDate: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  runningBalance: number;
  category: string;
  partyName: string;
  partyType?: string | null;
  referenceNo?: string | null;
  paymentMode: string;
  paymentStatus: string;
  bankName?: string | null;
  accountNumber?: string | null;
  description?: string | null;
  voucherUrl?: string | null;
  createdAt: string;
}

export interface CreateBranchTransactionPayload {
  branchId: string;
  entryDate: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  category: string;
  partyName: string;
  partyType?: string;
  referenceNo?: string;
  paymentMode?: string;
  paymentStatus?: string;
  bankName?: string;
  accountNumber?: string;
  description?: string;
  voucherUrl?: string;
}

export interface BranchLedgerSummaryResponse {
  branchId: string;
  branchName: string;
  openingBalance: number;
  totalCredits: number;
  totalDebits: number;
  netCashFlow: number;
  closingBalance: number;
  totalTransactions: number;
  cashPosition: {
    credits: number;
    debits: number;
    net: number;
  };
  bankPosition: {
    credits: number;
    debits: number;
    net: number;
  };
  creditCategories: Array<{
    name: string;
    amount: number;
    percentage: number;
  }>;
  debitCategories: Array<{
    name: string;
    amount: number;
    percentage: number;
  }>;
  dailyTimeline: Array<{
    date: string;
    credit: number;
    debit: number;
  }>;
  branchesOverview: Array<{
    id: string;
    code: string;
    name: string;
    city: string;
    credits: number;
    debits: number;
    netFlow: number;
    currentBalance: number;
  }>;
}

export interface BranchTransactionListResponse {
  items: BranchTransactionItem[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// ─── Daily Branch Expenses Recorder Types ─────────────────────────────────────

export type ExpensePaymentMode = 'CASH' | 'UPI' | 'BANK_TRANSFER';
export type ExpenseStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'VOIDED';

export interface ExpenseCategory {
  id: string;
  name: string;
  description?: string | null;
  monthlyBudgetLimit?: number | null; // In paise
  budgetRupees?: number | null;
  currentMonthSpendPaise?: number;
  currentMonthSpendRupees?: number;
  entriesCount?: number;
  percentUsed?: number;
  isOverBudget?: boolean;
  isActive: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ExpenseEntry {
  id: string;
  entryNumber: string;
  date: string;
  time: string;
  amount: number; // in paise
  categoryId: string;
  subCategory?: string | null;
  paymentMode: ExpensePaymentMode;
  description: string;
  paidTo: string;
  paidBy?: string | null;
  receiptAttachment?: string | null;
  branchId: string;
  departmentId?: string | null;
  employeeId?: string | null;
  addedById: string;
  status: ExpenseStatus;
  approvedById?: string | null;
  approvedAt?: string | null;
  rejectionReason?: string | null;
  isVoid: boolean;
  voidReason?: string | null;
  voidedById?: string | null;
  voidedAt?: string | null;
  clientTempId?: string | null;
  createdAt: string;
  updatedAt: string;
  category?: ExpenseCategory;
  branch?: { id: string; name: string; code: string };
  addedBy?: { id: string; firstName?: string; lastName?: string; email: string };
  approvedBy?: { id: string; firstName?: string; lastName?: string; email: string };
  employee?: { id: string; employeeId: string; name: string; designation?: string };
}

export interface UpdateExpenseInput {
  amount?: number;
  amountInPaise?: boolean;
  categoryId?: string;
  subCategory?: string | null;
  paymentMode?: ExpensePaymentMode;
  description?: string;
  paidTo?: string;
  paidBy?: string | null;
  receiptAttachment?: string | null;
  employeeId?: string | null;
  date?: string;
  changeReason?: string;
}

export interface ExpenseDailyLedger {
  id: string;
  branchId: string;
  date: string;
  openingBalance: number; // in paise
  cashReceived: number; // in paise
  totalExpenses: number; // in paise
  closingBalance: number; // in paise
  physicalCashCounted?: number | null; // in paise
  variance?: number | null; // in paise
  isReconciled: boolean;
  reconciledById?: string | null;
  reconciledAt?: string | null;
  reconciliationNotes?: string | null;
  createdAt?: string;
  updatedAt?: string;
  branch?: { id: string; name: string; code: string };
  reconciledBy?: { id: string; firstName?: string; lastName?: string };
}

export interface ExpenseFloatTopUp {
  id: string;
  branchId: string;
  date: string;
  amount: number; // in paise
  source: string;
  referenceNo?: string | null;
  notes?: string | null;
  receiptAttachment?: string | null;
  addedById: string;
  createdAt: string;
  branch?: { id: string; name: string; code: string };
  addedBy?: { id: string; firstName?: string; lastName?: string; email?: string };
}

export interface BranchCashBalanceInfo {
  branchId: string;
  currentBalance: number; // in paise
  currentBalanceRupees: number;
  totalFloatInflows?: number;
  totalFloatInflowsRupees?: number;
  totalFloatCount?: number;
  totalExpenseLedger?: number;
  totalExpenseLedgerRupees?: number;
  totalExpenseCount?: number;
  todayOpening: number;
  todayReceived: number;
  todayExpenses: number;
  todayClosing: number;
  physicalCashCounted: number | null;
  variance: number | null;
  isReconciled: boolean;
  reconciledAt: string | null;
  pendingApprovalsCount: number;
  lastEntryAt: string | null;
}

export interface MultiBranchSummaryInfo {
  branches: (BranchCashBalanceInfo & { branch: { id: string; name: string; code: string } })[];
  consolidated: {
    totalCashInHand: number;
    totalCashInHandRupees: number;
    totalFloatInflows?: number;
    totalFloatInflowsRupees?: number;
    totalFloatCount?: number;
    totalExpenseLedger?: number;
    totalExpenseLedgerRupees?: number;
    totalExpenseCount?: number;
    todayTotalExpenses: number;
    todayTotalExpensesRupees: number;
    todayTotalReceived: number;
    totalPendingApprovals: number;
  };
}

export interface ExpenseRollupAnalytics {
  year: number;
  month: number;
  grandTotalPaise: number;
  grandTotalRupees: number;
  categoryDistribution: {
    name: string;
    amountPaise: number;
    amountRupees: number;
    count: number;
    percentage: number;
  }[];
  trendData: {
    month: string;
    monthNum: number;
    amountRupees: number;
  }[];
  branchesCount: number;
}









