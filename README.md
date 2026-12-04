\# Варіант 1: B2C Інтернет-магазин електроніки



\## Опис предметної області

Веб-застосунок інтернет-магазину електроніки.

\- \*\*Категорії (`CATEGORY`)\*\* об'єднують товари (`PRODUCT`) — зв'язок `1:N` (в одній категорії багато товарів).

\- \*\*Користувачі (`USER`)\*\* роблять замовлення (`ORDER`) — зв'язок `1:N` (один користувач може оформити багато замовлень).

\- \*\*Замовлення (`ORDER`)\*\* і \*\*товари (`PRODUCT`)\*\* пов'язані через проміжну сутність \*\*позиції замовлення (`ORDER\_ITEM`)\*\* — зв'язок `M:N`, де зберігаються `quantity` (кількість) та `priceAtPurchase` (ціна на момент покупки).

\- \*\*Ролі:\*\* `USER` (Покупець), `MANAGER` (Менеджер магазину), `ADMIN` (Системний адмін).



\## ER-діаграма (Mermaid)



```mermaid

erDiagram

&#x20;   USER ||--o{ ORDER : places

&#x20;   CATEGORY ||--o{ PRODUCT : contains

&#x20;   ORDER ||--|{ ORDER\_ITEM : includes

&#x20;   PRODUCT ||--o{ ORDER\_ITEM : appears\_in



&#x20;   USER {

&#x20;       int id PK

&#x20;       string email

&#x20;       string role

&#x20;   }



&#x20;   CATEGORY {

&#x20;       int id PK

&#x20;       string name

&#x20;   }



&#x20;   PRODUCT {

&#x20;       int id PK

&#x20;       int categoryId FK

&#x20;       string title

&#x20;       float price

&#x20;   }



&#x20;   ORDER {

&#x20;       int id PK

&#x20;       int userId FK

&#x20;       float totalAmount

&#x20;       string status

&#x20;   }



&#x20;   ORDER\_ITEM {

&#x20;       int id PK

&#x20;       int orderId FK

&#x20;       int productId FK

&#x20;       int quantity

&#x20;       float priceAtPurchase

&#x20;   }

```



