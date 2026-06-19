import React, { useState, useEffect, useRef } from "react";

// ─── Icons (inline SVG) ──────────────────────────────────────────────────────
const Icon = ({ name, size = 16, className = "", style = {} }) => {
  const icons = {
    dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>,
    sales: <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-14.8-3l.2-1h11.5c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0018.37 5H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5 16 6 16h12v-2H6.42l.38-.69-.6-.31z"/>,
    purchases: <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/>,
    procurement: <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/>,
    inventory: <path d="M20 6h-2.18c.07-.44.18-.88.18-1.3C18 2.99 16.01 1 13.5 1c-1.55 0-2.63.74-3.46 1.63L9 3.67 7.96 2.63C7.13 1.74 6.05 1 4.5 1 1.99 1 0 2.99 0 5.5c0 .42.11.86.18 1.3H0c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6.5-3c.83 0 1.5.67 1.5 1.5 0 1.5-1.5 3-1.5 3s-1.5-1.5-1.5-3c0-.83.67-1.5 1.5-1.5zm-7 0C7.33 3 8 3.67 8 4.5c0 1.5-1.5 3-1.5 3S5 6 5 4.5C5 3.67 5.67 3 6.5 3zM18 20H4V8h14v12z"/>,
    crm: <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>,
    hr: <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>,
    accounts: <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>,
    ledgers: <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/>,
    reports: <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>,
    settings: <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>,
    audit: <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>,
    plus: <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>,
    search: <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>,
    close: <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>,
    logout: <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>,
    check: <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>,
    warehouse: <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>,
    edit: <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>,
    trash: <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>,
    eye: <><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z"/><circle cx="12" cy="12" r="3" fill="white"/></>,
    chevron: <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>,
    trend_up: <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>,
    dollar: <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>,
    arrow_down: <path d="M7 10l5 5 5-5z"/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
      {icons[name] || <circle cx="12" cy="12" r="5"/>}
    </svg>
  );
};

// ─── Seed Data ───────────────────────────────────────────────────────────────
const initialData = {
  customers: [
    { id: 1, name: "Acme Corp", email: "billing@acme.com", phone: "+1 555-0100", city: "New York", status: "Active", balance: 12400 },
    { id: 2, name: "Global Tech", email: "ap@globaltech.io", phone: "+1 555-0200", city: "San Francisco", status: "Active", balance: 8750 },
    { id: 3, name: "Meridian Ltd", email: "finance@meridian.co", phone: "+44 20 7946 0000", city: "London", status: "Inactive", balance: 0 },
  ],
  products: [
    { id: 1, code: "ITM-MAIN-0001", name: "Office Chair Pro", sku: "CHR-001", barcode: "887898624401", qrCode: "lumen://item/CHR-001", category: "Furniture", price: 349, costPrice: 240, minStock: 10, maxStock: 100, stock: 42, warehouse: "Main", color: "linear-gradient(135deg,#3B82F6,#1E40AF)", status: "In Stock" },
    { id: 2, code: "ITM-MAIN-0002", name: "Laptop Stand X", sku: "STD-002", barcode: "905145855461", qrCode: "lumen://item/STD-002", category: "Electronics", price: 79, costPrice: 45, minStock: 8, maxStock: 120, stock: 5, warehouse: "Main", color: "linear-gradient(135deg,#FF8B3D,#C24A0E)", status: "Low Stock" },
    { id: 3, code: "ITM-MAIN-0003", name: "Whiteboard 48\"", sku: "WBD-003", barcode: "924227134954", qrCode: "lumen://item/WBD-003", category: "Office", price: 199, costPrice: 120, minStock: 5, maxStock: 60, stock: 0, warehouse: "Secondary", color: "linear-gradient(135deg,#94A3B8,#475569)", status: "Out of Stock" },
    { id: 4, code: "ITM-MAIN-0004", name: "Standing Desk", sku: "DSK-004", barcode: "793650126448", qrCode: "lumen://item/DSK-004", category: "Furniture", price: 699, costPrice: 460, minStock: 6, maxStock: 70, stock: 18, warehouse: "Main", color: "linear-gradient(135deg,#1DAF52,#054A2A)", status: "In Stock" },
  ],
  vendors: [
    { id: 1, code: "VEND-MAIN-0001", name: "SupplyChain Co", email: "orders@supplychain.com", phone: "+1 555-0300", address: "Chicago", taxId: "TX-1001", category: "Hardware", color: "#3B82F6" },
    { id: 2, code: "VEND-MAIN-0002", name: "FastShip Goods", email: "b2b@fastship.net", phone: "+1 555-0400", address: "Dallas", taxId: "TX-1002", category: "Logistics", color: "#FF7A1A" },
  ],
  employees: [
    { id: 1, name: "Sara Khan", email: "sara@company.com", role: "Manager", dept: "Operations", salary: 85000, status: "Active", joined: "2022-03-15" },
    { id: 2, name: "Ali Raza", email: "ali@company.com", role: "Engineer", dept: "IT", salary: 72000, status: "Active", joined: "2023-01-10" },
    { id: 3, name: "Fatima Malik", email: "fatima@company.com", role: "Analyst", dept: "Finance", salary: 65000, status: "On leave", joined: "2021-08-20" },
  ],
  accounts: [
    { id: 1, name: "Main Checking", type: "Bank", balance: 142500, currency: "USD" },
    { id: 2, name: "Petty Cash", type: "Cash", balance: 2400, currency: "USD" },
    { id: 3, name: "Savings Reserve", type: "Bank", balance: 85000, currency: "USD" },
  ],
  salesOrders: [
    { id: "SO-MAIN-0001", customer: "Acme Corp", date: "2026-06-01", expectedDelivery: "2026-06-08", lineItems: [{ itemId: 1, itemName: "Office Chair Pro", itemSku: "CHR-001", quantity: 10, unitPrice: 349, discountType: null, discountValue: 0 }], taxIds: [1], discountType: null, discountValue: 0, notes: "Deliver to main office.", total: 3778.93, lines: 1, status: "Delivered" },
    { id: "SO-MAIN-0002", customer: "Global Tech", date: "2026-06-03", expectedDelivery: "2026-06-10", lineItems: [{ itemId: 2, itemName: "Laptop Stand X", itemSku: "STD-002", quantity: 20, unitPrice: 79, discountType: null, discountValue: 0 }], taxIds: [], discountType: null, discountValue: 0, notes: "", total: 1580, lines: 1, status: "Processing" },
    { id: "SO-MAIN-0003", customer: "Meridian Ltd", date: "2026-05-28", expectedDelivery: "2026-06-05", lineItems: [{ itemId: 4, itemName: "Standing Desk", itemSku: "DSK-004", quantity: 1, unitPrice: 699, discountType: null, discountValue: 0 }], taxIds: [], discountType: null, discountValue: 0, notes: "", total: 699, lines: 1, status: "Shipped" },
  ],
  purchaseOrders: [
    { id: "PO-001", vendor: "SupplyChain Co", date: "2026-05-30", expected: "2026-06-06", total: 12600, lines: 3, status: "Received" },
    { id: "PO-002", vendor: "FastShip Goods", date: "2026-06-02", expected: "2026-06-12", total: 4200, lines: 2, status: "Draft" },
  ],
  procurementRequests: [
    { id: "PR-MAIN-0001", requester: "Accounts", department: "Finance", item: "Office Chair Pro", quantity: 10, requiredBy: "2026-06-15", priority: "High", status: "Approved", notes: "Replacement chairs for accounts team" },
    { id: "PR-MAIN-0002", requester: "Operations", department: "Admin", item: "Laptop Stand X", quantity: 20, requiredBy: "2026-06-18", priority: "Normal", status: "Pending", notes: "New workstation setup" },
  ],
  deals: [
    { id: 1, title: "Enterprise Software License", contact: "John Smith", company: "TechGroup", value: 45000, stage: "Proposal", probability: 60 },
    { id: 2, title: "Annual Maintenance Contract", contact: "Lisa Wong", company: "Acme Corp", value: 12000, stage: "Negotiation", probability: 80 },
    { id: 3, title: "Hardware Bundle Q3", contact: "Mark Davis", company: "StartupXYZ", value: 8500, stage: "Qualified", probability: 40 },
  ],
  quotations: [
    { id: "QT-MAIN-0001", customer: "Acme Corp", date: "2026-06-01", validUntil: "2026-07-01", lineItems: [{ itemId: 1, itemName: "Office Chair Pro", itemSku: "CHR-001", quantity: 12, unitPrice: 349, discountType: null, discountValue: 0 }], taxIds: [1], discountType: null, discountValue: 0, notes: "Validity terms, delivery assumptions, scope.", total: 4534.71, lines: 1, status: "Proposal" },
    { id: "QT-MAIN-0002", customer: "Global Tech", date: "2026-06-03", validUntil: "2026-07-03", lineItems: [{ itemId: 2, itemName: "Laptop Stand X", itemSku: "STD-002", quantity: 20, unitPrice: 79, discountType: null, discountValue: 0 }], taxIds: [], discountType: null, discountValue: 0, notes: "", total: 1580, lines: 1, status: "Qualified" },
  ],
  deliveryNotes: [
    { id: "DN-001", customer: "Acme Corp", date: "2026-06-02", order: "SO-001", status: "Delivered" },
    { id: "DN-002", customer: "Global Tech", date: "2026-06-04", order: "SO-002", status: "Shipped" },
  ],
  rfqs: [
    { id: "RFQ-001", vendor: "SupplyChain Co", date: "2026-05-28", expected: "2026-06-07", total: 12600, lines: 3, status: "Converted" },
    { id: "RFQ-002", vendor: "FastShip Goods", date: "2026-06-01", expected: "2026-06-10", total: 4200, lines: 2, status: "Sent" },
  ],
  grns: [
    { id: "GRN-001", vendor: "SupplyChain Co", date: "2026-05-30", po: "PO-001", warehouse: "Main", lines: 3, status: "Received" },
  ],
  warehouses: [
    { id: 1, code: "MW-01", name: "Main", address: "Karachi", manager: "Sara Khan", color: "#1DAF52", status: "Active" },
    { id: 2, code: "MW-02", name: "Secondary", address: "Lahore", manager: "Ali Raza", color: "#FF7A1A", status: "Active" },
  ],
  stockTransfers: [
    { id: "TRF-MAIN-0001", itemId: 2, item: "Laptop Stand X", fromWarehouseId: 1, toWarehouseId: 2, from: "Main", to: "Secondary", quantity: 4, qty: 4, status: "completed", date: "2026-06-04", note: "Required in secondary warehouse" },
  ],
  inventoryCategories: [
    { id: 1, name: "Furniture" },
    { id: 2, name: "Electronics" },
    { id: 3, name: "Office" },
  ],
  inventoryLogs: [
    { id: 1, timestamp: "2026-06-04 10:30", actor: "Muhammad Waqas", action: "created", entityType: "item", summary: "Added <strong>Office Chair Pro</strong> (CHR-001)", details: null },
    { id: 2, timestamp: "2026-06-04 12:15", actor: "Muhammad Waqas", action: "transfer", entityType: "transfer", summary: "Transferred <strong>4</strong> units", details: "Required in secondary warehouse" },
  ],
  payrolls: [
    { id: "PAY-2026-06", period: "June 2026", employees: 3, gross: 18500, status: "Pending" },
  ],
  leaves: [
    { id: "LV-001", employee: "Fatima Malik", from: "2026-06-05", to: "2026-06-08", status: "Pending" },
  ],
  advances: [
    { id: "ADV-001", employee: "Ali Raza", date: "2026-06-02", amount: 800, status: "Approved" },
  ],
  transactions: [
    { id: "TX-001", account: "Main Checking", date: "2026-06-01", description: "Sale order SO-001 receipt", amount: 3490, type: "Deposit" },
    { id: "TX-002", account: "Petty Cash", date: "2026-06-03", description: "Office expenses", amount: 185, type: "Withdrawal" },
  ],
  posOrders: [
    { id: "POS-001", customer: "Walk-in", date: "2026-06-04", items: 3, total: 427, status: "Paid" },
    { id: "POS-002", customer: "Acme Corp", date: "2026-06-04", items: 1, total: 349, status: "Pending" },
  ],
  roles: [
    { id: 1, name: "Owner", description: "Full access to all modules", members: 1, status: "Active" },
    { id: 2, name: "Manager", description: "Operations and reporting access", members: 2, status: "Active" },
    { id: 3, name: "Viewer", description: "Read-only workspace access", members: 0, status: "Inactive" },
  ],
  users: [
    { id: 1, name: "Muhammad Waqas", email: "admin@lumen.test", role: "Owner", status: "Active" },
    { id: 2, name: "Sara Khan", email: "sara@company.com", role: "Manager", status: "Active" },
  ],
  customFields: [
    { id: 1, entity: "Customer", label: "Tax Number", type: "Text", required: "No" },
    { id: 2, entity: "Product", label: "Barcode", type: "Text", required: "No" },
  ],
  taxes: [
    { id: 1, name: "Standard Sales Tax", rate: 8.25, status: "Active" },
    { id: 2, name: "Zero Rated", rate: 0, status: "Active" },
  ],
  auditLog: [
    { id: 1, actor: "Muhammad Waqas", action: "Approved Procurement Request PR-MAIN-0001", module: "Procurement", time: "2026-06-03 14:22", ip: "192.168.1.5" },
    { id: 2, actor: "Sara Khan", action: "Updated employee salary: Ali Raza", module: "HR & Payroll", time: "2026-06-03 11:08", ip: "192.168.1.12" },
    { id: 3, actor: "Muhammad Waqas", action: "Added product: Standing Desk", module: "Inventory", time: "2026-06-02 16:45", ip: "192.168.1.5" },
    { id: 4, actor: "Ali Raza", action: "Logged in", module: "Auth", time: "2026-06-02 09:00", ip: "10.0.0.8" },
  ],
};

// ─── Modal ───────────────────────────────────────────────────────────────────
const Modal = ({ title, onClose, children }) => (
  <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center" }}
    onClick={e => e.target===e.currentTarget && onClose()}>
    <div style={{ background:"#fff",borderRadius:12,padding:28,minWidth:480,maxWidth:760,width:"90%",maxHeight:"85vh",overflowY:"auto",boxShadow:"0 20px 60px rgba(0,0,0,0.2)" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
        <h3 style={{ margin:0,fontSize:17,fontWeight:700,color:"#111" }}>{title}</h3>
        <button onClick={onClose} style={{ background:"none",border:"none",cursor:"pointer",color:"#666",padding:4 }}><Icon name="close" size={20}/></button>
      </div>
      {children}
    </div>
  </div>
);

// ─── Form Field ──────────────────────────────────────────────────────────────
const Field = ({ label, children }) => (
  <div style={{ marginBottom:16 }}>
    <label style={{ display:"block",fontSize:12,fontWeight:600,color:"#555",marginBottom:5,textTransform:"uppercase",letterSpacing:.5 }}>{label}</label>
    {children}
  </div>
);
const Input = (props) => (
  <input {...props} style={{ width:"100%",padding:"9px 12px",border:"1.5px solid #e5e7eb",borderRadius:8,fontSize:14,color:"#111",outline:"none",boxSizing:"border-box",...props.style }}/>
);
const Select = ({ children, ...props }) => (
  <select {...props} style={{ width:"100%",padding:"9px 12px",border:"1.5px solid #e5e7eb",borderRadius:8,fontSize:14,color:"#111",outline:"none",boxSizing:"border-box",background:"#fff" }}>
    {children}
  </select>
);

// ─── Btn ──────────────────────────────────────────────────────────────────────
const Btn = ({ children, variant="primary", onClick, style={}, size="md" }) => {
  const base = { border:"none",cursor:"pointer",borderRadius:8,fontWeight:600,display:"flex",alignItems:"center",gap:6,transition:"all .15s" };
  const variants = {
    primary: { background:"#16a34a",color:"#fff", ...(size==="sm"?{padding:"6px 12px",fontSize:12}:{padding:"9px 18px",fontSize:14}) },
    secondary: { background:"#f3f4f6",color:"#374151", ...(size==="sm"?{padding:"6px 12px",fontSize:12}:{padding:"9px 18px",fontSize:14}) },
    danger: { background:"#fee2e2",color:"#dc2626", ...(size==="sm"?{padding:"6px 12px",fontSize:12}:{padding:"9px 18px",fontSize:14}) },
  };
  return <button onClick={onClick} style={{ ...base,...variants[variant],...style }}>{children}</button>;
};

// ─── Status Badge ─────────────────────────────────────────────────────────────
const Badge = ({ label }) => {
  const colors = {
    Active:"#dcfce7:#16a34a", "In Stock":"#dcfce7:#16a34a",
    "Low Stock":"#fef3c7:#d97706", Processing:"#fef3c7:#d97706", Pending:"#fef3c7:#d97706",
    Inactive:"#f3f4f6:#6b7280", "Out of Stock":"#fee2e2:#dc2626",
    Delivered:"#dbeafe:#2563eb", Shipped:"#dbeafe:#2563eb", Received:"#dcfce7:#16a34a",
    "On leave":"#ede9fe:#7c3aed", Negotiation:"#dbeafe:#2563eb", Proposal:"#fef3c7:#d97706",
    Qualified:"#f3e8ff:#9333ea",
    Draft:"#f3f4f6:#6b7280", Sent:"#dbeafe:#2563eb", Accepted:"#dcfce7:#16a34a",
    Rejected:"#fee2e2:#dc2626", Expired:"#fef3c7:#d97706", Converted:"#dcfce7:#047857",
    Confirmed:"#dcfce7:#16a34a", Cancelled:"#fee2e2:#dc2626", Paid:"#dcfce7:#16a34a",
    Approved:"#dcfce7:#16a34a",
  };
  const [bg, text] = (colors[label]||"#f3f4f6:#374151").split(":");
  return <span style={{ background:bg,color:text,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:600,whiteSpace:"nowrap" }}>{label}</span>;
};

// ─── Table ────────────────────────────────────────────────────────────────────
const Table = ({ cols, rows, onEdit, onDelete }) => (
  <div style={{ overflowX:"auto" }}>
    <table style={{ width:"100%",borderCollapse:"collapse",fontSize:14 }}>
      <thead>
        <tr style={{ background:"#f9fafb" }}>
          {cols.map(c => <th key={c.key} style={{ padding:"10px 14px",textAlign:"left",fontWeight:600,fontSize:12,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,borderBottom:"1px solid #e5e7eb",whiteSpace:"nowrap" }}>{c.label}</th>)}
          {(onEdit||onDelete) && <th style={{ padding:"10px 14px",borderBottom:"1px solid #e5e7eb" }}></th>}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr><td colSpan={cols.length+1} style={{ textAlign:"center",padding:"48px 20px",color:"#9ca3af" }}>
            <div style={{ fontSize:32,marginBottom:8 }}>○</div>
            <div style={{ fontWeight:500 }}>No records found</div>
            <div style={{ fontSize:12,marginTop:4 }}>Add your first record using the button above.</div>
          </td></tr>
        ) : rows.map((row, i) => (
          <tr key={row.id||i} style={{ borderBottom:"1px solid #f3f4f6" }} onMouseEnter={e=>e.currentTarget.style.background="#f9fafb"} onMouseLeave={e=>e.currentTarget.style.background=""}>
            {cols.map(c => (
              <td key={c.key} style={{ padding:"12px 14px",color:"#374151" }}>
                {c.badge ? <Badge label={row[c.key]}/> : c.currency ? `$${Number(row[c.key]).toLocaleString()}` : row[c.key]}
              </td>
            ))}
            {(onEdit||onDelete) && (
              <td style={{ padding:"12px 14px",display:"flex",gap:8,justifyContent:"flex-end" }}>
                {onEdit && <Btn variant="secondary" size="sm" onClick={() => onEdit(row)}><Icon name="edit" size={13}/>Edit</Btn>}
                {onDelete && <Btn variant="danger" size="sm" onClick={() => onDelete(row.id||i)}><Icon name="trash" size={13}/></Btn>}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const EmptyPanel = ({ title, subtitle }) => (
  <div style={{ padding:60,textAlign:"center",color:"#9ca3af" }}>
    <div style={{ fontSize:32,marginBottom:8 }}>○</div>
    <div style={{ fontWeight:600,color:"#6b7280" }}>{title}</div>
    {subtitle && <div style={{ fontSize:12,marginTop:4 }}>{subtitle}</div>}
  </div>
);

const StatGrid = ({ stats }) => (
  <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginBottom:20 }}>
    {stats.map(([label,value,sub,color="#16a34a"],i)=>(
      <div key={i} style={{ background:"#fff",borderRadius:12,padding:18,border:"1px solid #e5e7eb" }}>
        <div style={{ fontSize:11,fontWeight:700,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,marginBottom:8 }}>{label}</div>
        <div style={{ fontSize:24,fontWeight:800,color:"#111",marginBottom:4 }}>{value}</div>
        <div style={{ fontSize:12,color }}>{sub}</div>
      </div>
    ))}
  </div>
);

const SearchInput = ({ value, onChange, placeholder, style={} }) => (
  <div style={{ position:"relative",...style }}>
    <Icon name="search" size={14} style={{ position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:"#9ca3af",pointerEvents:"none" }}/>
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{ width:"100%",padding:"9px 12px 9px 34px",border:"1.5px solid #e5e7eb",borderRadius:8,fontSize:13,outline:"none",boxSizing:"border-box",background:"#fff" }}/>
  </div>
);

const FilterPills = ({ statuses, active, onChange, rows }) => (
  <div style={{ display:"flex",gap:8,flexWrap:"wrap",justifyContent:"flex-end" }}>
    {statuses.map(status => {
      const count = status==="All" ? rows.length : rows.filter(row => String(row.status).toLowerCase()===status.toLowerCase()).length;
      return (
        <button key={status} onClick={()=>onChange(status)} style={{ border:"1px solid #e5e7eb",background:active===status?"#047857":"#fff",color:active===status?"#fff":"#111827",borderRadius:20,padding:"6px 11px",fontSize:12,fontWeight:700,cursor:"pointer" }}>
          {status} <span style={{ marginLeft:4,background:active===status?"rgba(255,255,255,.18)":"#f3f4f6",borderRadius:10,padding:"1px 6px" }}>{count}</span>
        </button>
      );
    })}
  </div>
);

const CustomerFilter = ({ customers, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const filtered = customers.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div style={{ position:"relative",minWidth:210 }}>
      <button onClick={()=>setOpen(v=>!v)} style={{ width:"100%",height:36,display:"flex",justifyContent:"space-between",alignItems:"center",background:"#fff",border:"1.5px solid #e5e7eb",borderRadius:8,padding:"0 10px",fontSize:13,color:"#374151",cursor:"pointer" }}>
        {value || "All customers"} <span>⌄</span>
      </button>
      {open && (
        <div style={{ position:"absolute",left:0,top:40,width:"100%",background:"#fff",border:"1px solid #e5e7eb",borderRadius:8,boxShadow:"0 12px 28px rgba(0,0,0,.12)",zIndex:10,padding:6 }}>
          <SearchInput value={query} onChange={setQuery} placeholder="Search..." style={{ marginBottom:6 }}/>
          <button onClick={()=>{onChange("");setOpen(false);}} style={{ width:"100%",textAlign:"left",background:value===""?"#f3f4f6":"#fff",border:"none",borderRadius:6,padding:"9px 8px",fontSize:13,fontWeight:700,cursor:"pointer" }}>All customers {value===""?"✓":""}</button>
          {filtered.map(c=><button key={c.id} onClick={()=>{onChange(c.name);setOpen(false);}} style={{ width:"100%",textAlign:"left",background:value===c.name?"#f3f4f6":"#fff",border:"none",borderRadius:6,padding:"9px 8px",fontSize:13,cursor:"pointer" }}>{c.name}</button>)}
        </div>
      )}
    </div>
  );
};

// ─── Module Pages ─────────────────────────────────────────────────────────────

const VendorFilter = ({ vendors, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const filtered = vendors.filter(v => v.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div style={{ position:"relative",minWidth:210 }}>
      <button onClick={()=>setOpen(v=>!v)} style={{ width:"100%",height:36,display:"flex",justifyContent:"space-between",alignItems:"center",background:"#fff",border:"1.5px solid #e5e7eb",borderRadius:8,padding:"0 10px",fontSize:13,color:"#374151",cursor:"pointer" }}>
        {value || "All vendors"} <span>⌄</span>
      </button>
      {open && (
        <div style={{ position:"absolute",left:0,top:40,width:"100%",background:"#fff",border:"1px solid #e5e7eb",borderRadius:8,boxShadow:"0 12px 28px rgba(0,0,0,.12)",zIndex:10,padding:6 }}>
          <SearchInput value={query} onChange={setQuery} placeholder="Search..." style={{ marginBottom:6 }}/>
          <button onClick={()=>{onChange("");setOpen(false);}} style={{ width:"100%",textAlign:"left",background:value===""?"#f3f4f6":"#fff",border:"none",borderRadius:6,padding:"9px 8px",fontSize:13,fontWeight:700,cursor:"pointer" }}>All vendors {value===""?"✓":""}</button>
          {filtered.map(v=><button key={v.id} onClick={()=>{onChange(v.name);setOpen(false);}} style={{ width:"100%",textAlign:"left",background:value===v.name?"#f3f4f6":"#fff",border:"none",borderRadius:6,padding:"9px 8px",fontSize:13,cursor:"pointer" }}>{v.name}</button>)}
        </div>
      )}
    </div>
  );
};

const BarcodePreview = ({ value, width=210, height=58, showText=true }) => {
  const code = String(value || " ");
  const bits = [];
  for(let i=0;i<code.length;i++) {
    const n = code.charCodeAt(i);
    for(let b=0;b<5;b++) bits.push(((n >> b) & 1) ? 3 : 1);
  }
  bits.push(2,1,2,3,1,2);
  const total = bits.reduce((s,n)=>s+n,0);
  const unit = width / Math.max(total,1);
  let x = 0;
  const bars = bits.map((n,i) => {
    const w = n * unit;
    const bar = i % 2 === 0 ? { x, w } : null;
    x += w;
    return bar;
  }).filter(Boolean);
  const barHeight = showText ? height - 15 : height - 4;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} role="img" aria-label={`Barcode ${code}`} style={{ display:"block" }}>
      <rect width={width} height={height} fill="#fff"/>
      {bars.map((bar,i)=><rect key={i} x={bar.x} y="4" width={Math.max(bar.w,1)} height={barHeight} fill="#0A1410"/>)}
      {showText && <text x={width/2} y={height-3} textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#0A1410">{code}</text>}
    </svg>
  );
};

// DASHBOARD
const DashboardPage = ({ data }) => {
  const totalRevenue = data.salesOrders.reduce((s,o) => s + o.total, 0);
  const totalPayables = data.purchaseOrders.reduce((s,o) => s + o.total, 0);
  const cashBalance = data.accounts.reduce((s,a) => s + a.balance, 0);
  const statsCards = [
    { label:"Total Revenue", value:`$${totalRevenue.toLocaleString()}`, change:"+12.4%", icon:"trend_up", color:"#16a34a" },
    { label:"Cash on Hand", value:`$${cashBalance.toLocaleString()}`, change:"+3.1%", icon:"dollar", color:"#2563eb" },
    { label:"Active Customers", value: data.customers.filter(c=>c.status==="Active").length, change:"+1 this week", icon:"crm", color:"#7c3aed" },
    { label:"Open Procurement Orders", value: data.purchaseOrders.filter(o=>o.status==="Pending").length, change:`$${totalPayables.toLocaleString()} total`, icon:"procurement", color:"#d97706" },
  ];
  return (
    <div>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:24,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Welcome back, Muhammad</h1>
        <p style={{ color:"#6b7280",margin:0,fontSize:14 }}>NGO · Main · {new Date().toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}</p>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16,marginBottom:24 }}>
        {statsCards.map((s,i) => (
          <div key={i} style={{ background:"#fff",borderRadius:12,padding:20,border:"1px solid #e5e7eb" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12 }}>
              <span style={{ fontSize:12,fontWeight:600,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5 }}>{s.label}</span>
              <div style={{ background:`${s.color}20`,padding:8,borderRadius:8,color:s.color }}><Icon name={s.icon} size={16}/></div>
            </div>
            <div style={{ fontSize:26,fontWeight:800,color:"#111",marginBottom:4 }}>{s.value}</div>
            <div style={{ fontSize:12,color:"#16a34a",fontWeight:500 }}>{s.change}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        <div style={{ background:"#fff",borderRadius:12,padding:20,border:"1px solid #e5e7eb" }}>
          <h3 style={{ margin:"0 0 16px",fontSize:15,fontWeight:700,color:"#111" }}>Recent Procurement Orders</h3>
          <Table cols={[{key:"id",label:"#"}, {key:"vendor",label:"Supplier"}, {key:"total",label:"Amount",currency:true}, {key:"status",label:"Status",badge:true}]}
            rows={data.purchaseOrders} />
        </div>
        <div style={{ background:"#fff",borderRadius:12,padding:20,border:"1px solid #e5e7eb" }}>
          <h3 style={{ margin:"0 0 16px",fontSize:15,fontWeight:700,color:"#111" }}>Top Products</h3>
          <Table cols={[{key:"name",label:"Product"},{key:"stock",label:"Stock"},{key:"price",label:"Price",currency:true},{key:"status",label:"Status",badge:true}]}
            rows={data.products.slice(0,3)} />
        </div>
      </div>
    </div>
  );
};

// SALES
const SalesPage = ({ data, setData }) => {
  const [tab, setTab] = useState("customers");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [customerFilter, setCustomerFilter] = useState("");
  const [minTotal, setMinTotal] = useState("");
  const [minLines, setMinLines] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const docStatuses = ["All","Draft","Sent","Accepted","Rejected","Expired","Converted"];
  const orderStatuses = ["All","Draft","Confirmed","Processing","Shipped","Delivered","Cancelled","Converted"];
  const deliveryStatuses = ["All","Draft","Shipped","Delivered","Cancelled"];
  const nextCode = (prefix, rows) => `${prefix}-MAIN-${String(rows.length + 1).padStart(4,"0")}`;
  const normalizeStatus = (status) => status==="Proposal" ? "Sent" : status==="Qualified" ? "Accepted" : status;
  const emptyLineItem = () => ({ itemId:"", itemName:"", itemSku:"", quantity:1, unitPrice:0, discountType:null, discountValue:0 });
  const money = value => `$${Number(value || 0).toLocaleString(undefined,{ minimumFractionDigits:2, maximumFractionDigits:2 })}`;
  const discountAmount = (amount, type, value) => {
    const raw = type==="percent" ? amount * (Number(value||0) / 100) : type==="fixed" ? Number(value||0) : 0;
    return Math.min(Math.max(raw, 0), amount);
  };
  const calcTotals = (doc) => {
    const lineItems = doc.lineItems?.length ? doc.lineItems : [];
    const grossSubtotal = lineItems.reduce((sum, item) => sum + (Number(item.quantity||0) * Number(item.unitPrice||0)), 0);
    const lineDiscount = lineItems.reduce((sum, item) => {
      const lineTotal = Number(item.quantity||0) * Number(item.unitPrice||0);
      return sum + discountAmount(lineTotal, item.discountType, item.discountValue);
    }, 0);
    const afterLineDiscount = grossSubtotal - lineDiscount;
    const orderDiscount = discountAmount(afterLineDiscount, doc.discountType, doc.discountValue);
    const taxableBase = Math.max(0, afterLineDiscount - orderDiscount);
    const taxLines = (doc.taxIds || []).map(id => {
      const tax = data.taxes.find(t => String(t.id)===String(id));
      return tax ? { tax, amount: taxableBase * (Number(tax.rate||0) / 100) } : null;
    }).filter(Boolean);
    const taxTotal = taxLines.reduce((sum, line) => sum + line.amount, 0);
    return { subtotal:grossSubtotal, discountTotal:lineDiscount + orderDiscount, taxLines, taxTotal, total:taxableBase + taxTotal };
  };
  const applyQuotationToOrder = (quotationId) => {
    const quote = data.quotations.find(q => q.id===quotationId);
    if(!quote) return setForm(f=>({...f,quotationId:""}));
    setForm(f => ({
      ...f,
      quotationId: quote.id,
      customer: quote.customer,
      code: "",
      lineItems: (quote.lineItems || [emptyLineItem()]).map(item => ({ ...item })),
      taxIds: [...(quote.taxIds || [])],
      discountType: quote.discountType || null,
      discountValue: quote.discountValue || 0,
      notes: quote.notes || "",
    }));
  };
  const updateLineItem = (index, patch) => setForm(f => ({ ...f, lineItems:(f.lineItems || [emptyLineItem()]).map((item, i) => i===index ? { ...item, ...patch } : item) }));
  const addLineItem = () => setForm(f => ({ ...f, lineItems:[...(f.lineItems || []), emptyLineItem()] }));
  const removeLineItem = (index) => setForm(f => ({ ...f, lineItems:(f.lineItems || []).filter((_, i) => i!==index) }));
  const toggleTax = (taxId) => setForm(f => {
    const taxIds = f.taxIds || [];
    return { ...f, taxIds: taxIds.includes(taxId) ? taxIds.filter(id=>id!==taxId) : [...taxIds, taxId] };
  });

  const openAdd = () => {
    setEditing(null);
    setForm(tab==="quotations"
      ? { customer:"", code:nextCode("QT", data.quotations), date:new Date().toISOString().slice(0,10), validUntil:"", lineItems:[emptyLineItem()], taxIds:[], discountType:null, discountValue:0, notes:"", status:"Draft" }
      : tab==="orders"
        ? { customer:"", code:nextCode("SO", data.salesOrders), date:new Date().toISOString().slice(0,10), expectedDelivery:"", quotationId:"", lineItems:[emptyLineItem()], taxIds:[], discountType:null, discountValue:0, notes:"", status:"Draft" }
        : tab==="delivery-notes"
          ? { customer:data.customers[0]?.name||"", order:data.salesOrders[0]?.id||"", date:new Date().toISOString().slice(0,10), status:"Draft" }
          : tab==="tax"
            ? { name:"", rate:0, status:"Active" }
            : {});
    setShowModal(true);
  };
  const openEdit = (row) => { setForm({...row}); setEditing(row.id); setShowModal(true); };
  const handleDelete = (id) => {
    if(tab==="customers") setData(d=>({...d,customers:d.customers.filter(c=>c.id!==id)}));
    if(tab==="orders") setData(d=>({...d,salesOrders:d.salesOrders.filter(o=>o.id!==id)}));
    if(tab==="quotations") setData(d=>({...d,quotations:d.quotations.filter(q=>q.id!==id)}));
    if(tab==="delivery-notes") setData(d=>({...d,deliveryNotes:d.deliveryNotes.filter(n=>n.id!==id)}));
  };
  const handleSave = () => {
    if(tab==="customers") {
      setData(d => editing
        ? {...d,customers:d.customers.map(c=>c.id===editing?{...form,balance:Number(form.balance)||0}:c)}
        : {...d,customers:[...d.customers,{...form,id:Date.now(),balance:Number(form.balance)||0,status:form.status||"Active"}]}
      );
    }
    if(tab==="quotations") {
      const totals = calcTotals(form);
      const payload = { ...form, id:editing||form.code||nextCode("QT", data.quotations), total:totals.total, lines:(form.lineItems||[]).length, status:form.status||"Draft" };
      setData(d => editing
        ? {...d,quotations:d.quotations.map(q=>q.id===editing?payload:q)}
        : {...d,quotations:[...d.quotations,payload]}
      );
    }
    if(tab==="orders") {
      const totals = calcTotals(form);
      const payload = { ...form, id:editing||form.code||nextCode("SO", data.salesOrders), total:totals.total, lines:(form.lineItems||[]).length, status:form.status||"Draft" };
      setData(d => editing
        ? {...d,salesOrders:d.salesOrders.map(o=>o.id===editing?payload:o)}
        : {...d,salesOrders:[...d.salesOrders,payload]}
      );
    }
    if(tab==="delivery-notes") {
      const payload = { ...form, id:editing||nextCode("DN", data.deliveryNotes), status:form.status||"Draft" };
      setData(d => editing
        ? {...d,deliveryNotes:d.deliveryNotes.map(n=>n.id===editing?payload:n)}
        : {...d,deliveryNotes:[...d.deliveryNotes,payload]}
      );
    }
    if(tab==="tax") {
      const payload = { ...form, id:editing||Date.now(), rate:Number(form.rate)||0, status:form.status||"Active" };
      setData(d => editing
        ? {...d,taxes:d.taxes.map(t=>t.id===editing?payload:t)}
        : {...d,taxes:[...d.taxes,payload]}
      );
    }
    setShowModal(false);
  };

  const tabs = ["customers","orders","quotations","delivery-notes","tax"];
  const tabLabels = { customers:"Customers", orders:"Sale Orders", quotations:"Quotations", "delivery-notes":"Delivery Notes", tax:"Tax" };
  const customers = data.customers.filter(c => [c.name,c.email,c.phone].join(" ").toLowerCase().includes(search.toLowerCase()));
  const filterDocs = (rows, statuses) => rows
    .map(row => ({ ...row, status: normalizeStatus(row.status), lines: row.lines || row.lineItems?.length || 1 }))
    .filter(row => !search || [row.id,row.customer,row.order].join(" ").toLowerCase().includes(search.toLowerCase()))
    .filter(row => !customerFilter || row.customer===customerFilter)
    .filter(row => !minTotal || Number(row.total||0) >= Number(minTotal))
    .filter(row => !minLines || Number(row.lines||0) >= Number(minLines))
    .filter(row => statusFilter==="All" || String(row.status).toLowerCase()===statusFilter.toLowerCase());
  const quoteRows = filterDocs(data.quotations, docStatuses);
  const orderRows = filterDocs(data.salesOrders, orderStatuses);
  const deliveryRows = filterDocs(data.deliveryNotes, deliveryStatuses);
  const activeRows = tab==="quotations" ? data.quotations.map(r=>({...r,status:normalizeStatus(r.status),lines:r.lines||1})) : tab==="orders" ? data.salesOrders.map(r=>({...r,status:normalizeStatus(r.status),lines:r.lines||1})) : data.deliveryNotes.map(r=>({...r,status:normalizeStatus(r.status),lines:r.lines||1}));
  const activeStatuses = tab==="orders" ? orderStatuses : tab==="delivery-notes" ? deliveryStatuses : docStatuses;

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
        <div><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Sales</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Manage customers, quotations, and orders.</p></div>
        <Btn onClick={openAdd}><Icon name="plus" size={16}/>Add {tabLabels[tab]?.replace(/s$/,"")}</Btn>
      </div>
      <div style={{ display:"flex",gap:0,borderBottom:"2px solid #e5e7eb",marginBottom:16 }}>
        {tabs.map(t => (
          <button key={t} onClick={()=>{setTab(t);setSearch("");setCustomerFilter("");setMinTotal("");setMinLines("");setStatusFilter("All");}} style={{ background:"none",border:"none",cursor:"pointer",padding:"10px 18px",fontSize:13,fontWeight:600,color:tab===t?"#16a34a":"#6b7280",borderBottom:tab===t?"2px solid #16a34a":"2px solid transparent",marginBottom:-2,transition:"all .15s" }}>
            {tabLabels[t]} <span style={{ fontSize:11,background:tab===t?"#dcfce7":"#f3f4f6",color:tab===t?"#16a34a":"#6b7280",padding:"1px 7px",borderRadius:10,marginLeft:4 }}>
              {t==="customers"?data.customers.length:t==="orders"?data.salesOrders.length:t==="quotations"?data.quotations.length:t==="delivery-notes"?data.deliveryNotes.length:0}
            </span>
          </button>
        ))}
      </div>

      {tab==="customers" && <SearchInput value={search} onChange={setSearch} placeholder="Search customers by name, email, phone..." style={{ width:300,marginBottom:14 }}/>}
      {["quotations","orders","delivery-notes"].includes(tab) && (
        <div style={{ display:"flex",justifyContent:"space-between",gap:12,alignItems:"flex-start",marginBottom:14,flexWrap:"wrap" }}>
          <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
            <SearchInput value={search} onChange={setSearch} placeholder="Search by ID or customer..." style={{ width:220 }}/>
            <CustomerFilter customers={data.customers} value={customerFilter} onChange={setCustomerFilter}/>
            {tab!=="delivery-notes" && <Input type="number" value={minTotal} onChange={e=>setMinTotal(e.target.value)} placeholder="Min total" style={{ width:110,height:36,fontSize:13 }}/>}
            {tab!=="delivery-notes" && <Input type="number" value={minLines} onChange={e=>setMinLines(e.target.value)} placeholder="Min lines" style={{ width:110,height:36,fontSize:13 }}/>}
          </div>
          <FilterPills statuses={activeStatuses} active={statusFilter} onChange={setStatusFilter} rows={activeRows}/>
        </div>
      )}

      <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
        {tab==="customers" && <Table cols={[{key:"name",label:"Name"},{key:"email",label:"Email"},{key:"phone",label:"Phone"},{key:"city",label:"City"},{key:"status",label:"Status",badge:true},{key:"balance",label:"Balance",currency:true}]} rows={customers} onEdit={openEdit} onDelete={handleDelete}/>}
        {tab==="orders" && <Table cols={[{key:"id",label:"Order #"},{key:"customer",label:"Customer"},{key:"date",label:"Issued"},{key:"expectedDelivery",label:"Expected"},{key:"lines",label:"Lines"},{key:"status",label:"Status",badge:true},{key:"total",label:"Total",currency:true}]} rows={orderRows} onEdit={openEdit} onDelete={handleDelete}/>}
        {tab==="quotations" && <Table cols={[{key:"id",label:"Quotation"},{key:"customer",label:"Customer"},{key:"date",label:"Issued"},{key:"validUntil",label:"Valid Until"},{key:"lines",label:"Lines"},{key:"status",label:"Status",badge:true},{key:"total",label:"Total",currency:true}]} rows={quoteRows} onEdit={openEdit} onDelete={handleDelete}/>}
        {tab==="delivery-notes" && <Table cols={[{key:"id",label:"Delivery #"},{key:"customer",label:"Customer"},{key:"order",label:"Sale Order"},{key:"date",label:"Date"},{key:"status",label:"Status",badge:true}]} rows={deliveryRows} onEdit={openEdit} onDelete={handleDelete}/>}
        {tab==="tax" && <Table cols={[{key:"name",label:"Tax Name"},{key:"rate",label:"Rate %"},{key:"status",label:"Status",badge:true}]} rows={data.taxes} onEdit={openEdit} onDelete={(id)=>setData(d=>({...d,taxes:d.taxes.filter(t=>t.id!==id)}))}/>}
      </div>
      {showModal && (
        <Modal title={`${editing?"Edit":"Add"} ${tabLabels[tab]?.replace(/s$/,"")}`} onClose={()=>setShowModal(false)}>
          {tab==="customers" && <>
            <Field label="Company Name"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field>
            <Field label="Email"><Input value={form.email||""} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></Field>
            <Field label="Phone"><Input value={form.phone||""} onChange={e=>setForm(f=>({...f,phone:e.target.value}))}/></Field>
            <Field label="City"><Input value={form.city||""} onChange={e=>setForm(f=>({...f,city:e.target.value}))}/></Field>
            <Field label="Status"><Select value={form.status||"Active"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}><option>Active</option><option>Inactive</option></Select></Field>
          </>}
          {["quotations","orders"].includes(tab) && (() => {
            const totals = calcTotals(form);
            const lineItems = form.lineItems?.length ? form.lineItems : [emptyLineItem()];
            return (
              <>
                {tab==="orders" && !editing && <Field label="Create from quotation (optional)">
                  <Select value={form.quotationId||""} onChange={e=>applyQuotationToOrder(e.target.value)}>
                    <option value="">Start blank</option>
                    {data.quotations.map(q=><option key={q.id} value={q.id}>{q.id} · {q.customer}</option>)}
                  </Select>
                </Field>}
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
                  <Field label="Customer"><Select value={form.customer||""} onChange={e=>setForm(f=>({...f,customer:e.target.value}))}><option value="">Select a customer...</option>{data.customers.map(c=><option key={c.id}>{c.name}</option>)}</Select></Field>
                  <Field label={tab==="orders" ? `Sale Order ID ${editing?"":"(optional)"}` : `Quotation ID ${editing?"":"(optional)"}`}><Input value={form.code||form.id||""} disabled={!!editing} onChange={e=>setForm(f=>({...f,code:e.target.value}))} placeholder={tab==="orders"?"Auto (e.g. SO-MAIN-0001)":"Auto (e.g. QT-MAIN-0001)"} style={{ fontFamily:"ui-monospace, monospace" }}/></Field>
                </div>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
                  <Field label={tab==="orders" ? "Order date" : "Date"}><Input type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></Field>
                  {tab==="quotations" ? <Field label="Valid until"><Input type="date" value={form.validUntil||""} onChange={e=>setForm(f=>({...f,validUntil:e.target.value}))}/></Field> : <Field label="Expected delivery"><Input type="date" value={form.expectedDelivery||""} onChange={e=>setForm(f=>({...f,expectedDelivery:e.target.value}))}/></Field>}
                </div>
                <Field label="Line items">
                  <div style={{ border:"1px solid #e5e7eb",borderRadius:10,overflow:"hidden" }}>
                    {lineItems.map((item, index) => (
                      <div key={index} style={{ display:"grid",gridTemplateColumns:"1.5fr .65fr .8fr .9fr .8fr 32px",gap:8,padding:10,borderBottom:index===lineItems.length-1?"none":"1px solid #f3f4f6",alignItems:"start" }}>
                        <div>
                          <Select value={item.itemId||""} onChange={e=>{
                            const product = data.products.find(p=>String(p.id)===String(e.target.value));
                            updateLineItem(index, product ? { itemId:product.id, itemName:product.name, itemSku:product.sku, unitPrice:product.price } : { itemId:"", itemName:"", itemSku:"" });
                          }}>
                            <option value="">Custom item</option>
                            {data.products.map(p=><option key={p.id} value={p.id}>{p.name} · {p.sku}</option>)}
                          </Select>
                          <Input value={item.itemName||""} onChange={e=>updateLineItem(index,{itemName:e.target.value})} placeholder="Item name" style={{ marginTop:6 }}/>
                        </div>
                        <Input type="number" value={item.quantity||""} min="0" onChange={e=>updateLineItem(index,{quantity:e.target.value})} placeholder="Qty"/>
                        <Input type="number" value={item.unitPrice||""} min="0" onChange={e=>updateLineItem(index,{unitPrice:e.target.value})} placeholder="Unit price"/>
                        <Select value={item.discountType||""} onChange={e=>updateLineItem(index,{discountType:e.target.value||null,discountValue:e.target.value?item.discountValue:0})}>
                          <option value="">No discount</option>
                          <option value="percent">Percentage</option>
                          <option value="fixed">Fixed amount</option>
                        </Select>
                        <Input type="number" value={item.discountValue||""} min="0" disabled={!item.discountType} onChange={e=>updateLineItem(index,{discountValue:e.target.value})} placeholder={item.discountType==="percent"?"%":"$"}/>
                        <button type="button" onClick={()=>removeLineItem(index)} disabled={lineItems.length===1} style={{ width:32,height:36,border:"1px solid #e5e7eb",borderRadius:8,background:"#fff",cursor:lineItems.length===1?"not-allowed":"pointer",color:"#6b7280" }}><Icon name="trash" size={14}/></button>
                      </div>
                    ))}
                    <button type="button" onClick={addLineItem} style={{ width:"100%",background:"#f9fafb",border:"none",borderTop:"1px solid #e5e7eb",padding:10,cursor:"pointer",fontSize:13,fontWeight:700,color:"#047857" }}>+ Add line item</button>
                  </div>
                </Field>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
                  <Field label="Order discount">
                    <div style={{ display:"flex",gap:8 }}>
                      <Select value={form.discountType||""} onChange={e=>setForm(f=>({...f,discountType:e.target.value||null,discountValue:e.target.value?f.discountValue:0}))} style={{ width:150 }}>
                        <option value="">No discount</option>
                        <option value="percent">Percentage</option>
                        <option value="fixed">Fixed amount</option>
                      </Select>
                      <Input type="number" value={form.discountValue||""} min="0" disabled={!form.discountType} onChange={e=>setForm(f=>({...f,discountValue:e.target.value}))} placeholder={form.discountType==="percent"?"%":"$"}/>
                    </div>
                  </Field>
                  <Field label="Taxes">
                    <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
                      {data.taxes.map(tax => {
                        const active = (form.taxIds || []).includes(tax.id);
                        return <button key={tax.id} type="button" onClick={()=>toggleTax(tax.id)} style={{ border:`1px solid ${active?"#16a34a":"#e5e7eb"}`,background:active?"#dcfce7":"#fff",color:active?"#047857":"#374151",borderRadius:20,padding:"7px 11px",fontSize:12,fontWeight:700,cursor:"pointer" }}>{tax.name} <span style={{ opacity:.75 }}>{tax.rate}%</span></button>;
                      })}
                    </div>
                  </Field>
                </div>
                <div style={{ background:"#f9fafb",border:"1px solid #e5e7eb",borderRadius:10,padding:14,marginBottom:16 }}>
                  <div style={{ display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:8 }}><span>Subtotal</span><strong>{money(totals.subtotal)}</strong></div>
                  {totals.discountTotal>0 && <div style={{ display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:8,color:"#16a34a" }}><span>Discounts</span><strong>- {money(totals.discountTotal)}</strong></div>}
                  {totals.taxLines.map(({tax,amount}) => <div key={tax.id} style={{ display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:8 }}><span>{tax.name} ({tax.rate}%)</span><strong>{money(amount)}</strong></div>)}
                  <div style={{ display:"flex",justifyContent:"space-between",fontSize:16,fontWeight:800,borderTop:"1px solid #e5e7eb",paddingTop:10 }}><span>Total</span><span>{money(totals.total)}</span></div>
                </div>
                <Field label="Notes"><textarea value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder={tab==="quotations"?"Validity terms, delivery assumptions, scope...":""} style={{ width:"100%",minHeight:82,padding:"10px 12px",border:"1.5px solid #e5e7eb",borderRadius:8,fontSize:14,outline:"none",resize:"vertical",boxSizing:"border-box" }}/></Field>
              </>
            );
          })()}
          {tab==="delivery-notes" && <>
            <Field label="Customer"><Select value={form.customer||""} onChange={e=>setForm(f=>({...f,customer:e.target.value}))}><option value="">Select customer...</option>{data.customers.map(c=><option key={c.id}>{c.name}</option>)}</Select></Field>
            <Field label="Sale Order"><Select value={form.order||""} onChange={e=>setForm(f=>({...f,order:e.target.value}))}><option value="">Select sale order...</option>{data.salesOrders.map(o=><option key={o.id}>{o.id}</option>)}</Select></Field>
            <Field label="Date"><Input type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></Field>
            <Field label="Status"><Select value={form.status||"Draft"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>{deliveryStatuses.filter(s=>s!=="All").map(s=><option key={s}>{s}</option>)}</Select></Field>
          </>}
          {tab==="tax" && <>
            <Field label="Tax Name"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field>
            <Field label="Rate %"><Input type="number" value={form.rate||""} onChange={e=>setForm(f=>({...f,rate:e.target.value}))}/></Field>
            <Field label="Status"><Select value={form.status||"Active"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}><option>Active</option><option>Inactive</option></Select></Field>
          </>}
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
            <Btn variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Btn>
            <Btn onClick={handleSave}><Icon name="check" size={15}/>{tab==="orders" ? editing ? "Save changes" : "Save sale order" : tab==="quotations" ? editing ? "Save changes" : "Save quotation" : "Save"}</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// PURCHASES
const PurchasesPage = ({ data, setData }) => {
  const [tab, setTab] = useState("vendors");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [vendorFilter, setVendorFilter] = useState("");
  const [minTotal, setMinTotal] = useState("");
  const [minLines, setMinLines] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const tabDef = {
    vendors: { label:"Vendors", key:"vendors", add:"Vendor" },
    rfqs: { label:"RFQs", key:"rfqs", add:"RFQ", prefix:"RFQ" },
    "purchase-orders": { label:"Purchase Orders", key:"purchaseOrders", add:"Purchase Order", prefix:"PO" },
    grns: { label:"Goods Receiving Notes", key:"grns", add:"Goods Receiving Note", prefix:"GRN" },
  };
  const docStatuses = ["All","Draft","Sent","Accepted","Rejected","Expired","Converted"];
  const poStatuses = ["All","Draft","Confirmed","Received","Cancelled"];
  const grnStatuses = ["All","Draft","Received","Cancelled"];
  const brandColors = ["#1DAF52","#FF7A1A","#3B82F6","#6E5AE8","#0B6A36","#10B981","#F59E0B"];
  const t = tabDef[tab];
  const activeRowsRaw = data[t.key] || [];
  const activeStatuses = tab==="rfqs" ? docStatuses : tab==="purchase-orders" ? poStatuses : tab==="grns" ? grnStatuses : [];

  const nextId = (rows, prefix) => {
    const nums = rows.map(r => Number(String(r.id).match(/(\d+)$/)?.[1] || 0));
    return `${prefix}-MAIN-${String(Math.max(0,...nums)+1).padStart(4,"0")}`;
  };
  const lineTotal = () => {
    const qty = Number(form.qty || 0);
    const price = Number(form.price || 0);
    const discount = Number(form.discount || 0);
    return Math.max(0, (qty * price) - discount);
  };

  const filterDocs = rows => rows
    .filter(row => [row.id,row.vendor,row.po].filter(Boolean).some(v => String(v).toLowerCase().includes(search.toLowerCase())))
    .filter(row => !vendorFilter || row.vendor===vendorFilter)
    .filter(row => tab==="grns" || !minTotal || Number(row.total||0) >= Number(minTotal))
    .filter(row => !minLines || Number(row.lines||0) >= Number(minLines))
    .filter(row => statusFilter==="All" || String(row.status).toLowerCase()===statusFilter.toLowerCase());

  const vendorRows = data.vendors.filter(v => [v.code,v.name,v.email,v.category].filter(Boolean).some(x => String(x).toLowerCase().includes(search.toLowerCase())));
  const activeRows = tab==="vendors" ? vendorRows : filterDocs(activeRowsRaw);

  const vendorStats = vendor => {
    const rfqs = data.rfqs.filter(r => r.vendor===vendor.name).length;
    const pos = data.purchaseOrders.filter(po => po.vendor===vendor.name).length;
    const spend = data.purchaseOrders.filter(po => po.vendor===vendor.name).reduce((sum, po) => sum + Number(po.total || 0), 0);
    return { rfqs, pos, spend };
  };

  const initials = name => String(name || "?").split(/\s+/).slice(0,2).map(part => part[0]).join("").toUpperCase();

  const cols = {
    vendors: [{key:"name",label:"Name"},{key:"email",label:"Email"},{key:"phone",label:"Phone"},{key:"city",label:"City"},{key:"terms",label:"Terms"}],
    rfqs: [{key:"id",label:"RFQ"},{key:"vendor",label:"Vendor"},{key:"date",label:"Issued"},{key:"expected",label:"Expected"},{key:"lines",label:"Lines"},{key:"status",label:"Status",badge:true},{key:"total",label:"Total",currency:true}],
    "purchase-orders": [{key:"id",label:"Purchase Order"},{key:"vendor",label:"Vendor"},{key:"date",label:"Issued"},{key:"expected",label:"Expected"},{key:"lines",label:"Lines"},{key:"status",label:"Status",badge:true},{key:"total",label:"Total",currency:true}],
    grns: [{key:"id",label:"GRN"},{key:"vendor",label:"Vendor"},{key:"po",label:"Purchase Order"},{key:"date",label:"Date"},{key:"warehouse",label:"Warehouse"},{key:"lines",label:"Lines"},{key:"status",label:"Status",badge:true}],
  };

  const openAdd = () => {
    setForm(tab==="grns" ? { status:"Draft", warehouse:"Main" } : tab==="vendors" ? { color: brandColors[Math.floor(Math.random()*brandColors.length)] } : { status:"Draft", qty:1, price:0, discount:0 });
    setEditing(null);
    setShowModal(true);
  };
  const openEdit = (row) => { setForm({...row}); setEditing(row.id); setShowModal(true); };
  const handleDelete = (id) => setData(d => ({ ...d, [t.key]: d[t.key].filter(row => row.id !== id) }));
  const handleSave = () => {
    if(tab==="vendors" && (!String(form.name||"").trim() || !String(form.email||"").trim())) return;
    const row = tab==="vendors"
      ? { ...form, name:String(form.name||"").trim(), email:String(form.email||"").trim(), phone:String(form.phone||"").trim(), address:String(form.address||"").trim(), taxId:String(form.taxId||"").trim(), category:String(form.category||"").trim(), id: editing || Date.now(), code: form.code || nextId(data.vendors, "VEND"), color: form.color || brandColors[0] }
      : tab==="grns"
        ? { ...form, id: editing || nextId(data[t.key], t.prefix), lines: Number(form.lines || 1), status: form.status || "Draft" }
        : { ...form, id: editing || nextId(data[t.key], t.prefix), qty: Number(form.qty || 1), price: Number(form.price || 0), discount: Number(form.discount || 0), lines: Number(form.lines || 1), total: form.total !== undefined && form.total !== "" ? Number(form.total) : lineTotal(), status: form.status || "Draft" };
    setData(d => editing
      ? { ...d, [t.key]: d[t.key].map(item => item.id===editing ? row : item) }
      : { ...d, [t.key]: [...d[t.key], row] });
    setShowModal(false);
  };

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
        <div><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Purchases</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Vendors, RFQs, purchase orders, and goods receiving.</p></div>
        <Btn onClick={openAdd}><Icon name="plus" size={16}/>Add {t.add}</Btn>
      </div>
      <div style={{ display:"flex",gap:0,borderBottom:"2px solid #e5e7eb",marginBottom:20,overflowX:"auto" }}>
        {Object.entries(tabDef).map(([k,v]) => (
          <button key={k} onClick={()=>{setTab(k);setSearch("");setVendorFilter("");setMinTotal("");setMinLines("");setStatusFilter("All");}} style={{ background:"none",border:"none",cursor:"pointer",padding:"10px 18px",fontSize:13,fontWeight:600,color:tab===k?"#16a34a":"#6b7280",borderBottom:tab===k?"2px solid #16a34a":"2px solid transparent",marginBottom:-2,whiteSpace:"nowrap" }}>
            {v.label} <span style={{ fontSize:11,background:tab===k?"#dcfce7":"#f3f4f6",color:tab===k?"#16a34a":"#6b7280",padding:"1px 7px",borderRadius:10,marginLeft:4 }}>{data[v.key].length}</span>
          </button>
        ))}
      </div>

      {tab==="vendors" ? (
        <div style={{ display:"flex",gap:10,marginBottom:16 }}>
          <SearchInput value={search} onChange={setSearch} placeholder="Search vendors by name, email, or category…" style={{ width:320 }}/>
        </div>
      ) : (
        <>
          <div style={{ display:"flex",gap:8,justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap" }}>
            <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
              <SearchInput value={search} onChange={setSearch} placeholder="Search by ID or vendor..." style={{ width:190 }}/>
              <VendorFilter vendors={data.vendors} value={vendorFilter} onChange={setVendorFilter}/>
              {tab!=="grns" && <Input type="number" value={minTotal} onChange={e=>setMinTotal(e.target.value)} placeholder="Min total" style={{ width:110,height:36,fontSize:13 }}/>}
              <Input type="number" value={minLines} onChange={e=>setMinLines(e.target.value)} placeholder="Min lines" style={{ width:110,height:36,fontSize:13 }}/>
            </div>
            <FilterPills statuses={activeStatuses} active={statusFilter} onChange={setStatusFilter} rows={activeRowsRaw}/>
          </div>
        </>
      )}

      {tab==="vendors" ? (
        <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%",borderCollapse:"collapse",fontSize:14 }}>
              <thead>
                <tr style={{ background:"#f9fafb" }}>
                  {["Vendor ID","Vendor","Email","Phone","Category","RFQs","POs","Spend",""].map((h,i)=><th key={h||i} style={{ padding:"10px 14px",textAlign:i>=5&&i<=7?"right":"left",fontWeight:600,fontSize:12,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,borderBottom:"1px solid #e5e7eb",whiteSpace:"nowrap" }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {activeRows.length===0 ? (
                  <tr><td colSpan={9} style={{ textAlign:"center",padding:"48px 20px",color:"#9ca3af" }}><div style={{ fontWeight:500 }}>No vendors found</div><div style={{ fontSize:12,marginTop:4 }}>Add a vendor to start requesting quotes.</div></td></tr>
                ) : activeRows.map(v => {
                  const stats = vendorStats(v);
                  return (
                    <tr key={v.id} style={{ borderBottom:"1px solid #f3f4f6",cursor:"pointer" }} onMouseEnter={e=>e.currentTarget.style.background="#f9fafb"} onMouseLeave={e=>e.currentTarget.style.background=""} onClick={()=>openEdit(v)}>
                      <td style={{ padding:"12px 14px",fontFamily:"ui-monospace, monospace",fontSize:12,color:"#374151",fontWeight:700 }}>{v.code || v.id}</td>
                      <td style={{ padding:"12px 14px" }}>
                        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                          <div style={{ width:30,height:30,borderRadius:8,background:v.color||"#3B82F6",display:"grid",placeItems:"center",color:"#fff",fontSize:11,fontWeight:800 }}>{initials(v.name)}</div>
                          <span style={{ fontWeight:700,color:"#111827" }}>{v.name}</span>
                        </div>
                      </td>
                      <td style={{ padding:"12px 14px",color:"#374151" }}>{v.email || "—"}</td>
                      <td style={{ padding:"12px 14px",color:"#374151" }}>{v.phone || "—"}</td>
                      <td style={{ padding:"12px 14px",color:"#374151" }}>{v.category || "—"}</td>
                      <td style={{ padding:"12px 14px",textAlign:"right",color:"#374151" }}>{stats.rfqs}</td>
                      <td style={{ padding:"12px 14px",textAlign:"right",color:"#374151" }}>{stats.pos}</td>
                      <td style={{ padding:"12px 14px",textAlign:"right",fontWeight:700,color:"#111827" }}>${stats.spend.toLocaleString()}</td>
                      <td style={{ padding:"12px 14px",textAlign:"right" }} onClick={e=>e.stopPropagation()}>
                        <button onClick={()=>handleDelete(v.id)} style={{ background:"none",border:"none",cursor:"pointer",color:"#6b7280",padding:4 }}><Icon name="trash" size={14}/></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
          <Table cols={cols[tab]} rows={activeRows} onEdit={openEdit} onDelete={handleDelete}/>
        </div>
      )}
      {showModal && (
        <Modal title={`${editing?"Edit":"Add"} ${t.add}`} onClose={()=>setShowModal(false)}>
          {tab==="vendors" && <>
            <Field label="Vendor name"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Olympus Audio Co."/></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
              <Field label="Email"><Input type="email" value={form.email||""} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="orders@olympus-audio.com"/></Field>
              <Field label="Phone"><Input value={form.phone||""} onChange={e=>setForm(f=>({...f,phone:e.target.value}))}/></Field>
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
              <Field label="Category"><Input value={form.category||""} onChange={e=>setForm(f=>({...f,category:e.target.value}))} placeholder="Audio Hardware"/></Field>
              <Field label="Tax ID"><Input value={form.taxId||""} onChange={e=>setForm(f=>({...f,taxId:e.target.value}))} style={{ fontFamily:"ui-monospace, monospace" }}/></Field>
            </div>
            <Field label="Address"><textarea value={form.address||""} onChange={e=>setForm(f=>({...f,address:e.target.value}))} style={{ width:"100%",minHeight:82,padding:"10px 12px",border:"1.5px solid #e5e7eb",borderRadius:8,fontSize:14,outline:"none",resize:"vertical",boxSizing:"border-box" }}/></Field>
            <Field label="Brand color">
              <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>
                {brandColors.map(color => (
                  <button key={color} type="button" onClick={()=>setForm(f=>({...f,color}))} aria-label={`Pick ${color}`} style={{ width:28,height:28,borderRadius:8,background:color,border:(form.color||brandColors[0])===color?"2px solid #111827":"2px solid transparent",cursor:"pointer" }}/>
                ))}
              </div>
            </Field>
          </>}
          {(tab==="rfqs" || tab==="purchase-orders") && <>
            <Field label="Vendor"><Select value={form.vendor||""} onChange={e=>setForm(f=>({...f,vendor:e.target.value}))}><option value="">Select vendor...</option>{data.vendors.map(v=><option key={v.id}>{v.name}</option>)}</Select></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
              <Field label="Issued Date"><Input type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></Field>
              <Field label="Expected Date"><Input type="date" value={form.expected||""} onChange={e=>setForm(f=>({...f,expected:e.target.value}))}/></Field>
            </div>
            {tab==="purchase-orders" && <Field label="Source RFQ"><Select value={form.rfq||""} onChange={e=>setForm(f=>({...f,rfq:e.target.value}))}><option value="">No RFQ</option>{data.rfqs.map(q=><option key={q.id}>{q.id}</option>)}</Select></Field>}
            <Field label="Item / Service"><Input value={form.item||""} onChange={e=>setForm(f=>({...f,item:e.target.value}))} placeholder="Purchased item"/></Field>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10 }}>
              <Field label="Qty"><Input type="number" value={form.qty||""} onChange={e=>setForm(f=>({...f,qty:e.target.value,lines:1}))}/></Field>
              <Field label="Unit Price"><Input type="number" value={form.price||""} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/></Field>
              <Field label="Discount"><Input type="number" value={form.discount||""} onChange={e=>setForm(f=>({...f,discount:e.target.value}))}/></Field>
              <Field label="Total"><Input type="number" value={form.total ?? lineTotal()} onChange={e=>setForm(f=>({...f,total:e.target.value}))}/></Field>
            </div>
            <Field label="Status"><Select value={form.status||"Draft"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>{(tab==="rfqs"?docStatuses:poStatuses).filter(s=>s!=="All").map(s=><option key={s}>{s}</option>)}</Select></Field>
          </>}
          {tab==="grns" && <>
            <Field label="Vendor"><Select value={form.vendor||""} onChange={e=>setForm(f=>({...f,vendor:e.target.value}))}><option value="">Select vendor...</option>{data.vendors.map(v=><option key={v.id}>{v.name}</option>)}</Select></Field>
            <Field label="Purchase Order"><Select value={form.po||""} onChange={e=>setForm(f=>({...f,po:e.target.value}))}><option value="">Select PO...</option>{data.purchaseOrders.map(po=><option key={po.id}>{po.id}</option>)}</Select></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
              <Field label="Received Date"><Input type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></Field>
              <Field label="Warehouse"><Select value={form.warehouse||"Main"} onChange={e=>setForm(f=>({...f,warehouse:e.target.value}))}>{data.warehouses.map(w=><option key={w.id}>{w.name}</option>)}</Select></Field>
            </div>
            <Field label="Lines Received"><Input type="number" value={form.lines||1} onChange={e=>setForm(f=>({...f,lines:e.target.value}))}/></Field>
            <Field label="Status"><Select value={form.status||"Draft"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>{grnStatuses.filter(s=>s!=="All").map(s=><option key={s}>{s}</option>)}</Select></Field>
          </>}
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
            <Btn variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Btn>
            <Btn onClick={handleSave}><Icon name="check" size={15}/>{tab==="vendors" ? editing ? "Save changes" : "Save vendor" : "Save"}</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// PROCUREMENT
const ProcurementPage = ({ data, setData }) => {
  const [tab, setTab] = useState("overview");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");

  const tabs = [
    ["overview","Overview"],
    ["requests","Purchase Requests"],
    ["vendors","Suppliers"],
    ["rfqs","RFQs"],
    ["orders","Purchase Orders"],
    ["grns","GRN"],
  ];
  const nextId = (prefix, rows) => `${prefix}-MAIN-${String(rows.length + 1).padStart(4,"0")}`;
  const totalPO = data.purchaseOrders.reduce((s,o)=>s+Number(o.total||0),0);
  const pendingRequests = data.procurementRequests.filter(r=>r.status==="Pending").length;
  const openRFQs = data.rfqs.filter(r=>["Draft","Sent","Pending"].includes(r.status)).length;
  const pendingPOs = data.purchaseOrders.filter(o=>["Draft","Confirmed","Pending"].includes(o.status)).length;

  const activeRows = (() => {
    const q = search.toLowerCase();
    if(tab==="requests") return data.procurementRequests.filter(r=>[r.id,r.requester,r.department,r.item,r.status].join(" ").toLowerCase().includes(q));
    if(tab==="vendors") return data.vendors.filter(v=>[v.code,v.name,v.email,v.category].join(" ").toLowerCase().includes(q));
    if(tab==="rfqs") return data.rfqs.filter(r=>[r.id,r.vendor,r.status].join(" ").toLowerCase().includes(q));
    if(tab==="orders") return data.purchaseOrders.filter(o=>[o.id,o.vendor,o.status].join(" ").toLowerCase().includes(q));
    if(tab==="grns") return data.grns.filter(g=>[g.id,g.vendor,g.po,g.status].join(" ").toLowerCase().includes(q));
    return [];
  })();

  const openAdd = () => {
    setEditing(null);
    if(tab==="requests") setForm({ requester:"Accounts", department:"", item:"", quantity:1, requiredBy:new Date().toISOString().slice(0,10), priority:"Normal", status:"Pending", notes:"" });
    if(tab==="vendors") setForm({ color:"#3B82F6", category:"" });
    if(tab==="rfqs") setForm({ vendor:data.vendors[0]?.name||"", date:new Date().toISOString().slice(0,10), expected:"", item:"", qty:1, price:0, status:"Draft" });
    if(tab==="orders") setForm({ vendor:data.vendors[0]?.name||"", date:new Date().toISOString().slice(0,10), expected:"", rfq:"", item:"", qty:1, price:0, status:"Draft" });
    if(tab==="grns") setForm({ vendor:data.vendors[0]?.name||"", po:data.purchaseOrders[0]?.id||"", date:new Date().toISOString().slice(0,10), warehouse:data.warehouses[0]?.name||"Main", lines:1, status:"Draft" });
    setShowModal(true);
  };
  const openEdit = row => { setEditing(row.id); setForm({...row}); setShowModal(true); };
  const remove = id => {
    if(tab==="requests") setData(d=>({...d,procurementRequests:d.procurementRequests.filter(r=>r.id!==id)}));
    if(tab==="vendors") setData(d=>({...d,vendors:d.vendors.filter(v=>v.id!==id)}));
    if(tab==="rfqs") setData(d=>({...d,rfqs:d.rfqs.filter(r=>r.id!==id)}));
    if(tab==="orders") setData(d=>({...d,purchaseOrders:d.purchaseOrders.filter(o=>o.id!==id)}));
    if(tab==="grns") setData(d=>({...d,grns:d.grns.filter(g=>g.id!==id)}));
  };
  const save = () => {
    if(tab==="requests") {
      const row = { ...form, id:editing||nextId("PR", data.procurementRequests), quantity:Number(form.quantity||0) };
      setData(d=>editing ? {...d,procurementRequests:d.procurementRequests.map(r=>r.id===editing?row:r)} : {...d,procurementRequests:[...d.procurementRequests,row]});
    }
    if(tab==="vendors") {
      const row = { ...form, id:editing||Date.now(), code:form.code||`SUP-MAIN-${String(data.vendors.length+1).padStart(4,"0")}` };
      setData(d=>editing ? {...d,vendors:d.vendors.map(v=>v.id===editing?row:v)} : {...d,vendors:[...d.vendors,row]});
    }
    if(tab==="rfqs") {
      const total = Number(form.qty||0) * Number(form.price||0);
      const row = { ...form, id:editing||nextId("RFQ", data.rfqs), lines:1, total };
      setData(d=>editing ? {...d,rfqs:d.rfqs.map(r=>r.id===editing?row:r)} : {...d,rfqs:[...d.rfqs,row]});
    }
    if(tab==="orders") {
      const total = Number(form.qty||0) * Number(form.price||0);
      const row = { ...form, id:editing||nextId("PO", data.purchaseOrders), lines:1, total };
      setData(d=>editing ? {...d,purchaseOrders:d.purchaseOrders.map(o=>o.id===editing?row:o)} : {...d,purchaseOrders:[...d.purchaseOrders,row]});
    }
    if(tab==="grns") {
      const row = { ...form, id:editing||nextId("GRN", data.grns), lines:Number(form.lines||1) };
      setData(d=>editing ? {...d,grns:d.grns.map(g=>g.id===editing?row:g)} : {...d,grns:[...d.grns,row]});
    }
    setShowModal(false);
  };

  const cols = {
    requests:[{key:"id",label:"Request #"},{key:"requester",label:"Requester"},{key:"department",label:"Department"},{key:"item",label:"Item"},{key:"quantity",label:"Qty"},{key:"requiredBy",label:"Required By"},{key:"priority",label:"Priority",badge:true},{key:"status",label:"Status",badge:true}],
    vendors:[{key:"code",label:"Supplier ID"},{key:"name",label:"Supplier"},{key:"email",label:"Email"},{key:"phone",label:"Phone"},{key:"category",label:"Category"}],
    rfqs:[{key:"id",label:"RFQ"},{key:"vendor",label:"Supplier"},{key:"date",label:"Date"},{key:"expected",label:"Expected"},{key:"lines",label:"Lines"},{key:"total",label:"Total",currency:true},{key:"status",label:"Status",badge:true}],
    orders:[{key:"id",label:"PO"},{key:"vendor",label:"Supplier"},{key:"date",label:"Date"},{key:"expected",label:"Expected"},{key:"lines",label:"Lines"},{key:"total",label:"Total",currency:true},{key:"status",label:"Status",badge:true}],
    grns:[{key:"id",label:"GRN"},{key:"vendor",label:"Supplier"},{key:"po",label:"PO"},{key:"date",label:"Date"},{key:"warehouse",label:"Warehouse"},{key:"lines",label:"Lines"},{key:"status",label:"Status",badge:true}],
  };

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
        <div><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Procurement</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Purchase requests, suppliers, RFQs, orders, receiving and approvals.</p></div>
        {tab!=="overview" && <Btn onClick={openAdd}><Icon name="plus" size={16}/>Add {tabs.find(t=>t[0]===tab)?.[1].replace(/s$/,"")}</Btn>}
      </div>
      <div style={{ display:"flex",gap:0,borderBottom:"2px solid #e5e7eb",marginBottom:18,overflowX:"auto" }}>
        {tabs.map(([key,label])=><button key={key} onClick={()=>{setTab(key);setSearch("");}} style={{ background:"none",border:"none",cursor:"pointer",padding:"10px 16px",fontSize:13,fontWeight:600,color:tab===key?"#16a34a":"#6b7280",borderBottom:tab===key?"2px solid #16a34a":"2px solid transparent",marginBottom:-2,whiteSpace:"nowrap" }}>{label}</button>)}
      </div>
      {tab==="overview" ? (
        <>
          <StatGrid stats={[["Pending Requests",pendingRequests,"Need approval","#d97706"],["Open RFQs",openRFQs,"Supplier quotation stage","#2563eb"],["Active POs",pendingPOs,"Orders not received","#7c3aed"],["PO Value",`$${totalPO.toLocaleString()}`,"Total procurement spend","#16a34a"]]}/>
          <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
            <Table cols={cols.requests} rows={data.procurementRequests}/>
          </div>
        </>
      ) : (
        <>
          <SearchInput value={search} onChange={setSearch} placeholder="Search procurement records..." style={{ width:300,marginBottom:14 }}/>
          <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
            <Table cols={cols[tab]} rows={activeRows} onEdit={openEdit} onDelete={remove}/>
          </div>
        </>
      )}
      {showModal && (
        <Modal title={`${editing?"Edit":"Add"} ${tabs.find(t=>t[0]===tab)?.[1].replace(/s$/,"")}`} onClose={()=>setShowModal(false)}>
          {tab==="requests" && <>
            <Field label="Requester"><Input value={form.requester||""} onChange={e=>setForm(f=>({...f,requester:e.target.value}))}/></Field>
            <Field label="Department"><Input value={form.department||""} onChange={e=>setForm(f=>({...f,department:e.target.value}))}/></Field>
            <Field label="Item / Service"><Input value={form.item||""} onChange={e=>setForm(f=>({...f,item:e.target.value}))}/></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}><Field label="Quantity"><Input type="number" value={form.quantity||""} onChange={e=>setForm(f=>({...f,quantity:e.target.value}))}/></Field><Field label="Required By"><Input type="date" value={form.requiredBy||""} onChange={e=>setForm(f=>({...f,requiredBy:e.target.value}))}/></Field></div>
            <Field label="Priority"><Select value={form.priority||"Normal"} onChange={e=>setForm(f=>({...f,priority:e.target.value}))}><option>Low</option><option>Normal</option><option>High</option><option>Urgent</option></Select></Field>
            <Field label="Status"><Select value={form.status||"Pending"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}><option>Pending</option><option>Approved</option><option>Rejected</option><option>Converted</option></Select></Field>
            <Field label="Notes"><Input value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))}/></Field>
          </>}
          {tab==="vendors" && <>
            <Field label="Supplier Name"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field>
            <Field label="Email"><Input value={form.email||""} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></Field>
            <Field label="Phone"><Input value={form.phone||""} onChange={e=>setForm(f=>({...f,phone:e.target.value}))}/></Field>
            <Field label="Category"><Input value={form.category||""} onChange={e=>setForm(f=>({...f,category:e.target.value}))}/></Field>
          </>}
          {["rfqs","orders"].includes(tab) && <>
            <Field label="Supplier"><Select value={form.vendor||""} onChange={e=>setForm(f=>({...f,vendor:e.target.value}))}>{data.vendors.map(v=><option key={v.id}>{v.name}</option>)}</Select></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}><Field label="Date"><Input type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></Field><Field label="Expected"><Input type="date" value={form.expected||""} onChange={e=>setForm(f=>({...f,expected:e.target.value}))}/></Field></div>
            {tab==="orders" && <Field label="Source RFQ"><Select value={form.rfq||""} onChange={e=>setForm(f=>({...f,rfq:e.target.value}))}><option value="">No RFQ</option>{data.rfqs.map(r=><option key={r.id}>{r.id}</option>)}</Select></Field>}
            <Field label="Item / Service"><Input value={form.item||""} onChange={e=>setForm(f=>({...f,item:e.target.value}))}/></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}><Field label="Quantity"><Input type="number" value={form.qty||""} onChange={e=>setForm(f=>({...f,qty:e.target.value}))}/></Field><Field label="Unit Price"><Input type="number" value={form.price||""} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/></Field></div>
            <Field label="Status"><Select value={form.status||"Draft"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}><option>Draft</option><option>Sent</option><option>Confirmed</option><option>Received</option><option>Cancelled</option><option>Converted</option></Select></Field>
          </>}
          {tab==="grns" && <>
            <Field label="Supplier"><Select value={form.vendor||""} onChange={e=>setForm(f=>({...f,vendor:e.target.value}))}>{data.vendors.map(v=><option key={v.id}>{v.name}</option>)}</Select></Field>
            <Field label="Purchase Order"><Select value={form.po||""} onChange={e=>setForm(f=>({...f,po:e.target.value}))}>{data.purchaseOrders.map(o=><option key={o.id}>{o.id}</option>)}</Select></Field>
            <Field label="Date"><Input type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></Field>
            <Field label="Warehouse"><Select value={form.warehouse||""} onChange={e=>setForm(f=>({...f,warehouse:e.target.value}))}>{data.warehouses.map(w=><option key={w.id}>{w.name}</option>)}</Select></Field>
            <Field label="Lines Received"><Input type="number" value={form.lines||1} onChange={e=>setForm(f=>({...f,lines:e.target.value}))}/></Field>
            <Field label="Status"><Select value={form.status||"Draft"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}><option>Draft</option><option>Received</option><option>Cancelled</option></Select></Field>
          </>}
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}><Btn variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Btn><Btn onClick={save}><Icon name="check" size={15}/>Save</Btn></div>
        </Modal>
      )}
    </div>
  );
};

// INVENTORY
const InventoryPage = ({ data, setData }) => {
  const [tab, setTab] = useState("items");
  const [showModal, setShowModal] = useState(false);
  const [categoryModal, setCategoryModal] = useState(false);
  const [adjustModal, setAdjustModal] = useState(null);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [newCategory, setNewCategory] = useState("");

  const colors = ["linear-gradient(135deg,#1DAF52,#054A2A)","linear-gradient(135deg,#FF8B3D,#C24A0E)","linear-gradient(135deg,#FFB347,#FF7A1A)","linear-gradient(135deg,#71D78A,#0B6A36)","linear-gradient(135deg,#3B82F6,#1E40AF)","linear-gradient(135deg,#6E5AE8,#2D1A8F)","linear-gradient(135deg,#94A3B8,#475569)"];
  const warehouseColors = ["#1DAF52","#FF7A1A","#3B82F6","#6E5AE8","#0B6A36","#10B981","#F59E0B"];
  const today = () => new Date().toISOString().slice(0,10);
  const nextCode = (rows, prefix) => `${prefix}-MAIN-${String(rows.length + 1).padStart(4,"0")}`;
  const randomBarcode = () => String(Math.floor(800000000000 + Math.random()*199999999999)).slice(0,13);
  const makeSku = name => `${String(name||"ITM").split(/\s+/).map(x=>x[0]).join("").toUpperCase().padEnd(3,"X").slice(0,3)}-${Math.floor(1000+Math.random()*8999)}`;
  const stockStatus = (qty, min=0) => Number(qty)===0 ? "Out of Stock" : Number(min)>0 && Number(qty)<=Number(min) ? "Low Stock" : "In Stock";
  const log = (action, entityType, summary, details=null) => ({ id:Date.now()+Math.random(), timestamp:new Date().toLocaleString(), actor:"Muhammad Waqas", action, entityType, summary, details });
  const itemStockMap = item => item.stocks || { [data.warehouses[0]?.id || 1]: Number(item.stock||0) };
  const itemStock = (item, warehouseId) => Number(itemStockMap(item)[warehouseId] || 0);
  const totalItemStock = item => Object.values(itemStockMap(item)).reduce((s,n)=>s+Number(n||0),0);
  const stockRows = data.products.flatMap(item => data.warehouses.map(wh => {
    const quantity = itemStock(item, wh.id);
    return { id:`${item.id}-${wh.id}`, itemId:item.id, warehouseId:wh.id, item:item.name, sku:item.sku, warehouse:wh.name, quantity, status:stockStatus(quantity,item.minStock), updatedAt:item.updatedAt||today() };
  }));
  const categories = data.inventoryCategories?.length ? data.inventoryCategories.map(c=>c.name) : [...new Set(data.products.map(p=>p.category).filter(Boolean))];
  const visibleProducts = data.products
    .map(p => ({ ...p, stock: totalItemStock(p), status: stockStatus(totalItemStock(p), p.minStock) }))
    .filter(p => !search || [p.name,p.sku,p.barcode].join(" ").toLowerCase().includes(search.toLowerCase()))
    .filter(p => categoryFilter==="All" || p.category===categoryFilter);
  const totalUnits = data.products.reduce((s,p)=>s+totalItemStock(p),0);
  const stockValue = data.products.reduce((s,p)=>s+(totalItemStock(p)*Number(p.price||0)),0);
  const lowCount = data.products.filter(p => totalItemStock(p)>0 && Number(p.minStock)>0 && totalItemStock(p)<=Number(p.minStock)).length;
  const outCount = data.products.filter(p => totalItemStock(p)===0).length;

  const openAdd = () => {
    setEditing(null);
    if(tab==="items") setForm({ name:"", sku:"", barcode:randomBarcode(), qrCode:"", category:categories[0]||"", costPrice:0, price:0, minStock:0, maxStock:100, initialQty:0, warehouseId:data.warehouses[0]?.id||"", color:colors[Math.floor(Math.random()*colors.length)] });
    if(tab==="warehouses") setForm({ name:"", code:`MW-${String(data.warehouses.length+1).padStart(2,"0")}`, manager:"", address:"", color:warehouseColors[data.warehouses.length % warehouseColors.length] });
    if(tab==="transfers") setForm({ itemId:data.products[0]?.id||"", fromWarehouseId:data.warehouses[0]?.id||"", toWarehouseId:data.warehouses[1]?.id||"", quantity:1, note:"" });
    setShowModal(true);
  };
  const openEdit = (row) => {
    setEditing(row.id);
    if(tab==="items") setForm({ ...row, stocks:itemStockMap(row), costPrice:row.costPrice||0, minStock:row.minStock||0, maxStock:row.maxStock||100 });
    else setForm({...row});
    setShowModal(true);
  };
  const handleDelete = (id) => {
    if(tab==="items") setData(d=>{
      const item = d.products.find(p=>p.id===id);
      return { ...d, products:d.products.filter(p=>p.id!==id), inventoryLogs:[log("deleted","item",`Deleted item <strong>${item?.name||"Item"}</strong>${item?.sku?` (${item.sku})`:""}`), ...(d.inventoryLogs||[])] };
    });
    if(tab==="warehouses") setData(d=>({ ...d, warehouses:d.warehouses.filter(w=>w.id!==id), inventoryLogs:[log("deleted","warehouse","Deleted warehouse"), ...(d.inventoryLogs||[])] }));
    if(editing===id) { setShowModal(false); setEditing(null); }
  };
  const handleSave = () => {
    if(tab==="items") {
      const id = editing || Date.now();
      const generatedSku = form.sku || makeSku(form.name);
      const stocks = editing ? (form.stocks || {}) : { [form.warehouseId || data.warehouses[0]?.id]: Number(form.initialQty||0) };
      const stock = Object.values(stocks).reduce((s,n)=>s+Number(n||0),0);
      const payload = { ...form, id, code:form.code || nextCode(data.products,"ITM"), sku:generatedSku, qrCode:form.qrCode || `lumen://item/${generatedSku}`, price:Number(form.price||0), costPrice:Number(form.costPrice||0), minStock:Number(form.minStock||0), maxStock:Number(form.maxStock||0), stocks, stock, status:stockStatus(stock, form.minStock), updatedAt:today() };
      delete payload.initialQty; delete payload.warehouseId;
      setData(d=> editing
        ? { ...d, products:d.products.map(p=>p.id===editing?payload:p), inventoryLogs:[log("updated","item",`Updated item <strong>${payload.name}</strong> (${payload.sku})`), ...(d.inventoryLogs||[])] }
        : { ...d, products:[...d.products,payload], inventoryLogs:[log("created","item",`Added <strong>${payload.name}</strong> (${payload.sku})`), ...(d.inventoryLogs||[])] });
    }
    if(tab==="warehouses") {
      const payload = { ...form, id:editing || Date.now(), status:"Active" };
      setData(d=> editing
        ? { ...d, warehouses:d.warehouses.map(w=>w.id===editing?payload:w), inventoryLogs:[log("updated","warehouse",`Updated warehouse <strong>${payload.name}</strong> (${payload.code})`), ...(d.inventoryLogs||[])] }
        : { ...d, warehouses:[...d.warehouses,payload], inventoryLogs:[log("created","warehouse",`Created warehouse <strong>${payload.name}</strong> (${payload.code})`), ...(d.inventoryLogs||[])] });
    }
    if(tab==="transfers") {
      const item = data.products.find(p=>String(p.id)===String(form.itemId));
      const from = data.warehouses.find(w=>String(w.id)===String(form.fromWarehouseId));
      const to = data.warehouses.find(w=>String(w.id)===String(form.toWarehouseId));
      const qty = Number(form.quantity||0);
      if(!item || !from || !to || from.id===to.id || qty<=0 || itemStock(item, from.id)<qty) return;
      const transfer = { id:nextCode(data.stockTransfers,"TRF"), itemId:item.id, item:item.name, fromWarehouseId:from.id, toWarehouseId:to.id, from:from.name, to:to.name, quantity:qty, qty, status:"completed", date:today(), note:form.note||"" };
      setData(d=>({
        ...d,
        products:d.products.map(p=>{
          if(p.id!==item.id) return p;
          const stocks = { ...itemStockMap(p), [from.id]:itemStock(p,from.id)-qty, [to.id]:itemStock(p,to.id)+qty };
          const stock = Object.values(stocks).reduce((s,n)=>s+Number(n||0),0);
          return { ...p, stocks, stock, status:stockStatus(stock,p.minStock), updatedAt:today() };
        }),
        stockTransfers:[transfer,...d.stockTransfers],
        inventoryLogs:[log("transfer","transfer",`Transferred <strong>${qty}</strong> units`, form.note||null), ...(d.inventoryLogs||[])]
      }));
    }
    setShowModal(false);
  };
  const adjustStock = () => {
    if(!adjustModal) return;
    const qty = Math.max(0, Number(adjustModal.quantity||0));
    setData(d=>({
      ...d,
      products:d.products.map(p=>{
        if(p.id!==adjustModal.itemId) return p;
        const stocks = { ...itemStockMap(p), [adjustModal.warehouseId]:qty };
        const stock = Object.values(stocks).reduce((s,n)=>s+Number(n||0),0);
        return { ...p, stocks, stock, status:stockStatus(stock,p.minStock), updatedAt:today() };
      }),
      inventoryLogs:[log("stock_adjust","stock",`Stock adjusted to <strong>${qty}</strong>`, adjustModal.details||"Edited from stock table"), ...(d.inventoryLogs||[])]
    }));
    setAdjustModal(null);
  };
  const addCategory = () => {
    const name = newCategory.trim();
    if(!name) return;
    setData(d=>({ ...d, inventoryCategories:[...(d.inventoryCategories||[]), { id:Date.now(), name }] }));
    setNewCategory("");
  };
  const deleteCategory = (id) => setData(d=>({ ...d, inventoryCategories:(d.inventoryCategories||[]).filter(c=>c.id!==id) }));

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
        <div><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Inventory</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Items, warehouses, stocks, transfers, and movement logs.</p></div>
        <div style={{ display:"flex",gap:8 }}>
          {tab==="items" && <Btn variant="secondary" onClick={()=>setCategoryModal(true)}>Categories</Btn>}
          {["items","warehouses","transfers"].includes(tab) && <Btn onClick={openAdd}><Icon name="plus" size={16}/>{tab==="items"?"Add products":tab==="warehouses"?"Add warehouse":"New transfer"}</Btn>}
        </div>
      </div>

      {tab==="items" && (
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
          {[["Total SKUs",data.products.length,`across ${categories.length} categories`,"#7c3aed"],
            ["Total Units",totalUnits,"on hand","#2563eb"],
            ["Stock Value",`$${stockValue.toLocaleString()}`,"+5.2%","#16a34a"],
            ["Needs Attention",lowCount+outCount,`${lowCount} low · ${outCount} out`,"#dc2626"]
          ].map(([label,val,sub,color],i)=>(
            <div key={i} style={{ background:"#fff",borderRadius:12,padding:18,border:"1px solid #e5e7eb" }}>
              <div style={{ fontSize:11,fontWeight:700,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,marginBottom:8 }}>{label}</div>
              <div style={{ fontSize:24,fontWeight:800,color:"#111",marginBottom:4 }}>{val}</div>
              <div style={{ fontSize:12,color }}>{sub}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display:"flex",gap:0,borderBottom:"2px solid #e5e7eb",marginBottom:20,overflowX:"auto" }}>
        {[["items","Items",data.products.length],["warehouses","Warehouses",data.warehouses.length],["stocks","Stocks",stockRows.length],["transfers","Stock Transfers",data.stockTransfers.length],["logs","Logs",(data.inventoryLogs||[]).length]].map(([key,label,count]) => (
          <button key={key} onClick={()=>{setTab(key);setSearch("");setCategoryFilter("All");}} style={{ background:"none",border:"none",cursor:"pointer",padding:"10px 18px",fontSize:13,fontWeight:600,color:tab===key?"#16a34a":"#6b7280",borderBottom:tab===key?"2px solid #16a34a":"2px solid transparent",marginBottom:-2,whiteSpace:"nowrap" }}>
            {label} <span style={{ fontSize:11,background:tab===key?"#dcfce7":"#f3f4f6",color:tab===key?"#16a34a":"#6b7280",padding:"1px 7px",borderRadius:10,marginLeft:4 }}>
              {count}
            </span>
          </button>
        ))}
      </div>

      {tab==="items" && (
        <>
          <div style={{ display:"flex",justifyContent:"space-between",gap:10,marginBottom:16,flexWrap:"wrap" }}>
            <SearchInput value={search} onChange={setSearch} placeholder="Search by name, SKU, or barcode..." style={{ width:300 }}/>
            <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
              {["All",...categories].map(cat=><button key={cat} onClick={()=>setCategoryFilter(cat)} style={{ border:"1px solid #e5e7eb",background:categoryFilter===cat?"#047857":"#fff",color:categoryFilter===cat?"#fff":"#374151",borderRadius:20,padding:"7px 12px",fontSize:12,fontWeight:700,cursor:"pointer" }}>{cat}</button>)}
            </div>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14 }}>
            {visibleProducts.map(p => {
              const stock = totalItemStock(p);
              const pct = Math.min(100, Math.round(stock / Math.max(Number(p.maxStock||stock||1), 1) * 100));
              const state = stock===0 ? "Out of Stock" : stock<=Number(p.minStock||0) ? "Low Stock" : "In Stock";
              return (
                <div key={p.id} onClick={()=>openEdit(p)} style={{ background:"#fff",border:"1px solid #e5e7eb",borderRadius:10,overflow:"hidden",cursor:"pointer" }}>
                  <div style={{ height:92,background:p.color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:24,fontWeight:900,position:"relative" }}>
                    <span style={{ position:"absolute",top:10,left:10,fontSize:11,background:"rgba(255,255,255,.22)",padding:"3px 8px",borderRadius:20 }}>{p.category}</span>
                    <button type="button" onClick={e=>{e.stopPropagation();handleDelete(p.id);}} aria-label="Delete item" style={{ position:"absolute",top:8,right:8,width:30,height:30,borderRadius:8,border:"1px solid rgba(255,255,255,.35)",background:"rgba(0,0,0,.18)",color:"#fff",display:"grid",placeItems:"center",cursor:"pointer" }}><Icon name="trash" size={14}/></button>
                    {String(p.name||"?").split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()}
                  </div>
                  <div style={{ padding:14 }}>
                    <div style={{ display:"flex",justifyContent:"space-between",gap:10,marginBottom:4 }}><strong style={{ color:"#111827" }}>{p.name}</strong><Badge label={state}/></div>
                    <div style={{ fontFamily:"ui-monospace, monospace",fontSize:12,color:"#6b7280",marginBottom:12 }}>{p.code} · {p.sku}</div>
                    <div style={{ display:"flex",justifyContent:"space-between",fontSize:12,color:"#6b7280",marginBottom:6 }}><span>Stock</span><strong style={{ color:"#111827" }}>{stock.toLocaleString()}{p.minStock>0?` · min ${p.minStock}`:""}</strong></div>
                    <div style={{ height:8,background:"#f3f4f6",borderRadius:999,overflow:"hidden",marginBottom:12 }}><div style={{ width:`${pct}%`,height:"100%",background:state==="Out of Stock"?"#dc2626":state==="Low Stock"?"#d97706":"#16a34a" }}/></div>
                    <div style={{ border:"1px solid #e5e7eb",borderRadius:8,padding:"9px 10px",marginBottom:12,background:"#fff" }}>
                      <div style={{ fontSize:10,fontWeight:800,color:"#9ca3af",letterSpacing:.6,textTransform:"uppercase",marginBottom:4 }}>Barcode</div>
                      <div style={{ fontSize:10,fontFamily:"ui-monospace, monospace",color:"#6b7280",marginBottom:3 }}>{p.barcode || "—"}</div>
                      <BarcodePreview value={p.barcode} height={45}/>
                    </div>
                    <div style={{ display:"flex",justifyContent:"space-between",fontSize:13 }}><span style={{ color:"#6b7280" }}>Sale price</span><strong>${Number(p.price||0).toLocaleString()}</strong></div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
      {tab==="warehouses" && <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}><Table cols={[{key:"code",label:"Code"},{key:"name",label:"Warehouse"},{key:"address",label:"Address / Notes"},{key:"manager",label:"Manager"},{key:"status",label:"Status",badge:true}]} rows={data.warehouses} onEdit={openEdit} onDelete={handleDelete}/></div>}
      {tab==="stocks" && <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}><Table cols={[{key:"item",label:"Item"},{key:"sku",label:"SKU"},{key:"warehouse",label:"Warehouse"},{key:"quantity",label:"On Hand"},{key:"status",label:"Status",badge:true},{key:"updatedAt",label:"Updated"}]} rows={stockRows} onEdit={(row)=>setAdjustModal(row)}/></div>}
      {tab==="transfers" && <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}><Table cols={[{key:"id",label:"Transfer #"},{key:"item",label:"Item"},{key:"from",label:"From"},{key:"to",label:"To"},{key:"quantity",label:"Qty"},{key:"date",label:"Date"},{key:"status",label:"Status",badge:true},{key:"note",label:"Note"}]} rows={data.stockTransfers}/></div>}
      {tab==="logs" && <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}><Table cols={[{key:"timestamp",label:"Time"},{key:"actor",label:"Actor"},{key:"action",label:"Action"},{key:"entityType",label:"Entity"},{key:"summary",label:"Summary"},{key:"details",label:"Details"}]} rows={(data.inventoryLogs||[]).map(l=>({...l,summary:String(l.summary).replace(/<[^>]+>/g,"")}))}/></div>}

      {showModal && (
        <Modal title={tab==="items" ? editing?"Edit item":"Add item" : tab==="warehouses" ? "Add warehouse" : "New stock transfer"} onClose={()=>setShowModal(false)}>
          {tab==="items" && <>
            <div style={{ fontSize:12,fontWeight:800,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,marginBottom:12 }}>Product details</div>
            <Field label="Item name"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value,sku:f.sku||makeSku(e.target.value)}))} placeholder="e.g. Planter"/></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
              <Field label="SKU"><Input value={form.sku||""} onChange={e=>setForm(f=>({...f,sku:e.target.value.toUpperCase(),qrCode:`lumen://item/${e.target.value.toUpperCase()}`}))} placeholder="ACC-8801" style={{ fontFamily:"ui-monospace, monospace" }}/></Field>
              <Field label="Category"><Select value={form.category||""} onChange={e=>setForm(f=>({...f,category:e.target.value}))}><option value="">Category...</option>{categories.map(c=><option key={c}>{c}</option>)}</Select></Field>
              <Field label="Cost price"><Input type="number" min="0" step="0.01" value={form.costPrice||""} onChange={e=>setForm(f=>({...f,costPrice:e.target.value}))}/></Field>
              <Field label="Sale price"><Input type="number" min="0" step="0.01" value={form.price||""} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/></Field>
              <Field label="Min stock"><Input type="number" min="0" value={form.minStock||""} onChange={e=>setForm(f=>({...f,minStock:e.target.value}))}/></Field>
              <Field label="Max stock"><Input type="number" min="0" value={form.maxStock||""} onChange={e=>setForm(f=>({...f,maxStock:e.target.value}))}/></Field>
            </div>
            <div style={{ fontSize:12,fontWeight:800,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,margin:"6px 0 12px" }}>Identifiers</div>
            <Field label="Barcode">
              <Input value={form.barcode||""} onChange={e=>setForm(f=>({...f,barcode:e.target.value}))} style={{ fontFamily:"ui-monospace, monospace" }}/>
              <div style={{ marginTop:10,border:"1px solid #e5e7eb",borderRadius:8,padding:12,display:"flex",gap:14,alignItems:"center",background:"#fff" }}>
                <div style={{ width:210,flexShrink:0 }}><BarcodePreview value={form.barcode} width={210} height={58}/></div>
                <div>
                  <div style={{ fontSize:10,fontWeight:800,color:"#9ca3af",letterSpacing:.6,textTransform:"uppercase",marginBottom:8 }}>Preview</div>
                  <div style={{ fontSize:12,fontFamily:"ui-monospace, monospace",color:"#374151" }}>{form.barcode || "—"}</div>
                </div>
              </div>
            </Field>
            <Field label="QR code"><Input value={form.qrCode||`lumen://item/${form.sku||""}`} onChange={e=>setForm(f=>({...f,qrCode:e.target.value}))} style={{ fontFamily:"ui-monospace, monospace" }}/></Field>
            <Field label="Brand color"><div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>{colors.map(color=><button key={color} type="button" onClick={()=>setForm(f=>({...f,color}))} style={{ width:28,height:28,borderRadius:8,background:color,border:form.color===color?"2px solid #111827":"2px solid transparent",cursor:"pointer" }}/>)}</div></Field>
            {!editing && <><div style={{ fontSize:12,fontWeight:800,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,margin:"6px 0 12px" }}>Initial stock</div><div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}><Field label="Quantity"><Input type="number" min="0" value={form.initialQty||""} onChange={e=>setForm(f=>({...f,initialQty:e.target.value}))}/></Field><Field label="Warehouse"><Select value={form.warehouseId||""} onChange={e=>setForm(f=>({...f,warehouseId:e.target.value}))}>{data.warehouses.map(w=><option key={w.id} value={w.id}>{w.name}</option>)}</Select></Field></div></>}
            {editing && <><div style={{ fontSize:12,fontWeight:800,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,margin:"6px 0 8px" }}>Stock on hand</div><div style={{ fontSize:12,color:"#6b7280",marginBottom:8 }}>Set the quantity per warehouse. Changes are recorded as stock adjustments.</div>{data.warehouses.map(w=><div key={w.id} style={{ display:"grid",gridTemplateColumns:"1fr 130px",gap:12,alignItems:"center" }}><Field label={w.name}><div/></Field><Field label="Qty"><Input type="number" min="0" value={(form.stocks||{})[w.id]||0} onChange={e=>setForm(f=>({...f,stocks:{...(f.stocks||{}),[w.id]:Math.max(0,Number(e.target.value))}}))}/></Field></div>)}</>}
          </>}
          {tab==="warehouses" && <>
            <Field label="Warehouse name"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Midwest Fulfillment"/></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
              <Field label="Code"><Input value={form.code||""} onChange={e=>setForm(f=>({...f,code:e.target.value.toUpperCase()}))} placeholder="MW-01" style={{ fontFamily:"ui-monospace, monospace" }}/></Field>
              <Field label="Manager"><Input value={form.manager||""} onChange={e=>setForm(f=>({...f,manager:e.target.value}))} placeholder="Operations lead"/></Field>
            </div>
            <Field label="Address / notes"><textarea value={form.address||""} onChange={e=>setForm(f=>({...f,address:e.target.value}))} placeholder="City, square footage, hours, etc." style={{ width:"100%",minHeight:82,padding:"10px 12px",border:"1.5px solid #e5e7eb",borderRadius:8,fontSize:14,outline:"none",resize:"vertical",boxSizing:"border-box" }}/></Field>
            <Field label="Brand color"><div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>{warehouseColors.map(color=><button key={color} type="button" onClick={()=>setForm(f=>({...f,color}))} style={{ width:28,height:28,borderRadius:8,background:color,border:form.color===color?"2px solid #111827":"2px solid transparent",cursor:"pointer" }}/>)}</div></Field>
          </>}
          {tab==="transfers" && <>
            <Field label="Item"><Select value={form.itemId||""} onChange={e=>setForm(f=>({...f,itemId:e.target.value}))}>{data.products.map(p=><option key={p.id} value={p.id}>{p.name} · {p.sku}</option>)}</Select></Field>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
              <Field label="From"><Select value={form.fromWarehouseId||""} onChange={e=>setForm(f=>({...f,fromWarehouseId:e.target.value}))}>{data.warehouses.map(w=><option key={w.id} value={w.id}>{w.name}</option>)}</Select></Field>
              <Field label="To"><Select value={form.toWarehouseId||""} onChange={e=>setForm(f=>({...f,toWarehouseId:e.target.value}))}>{data.warehouses.map(w=><option key={w.id} value={w.id}>{w.name}</option>)}</Select></Field>
            </div>
            <Field label="Quantity"><Input type="number" min="1" value={form.quantity||""} onChange={e=>setForm(f=>({...f,quantity:e.target.value}))}/></Field>
            <Field label="Note"><textarea value={form.note||""} onChange={e=>setForm(f=>({...f,note:e.target.value}))} placeholder="Reason, courier, expected arrival..." style={{ width:"100%",minHeight:82,padding:"10px 12px",border:"1.5px solid #e5e7eb",borderRadius:8,fontSize:14,outline:"none",resize:"vertical",boxSizing:"border-box" }}/></Field>
          </>}
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
            {tab==="items" && editing && <Btn variant="danger" onClick={()=>handleDelete(editing)} style={{ marginRight:"auto" }}><Icon name="trash" size={15}/>Delete item</Btn>}
            <Btn variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Btn>
            <Btn onClick={handleSave}><Icon name="check" size={15}/>{tab==="items"?editing?"Save changes":"Save item":tab==="warehouses"?"Save warehouse":"Create transfer"}</Btn>
          </div>
        </Modal>
      )}
      {categoryModal && <Modal title="Categories" onClose={()=>setCategoryModal(false)}>
        <div style={{ fontSize:13,color:"#6b7280",marginBottom:16 }}>Workspace-wide list of product categories.</div>
        <Field label="Add category"><div style={{ display:"flex",gap:8 }}><Input value={newCategory} onChange={e=>setNewCategory(e.target.value)} onKeyDown={e=>{if(e.key==="Enter") addCategory();}} placeholder="e.g. Beverages, Electronics, Stationery"/><Btn onClick={addCategory}><Icon name="plus" size={14}/>Add</Btn></div></Field>
        <div style={{ border:"1px solid #e5e7eb",borderRadius:10,overflow:"hidden" }}>
          {(data.inventoryCategories||[]).map(cat=><div key={cat.id} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",borderBottom:"1px solid #f3f4f6" }}><span style={{ fontWeight:700 }}>{cat.name}</span><button onClick={()=>deleteCategory(cat.id)} style={{ background:"none",border:"none",cursor:"pointer",color:"#6b7280" }}><Icon name="trash" size={14}/></button></div>)}
        </div>
      </Modal>}
      {adjustModal && <Modal title="Adjust stock" onClose={()=>setAdjustModal(null)}>
        <Field label="Item"><Input value={`${adjustModal.item} · ${adjustModal.sku}`} disabled/></Field>
        <Field label="Warehouse"><Input value={adjustModal.warehouse} disabled/></Field>
        <Field label="Quantity"><Input type="number" min="0" value={adjustModal.quantity} onChange={e=>setAdjustModal(m=>({...m,quantity:e.target.value}))}/></Field>
        <Field label="Details"><textarea value={adjustModal.details||""} onChange={e=>setAdjustModal(m=>({...m,details:e.target.value}))} placeholder="Reason for stock adjustment" style={{ width:"100%",minHeight:82,padding:"10px 12px",border:"1.5px solid #e5e7eb",borderRadius:8,fontSize:14,outline:"none",resize:"vertical",boxSizing:"border-box" }}/></Field>
        <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}><Btn variant="secondary" onClick={()=>setAdjustModal(null)}>Cancel</Btn><Btn onClick={adjustStock}><Icon name="check" size={15}/>Adjust stock</Btn></div>
      </Modal>}
    </div>
  );
};

// CRM
const CRMPage = ({ data, setData }) => {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const stages = ["Lead","Qualified","Proposal","Negotiation","Won","Lost"];
  const stageColors = { Lead:"#6b7280", Qualified:"#7c3aed", Proposal:"#d97706", Negotiation:"#2563eb", Won:"#16a34a", Lost:"#dc2626" };

  const openAdd = () => { setForm({}); setEditing(null); setShowModal(true); };
  const openEdit = (row) => { setForm({...row}); setEditing(row.id); setShowModal(true); };
  const handleDelete = (id) => setData(d=>({...d,deals:d.deals.filter(dl=>dl.id!==id)}));
  const handleSave = () => {
    if(editing) setData(d=>({...d,deals:d.deals.map(dl=>dl.id===editing?{...form,value:Number(form.value),probability:Number(form.probability)}:dl)}));
    else setData(d=>({...d,deals:[...d.deals,{...form,id:Date.now(),value:Number(form.value)||0,probability:Number(form.probability)||0}]}));
    setShowModal(false);
  };

  const pipelineValue = data.deals.reduce((s,d)=>s+d.value,0);

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
        <div><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>CRM</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Manage deals and sales pipeline.</p></div>
        <Btn onClick={openAdd}><Icon name="plus" size={16}/>New Deal</Btn>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20 }}>
        {[["Pipeline Value",`$${pipelineValue.toLocaleString()}`,"#16a34a"],["Active Deals",data.deals.length,"#2563eb"],["Avg Probability",`${Math.round(data.deals.reduce((s,d)=>s+d.probability,0)/Math.max(data.deals.length,1))}%`,"#7c3aed"]].map(([l,v,c],i)=>(
          <div key={i} style={{ background:"#fff",borderRadius:12,padding:18,border:"1px solid #e5e7eb" }}>
            <div style={{ fontSize:11,fontWeight:700,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5,marginBottom:8 }}>{l}</div>
            <div style={{ fontSize:24,fontWeight:800,color:c }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
        <Table cols={[{key:"title",label:"Deal Title"},{key:"contact",label:"Contact"},{key:"company",label:"Company"},{key:"value",label:"Value",currency:true},{key:"stage",label:"Stage",badge:true},{key:"probability",label:"Prob. %"}]}
          rows={data.deals} onEdit={openEdit} onDelete={handleDelete}/>
      </div>
      {showModal && (
        <Modal title={`${editing?"Edit":"Add"} Deal`} onClose={()=>setShowModal(false)}>
          <Field label="Deal Title"><Input value={form.title||""} onChange={e=>setForm(f=>({...f,title:e.target.value}))}/></Field>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
            <Field label="Contact Name"><Input value={form.contact||""} onChange={e=>setForm(f=>({...f,contact:e.target.value}))}/></Field>
            <Field label="Company"><Input value={form.company||""} onChange={e=>setForm(f=>({...f,company:e.target.value}))}/></Field>
            <Field label="Deal Value ($)"><Input type="number" value={form.value||""} onChange={e=>setForm(f=>({...f,value:e.target.value}))}/></Field>
            <Field label="Probability (%)"><Input type="number" min="0" max="100" value={form.probability||""} onChange={e=>setForm(f=>({...f,probability:e.target.value}))}/></Field>
          </div>
          <Field label="Stage"><Select value={form.stage||"Lead"} onChange={e=>setForm(f=>({...f,stage:e.target.value}))}>{stages.map(s=><option key={s}>{s}</option>)}</Select></Field>
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
            <Btn variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Btn>
            <Btn onClick={handleSave}><Icon name="check" size={15}/>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// POS
const POSPage = ({ data, setData }) => {
  const [cart, setCart] = useState([]);
  const [shiftOpen, setShiftOpen] = useState(true);
  const cartTotal = cart.reduce((s,p)=>s+p.price,0);
  const addItem = (product) => setCart(items => [...items, product]);
  const payOrder = () => {
    if(!cart.length) return;
    setData(d=>({...d,posOrders:[...d.posOrders,{id:`POS-${Date.now()}`,customer:"Walk-in",date:new Date().toISOString().slice(0,10),items:cart.length,total:cartTotal,status:"Paid"}]}));
    setCart([]);
  };
  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
        <div><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>POS</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Open shifts, build cart orders, take payment, and view receipts.</p></div>
        <Btn variant={shiftOpen?"danger":"primary"} onClick={()=>setShiftOpen(v=>!v)}>{shiftOpen?"Close Shift":"Open Shift"}</Btn>
      </div>
      <StatGrid stats={[["Shift",shiftOpen?"Open":"Closed",shiftOpen?"Ready for orders":"Open a shift to sell",shiftOpen?"#16a34a":"#dc2626"],["Cart",cart.length,`$${cartTotal.toLocaleString()} total`,"#2563eb"],["Today's Orders",data.posOrders.length,"Paid and pending receipts","#7c3aed"]]}/>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 340px",gap:16 }}>
        <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",padding:18 }}>
          <h3 style={{ margin:"0 0 14px",fontSize:15,fontWeight:700 }}>Sellable Items</h3>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:10 }}>
            {data.products.map(p=>(
              <button key={p.id} onClick={()=>addItem(p)} disabled={!shiftOpen||p.stock===0} style={{ textAlign:"left",background:"#f9fafb",border:"1px solid #e5e7eb",borderRadius:10,padding:12,cursor:p.stock===0?"not-allowed":"pointer",opacity:p.stock===0?0.55:1 }}>
                <div style={{ fontWeight:700,color:"#111",marginBottom:4 }}>{p.name}</div>
                <div style={{ fontSize:12,color:"#6b7280" }}>{p.sku} · {p.stock} in stock</div>
                <div style={{ marginTop:10,color:"#16a34a",fontWeight:800 }}>${p.price.toLocaleString()}</div>
              </button>
            ))}
          </div>
        </div>
        <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",padding:18 }}>
          <h3 style={{ margin:"0 0 14px",fontSize:15,fontWeight:700 }}>Current Cart</h3>
          {cart.length===0 ? <EmptyPanel title="Cart is empty" subtitle="Click an item to add it."/> : (
            <>
              {cart.map((p,i)=><div key={`${p.id}-${i}`} style={{ display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid #f3f4f6",fontSize:13 }}><span>{p.name}</span><b>${p.price}</b></div>)}
              <div style={{ display:"flex",justifyContent:"space-between",fontSize:18,fontWeight:800,padding:"16px 0" }}><span>Total</span><span>${cartTotal.toLocaleString()}</span></div>
              <Btn onClick={payOrder} style={{ width:"100%",justifyContent:"center" }}><Icon name="check" size={15}/>Pay Order</Btn>
            </>
          )}
        </div>
      </div>
      <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden",marginTop:16 }}>
        <Table cols={[{key:"id",label:"Order #"},{key:"customer",label:"Customer"},{key:"date",label:"Date"},{key:"items",label:"Items"},{key:"total",label:"Total",currency:true},{key:"status",label:"Status",badge:true}]} rows={data.posOrders}/>
      </div>
    </div>
  );
};

// HR & PAYROLL
const HRPage = ({ data, setData }) => {
  const [tab, setTab] = useState("employees");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);

  const openAdd = () => { setForm({}); setEditing(null); setShowModal(true); };
  const openEdit = (row) => { setForm({...row}); setEditing(row.id); setShowModal(true); };
  const handleDelete = (id) => setData(d=>({...d,employees:d.employees.filter(e=>e.id!==id)}));
  const handleSave = () => {
    if(editing) setData(d=>({...d,employees:d.employees.map(e=>e.id===editing?{...form,salary:Number(form.salary)}:e)}));
    else setData(d=>({...d,employees:[...d.employees,{...form,id:Date.now(),salary:Number(form.salary)||0}]}));
    setShowModal(false);
  };

  const tabs = ["employees","salary-structures","payrolls","attendance","leaves","advances"];
  const tabLabels = { employees:"Employees","salary-structures":"Salary Structures",payrolls:"Payrolls",attendance:"Attendance",leaves:"Leaves",advances:"Advances" };

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
        <div><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>HR & Payroll</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Roster, roles, departments, and salary assignments.</p></div>
        <Btn onClick={openAdd}><Icon name="plus" size={16}/>Add Employee</Btn>
      </div>
      <div style={{ display:"flex",gap:0,borderBottom:"2px solid #e5e7eb",marginBottom:20,flexWrap:"wrap" }}>
        {tabs.map(t => (
          <button key={t} onClick={()=>setTab(t)} style={{ background:"none",border:"none",cursor:"pointer",padding:"10px 16px",fontSize:13,fontWeight:600,color:tab===t?"#16a34a":"#6b7280",borderBottom:tab===t?"2px solid #16a34a":"2px solid transparent",marginBottom:-2 }}>
            {tabLabels[t]} <span style={{ fontSize:11,background:tab===t?"#dcfce7":"#f3f4f6",color:tab===t?"#16a34a":"#6b7280",padding:"1px 7px",borderRadius:10,marginLeft:4 }}>
              {t==="employees"?data.employees.length:0}
            </span>
          </button>
        ))}
      </div>
      <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
        {tab==="employees" && <Table cols={[{key:"name",label:"Name"},{key:"email",label:"Email"},{key:"role",label:"Role"},{key:"dept",label:"Department"},{key:"salary",label:"Salary",currency:true},{key:"status",label:"Status",badge:true},{key:"joined",label:"Joined"}]} rows={data.employees} onEdit={openEdit} onDelete={handleDelete}/>}
        {tab==="payrolls" && <Table cols={[{key:"id",label:"Payroll #"},{key:"period",label:"Period"},{key:"employees",label:"Employees"},{key:"gross",label:"Gross",currency:true},{key:"status",label:"Status",badge:true}]} rows={data.payrolls}/>}
        {tab==="leaves" && <Table cols={[{key:"id",label:"Leave #"},{key:"employee",label:"Employee"},{key:"from",label:"From"},{key:"to",label:"To"},{key:"status",label:"Status",badge:true}]} rows={data.leaves}/>}
        {tab==="advances" && <Table cols={[{key:"id",label:"Advance #"},{key:"employee",label:"Employee"},{key:"date",label:"Date"},{key:"amount",label:"Amount",currency:true},{key:"status",label:"Status",badge:true}]} rows={data.advances}/>}
        {["salary-structures","attendance"].includes(tab) && <EmptyPanel title={`No ${tabLabels[tab]} yet`} subtitle="Records will appear here after setup."/>}
      </div>
      {showModal && (
        <Modal title={`${editing?"Edit":"Add"} Employee`} onClose={()=>setShowModal(false)}>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
            <Field label="Full Name"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field>
            <Field label="Email"><Input value={form.email||""} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></Field>
            <Field label="Role"><Input value={form.role||""} onChange={e=>setForm(f=>({...f,role:e.target.value}))}/></Field>
            <Field label="Department"><Input value={form.dept||""} onChange={e=>setForm(f=>({...f,dept:e.target.value}))}/></Field>
            <Field label="Annual Salary ($)"><Input type="number" value={form.salary||""} onChange={e=>setForm(f=>({...f,salary:e.target.value}))}/></Field>
            <Field label="Joined Date"><Input type="date" value={form.joined||""} onChange={e=>setForm(f=>({...f,joined:e.target.value}))}/></Field>
          </div>
          <Field label="Status"><Select value={form.status||"Active"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}><option>Active</option><option>On leave</option><option>Terminated</option></Select></Field>
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
            <Btn variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Btn>
            <Btn onClick={handleSave}><Icon name="check" size={15}/>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ACCOUNTS
const AccountsPage = ({ data, setData }) => {
  const [tab, setTab] = useState("accounts");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const totalBalance = data.accounts.reduce((s,a)=>s+a.balance,0);

  const openAdd = () => { setForm({}); setEditing(null); setShowModal(true); };
  const openEdit = (row) => { setForm({...row}); setEditing(row.id); setShowModal(true); };
  const handleDelete = (id) => setData(d=>({...d,accounts:d.accounts.filter(a=>a.id!==id)}));
  const handleSave = () => {
    if(editing) setData(d=>({...d,accounts:d.accounts.map(a=>a.id===editing?{...form,balance:Number(form.balance)}:a)}));
    else setData(d=>({...d,accounts:[...d.accounts,{...form,id:Date.now(),balance:Number(form.balance)||0}]}));
    setShowModal(false);
  };

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
        <div><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Accounts</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Bank accounts, cash, and transactions.</p></div>
        <Btn onClick={openAdd}><Icon name="plus" size={16}/>Add Account</Btn>
      </div>
      <div style={{ background:"#fff",borderRadius:12,padding:20,border:"1px solid #e5e7eb",marginBottom:20 }}>
        <div style={{ fontSize:12,fontWeight:600,color:"#6b7280",marginBottom:6,textTransform:"uppercase",letterSpacing:.5 }}>Total Balance</div>
        <div style={{ fontSize:36,fontWeight:800,color:"#16a34a" }}>${totalBalance.toLocaleString()}</div>
        <div style={{ fontSize:12,color:"#6b7280",marginTop:4 }}>across {data.accounts.length} accounts</div>
      </div>
      <div style={{ display:"flex",gap:0,borderBottom:"2px solid #e5e7eb",marginBottom:20 }}>
        {["accounts","transactions"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{ background:"none",border:"none",cursor:"pointer",padding:"10px 18px",fontSize:13,fontWeight:600,color:tab===t?"#16a34a":"#6b7280",borderBottom:tab===t?"2px solid #16a34a":"2px solid transparent",marginBottom:-2,textTransform:"capitalize" }}>
            {t}
          </button>
        ))}
      </div>
      <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
        {tab==="accounts" && <Table cols={[{key:"name",label:"Account Name"},{key:"type",label:"Type"},{key:"currency",label:"Currency"},{key:"balance",label:"Balance",currency:true}]} rows={data.accounts} onEdit={openEdit} onDelete={handleDelete}/>}
        {tab==="transactions" && <Table cols={[{key:"id",label:"Transaction #"},{key:"account",label:"Account"},{key:"date",label:"Date"},{key:"description",label:"Description"},{key:"type",label:"Type"},{key:"amount",label:"Amount",currency:true}]} rows={data.transactions}/>}
      </div>
      {showModal && (
        <Modal title={`${editing?"Edit":"Add"} Account`} onClose={()=>setShowModal(false)}>
          <Field label="Account Name"><Input value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></Field>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px" }}>
            <Field label="Type"><Select value={form.type||"Bank"} onChange={e=>setForm(f=>({...f,type:e.target.value}))}><option>Bank</option><option>Cash</option><option>Credit</option></Select></Field>
            <Field label="Currency"><Select value={form.currency||"USD"} onChange={e=>setForm(f=>({...f,currency:e.target.value}))}><option>USD</option><option>PKR</option><option>EUR</option><option>GBP</option></Select></Field>
          </div>
          <Field label="Opening Balance ($)"><Input type="number" value={form.balance||""} onChange={e=>setForm(f=>({...f,balance:e.target.value}))}/></Field>
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
            <Btn variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Btn>
            <Btn onClick={handleSave}><Icon name="check" size={15}/>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// LEDGERS
const LedgersPage = ({ data }) => {
  const [tab, setTab] = useState("general");
  return (
    <div>
      <div style={{ marginBottom:20 }}><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Ledgers</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>General ledger, customer, vendor, and employee ledgers.</p></div>
      <div style={{ display:"flex",gap:0,borderBottom:"2px solid #e5e7eb",marginBottom:20 }}>
        {[["general","General Ledger"],["customers","Customers"],["vendors","Vendors"],["employees","Employees"]].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)} style={{ background:"none",border:"none",cursor:"pointer",padding:"10px 18px",fontSize:13,fontWeight:600,color:tab===t?"#16a34a":"#6b7280",borderBottom:tab===t?"2px solid #16a34a":"2px solid transparent",marginBottom:-2 }}>{l}</button>
        ))}
      </div>
      <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
        {tab==="customers" && <Table cols={[{key:"name",label:"Customer"},{key:"email",label:"Email"},{key:"balance",label:"Balance",currency:true},{key:"status",label:"Status",badge:true}]} rows={data.customers}/>}
        {tab==="vendors" && <Table cols={[{key:"name",label:"Vendor"},{key:"email",label:"Email"},{key:"terms",label:"Terms"},{key:"city",label:"City"}]} rows={data.vendors}/>}
        {tab==="employees" && <Table cols={[{key:"name",label:"Employee"},{key:"email",label:"Email"},{key:"dept",label:"Dept"},{key:"salary",label:"Salary",currency:true}]} rows={data.employees}/>}
        {tab==="general" && <div style={{ padding:60,textAlign:"center",color:"#9ca3af" }}><div style={{ fontSize:32,marginBottom:8 }}>○</div><div style={{ fontWeight:500 }}>No ledger entries yet</div><div style={{ fontSize:12,marginTop:4 }}>Add income/expense entries to see them here.</div></div>}
      </div>
    </div>
  );
};

// REPORTS
const ReportsPage = ({ data }) => {
  const [tab, setTab] = useState("finance");
  const revenue = data.salesOrders.reduce((s,o)=>s+o.total,0);
  const expenses = data.purchaseOrders.reduce((s,o)=>s+o.total,0);
  const cashBalance = data.accounts.reduce((s,a)=>s+a.balance,0);
  const payroll = data.employees.reduce((s,e)=>s+e.salary/12,0);
  const months = ["Jan","Feb","Mar","Apr","May","Jun"];
  const revenueData = [4200,6800,5100,8400,7200,revenue];
  const maxVal = Math.max(...revenueData);

  return (
    <div>
      <div style={{ marginBottom:20 }}><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Reports</h1></div>
      <div style={{ display:"flex" }}>
        <div style={{ width:200,marginRight:20,flexShrink:0 }}>
          {[["finance","Finance"],["procurement","Procurement & Payables"],["inventory","Inventory"],["hr","HR & Payroll"]].map(([t,l])=>(
            <button key={t} onClick={()=>setTab(t)} style={{ display:"block",width:"100%",textAlign:"left",background:tab===t?"#f0fdf4":"none",border:"none",cursor:"pointer",padding:"10px 14px",fontSize:13,fontWeight:tab===t?700:500,color:tab===t?"#16a34a":"#374151",borderRadius:8,marginBottom:2 }}>{l}</button>
          ))}
        </div>
        <div style={{ flex:1 }}>
          {tab==="finance" && (
            <div>
              <div style={{ background:"#fff",borderRadius:12,padding:20,border:"1px solid #e5e7eb",marginBottom:16 }}>
                <div style={{ fontSize:12,fontWeight:600,color:"#6b7280",marginBottom:6 }}>CASH ON HAND</div>
                <div style={{ fontSize:32,fontWeight:800,color:"#111" }}>${cashBalance.toLocaleString()}</div>
              </div>
              <div style={{ background:"#fff",borderRadius:12,padding:20,border:"1px solid #e5e7eb",marginBottom:16 }}>
                <h3 style={{ margin:"0 0 16px",fontSize:15,fontWeight:700 }}>Revenue by Month</h3>
                <div style={{ display:"flex",alignItems:"flex-end",gap:12,height:160 }}>
                  {revenueData.map((v,i) => (
                    <div key={i} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6 }}>
                      <div style={{ fontSize:10,color:"#6b7280",fontWeight:600 }}>${(v/1000).toFixed(0)}k</div>
                      <div style={{ width:"100%",background:`${i===5?"#16a34a":"#dcfce7"}`,borderRadius:4,height:`${(v/maxVal)*120}px`,transition:"height .3s" }}/>
                      <div style={{ fontSize:11,color:"#6b7280" }}>{months[i]}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background:"#fff",borderRadius:12,padding:20,border:"1px solid #e5e7eb" }}>
                <h3 style={{ margin:"0 0 16px",fontSize:15,fontWeight:700 }}>Account Balances</h3>
                <table style={{ width:"100%",fontSize:14 }}>
                  <thead><tr style={{ background:"#f9fafb" }}>{["Account","Type","Balance"].map(h=><th key={h} style={{ padding:"8px 12px",textAlign:"left",fontSize:11,fontWeight:700,color:"#6b7280",textTransform:"uppercase",letterSpacing:.5 }}>{h}</th>)}</tr></thead>
                  <tbody>{data.accounts.map(a=><tr key={a.id} style={{ borderBottom:"1px solid #f3f4f6" }}><td style={{ padding:"10px 12px" }}>{a.name}</td><td style={{ padding:"10px 12px",color:"#6b7280" }}>{a.type}</td><td style={{ padding:"10px 12px",fontWeight:700,color:"#16a34a" }}>${a.balance.toLocaleString()}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
          )}
          {tab==="hr" && (
            <div style={{ background:"#fff",borderRadius:12,padding:20,border:"1px solid #e5e7eb" }}>
              <h3 style={{ margin:"0 0 16px",fontSize:15,fontWeight:700 }}>Payroll Summary</h3>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20 }}>
                {[["Total Employees",data.employees.length,"#2563eb"],["Monthly Payroll",`$${Math.round(payroll).toLocaleString()}`,"#16a34a"],["Avg Salary",`$${Math.round(data.employees.reduce((s,e)=>s+e.salary,0)/Math.max(data.employees.length,1)).toLocaleString()}`,"#7c3aed"]].map(([l,v,c],i)=>(
                  <div key={i} style={{ padding:16,background:"#f9fafb",borderRadius:10 }}>
                    <div style={{ fontSize:11,fontWeight:700,color:"#6b7280",marginBottom:6,textTransform:"uppercase" }}>{l}</div>
                    <div style={{ fontSize:22,fontWeight:800,color:c }}>{v}</div>
                  </div>
                ))}
              </div>
              <Table cols={[{key:"name",label:"Employee"},{key:"dept",label:"Dept"},{key:"salary",label:"Annual",currency:true},{key:"status",label:"Status",badge:true}]} rows={data.employees}/>
            </div>
          )}
          {!["finance","hr"].includes(tab) && (
            <div style={{ background:"#fff",borderRadius:12,padding:60,border:"1px solid #e5e7eb",textAlign:"center",color:"#9ca3af" }}>
              <div style={{ fontSize:32,marginBottom:8 }}>○</div>
              <div style={{ fontWeight:500,textTransform:"capitalize" }}>No data available</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// SETTINGS
const SettingsPage = ({ data }) => {
  const [tab, setTab] = useState("workspace");
  const [workspaceName, setWorkspaceName] = useState("NGO");
  return (
    <div>
      <div style={{ marginBottom:20 }}><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Settings</h1></div>
      <div style={{ display:"flex" }}>
        <div style={{ width:200,marginRight:20,flexShrink:0 }}>
          {[["workspace","Workspace"],["teams","Teams"],["roles","Roles"],["spaces","Spaces"],["security","Security"],["custom-fields","Custom Fields"]].map(([t,l])=>(
            <button key={t} onClick={()=>setTab(t)} style={{ display:"block",width:"100%",textAlign:"left",background:tab===t?"#f0fdf4":"none",border:"none",cursor:"pointer",padding:"10px 14px",fontSize:13,fontWeight:tab===t?700:500,color:tab===t?"#16a34a":"#374151",borderRadius:8,marginBottom:2 }}>{l}</button>
          ))}
        </div>
        <div style={{ flex:1 }}>
          {tab==="workspace" && (
            <div style={{ background:"#fff",borderRadius:12,padding:24,border:"1px solid #e5e7eb" }}>
              <h3 style={{ margin:"0 0 20px",fontSize:16,fontWeight:700 }}>Workspace Settings</h3>
              <Field label="Workspace Name"><Input value={workspaceName} onChange={e=>setWorkspaceName(e.target.value)}/></Field>
              <Field label="Default Currency"><Select><option>USD</option><option>PKR</option><option>EUR</option></Select></Field>
              <Field label="Timezone"><Select><option>Asia/Karachi (PKT +5:00)</option><option>UTC</option><option>America/New_York</option></Select></Field>
              <Field label="Fiscal Year Start"><Select><option>January</option><option>April</option><option>July</option></Select></Field>
              <Btn><Icon name="check" size={15}/>Save Changes</Btn>
            </div>
          )}
          {tab==="roles" && (
            <div style={{ background:"#fff",borderRadius:12,padding:24,border:"1px solid #e5e7eb" }}>
              <h3 style={{ margin:"0 0 20px",fontSize:16,fontWeight:700 }}>Roles & Permissions</h3>
              {data.roles.map(role=>(
                <div key={role.id} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderBottom:"1px solid #f3f4f6" }}>
                  <div><div style={{ fontWeight:700,color:"#111",marginBottom:3 }}>{role.name}</div><div style={{ fontSize:12,color:"#6b7280" }}>{role.description} · {role.members} member(s)</div></div>
                  <Badge label={role.status}/>
                </div>
              ))}
            </div>
          )}
          {tab==="security" && (
            <div style={{ background:"#fff",borderRadius:12,padding:24,border:"1px solid #e5e7eb" }}>
              <h3 style={{ margin:"0 0 20px",fontSize:16,fontWeight:700 }}>Security Settings</h3>
              {[["Two-Factor Authentication","Require 2FA for all users"],["Session Timeout","Auto-logout after 30 minutes of inactivity"],["Audit Logging","Log all user actions for compliance"]].map(([title,desc],i)=>(
                <div key={i} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0",borderBottom:"1px solid #f3f4f6" }}>
                  <div><div style={{ fontWeight:600,color:"#111",marginBottom:3 }}>{title}</div><div style={{ fontSize:12,color:"#6b7280" }}>{desc}</div></div>
                  <div style={{ width:44,height:24,background:i===2?"#16a34a":"#e5e7eb",borderRadius:12,position:"relative",cursor:"pointer",transition:"background .2s" }}>
                    <div style={{ width:20,height:20,background:"#fff",borderRadius:"50%",position:"absolute",top:2,left:i===2?22:2,transition:"left .2s",boxShadow:"0 1px 4px rgba(0,0,0,.2)" }}/>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab==="teams" && <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}><Table cols={[{key:"name",label:"Name"},{key:"email",label:"Email"},{key:"role",label:"Role"},{key:"status",label:"Status",badge:true}]} rows={data.users}/></div>}
          {tab==="custom-fields" && <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}><Table cols={[{key:"entity",label:"Entity"},{key:"label",label:"Label"},{key:"type",label:"Type"},{key:"required",label:"Required"}]} rows={data.customFields}/></div>}
          {!["workspace","roles","security","teams","custom-fields"].includes(tab) && (
            <div style={{ background:"#fff",borderRadius:12,padding:60,border:"1px solid #e5e7eb",textAlign:"center",color:"#9ca3af" }}>
              <div style={{ fontSize:32,marginBottom:8 }}>○</div>
              <div style={{ fontWeight:500,textTransform:"capitalize" }}>{tab.replace("-"," ")} settings coming soon</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// AUDIT LOG
const AuditLogPage = ({ data }) => (
  <div>
    <div style={{ marginBottom:20 }}><h1 style={{ fontSize:22,fontWeight:800,color:"#111",margin:"0 0 4px" }}>Audit Log</h1><p style={{ margin:0,fontSize:13,color:"#6b7280" }}>Immutable log of all user actions.</p></div>
    <div style={{ display:"flex",gap:0,borderBottom:"2px solid #e5e7eb",marginBottom:20 }}>
      {["All Actions","Actors"].map(t=>(
        <button key={t} style={{ background:"none",border:"none",cursor:"pointer",padding:"10px 18px",fontSize:13,fontWeight:600,color:t==="All Actions"?"#16a34a":"#6b7280",borderBottom:t==="All Actions"?"2px solid #16a34a":"2px solid transparent",marginBottom:-2 }}>{t}</button>
      ))}
    </div>
    <div style={{ background:"#fff",borderRadius:12,border:"1px solid #e5e7eb",overflow:"hidden" }}>
      <Table cols={[{key:"time",label:"Time"},{key:"actor",label:"Actor"},{key:"action",label:"Action"},{key:"module",label:"Module"},{key:"ip",label:"IP Address"}]} rows={data.auditLog}/>
    </div>
  </div>
);

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
const CommandPalette = ({ data, onClose, setActivePage }) => {
  const [query, setQuery] = useState("");
  const entries = [
    { title:"Dashboard", subtitle:"Workspace overview", page:"dashboard" },
    { title:"Procurement", subtitle:"Requests, suppliers, RFQs, purchase orders", page:"procurement" },
    { title:"Inventory", subtitle:"Items, warehouses, stock, transfers", page:"inventory" },
    { title:"POS", subtitle:"Orders, payments, shifts", page:"pos" },
    { title:"Settings", subtitle:"Workspace, team, roles, security", page:"settings" },
    ...data.customers.map(c=>({ title:c.name, subtitle:`Customer · ${c.email}`, page:"sales" })),
    ...data.products.map(p=>({ title:p.name, subtitle:`Inventory · ${p.sku}`, page:"inventory" })),
    ...data.deals.map(d=>({ title:d.title, subtitle:`CRM · ${d.stage}`, page:"crm" })),
  ].filter(e => e.page !== "sales" && e.page !== "purchases").filter(e => `${e.title} ${e.subtitle}`.toLowerCase().includes(query.toLowerCase()));
  const open = (page) => { setActivePage(page); onClose(); };
  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(17,24,39,.35)",zIndex:2000,display:"flex",justifyContent:"center",alignItems:"flex-start",paddingTop:90 }} onClick={onClose}>
      <div style={{ width:620,maxWidth:"92vw",background:"#fff",borderRadius:12,boxShadow:"0 24px 80px rgba(0,0,0,.22)",overflow:"hidden" }} onClick={e=>e.stopPropagation()}>
        <div style={{ display:"flex",alignItems:"center",gap:10,padding:14,borderBottom:"1px solid #e5e7eb" }}>
          <Icon name="search" size={16}/>
          <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search records, pages, actions..." style={{ border:"none",outline:"none",fontSize:15,flex:1 }}/>
          <span style={{ fontSize:11,background:"#f3f4f6",padding:"2px 7px",borderRadius:5,color:"#6b7280",fontWeight:700 }}>esc</span>
        </div>
        <div style={{ maxHeight:420,overflowY:"auto",padding:8 }}>
          {entries.length===0 && <div style={{ padding:34,textAlign:"center",color:"#9ca3af" }}>No results</div>}
          {entries.map((entry,i)=>(
            <button key={`${entry.title}-${i}`} onClick={()=>open(entry.page)} style={{ width:"100%",display:"flex",alignItems:"center",gap:10,textAlign:"left",background:"none",border:"none",cursor:"pointer",padding:"10px 12px",borderRadius:8 }}>
              <span style={{ width:28,height:28,background:"#f0fdf4",color:"#16a34a",borderRadius:7,display:"grid",placeItems:"center",fontWeight:800 }}>{entry.title[0]}</span>
              <span style={{ flex:1 }}><div style={{ fontSize:13,fontWeight:700,color:"#111" }}>{entry.title}</div><div style={{ fontSize:12,color:"#6b7280" }}>{entry.subtitle}</div></span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("admin@company.com");
  const [password, setPassword] = useState("••••••••");
  const [loading, setLoading] = useState(false);
  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 800);
  };
  return (
    <div style={{ display:"flex",height:"100vh",fontFamily:"'Segoe UI',system-ui,sans-serif" }}>
      <div style={{ width:"45%",background:"linear-gradient(135deg,#052e16 0%,#14532d 50%,#166534 100%)",padding:48,display:"flex",flexDirection:"column",justifyContent:"space-between",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",inset:0,backgroundImage:"radial-gradient(circle at 20% 50%,rgba(255,255,255,.05) 0%,transparent 60%),repeating-linear-gradient(0deg,transparent,transparent 60px,rgba(255,255,255,.03) 60px,rgba(255,255,255,.03) 61px),repeating-linear-gradient(90deg,transparent,transparent 60px,rgba(255,255,255,.03) 60px,rgba(255,255,255,.03) 61px)" }}/>
        <div style={{ position:"relative" }}>
          <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:48 }}>
            <div style={{ width:42,height:42,background:"#16a34a",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4.2 6.4l3.1 11.2 4.7-8.1 4.7 8.1 3.1-11.2" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div><div style={{ color:"#fff",fontWeight:800,fontSize:20 }}>Waqas <span style={{ color:"#4ade80" }}>ERP</span></div><div style={{ color:"#86efac",fontSize:11,fontWeight:500,letterSpacing:2 }}>BY WAQAS</div></div>
          </div>
          <h2 style={{ color:"#fff",fontSize:32,fontWeight:900,lineHeight:1.2,margin:"0 0 16px" }}>Everything your<br/>business runs on,<br/><span style={{ color:"#4ade80" }}>in one place.</span></h2>
          <p style={{ color:"#86efac",fontSize:14,lineHeight:1.7,margin:"0 0 28px" }}>Procurement, inventory, HR, accounting, POS and CRM unified in a single workspace. Secure by design, audited end to end.</p>
          <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
            {["Procurement","Inventory","HR & Payroll","Accounting","POS","CRM"].map(t=>(
              <span key={t} style={{ border:"1px solid rgba(255,255,255,.3)",color:"#d1fae5",padding:"5px 12px",borderRadius:20,fontSize:12,fontWeight:500 }}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ position:"relative",borderTop:"1px solid rgba(255,255,255,.15)",paddingTop:20 }}>
          <div style={{ display:"flex",gap:20,marginBottom:12 }}>
            {["Granular role-based access","Immutable audit logs","Multi-space workspaces"].map(t=>(
              <div key={t} style={{ display:"flex",alignItems:"center",gap:5,color:"#86efac",fontSize:11 }}>
                <Icon name="check" size={12}/>{t}
              </div>
            ))}
          </div>
          <p style={{ color:"rgba(255,255,255,.4)",fontSize:11,margin:0 }}>© 2026 Waqas ERP</p>
        </div>
      </div>
      <div style={{ flex:1,display:"flex",alignItems:"center",justifyContent:"center",background:"#fff",padding:48 }}>
        <div style={{ width:"100%",maxWidth:380 }}>
          <div style={{ marginBottom:32 }}>
            <div style={{ fontSize:11,fontWeight:700,color:"#16a34a",letterSpacing:2,marginBottom:8,textTransform:"uppercase" }}>Welcome Back</div>
            <h2 style={{ fontSize:26,fontWeight:800,color:"#111",margin:"0 0 8px" }}>Sign in to your workspace</h2>
            <p style={{ color:"#6b7280",margin:0,fontSize:14 }}>Enter your credentials to pick up where you left off.</p>
          </div>
          <Field label="Email"><Input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@company.com"/></Field>
          <Field label="Password">
            <div style={{ position:"relative" }}>
              <Input value={password} onChange={e=>setPassword(e.target.value)} type="password"/>
              <span style={{ position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",color:"#9ca3af",cursor:"pointer" }}><Icon name="eye" size={16}/></span>
            </div>
          </Field>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
            <label style={{ display:"flex",alignItems:"center",gap:7,fontSize:13,color:"#374151",cursor:"pointer" }}>
              <input type="checkbox" defaultChecked style={{ accentColor:"#16a34a" }}/> Remember me
            </label>
            <span style={{ fontSize:13,color:"#16a34a",fontWeight:600,cursor:"pointer" }}>Forgot password?</span>
          </div>
          <button onClick={handleLogin} disabled={loading} style={{ width:"100%",padding:"12px",background:"#16a34a",color:"#fff",border:"none",borderRadius:10,fontSize:15,fontWeight:700,cursor:"pointer",marginBottom:16,transition:"all .15s",opacity:loading?0.8:1 }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
          <p style={{ textAlign:"center",fontSize:12,color:"#6b7280",margin:0 }}>Belong to more than one workspace?</p>
        </div>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [data, setData] = useState(initialData);
  const [searchOpen, setSearchOpen] = useState(false);

  if (!loggedIn) return <LoginPage onLogin={() => setLoggedIn(true)}/>;

  const navItems = [
    { key:"dashboard", label:"Dashboard", icon:"dashboard" },
    { key:"procurement", label:"Procurement", icon:"procurement" },
    { key:"inventory", label:"Inventory", icon:"inventory" },
    { key:"crm", label:"CRM", icon:"crm" },
    { key:"pos", label:"POS", icon:"sales" },
    { key:"hr", label:"HR & Payroll", icon:"hr" },
    { key:"accounts", label:"Accounts", icon:"accounts" },
    { key:"ledgers", label:"Ledgers", icon:"ledgers" },
  ];
  const insightItems = [
    { key:"reports", label:"Reports", icon:"reports" },
    { key:"settings", label:"Settings", icon:"settings" },
    { key:"audit", label:"Audit Log", icon:"audit" },
  ];

  const pages = { dashboard:<DashboardPage data={data}/>, procurement:<ProcurementPage data={data} setData={setData}/>, inventory:<InventoryPage data={data} setData={setData}/>, crm:<CRMPage data={data} setData={setData}/>, pos:<POSPage data={data} setData={setData}/>, hr:<HRPage data={data} setData={setData}/>, accounts:<AccountsPage data={data} setData={setData}/>, ledgers:<LedgersPage data={data}/>, reports:<ReportsPage data={data}/>, settings:<SettingsPage data={data}/>, audit:<AuditLogPage data={data}/> };

  const breadcrumbPage = navItems.find(n=>n.key===activePage) || insightItems.find(n=>n.key===activePage);

  return (
    <div style={{ display:"flex",height:"100vh",fontFamily:"'Segoe UI',system-ui,-apple-system,sans-serif",background:"#f5f5f0" }}>
      {searchOpen && <CommandPalette data={data} setActivePage={setActivePage} onClose={()=>setSearchOpen(false)}/>}
      {/* Sidebar */}
      <div style={{ width:220,background:"#fff",borderRight:"1px solid #e5e7eb",display:"flex",flexDirection:"column",flexShrink:0 }}>
        <div style={{ padding:"16px 16px 12px",borderBottom:"1px solid #f3f4f6" }}>
          <div style={{ display:"flex",alignItems:"center",gap:8 }}>
            <div style={{ width:30,height:30,background:"#16a34a",borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4.2 6.4l3.1 11.2 4.7-8.1 4.7 8.1 3.1-11.2" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={{ fontWeight:800,fontSize:16,color:"#111" }}>Waqas ERP</span>
            <div style={{ width:7,height:7,background:"#f97316",borderRadius:"50%",marginLeft:"auto" }}/>
          </div>
        </div>
        <div style={{ padding:"10px 10px 6px" }}>
          <div style={{ background:"#f9fafb",borderRadius:9,padding:"9px 12px",display:"flex",alignItems:"center",gap:8 }}>
            <div style={{ width:28,height:28,background:"#f97316",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:12,fontWeight:800 }}>N</div>
            <div><div style={{ fontSize:13,fontWeight:700,color:"#111" }}>Waqas</div><div style={{ fontSize:11,color:"#6b7280" }}>Trial · waqas</div></div>
          </div>
        </div>
        <nav style={{ flex:1,overflowY:"auto",padding:"6px 10px" }}>
          <div style={{ fontSize:10,fontWeight:700,color:"#9ca3af",letterSpacing:1.5,padding:"8px 8px 4px",textTransform:"uppercase" }}>Workspace</div>
          {navItems.map(item => (
            <button key={item.key} onClick={()=>setActivePage(item.key)} style={{ display:"flex",alignItems:"center",gap:9,width:"100%",padding:"9px 10px",borderRadius:8,border:"none",cursor:"pointer",background:activePage===item.key?"#f0fdf4":"none",color:activePage===item.key?"#16a34a":"#374151",fontWeight:activePage===item.key?700:500,fontSize:13,textAlign:"left",marginBottom:1,transition:"all .1s" }}>
              {activePage===item.key && <div style={{ width:3,height:16,background:"#16a34a",borderRadius:2,marginLeft:-2,marginRight:5 }}/>}
              <Icon name={item.icon} size={16}/>{item.label}
            </button>
          ))}
          <div style={{ fontSize:10,fontWeight:700,color:"#9ca3af",letterSpacing:1.5,padding:"12px 8px 4px",textTransform:"uppercase" }}>Insights</div>
          {insightItems.map(item => (
            <button key={item.key} onClick={()=>setActivePage(item.key)} style={{ display:"flex",alignItems:"center",gap:9,width:"100%",padding:"9px 10px",borderRadius:8,border:"none",cursor:"pointer",background:activePage===item.key?"#f0fdf4":"none",color:activePage===item.key?"#16a34a":"#374151",fontWeight:activePage===item.key?700:500,fontSize:13,textAlign:"left",marginBottom:1,transition:"all .1s" }}>
              {activePage===item.key && <div style={{ width:3,height:16,background:"#16a34a",borderRadius:2,marginLeft:-2,marginRight:5 }}/>}
              <Icon name={item.icon} size={16}/>{item.label}
            </button>
          ))}
        </nav>
        <div style={{ padding:12,borderTop:"1px solid #f3f4f6",display:"flex",alignItems:"center",gap:9 }}>
          <div style={{ width:30,height:30,background:"#16a34a",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:12 }}>MW</div>
          <div style={{ flex:1 }}><div style={{ fontSize:12,fontWeight:700,color:"#111" }}>Muhammad Waqas</div><div style={{ fontSize:11,color:"#6b7280" }}>Owner</div></div>
          <button onClick={()=>setLoggedIn(false)} title="Logout" style={{ background:"none",border:"none",cursor:"pointer",color:"#9ca3af",padding:2 }}><Icon name="logout" size={16}/></button>
        </div>
      </div>

      {/* Main area */}
      <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
        {/* Top bar */}
        <div style={{ background:"#fff",borderBottom:"1px solid #e5e7eb",padding:"0 24px",height:52,display:"flex",alignItems:"center",gap:12,flexShrink:0 }}>
          <div style={{ fontSize:13,color:"#9ca3af" }}>Workspace <span style={{ margin:"0 4px" }}>›</span> <span style={{ color:"#374151",fontWeight:600 }}>{breadcrumbPage?.label||"Dashboard"}</span></div>
          <div style={{ flex:1 }}/>
          <div onClick={()=>setSearchOpen(true)} style={{ display:"flex",alignItems:"center",gap:8,background:"#f9fafb",border:"1px solid #e5e7eb",borderRadius:8,padding:"6px 14px",cursor:"pointer",fontSize:13,color:"#9ca3af",minWidth:260 }}>
            <Icon name="search" size={14}/>Search records, pages, actions...
            <span style={{ marginLeft:"auto",fontSize:11,background:"#e5e7eb",padding:"1px 6px",borderRadius:4,color:"#6b7280",fontWeight:600 }}>⌘K</span>
          </div>
          <Btn onClick={()=>{}}><Icon name="plus" size={15}/>Create</Btn>
        </div>
        {/* Page content */}
        <div style={{ flex:1,overflowY:"auto",padding:24 }}>
          {pages[activePage] || <DashboardPage data={data}/>}
        </div>
      </div>
    </div>
  );
}
