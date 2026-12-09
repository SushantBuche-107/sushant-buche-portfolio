Query tuning goes wrong when it starts with a rewrite. A faster-looking query is not evidence. The useful sequence is measurement, inspection, one deliberate change, and verification under the same conditions.

![Query tuning loop](/blog/sql-tuning-flow.svg)

## Start with the measurement

Capture the query, its parameters, the dataset size, and the observed duration. If possible, record logical reads, CPU time, waits, and how often the query runs. A query that takes 900 ms once is a different problem from one that takes 120 ms a thousand times per minute.

Production context matters. A plan generated against a small development table is not evidence about a large production table. Use representative data or production-like statistics.

## Read the actual execution plan

The estimated plan is a hypothesis. The actual plan is evidence.

Look for:

- Large estimated-versus-actual row count differences.
- Scans where a seek should be possible.
- Key lookups repeated for every row.
- Sorts and spills caused by memory grants or missing indexes.
- Implicit conversions that make a predicate non-SARGable.
- Nested loops over large inputs.

Also inspect the query text. Functions wrapped around indexed columns, leading wildcards, and mismatched data types can prevent an index from being used efficiently.

## Rewrite before adding indexes

Indexes are not free. They consume storage, slow writes, and need maintenance. First check whether the query can be simplified:

- Select only the columns the caller needs.
- Remove unnecessary joins and duplicate predicates.
- Avoid applying functions to indexed columns in the predicate.
- Replace unsuitable OFFSET pagination with keyset pagination where appropriate.
- Break a large multi-purpose query into a clear read model if that is the real requirement.

A rewrite that reduces the work is usually safer than an index that hides the work.

## Add indexes with a cost model

If an index is justified, define the key columns from the predicate and ordering, then include only the columns needed to avoid lookups. Check the write impact. A read-heavy reporting query and a high-write transactional table need different trade-offs.

Composite index order matters. An index on (CustomerId, CreatedAt) supports a different set of queries than (CreatedAt, CustomerId). Test the real query shapes rather than assuming one index covers everything.

## Watch for parameter sniffing

A stored procedure or parameterized query can reuse a plan that was optimal for one parameter value and poor for another. Before adding hints, confirm the problem. Options include plan forcing, query-store analysis, statistics updates, or restructuring the query. Hints are a last resort because they encode an assumption that can age badly.

## Verify and record the change

Run the same measurement again. Compare duration, reads, CPU, and the actual plan. If the result is better, keep the evidence: the query, the plan, the dataset, and the before/after numbers. If the result is unclear, revert rather than accumulating speculative changes.

On one production workload I worked on, a combination of query simplification and index changes reduced measured execution time by roughly 30%. The number was useful, but the repeatable method mattered more than the percentage. It made the change reviewable and prevented the next incident from starting from zero.

## Takeaway

The checklist is deliberately boring: measure, inspect, change one thing, verify, record. Boring works because it keeps performance work tied to evidence instead of intuition.
