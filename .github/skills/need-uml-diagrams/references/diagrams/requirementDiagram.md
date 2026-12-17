# Requirement

Use for requirements, satisfying elements, and verification evidence. The Mermaid declaration is `requirementDiagram`. Examples describe a proposed order platform. Confirm its entities, bounds, and failure modes against the task's contracts and code before reuse.

Use `contains`, `derives`, `refines`, and `traces` according to the documented relationship. A service `satisfies` a requirement. A verification artifact `verifies` it. An edge records what verifies the requirement. The artifact or its run record establishes the result. The grammar uses `low`, `medium`, or `high` for risk and `analysis`, `inspection`, `test`, or `demonstration` for verification method. Use the actual test ID on the element.

Quote requirement `text` and element `type` values, including a type such as `type: "test"` that would otherwise collide with a grammar keyword. Set `verifymethod: test` with the unquoted enum. Describe an unreported test result and unspecified requirement fields in the caption.

```mermaid
requirementDiagram
    requirement reliable_intake {
      id: R01
      text: "Repeated requests preserve the accepted order"
      risk: high
      verifymethod: test
    }
    functionalRequirement deduplicate {
      id: R02
      text: "Concurrent requests with the same scoped key persist at most one order"
      risk: high
      verifymethod: test
    }
    element orders_api {
      type: service
    }
    element TEST_17 {
      type: integration_test
    }
    reliable_intake - contains -> deduplicate
    orders_api - satisfies -> deduplicate
    TEST_17 - verifies -> deduplicate
```
