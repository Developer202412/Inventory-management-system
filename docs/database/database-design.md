
# Database Design

## 1. Overview

The application uses PostgreSQL as its relational database and Prisma ORM for database access and schema migrations.

The database is designed to support inventory operations, user management, purchasing, sales, stock tracking, and audit history.

## 2. Database Models

The current Prisma schema contains the following models:

| Model | Responsibility |
|---|---|
| User | Application users and roles |
| AuthSession | Refresh token session management |
| Category | Product classification |
| Product | Product information, prices, and stock balance |
| Supplier | Supplier information |
| Purchase | Purchase transactions |
| PurchaseItem | Individual products in a purchase |
| Sale | Sales transactions |
| SaleItem | Individual products in a sale |
| StockMovement | Inventory movement history |
| AuditLog | Application activity history |

## 3. Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ AuthSession : has
    User ||--o{ Purchase : creates
    User ||--o{ Sale : creates
    User ||--o{ StockMovement : records
    User ||--o{ AuditLog : performs

    Category ||--o{ Product : classifies

    Supplier ||--o{ Purchase : supplies

    Purchase ||--o{ PurchaseItem : contains
    Product ||--o{ PurchaseItem : purchased_as

    Sale ||--o{ SaleItem : contains
    Product ||--o{ SaleItem : sold_as

    Product ||--o{ StockMovement : tracks

    Purchase ||--o{ StockMovement : generates
    Sale ||--o{ StockMovement : generates
```

## 4. Important Fields

### 4.1 User

- `id`: Unique UUID.
- `firstName`: User's first name.
- `lastName`: User's last name.
- `email`: Unique email address.
- `passwordHash`: Hashed password.
- `role`: User access role.
- `isActive`: Account activation status.

### 4.2 AuthSession

- `id`: Unique session identifier.
- `userId`: Associated user.
- `tokenHash`: Hash of the refresh token.
- `familyId`: Refresh token rotation family.
- `expiresAt`: Session token expiration.
- `revokedAt`: Session revocation timestamp.
- `replacedById`: Link to the replacement session.

Raw refresh tokens must never be stored in this table.

### 4.3 Product

- `id`: Unique product identifier.
- `name`: Product name.
- `sku`: Unique stock keeping unit.
- `barcode`: Optional unique barcode.
- `categoryId`: Associated category.
- `unitOfMeasure`: Product measurement unit.
- `costPrice`: Purchase cost.
- `sellingPrice`: Selling price.
- `stockQuantity`: Current stock balance.
- `minStockLevel`: Minimum desired stock.
- `isActive`: Product availability status.

### 4.4 Purchase and PurchaseItem

A purchase belongs to one supplier and one user who created it.

A purchase can contain multiple purchase items.

Purchase quantities and unit costs are recorded separately.

Stock should increase only when a purchase is successfully received.

### 4.5 Sale and SaleItem

A sale contains one or more sale items.

Each item stores:

- Product.
- Quantity.
- Unit selling price.
- Line total.

Stock should decrease only when a sale is successfully completed.

### 4.6 StockMovement

This model records inventory changes.

Movement types include:

- PURCHASE_RECEIPT
- SALE_COMPLETION
- SALE_VOID
- PURCHASE_REVERSAL
- ADJUSTMENT_IN
- ADJUSTMENT_OUT
- CUSTOMER_RETURN
- SUPPLIER_RETURN

Each movement stores:

- Product.
- Quantity.
- Movement type.
- Balance before.
- Balance after.
- Optional purchase or sale reference.
- User responsible for the operation.
- Creation timestamp.

Movement quantities are stored as positive values. The movement type determines the direction of the stock change.

### 4.7 AuditLog

Stores information about important application activities.

Examples:

- User login.
- Product creation.
- Product updates.
- Purchase receipt.
- Sale completion.
- Stock adjustments.
- User management operations.

Audit records should be protected against unauthorized modification.

## 5. Enumerations

### UserRole

- SUPER_ADMIN
- ADMIN
- MANAGER
- STAFF

### UnitOfMeasure

- PIECE
- BOX
- PACK
- KG
- G
- TON
- LITRE
- ML
- METRE
- CM
- OTHER

### PurchaseStatus

- DRAFT
- RECEIVED
- CANCELLED

### SaleStatus

- DRAFT
- COMPLETED
- VOIDED

### StockMovementType

See the StockMovement section above.

## 6. Data Types and Precision

| Data | PostgreSQL representation |
|---|---|
| IDs | UUID |
| Monetary values | DECIMAL(14,2) |
| Quantities | DECIMAL(18,3) |
| Timestamps | TIMESTAMP |
| Audit metadata | JSONB |
| Status fields | PostgreSQL ENUM |

Financial and quantity calculations must avoid binary floating-point arithmetic.

## 7. Data Integrity Rules

1. Product SKU must be unique.
2. Product barcode must be unique when supplied.
3. Product quantities must not be negative.
4. Purchase and sale quantities must be greater than zero.
5. Completed sales must not be deleted as ordinary records.
6. Received purchases must not be cancelled without reversing their stock effects.
7. Stock movements must be created in the same transaction as the corresponding stock update.
8. Historical transaction records must be preserved.
9. Inactive users must not be allowed to authenticate.
10. Products referenced by historical transactions must not be physically deleted.

These business rules must be enforced through backend validation and transactional services. Database-level constraints should also be added where appropriate.

## 8. Migration Strategy

Prisma Migrate is used to manage database schema changes.

Current migrations:

| Migration | Description |
|---|---|
| init | Initial User and UserRole schema |
| add_inventory_modules | Inventory, purchasing, sales, and audit models |
| add_auth_sessions | Refresh token session model |

Every schema change must be reviewed, validated, and migrated.

Migration files must be committed to version control.

Production migrations must be deployed using a controlled deployment process.

## 9. Important Design Limitations

The current schema is an initial foundation.

The following capabilities have not yet been implemented or confirmed:

- Multiple warehouses and locations.
- Multi-tenant business isolation.
- Product variants.
- Tax and discount calculations.
- Payment methods and payment reconciliation.
- Supplier and customer returns workflows.
- Full audit event coverage.

These capabilities require additional design before implementation.
