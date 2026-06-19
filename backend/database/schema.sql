CREATE DATABASE IF NOT EXISTS lumen_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lumen_erp;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS crm_activity, crm_contacts, crm_leads, crm_pipelines, taxes, delivery_notes, quotations, pos_order_items, pos_orders, custom_fields, hr_advances, hr_leaves, hr_payrolls, stock_transfers, warehouses, grns, rfqs, account_transactions, stock_movements, audit_logs, ledger_entries, purchase_orders, sales_orders, deals, accounts, employees, products, vendors, customers, users, roles;
SET FOREIGN_KEY_CHECKS = 1;
DROP PROCEDURE IF EXISTS move_stock_safe;

CREATE TABLE roles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(40) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  role_id BIGINT NOT NULL,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id)
) ENGINE=InnoDB;

CREATE TABLE customers (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(40),
  city VARCHAR(80),
  status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
  balance DECIMAL(14,2) NOT NULL DEFAULT 0,
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  INDEX idx_customers_status (status),
  CONSTRAINT fk_customers_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_customers_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE taxes (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  rate DECIMAL(8,4) NOT NULL DEFAULT 0,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_taxes_rate CHECK (rate >= 0),
  CONSTRAINT fk_taxes_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE quotations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  quote_no VARCHAR(40) NOT NULL UNIQUE,
  customer_id BIGINT NOT NULL,
  quote_date DATE NOT NULL,
  valid_until DATE,
  total DECIMAL(14,2) NOT NULL DEFAULT 0,
  status ENUM('Draft','Proposal','Converted','Cancelled') NOT NULL DEFAULT 'Draft',
  notes TEXT,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_quote_total CHECK (total >= 0),
  CONSTRAINT fk_quote_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_quote_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE delivery_notes (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  delivery_no VARCHAR(40) NOT NULL UNIQUE,
  customer_id BIGINT NOT NULL,
  sales_order_id BIGINT,
  delivery_date DATE NOT NULL,
  status ENUM('Draft','Shipped','Delivered','Cancelled') NOT NULL DEFAULT 'Draft',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_delivery_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_delivery_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE vendors (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(160) UNIQUE,
  phone VARCHAR(40),
  city VARCHAR(80),
  terms VARCHAR(40) NOT NULL DEFAULT 'Net 30',
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_vendors_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_vendors_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE rfqs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  rfq_no VARCHAR(40) NOT NULL UNIQUE,
  vendor_id BIGINT NOT NULL,
  rfq_date DATE NOT NULL,
  expected_date DATE,
  status ENUM('Pending','Processing','Approved','Cancelled') NOT NULL DEFAULT 'Pending',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_rfqs_vendor FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  CONSTRAINT fk_rfqs_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE deals (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(180) NOT NULL,
  contact VARCHAR(120) NOT NULL,
  company VARCHAR(160) NOT NULL,
  value DECIMAL(14,2) NOT NULL DEFAULT 0,
  stage ENUM('Lead','Qualified','Proposal','Negotiation','Won','Lost') NOT NULL DEFAULT 'Lead',
  probability INT NOT NULL DEFAULT 0,
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  INDEX idx_deals_stage (stage),
  CONSTRAINT chk_deals_value CHECK (value >= 0),
  CONSTRAINT chk_deals_probability CHECK (probability BETWEEN 0 AND 100),
  CONSTRAINT fk_deals_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_deals_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE crm_pipelines (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  is_default TINYINT(1) NOT NULL DEFAULT 0,
  stages JSON NOT NULL,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pipeline_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE crm_leads (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(140) NOT NULL,
  company VARCHAR(160),
  email VARCHAR(160),
  phone VARCHAR(40),
  source VARCHAR(80),
  status ENUM('New','Qualified','Converted','Lost') NOT NULL DEFAULT 'New',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_lead_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE crm_contacts (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(140) NOT NULL,
  company VARCHAR(160),
  email VARCHAR(160),
  phone VARCHAR(40),
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_contact_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE crm_activity (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  parent_kind VARCHAR(40) NOT NULL,
  parent_id BIGINT NOT NULL,
  activity_type VARCHAR(40) NOT NULL,
  note TEXT,
  due_at DATETIME,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_activity_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(180) NOT NULL,
  sku VARCHAR(80) NOT NULL UNIQUE,
  category VARCHAR(80),
  price DECIMAL(14,2) NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  warehouse VARCHAR(80) NOT NULL DEFAULT 'Main',
  status ENUM('In Stock','Low Stock','Out of Stock') GENERATED ALWAYS AS (
    CASE WHEN stock = 0 THEN 'Out of Stock' WHEN stock < 10 THEN 'Low Stock' ELSE 'In Stock' END
  ) STORED,
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  INDEX idx_products_sku (sku),
  INDEX idx_products_stock (stock),
  CONSTRAINT chk_products_stock CHECK (stock >= 0),
  CONSTRAINT chk_products_price CHECK (price >= 0),
  CONSTRAINT fk_products_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_products_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE warehouses (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  city VARCHAR(80),
  manager VARCHAR(120),
  status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_warehouses_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE stock_transfers (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  transfer_no VARCHAR(40) NOT NULL UNIQUE,
  product_id BIGINT NOT NULL,
  from_warehouse_id BIGINT NOT NULL,
  to_warehouse_id BIGINT NOT NULL,
  quantity INT NOT NULL,
  status ENUM('Pending','Processing','Received','Cancelled') NOT NULL DEFAULT 'Pending',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_transfer_qty CHECK (quantity > 0),
  CONSTRAINT fk_transfer_product FOREIGN KEY (product_id) REFERENCES products(id),
  CONSTRAINT fk_transfer_from FOREIGN KEY (from_warehouse_id) REFERENCES warehouses(id),
  CONSTRAINT fk_transfer_to FOREIGN KEY (to_warehouse_id) REFERENCES warehouses(id),
  CONSTRAINT fk_transfer_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE employees (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(140) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  role VARCHAR(80) NOT NULL,
  department VARCHAR(80),
  salary DECIMAL(14,2) NOT NULL DEFAULT 0,
  status ENUM('Active','Inactive','On leave') NOT NULL DEFAULT 'Active',
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  CONSTRAINT chk_employees_salary CHECK (salary >= 0),
  CONSTRAINT fk_employees_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_employees_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE hr_payrolls (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  payroll_no VARCHAR(40) NOT NULL UNIQUE,
  period VARCHAR(40) NOT NULL,
  employee_count INT NOT NULL DEFAULT 0,
  gross DECIMAL(14,2) NOT NULL DEFAULT 0,
  status ENUM('Pending','Approved','Paid','Cancelled') NOT NULL DEFAULT 'Pending',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_payroll_gross CHECK (gross >= 0),
  CONSTRAINT fk_payroll_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE hr_leaves (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  leave_no VARCHAR(40) NOT NULL UNIQUE,
  employee_id BIGINT NOT NULL,
  from_date DATE NOT NULL,
  to_date DATE NOT NULL,
  status ENUM('Pending','Approved','Rejected','Cancelled') NOT NULL DEFAULT 'Pending',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_leave_employee FOREIGN KEY (employee_id) REFERENCES employees(id),
  CONSTRAINT fk_leave_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE hr_advances (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  advance_no VARCHAR(40) NOT NULL UNIQUE,
  employee_id BIGINT NOT NULL,
  advance_date DATE NOT NULL,
  amount DECIMAL(14,2) NOT NULL DEFAULT 0,
  status ENUM('Pending','Approved','Paid','Rejected') NOT NULL DEFAULT 'Pending',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_advance_amount CHECK (amount >= 0),
  CONSTRAINT fk_advance_employee FOREIGN KEY (employee_id) REFERENCES employees(id),
  CONSTRAINT fk_advance_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE accounts (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  type ENUM('Bank','Cash','Receivable','Payable') NOT NULL DEFAULT 'Bank',
  balance DECIMAL(14,2) NOT NULL DEFAULT 0,
  currency CHAR(3) NOT NULL DEFAULT 'USD',
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_accounts_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_accounts_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE account_transactions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  transaction_no VARCHAR(40) NOT NULL UNIQUE,
  account_id BIGINT NOT NULL,
  transaction_date DATE NOT NULL,
  description VARCHAR(180) NOT NULL,
  amount DECIMAL(14,2) NOT NULL DEFAULT 0,
  type ENUM('Deposit','Withdrawal') NOT NULL,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_transaction_amount CHECK (amount >= 0),
  CONSTRAINT fk_transaction_account FOREIGN KEY (account_id) REFERENCES accounts(id),
  CONSTRAINT fk_transaction_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE sales_orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_no VARCHAR(40) NOT NULL UNIQUE,
  customer_id BIGINT NOT NULL,
  order_date DATE NOT NULL,
  total DECIMAL(14,2) NOT NULL DEFAULT 0,
  status ENUM('Processing','Shipped','Delivered','Cancelled') NOT NULL DEFAULT 'Processing',
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  INDEX idx_sales_orders_customer (customer_id),
  CONSTRAINT chk_sales_total CHECK (total >= 0),
  CONSTRAINT fk_sales_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_sales_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_sales_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE purchase_orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_no VARCHAR(40) NOT NULL UNIQUE,
  vendor_id BIGINT NOT NULL,
  order_date DATE NOT NULL,
  total DECIMAL(14,2) NOT NULL DEFAULT 0,
  status ENUM('Pending','Received','Cancelled') NOT NULL DEFAULT 'Pending',
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  INDEX idx_purchase_orders_vendor (vendor_id),
  CONSTRAINT chk_purchase_total CHECK (total >= 0),
  CONSTRAINT fk_purchase_vendor FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  CONSTRAINT fk_purchase_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_purchase_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE grns (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  grn_no VARCHAR(40) NOT NULL UNIQUE,
  vendor_id BIGINT NOT NULL,
  purchase_order_id BIGINT,
  grn_date DATE NOT NULL,
  status ENUM('Pending','Received','Cancelled') NOT NULL DEFAULT 'Received',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_grn_vendor FOREIGN KEY (vendor_id) REFERENCES vendors(id),
  CONSTRAINT fk_grn_po FOREIGN KEY (purchase_order_id) REFERENCES purchase_orders(id),
  CONSTRAINT fk_grn_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE pos_orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_no VARCHAR(40) NOT NULL UNIQUE,
  customer_name VARCHAR(160) NOT NULL DEFAULT 'Walk-in',
  order_date DATE NOT NULL,
  item_count INT NOT NULL DEFAULT 0,
  total DECIMAL(14,2) NOT NULL DEFAULT 0,
  status ENUM('Pending','Paid','Voided') NOT NULL DEFAULT 'Pending',
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_pos_total CHECK (total >= 0),
  CONSTRAINT fk_pos_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE custom_fields (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  entity VARCHAR(80) NOT NULL,
  label VARCHAR(120) NOT NULL,
  type ENUM('Text','Number','Date','Dropdown') NOT NULL DEFAULT 'Text',
  required TINYINT(1) NOT NULL DEFAULT 0,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_custom_fields_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE ledger_entries (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  account_id BIGINT NOT NULL,
  entry_date DATE NOT NULL,
  description VARCHAR(180) NOT NULL,
  debit DECIMAL(14,2) NOT NULL DEFAULT 0,
  credit DECIMAL(14,2) NOT NULL DEFAULT 0,
  created_by BIGINT,
  updated_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  version INT NOT NULL DEFAULT 0,
  INDEX idx_ledger_account_date (account_id, entry_date),
  CONSTRAINT chk_ledger_amount CHECK (debit >= 0 AND credit >= 0 AND NOT (debit > 0 AND credit > 0)),
  CONSTRAINT fk_ledger_account FOREIGN KEY (account_id) REFERENCES accounts(id),
  CONSTRAINT fk_ledger_created_by FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_ledger_updated_by FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE stock_movements (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT NOT NULL,
  quantity INT NOT NULL,
  reason VARCHAR(160) NOT NULL,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_stock_product FOREIGN KEY (product_id) REFERENCES products(id),
  CONSTRAINT fk_stock_created_by FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE audit_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  actor_id BIGINT,
  action VARCHAR(180) NOT NULL,
  module VARCHAR(80) NOT NULL,
  ip_address VARCHAR(45),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_audit_actor_time (actor_id, created_at),
  CONSTRAINT fk_audit_actor FOREIGN KEY (actor_id) REFERENCES users(id)
) ENGINE=InnoDB;

DELIMITER $$
CREATE TRIGGER trg_products_version BEFORE UPDATE ON products
FOR EACH ROW BEGIN
  SET NEW.version = OLD.version + 1;
END$$
CREATE TRIGGER trg_customers_version BEFORE UPDATE ON customers
FOR EACH ROW BEGIN
  SET NEW.version = OLD.version + 1;
END$$
CREATE TRIGGER trg_vendors_version BEFORE UPDATE ON vendors
FOR EACH ROW BEGIN
  SET NEW.version = OLD.version + 1;
END$$
CREATE TRIGGER trg_sales_version BEFORE UPDATE ON sales_orders
FOR EACH ROW BEGIN
  SET NEW.version = OLD.version + 1;
END$$
CREATE TRIGGER trg_purchase_version BEFORE UPDATE ON purchase_orders
FOR EACH ROW BEGIN
  SET NEW.version = OLD.version + 1;
END$$
CREATE TRIGGER trg_deals_version BEFORE UPDATE ON deals
FOR EACH ROW BEGIN
  SET NEW.version = OLD.version + 1;
END$$
CREATE TRIGGER trg_ledger_version BEFORE UPDATE ON ledger_entries
FOR EACH ROW BEGIN
  SET NEW.version = OLD.version + 1;
END$$
CREATE PROCEDURE move_stock_safe(
  IN p_product_id BIGINT,
  IN p_quantity INT,
  IN p_reason VARCHAR(160),
  IN p_user_id BIGINT
)
BEGIN
  DECLARE attempts INT DEFAULT 0;
  retry_loop: LOOP
    BEGIN
      DECLARE EXIT HANDLER FOR 1213, 1205
      BEGIN
        ROLLBACK;
        SET attempts = attempts + 1;
        IF attempts >= 3 THEN RESIGNAL; END IF;
      END;
      START TRANSACTION;
      SELECT id FROM products WHERE id = p_product_id FOR UPDATE;
      UPDATE products SET stock = stock + p_quantity, updated_by = p_user_id WHERE id = p_product_id AND stock + p_quantity >= 0;
      IF ROW_COUNT() = 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Insufficient stock or product not found';
      END IF;
      INSERT INTO stock_movements(product_id, quantity, reason, created_by) VALUES (p_product_id, p_quantity, p_reason, p_user_id);
      COMMIT;
      LEAVE retry_loop;
    END;
  END LOOP;
END$$
DELIMITER ;

INSERT INTO roles(name) VALUES ('Admin'), ('Manager'), ('Staff');
INSERT INTO users(role_id, name, email, password_hash) VALUES
(1, 'Muhammad Waqas', 'admin@lumen.test', '$2a$10$kd8zRqCeXcG0SVMsN3Fd6OLgIsx4cyYYoAzezzx2WSv9lVS6YuxGK');
INSERT INTO customers(name,email,phone,city,status,balance,created_by) VALUES
('Acme Corp','billing@acme.com','+1 555-0100','New York','Active',12400,1),
('Global Tech','ap@globaltech.io','+1 555-0200','San Francisco','Active',8750,1),
('Meridian Ltd','finance@meridian.co','+44 20 7946 0000','London','Inactive',0,1);
INSERT INTO taxes(name,rate,active,created_by) VALUES
('Standard Sales Tax',8.2500,1,1),
('Zero Rated',0,1,1);
INSERT INTO quotations(quote_no,customer_id,quote_date,valid_until,total,status,notes,created_by) VALUES
('QT-001',1,'2026-06-01','2026-07-01',4200,'Proposal','Build quotation from inventory and custom line items.',1),
('QT-002',2,'2026-06-03','2026-07-03',1580,'Draft','Awaiting customer review.',1);
INSERT INTO vendors(name,email,phone,city,terms,created_by) VALUES
('SupplyChain Co','orders@supplychain.com','+1 555-0300','Chicago','Net 30',1),
('FastShip Goods','b2b@fastship.net','+1 555-0400','Dallas','Net 15',1);
INSERT INTO rfqs(rfq_no,vendor_id,rfq_date,expected_date,status,created_by) VALUES
('RFQ-001',1,'2026-05-28','2026-06-07','Pending',1),
('RFQ-002',2,'2026-06-01','2026-06-10','Processing',1);
INSERT INTO deals(title,contact,company,value,stage,probability,created_by) VALUES
('Enterprise Software License','John Smith','TechGroup',45000,'Proposal',60,1),
('Annual Maintenance Contract','Lisa Wong','Acme Corp',12000,'Negotiation',80,1),
('Hardware Bundle Q3','Mark Davis','StartupXYZ',8500,'Qualified',40,1);
INSERT INTO crm_pipelines(name,is_default,stages,created_by) VALUES
('Sales Pipeline',1,JSON_ARRAY(
  JSON_OBJECT('key','lead','label','Lead','kind','open','color','#9BA39E'),
  JSON_OBJECT('key','qualified','label','Qualified','kind','open','color','#3B82F6'),
  JSON_OBJECT('key','proposal','label','Proposal','kind','open','color','#F59E0B'),
  JSON_OBJECT('key','negotiation','label','Negotiation','kind','open','color','#FF7A1A'),
  JSON_OBJECT('key','won','label','Won','kind','won','color','#1DAF52'),
  JSON_OBJECT('key','lost','label','Lost','kind','lost','color','#EF4444')
),1);
INSERT INTO crm_leads(name,company,email,phone,source,status,created_by) VALUES
('Mark Davis','StartupXYZ','mark@startupxyz.test','+1 555-0888','Website','Qualified',1);
INSERT INTO crm_contacts(name,company,email,phone,created_by) VALUES
('Lisa Wong','Acme Corp','lisa@acme.com','+1 555-0777',1);
INSERT INTO products(name,sku,category,price,stock,warehouse,created_by) VALUES
('Office Chair Pro','CHR-001','Furniture',349,42,'Main',1),
('Laptop Stand X','STD-002','Electronics',79,5,'Main',1),
('Whiteboard 48"','WBD-003','Office',199,0,'Secondary',1),
('Standing Desk','DSK-004','Furniture',699,18,'Main',1);
INSERT INTO warehouses(name,city,manager,status,created_by) VALUES
('Main','Karachi','Sara Khan','Active',1),
('Secondary','Lahore','Ali Raza','Active',1);
INSERT INTO stock_transfers(transfer_no,product_id,from_warehouse_id,to_warehouse_id,quantity,status,created_by) VALUES
('TR-001',2,1,2,4,'Processing',1);
INSERT INTO employees(name,email,role,department,salary,status,created_by) VALUES
('Sara Khan','sara@company.com','Manager','Operations',85000,'Active',1),
('Ali Raza','ali@company.com','Engineer','IT',72000,'Active',1),
('Fatima Malik','fatima@company.com','Analyst','Finance',65000,'On leave',1);
INSERT INTO hr_payrolls(payroll_no,period,employee_count,gross,status,created_by) VALUES
('PAY-2026-06','June 2026',3,18500,'Pending',1);
INSERT INTO hr_leaves(leave_no,employee_id,from_date,to_date,status,created_by) VALUES
('LV-001',3,'2026-06-05','2026-06-08','Pending',1);
INSERT INTO hr_advances(advance_no,employee_id,advance_date,amount,status,created_by) VALUES
('ADV-001',2,'2026-06-02',800,'Approved',1);
INSERT INTO accounts(name,type,balance,currency,created_by) VALUES
('Main Checking','Bank',142500,'USD',1), ('Petty Cash','Cash',2400,'USD',1), ('Savings Reserve','Bank',85000,'USD',1);
INSERT INTO account_transactions(transaction_no,account_id,transaction_date,description,amount,type,created_by) VALUES
('TX-001',1,'2026-06-01','Sale order SO-001 receipt',3490,'Deposit',1),
('TX-002',2,'2026-06-03','Office expenses',185,'Withdrawal',1);
INSERT INTO sales_orders(order_no,customer_id,order_date,total,status,created_by) VALUES
('SO-001',1,'2026-06-01',3490,'Delivered',1), ('SO-002',2,'2026-06-03',1580,'Processing',1), ('SO-003',3,'2026-05-28',699,'Shipped',1);
INSERT INTO delivery_notes(delivery_no,customer_id,sales_order_id,delivery_date,status,created_by) VALUES
('DN-001',1,1,'2026-06-02','Delivered',1),
('DN-002',2,2,'2026-06-04','Shipped',1);
INSERT INTO purchase_orders(order_no,vendor_id,order_date,total,status,created_by) VALUES
('PO-001',1,'2026-05-30',12600,'Received',1), ('PO-002',2,'2026-06-02',4200,'Pending',1);
INSERT INTO grns(grn_no,vendor_id,purchase_order_id,grn_date,status,created_by) VALUES
('GRN-001',1,1,'2026-05-30','Received',1);
INSERT INTO pos_orders(order_no,customer_name,order_date,item_count,total,status,created_by) VALUES
('POS-001','Walk-in','2026-06-04',3,427,'Paid',1),
('POS-002','Acme Corp','2026-06-04',1,349,'Pending',1);
INSERT INTO custom_fields(entity,label,type,required,created_by) VALUES
('Customer','Tax Number','Text',0,1),
('Product','Barcode','Text',0,1);
INSERT INTO ledger_entries(account_id,entry_date,description,debit,credit,created_by) VALUES
(1,'2026-06-01','Sale order SO-001 receipt',3490,0,1),
(1,'2026-06-02','Purchase order PO-002 advance',0,4200,1),
(2,'2026-06-03','Office expenses',0,185,1);
INSERT INTO audit_logs(actor_id, action, module, ip_address) VALUES
(1, 'Seeded ERP workspace', 'System', '127.0.0.1');
