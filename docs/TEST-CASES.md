# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Stock Items, Low Stock Alerts, Active Suppliers, and Stock Value are shown |
| TC-004 | Create BarcodeStockItem | Open Barcode Stock Items page and submit valid form | New BarcodeStockItem entry is created |
| TC-005 | Edit record | Update an existing Barcode Stock Items item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Barcode Stock Items | Search by domain fields | Matching Barcode Stock Items are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Record Stock In, Record Stock Out, Review Reorder Alert.
