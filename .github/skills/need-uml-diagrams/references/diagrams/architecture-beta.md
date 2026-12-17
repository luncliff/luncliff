# Architecture

Use for cloud resources, logical groups, ports, and resource connections. The Mermaid declaration is `architecture-beta`.

`architecture-beta` uses groups for resource boundaries, services for topology, ports for connector sides and junctions for branches. A connector indicates a dependency or data path. Use [Sequence](sequenceDiagram.md) for message order and failure behavior. Mark regional and network boundaries only when established.

Keep qualifiers such as public, internal, or read-only on the actual label if documented. A group is an assertion of membership. Place nodes in it only when the source assigns them to that boundary.

```mermaid
architecture-beta
    group app(cloud)[Orders]
    group data(cloud)[Data]
    service edge(logos:aws-api-gateway)[API Gateway]
    service fn(logos:aws-lambda)[Order Lambda] in app
    service queue(logos:aws-sqs)[SQS] in app
    service db(logos:aws-dynamodb)[DynamoDB] in data
    edge:R --> L:fn
    fn:R --> L:queue
    fn:R --> L:db
    align column queue db
```

This example places the two destinations in a column using the Architecture alignment directive, available from Mermaid 11.16.0. A host with limited icon support can use `internet` or `server` for the gateway, `server` for compute and queue, and `database` for storage. Keep the AWS service names in the labels. For logical dependencies on a host with limited Architecture support, use the [Class component pattern](classDiagram.md) and state which physical placement facts are known.

[Architecture syntax](https://mermaid.js.org/syntax/architecture.html)

[Icons and image URLs](../shared/icons-and-images.md)

[Renderer compatibility](../shared/renderer-compatibility.md)
