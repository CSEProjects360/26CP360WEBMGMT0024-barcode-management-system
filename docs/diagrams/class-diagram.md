# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class BarcodeStockItem {
    +stockItemCode
    +name
    +category
    +ownerName
    +status
    +sku
  }
  class BarcodeSupplier {
    +supplierCode
    +name
    +category
    +ownerName
    +status
    +supplierCode
  }
  class BarcodeStockMovement {
    +stockMovementCode
    +name
    +category
    +ownerName
    +status
    +movementNo
  }
  class BarcodePurchaseOrder {
    +purchaseOrderCode
    +name
    +category
    +ownerName
    +status
    +orderNo
  }
  class BarcodeStockAlert {
    +stockAlertCode
    +name
    +category
    +ownerName
    +status
    +alertNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  BarcodeStockItem --> BarcodeSupplier
  BarcodeStockItem --> BarcodeStockMovement
  BarcodeStockItem --> BarcodePurchaseOrder
  BarcodeStockItem --> BarcodeStockAlert
  User --> AuditLog
```
