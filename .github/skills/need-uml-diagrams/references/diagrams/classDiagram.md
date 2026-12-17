# Class

Use for types, interfaces, operations, ownership, and logical dependencies. The Mermaid declaration is `classDiagram`. Examples describe a proposed order platform. Confirm its entities, bounds, and failure modes against the task's contracts and code before reuse.

Use namespaces for logical boundaries and stereotypes such as `<<service>>`, `<<component>>`, `<<interface>>`, and `<<external>>` for roles. Realization denotes implementation, inheritance denotes an is-a relationship, association denotes a structural relationship, and dependency denotes use. Use composition for exclusive lifecycle ownership and aggregation when its meaning is established. For DTOs, show declared types, optionality, and ownership. Use `~T~` for generics when supported and explain any local nullability convention.

```mermaid
classDiagram
    direction TB
    namespace Application {
      class CheckoutService {
        +checkout(orderId)
      }
      class PaymentPort {
        <<interface>>
        +authorize(amount, key) AuthResult
      }
      class CardAdapter {
        +authorize(amount, key) AuthResult
      }
    }
    class Order {
      +UUID orderId
      +total() Money
    }
    class LineItem {
      +String sku
      +int quantity
    }
    CheckoutService ..> Order : calculates total
    CheckoutService ..> PaymentPort : requests authorization
    PaymentPort <|.. CardAdapter : implements
    Order "1" *-- "1..*" LineItem : owns
```
