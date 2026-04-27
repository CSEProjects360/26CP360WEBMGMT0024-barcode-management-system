# API Documentation

The backend exposes REST APIs for Barcode Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/BarcodeStockItem` | List Barcode Stock Items |
| POST | `/api/domain/BarcodeStockItem` | Create Barcode Stock Items entry |
| GET | `/api/domain/BarcodeSupplier` | List Barcode Suppliers |
| POST | `/api/domain/BarcodeSupplier` | Create Barcode Suppliers entry |
| GET | `/api/domain/BarcodeStockMovement` | List Barcode Stock Movements |
| POST | `/api/domain/BarcodeStockMovement` | Create Barcode Stock Movements entry |
| GET | `/api/domain/BarcodePurchaseOrder` | List Barcode Purchase Orders |
| POST | `/api/domain/BarcodePurchaseOrder` | Create Barcode Purchase Orders entry |
| GET | `/api/domain/BarcodeStockAlert` | List Barcode Stock Alerts |
| POST | `/api/domain/BarcodeStockAlert` | Create Barcode Stock Alerts entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
