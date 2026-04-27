export const projectConfig: any = {
  "projectName": "barcode-management-system",
  "displayName": "Barcode Management",
  "shortDescription": "Barcode Management for inventory & warehouse workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready barcode management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Inventory Admin",
    "Store Manager",
    "Purchase Officer",
    "Warehouse Staff"
  ],
  "useCases": [
    "Manage barcode stock items for Barcode Management",
    "Track barcode suppliers and operational ownership",
    "Run record stock in workflow",
    "Generate barcode reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "process-board",
  "visualIdentity": {
    "icon": "Boxes",
    "heroTitle": "Barcode Management Workspace",
    "heroSubtitle": "Barcode Management workspace for barcode stock items, barcode suppliers, barcode stock movements, barcode purchase orders, guided workflows, reports, and audit history.",
    "vectorTitle": "Barcode Management vector dashboard",
    "vectorMotifs": [
      "Barcode Stock Items",
      "Barcode Suppliers",
      "Barcode Stock Movements",
      "Barcode Purchase Orders",
      "Barcode Stock Alerts"
    ],
    "badge": "Warehouse Major Project",
    "vectorStyle": "inventory-dashboard"
  },
  "sidebarGroups": [
    {
      "group": "Stock Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Warehouse",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Barcode Stock Items",
          "icon": "Package",
          "route": "/barcode-stock-items",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Barcode Suppliers",
          "icon": "Truck",
          "route": "/barcode-suppliers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Barcode Stock Movements",
          "icon": "ArrowRightLeft",
          "route": "/barcode-stock-movements",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Barcode Purchase Orders",
          "icon": "ShoppingCart",
          "route": "/barcode-purchase-orders",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Barcode Stock Alerts",
          "icon": "TriangleAlert",
          "route": "/barcode-stock-alerts",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Record Stock In",
          "icon": "ArrowLeftRight",
          "route": "/barcode-workflows/record-stock-in",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Stock Out",
          "icon": "ArrowLeftRight",
          "route": "/barcode-workflows/record-stock-out",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Review Reorder Alert",
          "icon": "ArrowLeftRight",
          "route": "/barcode-workflows/review-reorder-alert",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "Boxes",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "BarcodeStockItem",
      "plural": "Barcode Stock Items",
      "route": "/barcode-stock-items",
      "icon": "Package",
      "fields": [
        {
          "name": "stockItemCode",
          "label": "Barcode StockItem Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode StockItem Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode StockItem Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "sku",
          "label": "Barcode SKU Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "quantity",
          "label": "Barcode Quantity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reorderLevel",
          "label": "Barcode Reorder Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Barcode Stock Items",
        "createAction": "Add Barcode StockItem",
        "intro": "Barcode Management uses barcode stock items to handle barcode operations with domain-specific tracking.",
        "searchPlaceholder": "Search barcode stock items by code, name, category, owner, or status...",
        "emptyState": "No barcode stock items have been added yet.",
        "successMessage": "Barcode Stock Item saved successfully.",
        "validationMessage": "Please enter valid barcode stock items details."
      },
      "seed": [
        {
          "stockItemCode": "BSI-2026-0001",
          "name": "BSI-2026-0001",
          "category": "BSI-2026-0001",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "sku": "BSI-2026-0001",
          "quantity": "BSI-2026-0001",
          "reorderLevel": "BSI-2026-0001",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "stockItemCode": "BSI-2026-0002",
          "name": "BSI-2026-0002",
          "category": "BSI-2026-0002",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "sku": "BSI-2026-0002",
          "quantity": "BSI-2026-0002",
          "reorderLevel": "BSI-2026-0002",
          "title": "Barcode Raw Material Batch"
        },
        {
          "stockItemCode": "BSI-2026-0003",
          "name": "BSI-2026-0003",
          "category": "BSI-2026-0003",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "sku": "BSI-2026-0003",
          "quantity": "BSI-2026-0003",
          "reorderLevel": "BSI-2026-0003",
          "title": "Barcode Dispatch Carton"
        },
        {
          "stockItemCode": "BSI-2026-0004",
          "name": "BSI-2026-0004",
          "category": "BSI-2026-0004",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "sku": "BSI-2026-0004",
          "quantity": "BSI-2026-0004",
          "reorderLevel": "BSI-2026-0004",
          "title": "Barcode Wireless Keyboard SKU"
        },
        {
          "stockItemCode": "BSI-2026-0005",
          "name": "BSI-2026-0005",
          "category": "BSI-2026-0005",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "sku": "BSI-2026-0005",
          "quantity": "BSI-2026-0005",
          "reorderLevel": "BSI-2026-0005",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "stockItemCode": "BSI-2026-0006",
          "name": "BSI-2026-0006",
          "category": "BSI-2026-0006",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "sku": "BSI-2026-0006",
          "quantity": "BSI-2026-0006",
          "reorderLevel": "BSI-2026-0006",
          "title": "Barcode Raw Material Batch"
        },
        {
          "stockItemCode": "BSI-2026-0007",
          "name": "BSI-2026-0007",
          "category": "BSI-2026-0007",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "sku": "BSI-2026-0007",
          "quantity": "BSI-2026-0007",
          "reorderLevel": "BSI-2026-0007",
          "title": "Barcode Dispatch Carton"
        },
        {
          "stockItemCode": "BSI-2026-0008",
          "name": "BSI-2026-0008",
          "category": "BSI-2026-0008",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "sku": "BSI-2026-0008",
          "quantity": "BSI-2026-0008",
          "reorderLevel": "BSI-2026-0008",
          "title": "Barcode Wireless Keyboard SKU"
        },
        {
          "stockItemCode": "BSI-2026-0009",
          "name": "BSI-2026-0009",
          "category": "BSI-2026-0009",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "sku": "BSI-2026-0009",
          "quantity": "BSI-2026-0009",
          "reorderLevel": "BSI-2026-0009",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "stockItemCode": "BSI-2026-0010",
          "name": "BSI-2026-0010",
          "category": "BSI-2026-0010",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "sku": "BSI-2026-0010",
          "quantity": "BSI-2026-0010",
          "reorderLevel": "BSI-2026-0010",
          "title": "Barcode Raw Material Batch"
        }
      ]
    },
    {
      "name": "BarcodeSupplier",
      "plural": "Barcode Suppliers",
      "route": "/barcode-suppliers",
      "icon": "Truck",
      "fields": [
        {
          "name": "supplierCode",
          "label": "Barcode Supplier Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode Supplier Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode Supplier Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "supplierCode",
          "label": "Barcode Supplier Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "city",
          "label": "Barcode City",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "contact",
          "label": "Barcode Contact Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Barcode Suppliers",
        "createAction": "Manage Barcode Supplier",
        "intro": "Barcode Management uses barcode suppliers to handle barcode operations with domain-specific tracking.",
        "searchPlaceholder": "Search barcode suppliers by code, name, category, owner, or status...",
        "emptyState": "No barcode suppliers have been added yet.",
        "successMessage": "Barcode Supplier saved successfully.",
        "validationMessage": "Please enter valid barcode suppliers details."
      },
      "seed": [
        {
          "supplierCode": "BS-2026-0001",
          "name": "BS-2026-0001",
          "category": "BS-2026-0001",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "city": "Pune",
          "contact": "+91 9800000000",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "supplierCode": "BS-2026-0002",
          "name": "BS-2026-0002",
          "category": "BS-2026-0002",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "city": "Mumbai",
          "contact": "+91 9800013791",
          "title": "Barcode Raw Material Batch"
        },
        {
          "supplierCode": "BS-2026-0003",
          "name": "BS-2026-0003",
          "category": "BS-2026-0003",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "city": "Bengaluru",
          "contact": "+91 9800027582",
          "title": "Barcode Dispatch Carton"
        },
        {
          "supplierCode": "BS-2026-0004",
          "name": "BS-2026-0004",
          "category": "BS-2026-0004",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "city": "Hyderabad",
          "contact": "+91 9800041373",
          "title": "Barcode Wireless Keyboard SKU"
        },
        {
          "supplierCode": "BS-2026-0005",
          "name": "BS-2026-0005",
          "category": "BS-2026-0005",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "city": "Ahmedabad",
          "contact": "+91 9800055164",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "supplierCode": "BS-2026-0006",
          "name": "BS-2026-0006",
          "category": "BS-2026-0006",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "city": "Jaipur",
          "contact": "+91 9800068955",
          "title": "Barcode Raw Material Batch"
        }
      ]
    },
    {
      "name": "BarcodeStockMovement",
      "plural": "Barcode Stock Movements",
      "route": "/barcode-stock-movements",
      "icon": "ArrowRightLeft",
      "fields": [
        {
          "name": "stockMovementCode",
          "label": "Barcode StockMovement Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode StockMovement Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode StockMovement Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "movementNo",
          "label": "Barcode Movement Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "movementType",
          "label": "Barcode Movement Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "quantity",
          "label": "Barcode Movement Quantity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Barcode Stock Movements",
        "createAction": "Manage Barcode StockMovement",
        "intro": "Barcode Management uses barcode stock movements to handle barcode operations with domain-specific tracking.",
        "searchPlaceholder": "Search barcode stock movements by code, name, category, owner, or status...",
        "emptyState": "No barcode stock movements have been added yet.",
        "successMessage": "Barcode Stock Movement saved successfully.",
        "validationMessage": "Please enter valid barcode stock movements details."
      },
      "seed": [
        {
          "stockMovementCode": "BSM-2026-0001",
          "name": "BSM-2026-0001",
          "category": "BSM-2026-0001",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "movementNo": "BSM-2026-0001",
          "movementType": "BSM-2026-0001",
          "quantity": "BSM-2026-0001",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "stockMovementCode": "BSM-2026-0002",
          "name": "BSM-2026-0002",
          "category": "BSM-2026-0002",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "movementNo": "BSM-2026-0002",
          "movementType": "BSM-2026-0002",
          "quantity": "BSM-2026-0002",
          "title": "Barcode Raw Material Batch"
        },
        {
          "stockMovementCode": "BSM-2026-0003",
          "name": "BSM-2026-0003",
          "category": "BSM-2026-0003",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "movementNo": "BSM-2026-0003",
          "movementType": "BSM-2026-0003",
          "quantity": "BSM-2026-0003",
          "title": "Barcode Dispatch Carton"
        },
        {
          "stockMovementCode": "BSM-2026-0004",
          "name": "BSM-2026-0004",
          "category": "BSM-2026-0004",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "movementNo": "BSM-2026-0004",
          "movementType": "BSM-2026-0004",
          "quantity": "BSM-2026-0004",
          "title": "Barcode Wireless Keyboard SKU"
        },
        {
          "stockMovementCode": "BSM-2026-0005",
          "name": "BSM-2026-0005",
          "category": "BSM-2026-0005",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "movementNo": "BSM-2026-0005",
          "movementType": "BSM-2026-0005",
          "quantity": "BSM-2026-0005",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "stockMovementCode": "BSM-2026-0006",
          "name": "BSM-2026-0006",
          "category": "BSM-2026-0006",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "movementNo": "BSM-2026-0006",
          "movementType": "BSM-2026-0006",
          "quantity": "BSM-2026-0006",
          "title": "Barcode Raw Material Batch"
        }
      ]
    },
    {
      "name": "BarcodePurchaseOrder",
      "plural": "Barcode Purchase Orders",
      "route": "/barcode-purchase-orders",
      "icon": "ShoppingCart",
      "fields": [
        {
          "name": "purchaseOrderCode",
          "label": "Barcode PurchaseOrder Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode PurchaseOrder Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode PurchaseOrder Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Barcode Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderDate",
          "label": "Barcode Order Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Barcode Order Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Barcode Purchase Orders",
        "createAction": "Manage Barcode PurchaseOrder",
        "intro": "Barcode Management uses barcode purchase orders to handle barcode operations with domain-specific tracking.",
        "searchPlaceholder": "Search barcode purchase orders by code, name, category, owner, or status...",
        "emptyState": "No barcode purchase orders have been added yet.",
        "successMessage": "Barcode Purchase Order saved successfully.",
        "validationMessage": "Please enter valid barcode purchase orders details."
      },
      "seed": [
        {
          "purchaseOrderCode": "BPO-2026-0001",
          "name": "BPO-2026-0001",
          "category": "BPO-2026-0001",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "orderNo": "BPO-2026-0001",
          "orderDate": "BPO-2026-0001",
          "amount": "BPO-2026-0001",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "purchaseOrderCode": "BPO-2026-0002",
          "name": "BPO-2026-0002",
          "category": "BPO-2026-0002",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "orderNo": "BPO-2026-0002",
          "orderDate": "BPO-2026-0002",
          "amount": "BPO-2026-0002",
          "title": "Barcode Raw Material Batch"
        },
        {
          "purchaseOrderCode": "BPO-2026-0003",
          "name": "BPO-2026-0003",
          "category": "BPO-2026-0003",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "orderNo": "BPO-2026-0003",
          "orderDate": "BPO-2026-0003",
          "amount": "BPO-2026-0003",
          "title": "Barcode Dispatch Carton"
        },
        {
          "purchaseOrderCode": "BPO-2026-0004",
          "name": "BPO-2026-0004",
          "category": "BPO-2026-0004",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "orderNo": "BPO-2026-0004",
          "orderDate": "BPO-2026-0004",
          "amount": "BPO-2026-0004",
          "title": "Barcode Wireless Keyboard SKU"
        },
        {
          "purchaseOrderCode": "BPO-2026-0005",
          "name": "BPO-2026-0005",
          "category": "BPO-2026-0005",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "orderNo": "BPO-2026-0005",
          "orderDate": "BPO-2026-0005",
          "amount": "BPO-2026-0005",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "purchaseOrderCode": "BPO-2026-0006",
          "name": "BPO-2026-0006",
          "category": "BPO-2026-0006",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "orderNo": "BPO-2026-0006",
          "orderDate": "BPO-2026-0006",
          "amount": "BPO-2026-0006",
          "title": "Barcode Raw Material Batch"
        }
      ]
    },
    {
      "name": "BarcodeStockAlert",
      "plural": "Barcode Stock Alerts",
      "route": "/barcode-stock-alerts",
      "icon": "TriangleAlert",
      "fields": [
        {
          "name": "stockAlertCode",
          "label": "Barcode StockAlert Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode StockAlert Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode StockAlert Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "alertNo",
          "label": "Barcode Alert Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "currentStock",
          "label": "Barcode Current Stock",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reorderLevel",
          "label": "Barcode Reorder Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Barcode Stock Alerts",
        "createAction": "Manage Barcode StockAlert",
        "intro": "Barcode Management uses barcode stock alerts to handle barcode operations with domain-specific tracking.",
        "searchPlaceholder": "Search barcode stock alerts by code, name, category, owner, or status...",
        "emptyState": "No barcode stock alerts have been added yet.",
        "successMessage": "Barcode Stock Alert saved successfully.",
        "validationMessage": "Please enter valid barcode stock alerts details."
      },
      "seed": [
        {
          "stockAlertCode": "BSA-2026-0001",
          "name": "BSA-2026-0001",
          "category": "BSA-2026-0001",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "alertNo": "BSA-2026-0001",
          "currentStock": "BSA-2026-0001",
          "reorderLevel": "BSA-2026-0001",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "stockAlertCode": "BSA-2026-0002",
          "name": "BSA-2026-0002",
          "category": "BSA-2026-0002",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "alertNo": "BSA-2026-0002",
          "currentStock": "BSA-2026-0002",
          "reorderLevel": "BSA-2026-0002",
          "title": "Barcode Raw Material Batch"
        },
        {
          "stockAlertCode": "BSA-2026-0003",
          "name": "BSA-2026-0003",
          "category": "BSA-2026-0003",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "alertNo": "BSA-2026-0003",
          "currentStock": "BSA-2026-0003",
          "reorderLevel": "BSA-2026-0003",
          "title": "Barcode Dispatch Carton"
        },
        {
          "stockAlertCode": "BSA-2026-0004",
          "name": "BSA-2026-0004",
          "category": "BSA-2026-0004",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "alertNo": "BSA-2026-0004",
          "currentStock": "BSA-2026-0004",
          "reorderLevel": "BSA-2026-0004",
          "title": "Barcode Wireless Keyboard SKU"
        },
        {
          "stockAlertCode": "BSA-2026-0005",
          "name": "BSA-2026-0005",
          "category": "BSA-2026-0005",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "alertNo": "BSA-2026-0005",
          "currentStock": "BSA-2026-0005",
          "reorderLevel": "BSA-2026-0005",
          "title": "Barcode Printer Paper Reorder"
        },
        {
          "stockAlertCode": "BSA-2026-0006",
          "name": "BSA-2026-0006",
          "category": "BSA-2026-0006",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "alertNo": "BSA-2026-0006",
          "currentStock": "BSA-2026-0006",
          "reorderLevel": "BSA-2026-0006",
          "title": "Barcode Raw Material Batch"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "RecordStockIn",
      "label": "Record Stock In",
      "description": "Record Stock In for barcode management with clear steps, ownership, and audit-ready status updates.",
      "route": "/barcode-workflows/record-stock-in",
      "steps": [
        "Select Item",
        "Select Supplier",
        "Enter Quantity",
        "Update Stock"
      ],
      "actions": [
        "Select Item",
        "Select Supplier",
        "Enter Quantity",
        "Update Stock"
      ],
      "serviceMethod": "recordStockIn",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordStockOut",
      "label": "Record Stock Out",
      "description": "Record Stock Out for barcode management with clear steps, ownership, and audit-ready status updates.",
      "route": "/barcode-workflows/record-stock-out",
      "steps": [
        "Select Item",
        "Check Quantity",
        "Confirm Dispatch",
        "Update Ledger"
      ],
      "actions": [
        "Select Item",
        "Check Quantity",
        "Confirm Dispatch",
        "Update Ledger"
      ],
      "serviceMethod": "recordStockOut",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ReviewReorderAlert",
      "label": "Review Reorder Alert",
      "description": "Review Reorder Alert for barcode management with clear steps, ownership, and audit-ready status updates.",
      "route": "/barcode-workflows/review-reorder-alert",
      "steps": [
        "Open Alert",
        "Select Supplier",
        "Create Purchase Order",
        "Resolve Alert"
      ],
      "actions": [
        "Open Alert",
        "Select Supplier",
        "Create Purchase Order",
        "Resolve Alert"
      ],
      "serviceMethod": "reviewReorderAlert",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "inventory-barcode",
    "sidebarTitle": "Barcode Management for inventory & warehouse workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "barcode-management",
    "displayName": "Barcode Management",
    "domain": "inventory",
    "designTemplateId": "inventory-process-board",
    "designTemplateName": "Barcode Management Process Board",
    "style": "inventory-major-project",
    "styleDescription": "Barcode Management layout with inventory-dashboard visuals and domain-specific controls.",
    "colors": {
      "primary": "#334155",
      "accent": "#ea580c",
      "background": "#f8fafc",
      "surface": "#ffffff",
      "muted": "#ffedd5",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "inventory-dashboard",
    "vectorFamily": "inventory-barcode",
    "illustration": {
      "title": "Barcode Management visual",
      "motifs": [
        "Barcode Stock Items",
        "Barcode Suppliers",
        "Barcode Stock Movements",
        "Barcode Purchase Orders"
      ]
    },
    "sidebarVariant": "process-board",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "process-board"
    }
  },
  "dashboardTitle": "Barcode Management Command Center",
  "dashboardIntro": "Barcode Management shows barcode stock items, barcode suppliers, barcode stock movements, barcode purchase orders, workflows, alerts, and reports.",
  "workflowPanelTitle": "Barcode Management Workflow Board",
  "tableSearchPlaceholder": "Search barcode stock items, barcode suppliers, barcode stock movements...",
  "emptyState": "No barcode stock items found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Warehouse",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/barcode-stock-items",
      "label": "Barcode Stock Items",
      "icon": "Package",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/barcode-suppliers",
      "label": "Barcode Suppliers",
      "icon": "Truck",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/barcode-stock-movements",
      "label": "Barcode Stock Movements",
      "icon": "ArrowRightLeft",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/barcode-purchase-orders",
      "label": "Barcode Purchase Orders",
      "icon": "ShoppingCart",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/barcode-stock-alerts",
      "label": "Barcode Stock Alerts",
      "icon": "TriangleAlert",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/barcode-workflows/record-stock-in",
      "label": "Record Stock In",
      "icon": "ArrowLeftRight",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/barcode-workflows/record-stock-out",
      "label": "Record Stock Out",
      "icon": "ArrowLeftRight",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/barcode-workflows/review-reorder-alert",
      "label": "Review Reorder Alert",
      "icon": "ArrowLeftRight",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "Boxes",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Stock Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:BarcodeStockItem",
      "title": "Total Stock Items",
      "helper": "count metric from BarcodeStockItem",
      "sourceEntity": "BarcodeStockItem",
      "metric": "count",
      "value": "36"
    },
    {
      "key": "domain:BarcodeSupplier",
      "title": "Low Stock Alerts",
      "helper": "pendingCount metric from BarcodeSupplier",
      "sourceEntity": "BarcodeSupplier",
      "metric": "pendingCount",
      "value": "36"
    },
    {
      "key": "domain:BarcodeStockMovement",
      "title": "Active Suppliers",
      "helper": "sumValue metric from BarcodeStockMovement",
      "sourceEntity": "BarcodeStockMovement",
      "metric": "sumValue",
      "value": "13"
    },
    {
      "key": "domain:BarcodePurchaseOrder",
      "title": "Stock Value",
      "helper": "todayCount metric from BarcodePurchaseOrder",
      "sourceEntity": "BarcodePurchaseOrder",
      "metric": "todayCount",
      "value": "34"
    }
  ],
  "domainModules": [
    {
      "title": "Barcode Stock Items",
      "description": "Barcode Stock Items module with Barcode StockItem Code, Barcode StockItem Name, Barcode Category, Inventory & Warehouse Management Owner.",
      "metric": "27",
      "tone": "blue"
    },
    {
      "title": "Barcode Suppliers",
      "description": "Barcode Suppliers module with Barcode Supplier Code, Barcode Supplier Name, Barcode Category, Inventory & Warehouse Management Owner.",
      "metric": "18",
      "tone": "emerald"
    },
    {
      "title": "Barcode Stock Movements",
      "description": "Barcode Stock Movements module with Barcode StockMovement Code, Barcode StockMovement Name, Barcode Category, Inventory & Warehouse Management Owner.",
      "metric": "33",
      "tone": "amber"
    },
    {
      "title": "Barcode Purchase Orders",
      "description": "Barcode Purchase Orders module with Barcode PurchaseOrder Code, Barcode PurchaseOrder Name, Barcode Category, Inventory & Warehouse Management Owner.",
      "metric": "29",
      "tone": "rose"
    },
    {
      "title": "Barcode Stock Alerts",
      "description": "Barcode Stock Alerts module with Barcode StockAlert Code, Barcode StockAlert Name, Barcode Category, Inventory & Warehouse Management Owner.",
      "metric": "20",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Item",
    "Select Supplier",
    "Enter Quantity",
    "Update Stock"
  ],
  "quickActions": [
    "Record Stock In",
    "Record Stock Out",
    "Review Reorder Alert"
  ],
  "insightPanels": [
    {
      "title": "Record Stock In",
      "value": "11",
      "description": "Record Stock In for barcode management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Stock Out",
      "value": "9",
      "description": "Record Stock Out for barcode management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Review Reorder Alert",
      "value": "8",
      "description": "Review Reorder Alert for barcode management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "stockItemCode",
      "label": "Barcode StockItem Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Barcode StockItem Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Barcode Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Inventory & Warehouse Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Barcode StockItem Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "sku",
      "label": "Barcode SKU Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "quantity",
      "label": "Barcode Quantity",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "reorderLevel",
      "label": "Barcode Reorder Level",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "BarcodeStockItem",
    "title": "Barcode Stock Items",
    "route": "/barcode-stock-items",
    "createAction": "Add Barcode StockItem",
    "intro": "Barcode Management uses barcode stock items to handle barcode operations with domain-specific tracking.",
    "searchPlaceholder": "Search barcode stock items by code, name, category, owner, or status...",
    "emptyState": "No barcode stock items have been added yet.",
    "fields": [
      {
        "name": "stockItemCode",
        "label": "Barcode StockItem Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Barcode StockItem Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Barcode Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Inventory & Warehouse Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Barcode StockItem Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "sku",
        "label": "Barcode SKU Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "quantity",
        "label": "Barcode Quantity",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "reorderLevel",
        "label": "Barcode Reorder Level",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "stockItemCode",
        "label": "Barcode StockItem Code"
      },
      {
        "key": "name",
        "label": "Barcode StockItem Name"
      },
      {
        "key": "category",
        "label": "Barcode Category"
      },
      {
        "key": "ownerName",
        "label": "Inventory & Warehouse Management Owner"
      },
      {
        "key": "status",
        "label": "Barcode StockItem Status"
      },
      {
        "key": "sku",
        "label": "Barcode SKU Code"
      },
      {
        "key": "quantity",
        "label": "Barcode Quantity"
      },
      {
        "key": "reorderLevel",
        "label": "Barcode Reorder Level"
      }
    ]
  },
  "transactionPage": {
    "entityName": "BarcodeSupplier",
    "title": "Barcode Suppliers",
    "route": "/barcode-suppliers",
    "createAction": "Manage Barcode Supplier",
    "intro": "Barcode Management uses barcode suppliers to handle barcode operations with domain-specific tracking.",
    "searchPlaceholder": "Search barcode suppliers by code, name, category, owner, or status...",
    "emptyState": "No barcode suppliers have been added yet.",
    "fields": [
      {
        "name": "supplierCode",
        "label": "Barcode Supplier Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Barcode Supplier Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Barcode Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Inventory & Warehouse Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Barcode Supplier Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "supplierCode",
        "label": "Barcode Supplier Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "city",
        "label": "Barcode City",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "contact",
        "label": "Barcode Contact Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "supplierCode",
        "label": "Barcode Supplier Code"
      },
      {
        "key": "name",
        "label": "Barcode Supplier Name"
      },
      {
        "key": "category",
        "label": "Barcode Category"
      },
      {
        "key": "ownerName",
        "label": "Inventory & Warehouse Management Owner"
      },
      {
        "key": "status",
        "label": "Barcode Supplier Status"
      },
      {
        "key": "supplierCode",
        "label": "Barcode Supplier Code"
      },
      {
        "key": "city",
        "label": "Barcode City"
      },
      {
        "key": "contact",
        "label": "Barcode Contact Number"
      }
    ]
  },
  "entityPages": {
    "BarcodeStockItem": {
      "entityName": "BarcodeStockItem",
      "title": "Barcode Stock Items",
      "route": "/barcode-stock-items",
      "createAction": "Add Barcode StockItem",
      "intro": "Barcode Management uses barcode stock items to handle barcode operations with domain-specific tracking.",
      "searchPlaceholder": "Search barcode stock items by code, name, category, owner, or status...",
      "emptyState": "No barcode stock items have been added yet.",
      "fields": [
        {
          "name": "stockItemCode",
          "label": "Barcode StockItem Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode StockItem Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode StockItem Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "sku",
          "label": "Barcode SKU Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "quantity",
          "label": "Barcode Quantity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reorderLevel",
          "label": "Barcode Reorder Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "stockItemCode",
          "label": "Barcode StockItem Code"
        },
        {
          "key": "name",
          "label": "Barcode StockItem Name"
        },
        {
          "key": "category",
          "label": "Barcode Category"
        },
        {
          "key": "ownerName",
          "label": "Inventory & Warehouse Management Owner"
        },
        {
          "key": "status",
          "label": "Barcode StockItem Status"
        },
        {
          "key": "sku",
          "label": "Barcode SKU Code"
        },
        {
          "key": "quantity",
          "label": "Barcode Quantity"
        },
        {
          "key": "reorderLevel",
          "label": "Barcode Reorder Level"
        }
      ]
    },
    "BarcodeSupplier": {
      "entityName": "BarcodeSupplier",
      "title": "Barcode Suppliers",
      "route": "/barcode-suppliers",
      "createAction": "Manage Barcode Supplier",
      "intro": "Barcode Management uses barcode suppliers to handle barcode operations with domain-specific tracking.",
      "searchPlaceholder": "Search barcode suppliers by code, name, category, owner, or status...",
      "emptyState": "No barcode suppliers have been added yet.",
      "fields": [
        {
          "name": "supplierCode",
          "label": "Barcode Supplier Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode Supplier Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode Supplier Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "supplierCode",
          "label": "Barcode Supplier Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "city",
          "label": "Barcode City",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "contact",
          "label": "Barcode Contact Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "supplierCode",
          "label": "Barcode Supplier Code"
        },
        {
          "key": "name",
          "label": "Barcode Supplier Name"
        },
        {
          "key": "category",
          "label": "Barcode Category"
        },
        {
          "key": "ownerName",
          "label": "Inventory & Warehouse Management Owner"
        },
        {
          "key": "status",
          "label": "Barcode Supplier Status"
        },
        {
          "key": "supplierCode",
          "label": "Barcode Supplier Code"
        },
        {
          "key": "city",
          "label": "Barcode City"
        },
        {
          "key": "contact",
          "label": "Barcode Contact Number"
        }
      ]
    },
    "BarcodeStockMovement": {
      "entityName": "BarcodeStockMovement",
      "title": "Barcode Stock Movements",
      "route": "/barcode-stock-movements",
      "createAction": "Manage Barcode StockMovement",
      "intro": "Barcode Management uses barcode stock movements to handle barcode operations with domain-specific tracking.",
      "searchPlaceholder": "Search barcode stock movements by code, name, category, owner, or status...",
      "emptyState": "No barcode stock movements have been added yet.",
      "fields": [
        {
          "name": "stockMovementCode",
          "label": "Barcode StockMovement Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode StockMovement Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode StockMovement Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "movementNo",
          "label": "Barcode Movement Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "movementType",
          "label": "Barcode Movement Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "quantity",
          "label": "Barcode Movement Quantity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "stockMovementCode",
          "label": "Barcode StockMovement Code"
        },
        {
          "key": "name",
          "label": "Barcode StockMovement Name"
        },
        {
          "key": "category",
          "label": "Barcode Category"
        },
        {
          "key": "ownerName",
          "label": "Inventory & Warehouse Management Owner"
        },
        {
          "key": "status",
          "label": "Barcode StockMovement Status"
        },
        {
          "key": "movementNo",
          "label": "Barcode Movement Number"
        },
        {
          "key": "movementType",
          "label": "Barcode Movement Type"
        },
        {
          "key": "quantity",
          "label": "Barcode Movement Quantity"
        }
      ]
    },
    "BarcodePurchaseOrder": {
      "entityName": "BarcodePurchaseOrder",
      "title": "Barcode Purchase Orders",
      "route": "/barcode-purchase-orders",
      "createAction": "Manage Barcode PurchaseOrder",
      "intro": "Barcode Management uses barcode purchase orders to handle barcode operations with domain-specific tracking.",
      "searchPlaceholder": "Search barcode purchase orders by code, name, category, owner, or status...",
      "emptyState": "No barcode purchase orders have been added yet.",
      "fields": [
        {
          "name": "purchaseOrderCode",
          "label": "Barcode PurchaseOrder Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode PurchaseOrder Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode PurchaseOrder Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Barcode Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderDate",
          "label": "Barcode Order Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Barcode Order Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "purchaseOrderCode",
          "label": "Barcode PurchaseOrder Code"
        },
        {
          "key": "name",
          "label": "Barcode PurchaseOrder Name"
        },
        {
          "key": "category",
          "label": "Barcode Category"
        },
        {
          "key": "ownerName",
          "label": "Inventory & Warehouse Management Owner"
        },
        {
          "key": "status",
          "label": "Barcode PurchaseOrder Status"
        },
        {
          "key": "orderNo",
          "label": "Barcode Order Number"
        },
        {
          "key": "orderDate",
          "label": "Barcode Order Date"
        },
        {
          "key": "amount",
          "label": "Barcode Order Amount"
        }
      ]
    },
    "BarcodeStockAlert": {
      "entityName": "BarcodeStockAlert",
      "title": "Barcode Stock Alerts",
      "route": "/barcode-stock-alerts",
      "createAction": "Manage Barcode StockAlert",
      "intro": "Barcode Management uses barcode stock alerts to handle barcode operations with domain-specific tracking.",
      "searchPlaceholder": "Search barcode stock alerts by code, name, category, owner, or status...",
      "emptyState": "No barcode stock alerts have been added yet.",
      "fields": [
        {
          "name": "stockAlertCode",
          "label": "Barcode StockAlert Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Barcode StockAlert Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Barcode Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Inventory & Warehouse Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Barcode StockAlert Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "alertNo",
          "label": "Barcode Alert Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "currentStock",
          "label": "Barcode Current Stock",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reorderLevel",
          "label": "Barcode Reorder Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "stockAlertCode",
          "label": "Barcode StockAlert Code"
        },
        {
          "key": "name",
          "label": "Barcode StockAlert Name"
        },
        {
          "key": "category",
          "label": "Barcode Category"
        },
        {
          "key": "ownerName",
          "label": "Inventory & Warehouse Management Owner"
        },
        {
          "key": "status",
          "label": "Barcode StockAlert Status"
        },
        {
          "key": "alertNo",
          "label": "Barcode Alert Number"
        },
        {
          "key": "currentStock",
          "label": "Barcode Current Stock"
        },
        {
          "key": "reorderLevel",
          "label": "Barcode Reorder Level"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready barcode management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage barcode stock items for Barcode Management, Track barcode suppliers and operational ownership, Run record stock in workflow, Generate barcode reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Barcode Management domain modelling, Inventory & Warehouse Management CRUD and dashboard design, Barcode workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Barcode Management needs a focused system for barcode stock items, barcode suppliers, barcode stock movements, barcode purchase orders, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Barcode Management domain modelling",
      "Inventory & Warehouse Management CRUD and dashboard design",
      "Barcode workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
