require("dotenv").config();
const bcrypt = require("bcryptjs");
const cors = require("cors");
const express = require("express");
const jwt = require("jsonwebtoken");
const mysql = require("mysql2/promise");

const app = express();
const port = Number(process.env.PORT || 4000);
const jwtSecret = process.env.JWT_SECRET || "dev-secret";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "lumen_erp",
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true
});

app.use(cors());
app.use(express.json());

const resources = {
  customers: {
    table: "customers",
    fields: ["name", "email", "phone", "city", "status", "balance"],
    select: "SELECT id,name,email,phone,city,status,balance,version FROM customers ORDER BY id DESC"
  },
  taxes: {
    table: "taxes",
    fields: ["name", "rate", "active"],
    select: "SELECT id,name,rate,active,created_at FROM taxes ORDER BY id DESC"
  },
  quotations: {
    table: "quotations",
    fields: ["customer_id", "quote_date", "valid_until", "total", "status", "notes"],
    orderPrefix: "QT",
    orderColumn: "quote_no",
    select: "SELECT q.id,q.quote_no id,c.name customer,q.quote_date date,q.valid_until,q.total,q.status,q.notes FROM quotations q JOIN customers c ON c.id=q.customer_id ORDER BY q.id DESC"
  },
  "delivery-notes": {
    table: "delivery_notes",
    fields: ["customer_id", "sales_order_id", "delivery_date", "status"],
    orderPrefix: "DN",
    orderColumn: "delivery_no",
    select: "SELECT dn.id,dn.delivery_no id,c.name customer,so.order_no `order`,dn.delivery_date date,dn.status FROM delivery_notes dn JOIN customers c ON c.id=dn.customer_id LEFT JOIN sales_orders so ON so.id=dn.sales_order_id ORDER BY dn.id DESC"
  },
  vendors: {
    table: "vendors",
    fields: ["name", "email", "phone", "city", "terms"],
    select: "SELECT id,name,email,phone,city,terms,version FROM vendors ORDER BY id DESC"
  },
  deals: {
    table: "deals",
    fields: ["title", "contact", "company", "value", "stage", "probability"],
    select: "SELECT id,title,contact,company,value,stage,probability,version FROM deals ORDER BY id DESC"
  },
  "crm-leads": {
    table: "crm_leads",
    fields: ["name", "company", "email", "phone", "source", "status"],
    select: "SELECT id,name,company,email,phone,source,status,created_at FROM crm_leads ORDER BY id DESC"
  },
  "crm-contacts": {
    table: "crm_contacts",
    fields: ["name", "company", "email", "phone"],
    select: "SELECT id,name,company,email,phone,created_at FROM crm_contacts ORDER BY id DESC"
  },
  "crm-pipelines": {
    table: "crm_pipelines",
    fields: ["name", "is_default", "stages"],
    select: "SELECT id,name,is_default,stages,created_at FROM crm_pipelines ORDER BY id DESC"
  },
  products: {
    table: "products",
    fields: ["name", "sku", "category", "price", "stock", "warehouse"],
    select: "SELECT id,name,sku,category,price,stock,warehouse,status,version FROM products ORDER BY id DESC"
  },
  employees: {
    table: "employees",
    fields: ["name", "email", "role", "department", "salary", "status"],
    select: "SELECT id,name,email,role,department,salary,status,version FROM employees ORDER BY id DESC"
  },
  accounts: {
    table: "accounts",
    fields: ["name", "type", "balance", "currency"],
    select: "SELECT id,name,type,balance,currency,version FROM accounts ORDER BY id DESC"
  },
  "sales-orders": {
    table: "sales_orders",
    fields: ["customer_id", "order_date", "total", "status"],
    orderPrefix: "SO",
    select: "SELECT so.id,so.order_no,c.name customer_name,so.order_date,so.total,so.status,so.version FROM sales_orders so JOIN customers c ON c.id=so.customer_id ORDER BY so.id DESC"
  },
  "purchase-orders": {
    table: "purchase_orders",
    fields: ["vendor_id", "order_date", "total", "status"],
    orderPrefix: "PO",
    select: "SELECT po.id,po.order_no,v.name vendor_name,po.order_date,po.total,po.status,po.version FROM purchase_orders po JOIN vendors v ON v.id=po.vendor_id ORDER BY po.id DESC"
  },
  rfqs: {
    table: "rfqs",
    fields: ["vendor_id", "rfq_date", "expected_date", "status"],
    orderPrefix: "RFQ",
    orderColumn: "rfq_no",
    select: "SELECT r.id,r.rfq_no id,v.name vendor,r.rfq_date date,r.expected_date expected,r.status FROM rfqs r JOIN vendors v ON v.id=r.vendor_id ORDER BY r.id DESC"
  },
  grns: {
    table: "grns",
    fields: ["vendor_id", "purchase_order_id", "grn_date", "status"],
    orderPrefix: "GRN",
    orderColumn: "grn_no",
    select: "SELECT g.id,g.grn_no id,v.name vendor,po.order_no po,g.grn_date date,g.status FROM grns g JOIN vendors v ON v.id=g.vendor_id LEFT JOIN purchase_orders po ON po.id=g.purchase_order_id ORDER BY g.id DESC"
  },
  warehouses: {
    table: "warehouses",
    fields: ["name", "city", "manager", "status"],
    select: "SELECT id,name,city,manager,status,created_at FROM warehouses ORDER BY id DESC"
  },
  "stock-transfers": {
    table: "stock_transfers",
    fields: ["product_id", "from_warehouse_id", "to_warehouse_id", "quantity", "status"],
    orderPrefix: "TR",
    orderColumn: "transfer_no",
    select: "SELECT st.id,st.transfer_no id,p.name item,fw.name `from`,tw.name `to`,st.quantity qty,st.status FROM stock_transfers st JOIN products p ON p.id=st.product_id JOIN warehouses fw ON fw.id=st.from_warehouse_id JOIN warehouses tw ON tw.id=st.to_warehouse_id ORDER BY st.id DESC"
  },
  "hr-payrolls": {
    table: "hr_payrolls",
    fields: ["period", "employee_count", "gross", "status"],
    orderPrefix: "PAY",
    orderColumn: "payroll_no",
    select: "SELECT id,payroll_no id,period,employee_count employees,gross,status FROM hr_payrolls ORDER BY id DESC"
  },
  "hr-leaves": {
    table: "hr_leaves",
    fields: ["employee_id", "from_date", "to_date", "status"],
    orderPrefix: "LV",
    orderColumn: "leave_no",
    select: "SELECT l.id,l.leave_no id,e.name employee,l.from_date `from`,l.to_date `to`,l.status FROM hr_leaves l JOIN employees e ON e.id=l.employee_id ORDER BY l.id DESC"
  },
  "hr-advances": {
    table: "hr_advances",
    fields: ["employee_id", "advance_date", "amount", "status"],
    orderPrefix: "ADV",
    orderColumn: "advance_no",
    select: "SELECT a.id,a.advance_no id,e.name employee,a.advance_date date,a.amount,a.status FROM hr_advances a JOIN employees e ON e.id=a.employee_id ORDER BY a.id DESC"
  },
  transactions: {
    table: "account_transactions",
    fields: ["account_id", "transaction_date", "description", "amount", "type"],
    orderPrefix: "TX",
    orderColumn: "transaction_no",
    select: "SELECT t.id,t.transaction_no id,a.name account,t.transaction_date date,t.description,t.amount,t.type FROM account_transactions t JOIN accounts a ON a.id=t.account_id ORDER BY t.id DESC"
  },
  "pos-orders": {
    table: "pos_orders",
    fields: ["customer_name", "order_date", "item_count", "total", "status"],
    orderPrefix: "POS",
    orderColumn: "order_no",
    select: "SELECT id,order_no id,customer_name customer,order_date date,item_count items,total,status FROM pos_orders ORDER BY id DESC"
  },
  "custom-fields": {
    table: "custom_fields",
    fields: ["entity", "label", "type", "required"],
    select: "SELECT id,entity,label,type,IF(required=1,'Yes','No') required FROM custom_fields ORDER BY id DESC"
  },
  "ledger-entries": {
    table: "ledger_entries",
    fields: ["account_id", "entry_date", "description", "debit", "credit"],
    select: "SELECT le.id,a.name account_name,le.entry_date,le.description,le.debit,le.credit,le.created_at FROM ledger_entries le JOIN accounts a ON a.id=le.account_id ORDER BY le.id DESC"
  },
  "audit-logs": {
    table: "audit_logs",
    fields: [],
    readonly: true,
    select: "SELECT al.id,u.name actor_name,al.action,al.module,al.ip_address,al.created_at FROM audit_logs al LEFT JOIN users u ON u.id=al.actor_id ORDER BY al.id DESC LIMIT 100"
  }
};

function auth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ message: "Missing token" });
  try {
    req.user = jwt.verify(token, jwtSecret);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

async function withTransaction(callback, attempts = 3) {
  for (let tryNo = 1; tryNo <= attempts; tryNo += 1) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      await conn.query("SET innodb_lock_wait_timeout = 5");
      const result = await callback(conn);
      await conn.commit();
      return result;
    } catch (err) {
      await conn.rollback();
      const deadlock = err.errno === 1213 || err.errno === 1205 || err.code === "ER_LOCK_DEADLOCK" || err.code === "ER_LOCK_WAIT_TIMEOUT";
      if (!deadlock || tryNo === attempts) throw err;
      await new Promise((resolve) => setTimeout(resolve, 80 * tryNo));
    } finally {
      conn.release();
    }
  }
}

async function audit(conn, userId, action, module, ip) {
  await conn.execute(
    "INSERT INTO audit_logs(actor_id, action, module, ip_address) VALUES (?,?,?,?)",
    [userId, action, module, ip]
  );
}

function cleanBody(body, fields) {
  return Object.fromEntries(fields.filter((field) => body[field] !== undefined).map((field) => [field, body[field]]));
}

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const [[user]] = await pool.execute(
      "SELECT u.id,u.name,u.email,u.password_hash,r.name role FROM users u JOIN roles r ON r.id=u.role_id WHERE u.email=? AND u.active=1",
      [email]
    );
    if (!user || !(await bcrypt.compare(password || "", user.password_hash))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role };
    res.json({ token: jwt.sign(safeUser, jwtSecret, { expiresIn: "8h" }), user: safeUser });
  } catch (err) {
    next(err);
  }
});

app.get("/api/dashboard", auth, async (_req, res, next) => {
  try {
    const [[summary]] = await pool.query(`
      SELECT
        (SELECT COALESCE(SUM(total),0) FROM sales_orders WHERE status <> 'Cancelled') revenue,
        (SELECT COALESCE(SUM(balance),0) FROM accounts) cash,
        (SELECT COALESCE(SUM(price * stock),0) FROM products) stockValue,
        (SELECT COUNT(*) FROM purchase_orders WHERE status = 'Pending') openPurchaseOrders
    `);
    res.json(summary);
  } catch (err) {
    next(err);
  }
});

app.get("/api/me", auth, async (req, res) => {
  res.json({
    user: { ...req.user, workspaceId: 1, isOwner: req.user.role === "Admin" },
    workspace: { id: 1, name: "Waqas", slug: "waqas", status: "trialing", spaceQuota: 2, userQuota: 5, mfaRequired: false },
    billing: { mode: "trial_only", subscriptionStatus: "trialing", lapsed: false },
    enabledModules: ["sales", "purchases", "inventory", "hr", "crm", "pos", "accounts", "ledgers", "reports"],
    enabledSubModules: [],
    permissions: [],
    spaces: [{ id: 1, name: "Main", slug: "main" }]
  });
});

for (const [name, config] of Object.entries(resources)) {
  app.get(`/api/${name}`, auth, async (_req, res, next) => {
    try {
      const [rows] = await pool.query(config.select);
      res.json(rows);
    } catch (err) {
      next(err);
    }
  });

  if (!config.readonly) {
    app.post(`/api/${name}`, auth, async (req, res, next) => {
      try {
        const body = cleanBody(req.body, config.fields);
        const saved = await withTransaction(async (conn) => {
          if (config.orderPrefix) body[config.orderColumn || "order_no"] = `${config.orderPrefix}-${Date.now()}`;
          body.created_by = req.user.id;
          const fields = Object.keys(body);
          const values = Object.values(body);
          const marks = fields.map(() => "?").join(",");
          const [result] = await conn.execute(`INSERT INTO ${config.table} (${fields.join(",")}) VALUES (${marks})`, values);
          await audit(conn, req.user.id, `Created ${name} #${result.insertId}`, name, req.ip);
          return result;
        });
        res.status(201).json({ id: saved.insertId });
      } catch (err) {
        next(err);
      }
    });

    app.put(`/api/${name}/:id`, auth, async (req, res, next) => {
      try {
        const body = cleanBody(req.body, config.fields);
        const saved = await withTransaction(async (conn) => {
          await conn.execute(`SELECT id FROM ${config.table} WHERE id = ? FOR UPDATE`, [req.params.id]);
          body.updated_by = req.user.id;
          const fields = Object.keys(body);
          if (!fields.length) return { affectedRows: 0 };
          const setSql = fields.map((field) => `${field}=?`).join(",");
          const [result] = await conn.execute(`UPDATE ${config.table} SET ${setSql} WHERE id=?`, [...Object.values(body), req.params.id]);
          await audit(conn, req.user.id, `Updated ${name} #${req.params.id}`, name, req.ip);
          return result;
        });
        res.json({ updated: saved.affectedRows });
      } catch (err) {
        next(err);
      }
    });

    app.delete(`/api/${name}/:id`, auth, async (req, res, next) => {
      try {
        const deleted = await withTransaction(async (conn) => {
          await conn.execute(`SELECT id FROM ${config.table} WHERE id = ? FOR UPDATE`, [req.params.id]);
          const [result] = await conn.execute(`DELETE FROM ${config.table} WHERE id=?`, [req.params.id]);
          await audit(conn, req.user.id, `Deleted ${name} #${req.params.id}`, name, req.ip);
          return result;
        });
        res.json({ deleted: deleted.affectedRows });
      } catch (err) {
        next(err);
      }
    });
  }
}

const liveAliases = {
  "/sales/customers": ["customers", "customers"],
  "/sales/quotations": ["quotations", "quotations"],
  "/sales/sale-orders": ["sales-orders", "saleOrders"],
  "/sales/delivery-notes": ["delivery-notes", "deliveryNotes"],
  "/taxes": ["taxes", "taxes"],
  "/purchases/vendors": ["vendors", "vendors"],
  "/purchases/rfqs": ["rfqs", "rfqs"],
  "/purchases/purchase-orders": ["purchase-orders", "purchaseOrders"],
  "/purchases/grns": ["grns", "grns"],
  "/inventory/items": ["products", "items"],
  "/inventory/warehouses": ["warehouses", "warehouses"],
  "/inventory/stocks": ["products", "stocks"],
  "/inventory/transfers": ["stock-transfers", "transfers"],
  "/crm/deals": ["deals", "deals"],
  "/crm/leads": ["crm-leads", "leads"],
  "/crm/contacts": ["crm-contacts", "contacts"],
  "/crm/pipelines": ["crm-pipelines", "pipelines"],
  "/hr/employees": ["employees", "employees"],
  "/hr/payrolls": ["hr-payrolls", "payrolls"],
  "/hr/leaves": ["hr-leaves", "leaves"],
  "/hr/advances": ["hr-advances", "advances"],
  "/accounts/transactions/list": ["transactions", "transactions"],
  "/pos/orders": ["pos-orders", "orders"],
  "/custom-fields": ["custom-fields", "definitions"],
};

for (const [path, [resourceName, payloadKey]] of Object.entries(liveAliases)) {
  app.get(`/api${path}`, auth, async (_req, res, next) => {
    try {
      const [rows] = await pool.query(resources[resourceName].select);
      res.json({ [payloadKey]: rows });
    } catch (err) {
      next(err);
    }
  });
}

app.post("/api/products/:id/move-stock", auth, async (req, res, next) => {
  try {
    await pool.execute("CALL move_stock_safe(?,?,?,?)", [
      req.params.id,
      Number(req.body.quantity),
      req.body.reason || "Manual adjustment",
      req.user.id
    ]);
    await withTransaction(async (conn) => {
      await audit(conn, req.user.id, `Moved stock for product #${req.params.id}`, "Inventory", req.ip);
    });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.use((err, _req, res, _next) => {
  const duplicate = err.code === "ER_DUP_ENTRY";
  const conflict = err.errno === 1213 || err.errno === 1205;
  res.status(duplicate ? 409 : conflict ? 423 : 500).json({
    message: duplicate ? "Duplicate record" : conflict ? "Record is busy, please retry" : err.message
  });
});

app.listen(port, () => {
  console.log(`Lumen ERP API running on http://localhost:${port}`);
});
