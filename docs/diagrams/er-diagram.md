# ER Diagram

This ER diagram describes the main database relationships for Barcode Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Barcode Stock Items, Barcode Suppliers, Barcode Stock Movements, Barcode Purchase Orders, Barcode Stock Alerts. Key fields include Barcode Stock Items with Barcode StockItem Code, Barcode StockItem Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode StockItem Status, Barcode SKU Code, Barcode Quantity, Barcode Reorder Level; Barcode Suppliers with Barcode Supplier Code, Barcode Supplier Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode Supplier Status, Barcode Supplier Code, Barcode City, Barcode Contact Number; Barcode Stock Movements with Barcode StockMovement Code, Barcode StockMovement Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode StockMovement Status, Barcode Movement Number, Barcode Movement Type, Barcode Movement Quantity; Barcode Purchase Orders with Barcode PurchaseOrder Code, Barcode PurchaseOrder Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode PurchaseOrder Status, Barcode Order Number, Barcode Order Date, Barcode Order Amount; Barcode Stock Alerts with Barcode StockAlert Code, Barcode StockAlert Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode StockAlert Status, Barcode Alert Number, Barcode Current Stock, Barcode Reorder Level.

## Entity Field Summary

- Barcode Stock Items: Barcode StockItem Code, Barcode StockItem Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode StockItem Status, Barcode SKU Code, Barcode Quantity, Barcode Reorder Level
- Barcode Suppliers: Barcode Supplier Code, Barcode Supplier Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode Supplier Status, Barcode Supplier Code, Barcode City, Barcode Contact Number
- Barcode Stock Movements: Barcode StockMovement Code, Barcode StockMovement Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode StockMovement Status, Barcode Movement Number, Barcode Movement Type, Barcode Movement Quantity
- Barcode Purchase Orders: Barcode PurchaseOrder Code, Barcode PurchaseOrder Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode PurchaseOrder Status, Barcode Order Number, Barcode Order Date, Barcode Order Amount
- Barcode Stock Alerts: Barcode StockAlert Code, Barcode StockAlert Name, Barcode Category, Inventory & Warehouse Management Owner, Barcode StockAlert Status, Barcode Alert Number, Barcode Current Stock, Barcode Reorder Level
