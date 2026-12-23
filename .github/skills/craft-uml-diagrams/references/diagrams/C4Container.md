# C4 Container

Use for applications, workers, and data stores inside one system. The Mermaid declaration is `C4Container`.

In `C4Container`, group applications, workers, and stores with `Container_Boundary`. A C4 container is an execution or persistence boundary, such as a process, service, or database.

```mermaid
C4Container
    title Order platform containers
    Person(customer, "Customer")
    Container_Boundary(orders, "Order Platform") {
      Container(web, "Storefront", "Web app", "Collects orders")
      Container(api, "Orders API", "HTTP API", "Accepts and reads orders")
      ContainerDb(db, "Order Database", "PostgreSQL", "Orders and outbox")
      Container(worker, "Dispatch Worker", "Background worker", "Dispatches fulfilment")
    }
    Rel(customer, web, "Places order", "HTTPS")
    Rel(web, api, "Submits order", "JSON")
    Rel(api, db, "Commits order", "SQL")
    Rel(worker, db, "Reads outbox", "SQL")
    UpdateRelStyle(customer, web, $offsetX="16", $offsetY="-30")
    UpdateRelStyle(web, api, $offsetX="-40", $offsetY="-34")
    UpdateRelStyle(api, db, $offsetX="72", $offsetY="-20")
    UpdateRelStyle(worker, db, $offsetX="-40", $offsetY="49")
    UpdateLayoutConfig($c4ShapeInRow="2", $c4BoundaryInRow="1")
```

[Shared C4 guidance](../shared/c4-viewpoints.md)
