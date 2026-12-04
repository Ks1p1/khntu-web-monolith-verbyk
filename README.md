# Варіант 1: B2C Інтернет-магазин електроніки

## Опис предметної області
Веб-застосунок інтернет-магазину електроніки.
- **Категорії (`CATEGORY`)** об'єднують товари (`PRODUCT`) — зв'язок `1:N` (в одній категорії багато товарів).
- **Користувачі (`USER`)** роблять замовлення (`ORDER`) — зв'язок `1:N` (один користувач може оформити багато замовлень).
- **Замовлення (`ORDER`)** і **товари (`PRODUCT`)** пов'язані через проміжну сутність **позиції замовлення (`ORDER_ITEM`)** — зв'язок `M:N`, де зберігаються `quantity` (кількість) та `priceAtPurchase` (ціна на момент покупки).
- **Ролі:** `USER` (Покупець), `MANAGER` (Менеджер магазину), `ADMIN` (Системний адмін).

## ER-діаграма (Mermaid)

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    CATEGORY ||--o{ PRODUCT : contains
    ORDER ||--|{ ORDER_ITEM : includes
    PRODUCT ||--o{ ORDER_ITEM : appears_in

    USER {
        int id PK
        string email
        string role
    }

    CATEGORY {
        int id PK
        string name
    }

    PRODUCT {
        int id PK
        int categoryId FK
        string title
        float price
    }

    ORDER {
        int id PK
        int userId FK
        float totalAmount
        string status
    }

    ORDER_ITEM {
        int id PK
        int orderId FK
        int productId FK
        int quantity
        float priceAtPurchase
    }
```
