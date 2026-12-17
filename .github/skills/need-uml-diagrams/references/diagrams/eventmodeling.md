# Event Modeling

Use for UI, commands, events, processors, and read models arranged by timeframe. The Mermaid declaration is `eventmodeling`.

Event Modeling uses numbered timeframes `tf NN` with roles `ui`, `cmd`, `evt`, `pcr` (processor), and `rmo` (read model). The read model references its contributing event timeframes with `->>`. Adjacent `tf` frames can imply an automatic relationship, for example event to processor. Start a separate flow with `rf NN` when its trigger is unknown or independent. Inspect the auto-connected edges against the source.

```mermaid
eventmodeling

    tf 01 ui OrderDetails
    tf 02 cmd RequestCancellation
    tf 03 evt CancellationRequested
    rf 04 pcr RefundProcessor
    tf 05 cmd ConfirmRefund
    tf 06 evt RefundConfirmed
    tf 07 rmo OrderStatus ->> 03 ->> 06
    tf 08 ui UpdatedOrderDetails
```

[Event Modeling syntax](https://mermaid.js.org/syntax/eventmodeling.html)
