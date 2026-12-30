const catalog = [
  {
    "name": "Systems & architecture",
    "topics": [
      {
        "name": "Programming & Git",
        "lab": "Build a small command-line log summarizer and recover a change introduced on the wrong branch.",
        "skills": [
          {
            "name": "Program structure",
            "goal": "Write and debug a program using types, functions, modules and error handling.",
            "about": "A program becomes easier to change when its inputs, outputs and failure cases are explicit and its modules have clear responsibilities.",
            "concepts": [
              "Types and contracts",
              "functions and modules",
              "error propagation",
              "breakpoints and stack traces"
            ],
            "tier": "Gold"
          },
          {
            "name": "Git workflow",
            "goal": "Use Git to branch, review a diff, resolve conflicts and revert a change.",
            "about": "Git records a graph of commits. This skill covers making a change, understanding how it diverged from another branch and recovering a known working state.",
            "concepts": [
              "Working tree and index",
              "commits and branches",
              "merge conflicts",
              "revert and bisect"
            ],
            "tier": "Gold"
          },
          {
            "name": "Shell automation",
            "goal": "Use a shell, pipes and scripts to automate a repeatable task.",
            "about": "A shell script turns a manual sequence into a repeatable operation whose inputs, output and exit status other tools can consume.",
            "concepts": [
              "Pipes and redirection",
              "quoting and arguments",
              "environment variables",
              "exit codes and failure handling"
            ],
            "tier": "Gold"
          }
        ],
        "about": "The daily mechanics of turning a problem into working, versioned code and automating the work around it.",
        "tier": "Gold"
      },
      {
        "name": "Algorithms & data structures",
        "lab": "Compare two ways to deduplicate a million events and explain the measured time and memory use.",
        "skills": [
          {
            "name": "Access patterns",
            "goal": "Choose arrays, hash maps, trees or queues for an access pattern.",
            "about": "A data structure fits the operations a program performs most often. A fast lookup can come at the cost of expensive inserts, ordering or memory.",
            "concepts": [
              "Lookup versus traversal",
              "arrays and hash maps",
              "trees and queues",
              "locality and memory overhead"
            ],
            "tier": "Gold"
          },
          {
            "name": "Algorithmic complexity",
            "goal": "Estimate time and space complexity as input grows.",
            "about": "Complexity describes how work and memory grow with the input size. It helps predict when an implementation will stop meeting its performance target.",
            "concepts": [
              "Input size and growth rates",
              "time and space bounds",
              "worst-case and amortized cost"
            ],
            "tier": "Silver"
          },
          {
            "name": "Runtime measurement",
            "goal": "Measure allocation and runtime on representative data.",
            "about": "Benchmarks reveal what an implementation costs on real inputs, including effects a complexity bound cannot capture.",
            "concepts": [
              "Representative workloads",
              "warm-up and repetitions",
              "profiling",
              "allocation and measurement noise"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How the shape and size of an input affect data representation, algorithm choice and measured performance.",
        "tier": "Silver"
      },
      {
        "name": "Operating systems & runtimes",
        "lab": "Diagnose a service that slows down under concurrent requests using process metrics and a thread profile.",
        "skills": [
          {
            "name": "Request execution",
            "goal": "Trace a request across processes, threads, system calls and I/O.",
            "about": "A request crosses runtime and operating-system boundaries as it waits for CPU, memory, network or storage. Following that path explains where time is spent.",
            "concepts": [
              "Processes and threads",
              "scheduling",
              "system calls",
              "blocking and asynchronous I/O"
            ],
            "tier": "Gold"
          },
          {
            "name": "Resource saturation",
            "goal": "Diagnose CPU saturation, memory pressure and garbage collection.",
            "about": "A resource is saturated when additional work builds a queue. Diagnosing saturation means separating work that is running from work that is waiting.",
            "concepts": [
              "Run queues",
              "CPU utilization",
              "memory pressure and paging",
              "garbage collection pauses"
            ],
            "tier": "Silver",
            "practice": {
              "tool": "Linux",
              "ref": "https://man7.org/linux/man-pages/man5/proc_pid_status.5.html",
              "why": "Linux exposes the process and resource signals needed to distinguish a busy service from a blocked one.",
              "steps": [
                "Locate the process and inspect CPU, RSS and thread count.",
                "Separate CPU work from I/O wait using a timed workload and process metrics.",
                "Test a resource-limit hypothesis, then compare the same workload before and after the change."
              ],
              "lab": "Diagnose one slow local process and support the conclusion with two independent measurements."
            }
          },
          {
            "name": "Thread contention",
            "goal": "Recognize races, deadlocks and contention in concurrent code.",
            "about": "Concurrent workers can slow or block each other when they share mutable state. Correct coordination protects invariants while limiting unnecessary waiting.",
            "concepts": [
              "Locks and critical sections",
              "races",
              "deadlocks",
              "lock ordering and contention profiles"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How operating systems and language runtimes allocate CPU, memory and I/O to competing work.",
        "tier": "Silver"
      },
      {
        "name": "Networks & protocols",
        "lab": "Trace a checkout request from browser to service and isolate the cause of an intermittent timeout.",
        "skills": [
          {
            "name": "Request lifecycle",
            "goal": "Trace DNS resolution, a TCP connection, TLS negotiation and HTTP.",
            "about": "A network request depends on several distinct exchanges before application code runs. Timing those phases helps localize a slow or failed request.",
            "concepts": [
              "DNS resolution",
              "TCP connection setup",
              "TLS negotiation",
              "HTTP request and response"
            ],
            "tier": "Gold"
          },
          {
            "name": "Network topology",
            "goal": "Explain routing, subnets, NAT, proxies, firewalls and load balancers.",
            "about": "Topology describes how networks connect and what can reach what. A route, address translation rule or proxy can change both connectivity and trust boundaries.",
            "concepts": [
              "IP addresses and subnets",
              "routing tables",
              "NAT and private networks",
              "load balancers and firewalls"
            ],
            "tier": "Gold"
          },
          {
            "name": "Connection diagnostics",
            "goal": "Diagnose timeouts using latency, packet loss and connection metrics.",
            "about": "Diagnosing a connection means identifying the phase where it failed and distinguishing a slow peer from a path or name-resolution problem.",
            "concepts": [
              "DNS failures",
              "connection versus read timeouts",
              "packet loss and retransmission",
              "latency by hop or phase"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How traffic reaches an application and how to locate a failure between a client and a server.",
        "tier": "Gold"
      },
      {
        "name": "Software architecture",
        "lab": "Design a staged migration that extracts billing from a monolith while preserving rollback.",
        "skills": [
          {
            "name": "Domain boundaries",
            "goal": "Model domain boundaries, dependencies and ownership.",
            "about": "A domain boundary groups rules, language and data that must stay consistent together. It gives changes a clear owner and reduces accidental coupling.",
            "concepts": [
              "Bounded contexts",
              "invariants and aggregates",
              "data ownership",
              "contracts across boundaries"
            ],
            "tier": "Gold"
          },
          {
            "name": "Architecture styles",
            "goal": "Choose between a modular monolith, independent services and events.",
            "about": "An architecture style determines which components deploy, communicate and fail together. Its suitability depends on workload, team boundaries and operational cost.",
            "concepts": [
              "Modular monoliths",
              "microservices",
              "event-driven designs",
              "coupling, deployment and failure isolation"
            ],
            "tier": "Gold"
          },
          {
            "name": "Reversible migrations",
            "goal": "Record a design decision and plan a reversible legacy migration.",
            "about": "A reversible migration changes a live system in stages while preserving a safe return path and evidence that the new behavior is correct.",
            "concepts": [
              "Compatibility windows",
              "expand-and-contract changes",
              "gradual traffic shifts",
              "verification and rollback criteria"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How to divide a system into units with clear responsibilities, choose their interactions and evolve them safely.",
        "tier": "Gold"
      },
      {
        "name": "Distributed systems",
        "lab": "Model an order service that must recover after a timeout and delivery of the same message twice.",
        "skills": [
          {
            "name": "Replica consistency",
            "goal": "Reason about replicas, quorums, consistency and network partitions.",
            "about": "Replicas can disagree temporarily. A consistency guarantee defines what a reader may observe and what coordination a write requires.",
            "concepts": [
              "Replication lag",
              "read-after-write consistency",
              "quorum overlap",
              "behavior during partitions"
            ],
            "tier": "Gold"
          },
          {
            "name": "Duplicate delivery",
            "goal": "Handle duplicate messages, partial failure, clock skew and retries.",
            "about": "A timeout can leave the caller uncertain whether work succeeded. A retry-safe operation preserves the intended result even when the message arrives twice.",
            "concepts": [
              "Idempotency keys",
              "deduplication windows",
              "acknowledgments",
              "durable recording of side effects"
            ],
            "tier": "Gold"
          },
          {
            "name": "Overload control",
            "goal": "Protect overloaded dependencies with deadlines, backpressure and load shedding.",
            "about": "When a dependency slows, unbounded requests can exhaust the caller too. Overload controls prevent queues and retries from amplifying the failure.",
            "concepts": [
              "Deadlines",
              "bounded queues",
              "backpressure",
              "load shedding and retry budgets"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How independently running machines coordinate when messages are delayed, repeated or lost.",
        "tier": "Gold"
      },
      {
        "name": "Performance engineering",
        "lab": "Investigate a jump in checkout p99 latency while median latency remains stable.",
        "skills": [
          {
            "name": "Tail latency",
            "goal": "Trace p95 and p99 latency to a resource or dependency.",
            "about": "Latency percentiles describe the slow end of the user experience. Fan-out and queueing can make a small fraction of slow operations dominate a whole journey.",
            "concepts": [
              "p50, p95 and p99",
              "latency distributions",
              "fan-out",
              "queueing and trace decomposition"
            ],
            "tier": "Gold"
          },
          {
            "name": "Load testing",
            "goal": "Design a realistic load test and identify its bottleneck.",
            "about": "A load test recreates realistic arrivals, data and user behavior so that a measured bottleneck belongs to the system being tested.",
            "concepts": [
              "Workload mix",
              "open and closed arrival models",
              "ramp and soak tests",
              "load-generator limits"
            ],
            "tier": "Silver"
          },
          {
            "name": "Capacity planning",
            "goal": "Estimate throughput, concurrency and capacity under peak traffic.",
            "about": "Capacity planning translates expected demand and growth into resource needs, including room to survive spikes and failures.",
            "concepts": [
              "Throughput and concurrency",
              "service time",
              "queues and headroom",
              "scaling limits"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to identify which part of a system limits user-visible speed and predict when that limit will be reached.",
        "tier": "Silver"
      }
    ],
    "tier": "Gold"
  },
  {
    "name": "Application engineering",
    "topics": [
      {
        "name": "Backend services",
        "lab": "Design a multi-tenant reservation service that prevents overselling and cross-tenant access.",
        "skills": [
          {
            "name": "Business invariants",
            "goal": "Implement business rules with explicit invariants and transaction boundaries.",
            "about": "An invariant is a rule that must remain true across updates, such as inventory never dropping below zero. The service must enforce it even when requests overlap.",
            "concepts": [
              "Domain rules",
              "transaction boundaries",
              "validation",
              "constraints and concurrent updates"
            ],
            "tier": "Gold"
          },
          {
            "name": "Concurrent work",
            "goal": "Handle concurrent requests, background jobs and cache invalidation.",
            "about": "A backend coordinates work happening at the same time or outside the request path. Correctness depends on how it shares state and handles partial completion.",
            "concepts": [
              "Worker pools",
              "job queues",
              "cancellation",
              "cache invalidation and race conditions"
            ],
            "tier": "Gold"
          },
          {
            "name": "Tenant isolation",
            "goal": "Design tenant isolation and test that one customer cannot access another’s records.",
            "about": "Tenant isolation keeps each customer’s data and operations within their authorized boundary, including indirect paths through caches, jobs and exports.",
            "concepts": [
              "Tenant identity propagation",
              "scoped queries",
              "cache keys",
              "cross-tenant authorization tests"
            ],
            "tier": "Gold"
          },
          {
            "name": "Redis caching",
            "tier": "Silver",
            "about": "A cache can make repeated reads faster, but adds another copy of a value. Control staleness, protect the primary store on a miss and make an outage survivable.",
            "concepts": [
              "Cache-aside reads",
              "tenant-scoped keys and TTLs",
              "eviction and invalidation",
              "cache stampede and fallback"
            ],
            "goal": "Measure when Redis helps a database-backed read and verify its behavior after expiry, a concurrent write and a cache outage.",
            "practice": {
              "tool": "Redis",
              "ref": "https://redis.io/docs/latest/",
              "why": "Use Redis when a measured hot read justifies an extra store. Define which system owns the data, how stale a response may be and how reads behave if the cache disappears.",
              "steps": [
                "Measure the database-only latency and identify one expensive, repeated read.",
                "Implement cache-aside with tenant-scoped keys and a TTL; explain the miss, hit and expired-key paths.",
                "Update the source record and test invalidation, including a concurrent read and a cache outage.",
                "Simulate a burst after expiry; compare request coalescing and TTL jitter, then measure stale reads, hit rate and database load."
              ],
              "lab": "Cache one product lookup backed by PostgreSQL. Prove it returns correct data after a write and remains usable when Redis stops."
            }
          }
        ],
        "about": "How server-side components enforce business rules while serving concurrent clients and isolating customers.",
        "tier": "Gold"
      },
      {
        "name": "APIs & integrations",
        "lab": "Publish an order API whose clients can retry a timed-out write without creating a duplicate order.",
        "skills": [
          {
            "name": "API contracts",
            "goal": "Design REST, GraphQL or gRPC contracts and choose a compatible schema change.",
            "about": "An API contract defines the operations, data shapes and error behavior clients can rely on. Compatibility determines whether clients can upgrade independently.",
            "concepts": [
              "Schemas and status codes",
              "REST, GraphQL and gRPC",
              "versioning",
              "backward-compatible evolution"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "OpenAPI",
              "ref": "https://spec.openapis.org/oas/latest.html",
              "why": "An executable interface description lets clients and servers agree on a change before either is deployed.",
              "steps": [
                "Describe an order endpoint with request, response and error schemas.",
                "Validate representative payloads, including a rejected request.",
                "Change one field and use an older client fixture to distinguish compatible and breaking changes."
              ],
              "lab": "Ship a versioned contract change and a fixture proving an existing client still works."
            }
          },
          {
            "name": "Safe retries",
            "goal": "Implement pagination, rate limits, idempotent writes and safe retries.",
            "about": "A retry is safe when repeating a request cannot create an unintended second effect. This matters most when a response disappears after the server commits.",
            "concepts": [
              "Idempotency keys",
              "retryable errors",
              "backoff and jitter",
              "durable request outcomes"
            ],
            "tier": "Gold"
          },
          {
            "name": "Webhook delivery",
            "goal": "Deliver signed webhooks with deduplication and versioned SDKs.",
            "about": "A webhook delivers an event over HTTP to a consumer that may be slow, unavailable or receive events more than once.",
            "concepts": [
              "Event envelopes",
              "request signatures",
              "retry schedules",
              "deduplication and schema versions"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How independent systems exchange requests and events without breaking existing consumers.",
        "tier": "Gold"
      },
      {
        "name": "Messaging & workflows",
        "lab": "Recover an event consumer after an outage without double-charging a customer.",
        "skills": [
          {
            "name": "Message patterns",
            "goal": "Choose queues, streams or publish/subscribe for a workload.",
            "about": "Brokers decouple senders from consumers. The choice of queue, topic or retained stream changes who receives each message and whether it can be replayed.",
            "concepts": [
              "Work queues",
              "publish/subscribe",
              "consumer groups",
              "retention and offsets"
            ],
            "tier": "Silver"
          },
          {
            "name": "Replay and ordering",
            "goal": "Handle ordering, retries, replay and dead-letter queues.",
            "about": "Consumers must define which order matters and what to do after a restart. Replaying older messages can reconstruct state or accidentally repeat an effect.",
            "concepts": [
              "Partition keys",
              "per-partition ordering",
              "checkpoints",
              "dead-letter queues and replay"
            ],
            "tier": "Gold"
          },
          {
            "name": "Cross-service consistency",
            "goal": "Use an outbox or compensating action when work spans services.",
            "about": "A business action spanning independent stores can complete only partly. Coordination patterns make progress durable and define compensating work.",
            "concepts": [
              "Local transactions",
              "transactional outbox",
              "sagas",
              "compensation and reconciliation"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How to coordinate work over time across independently failing services.",
        "tier": "Silver"
      },
      {
        "name": "Apache Kafka",
        "tier": "Silver",
        "about": "After Messaging & workflows, learn how Kafka lets several applications independently read and replay the same event history. Prioritize it when orders, payments or analytics need different consumers and recovery windows.",
        "lab": "Publish order events keyed by order ID. Build independent fulfillment and analytics consumers. Stop one after writing its result but before committing its offset. Restart it, drain the backlog and prove that each order has one fulfillment record and that the order totals reconcile.",
        "guide": "Build a small order stream throughout the lessons. First have me decide whether a simpler queue would meet the replay and fan-out requirements. At each stage ask me to predict the records, offsets or lag I will observe, then verify the prediction. Finish with a recovery drill and a written adoption decision.",
        "ref": "https://kafka.apache.org/intro/",
        "skills": [
          {
            "name": "Topics, partitions and keys",
            "tier": "Gold",
            "about": "A topic is divided into ordered partition logs. The choice of key determines which events must share a partition and which work can proceed in parallel.",
            "goal": "Choose an order-event key, publish events and explain the ordering guarantee for two different orders.",
            "concepts": [
              "Event keys and schemas",
              "per-partition ordering",
              "retention and replay",
              "hot keys"
            ]
          },
          {
            "name": "Producers and delivery guarantees",
            "tier": "Gold",
            "about": "A producer can lose the acknowledgment for a write that already succeeded. Learn which guarantees retries, acknowledgments and producer idempotence provide and where duplicate business events can still arise.",
            "goal": "Trace a lost acknowledgment and distinguish producer-level deduplication from application-level idempotency.",
            "concepts": [
              "Acknowledgments",
              "retries and idempotent producers",
              "replication and in-sync replicas",
              "transaction boundaries"
            ]
          },
          {
            "name": "Consumer groups and offsets",
            "tier": "Gold",
            "about": "Each consumer group tracks its own position. Processing a record and committing the next offset are separate actions, so the order matters during failure.",
            "goal": "Run two groups reading the same topic and predict what each will read after a restart or reassignment.",
            "concepts": [
              "Partition assignment",
              "committed offsets",
              "rebalancing",
              "commit timing"
            ]
          },
          {
            "name": "Replay and idempotent consumers",
            "tier": "Gold",
            "about": "Replaying a partition can reconstruct a projection. External effects such as a database write need a durable deduplication rule across crashes and retries.",
            "goal": "Rebuild an order projection from the beginning and prove a duplicate delivery cannot create a second fulfillment.",
            "concepts": [
              "Offset reset",
              "event IDs",
              "unique constraints and transactions",
              "reconciliation"
            ]
          },
          {
            "name": "Lag, capacity and recovery",
            "tier": "Silver",
            "about": "A rising backlog can indicate a slow sink, an overloaded partition or insufficient consumer capacity. Diagnosis starts with per-partition measurements and the time remaining before retention expires.",
            "goal": "Estimate catch-up time from arrival and processing rates, then validate it after pausing and resuming one consumer.",
            "concepts": [
              "Consumer lag",
              "input versus processing rate",
              "partition skew",
              "retention window"
            ]
          }
        ]
      },
      {
        "name": "Frontend & accessibility",
        "lab": "Build an accessible checkout form that preserves user input when the network fails.",
        "skills": [
          {
            "name": "Semantic interfaces",
            "goal": "Build a responsive interface with semantic HTML, CSS and JavaScript.",
            "about": "Semantic markup conveys the purpose of an interface to browsers and assistive technology and supports built-in keyboard behavior.",
            "concepts": [
              "HTML landmarks",
              "headings and labels",
              "native controls",
              "responsive layouts"
            ],
            "tier": "Gold"
          },
          {
            "name": "Client state",
            "goal": "Manage browser state, rendering, network requests and failure states.",
            "about": "A client reconciles user input, local state and remote responses that may arrive late or out of order.",
            "concepts": [
              "Local versus server state",
              "loading and error states",
              "optimistic updates",
              "stale responses and cancellation"
            ],
            "tier": "Silver",
            "practice": {
              "tool": "TypeScript",
              "ref": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
              "why": "Explicit types let the compiler check which user actions are valid while a request is pending, successful or failed.",
              "steps": [
                "Represent loading, success and failure as a discriminated union.",
                "Narrow the union and make state rendering exhaustive.",
                "Validate untrusted JSON at runtime and handle a stale network response."
              ],
              "lab": "Implement a typed search screen that handles a failed response and prevents an older result replacing a newer one."
            }
          },
          {
            "name": "Accessibility testing",
            "goal": "Test keyboard navigation, focus order, screen-reader labels and load performance.",
            "about": "Accessibility testing checks whether people can complete real tasks with different input methods and assistive technologies.",
            "concepts": [
              "Keyboard-only flows",
              "focus order and restoration",
              "screen-reader announcements",
              "contrast and zoom"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How a browser turns structure, state and network responses into an interface people can use with different devices and abilities.",
        "tier": "Silver"
      },
      {
        "name": "Mobile & desktop",
        "lab": "Design an offline inventory app that safely merges edits from two devices.",
        "skills": [
          {
            "name": "Local persistence",
            "goal": "Choose native or cross-platform architecture and local storage.",
            "about": "A client stores enough information locally to work across restarts or connectivity loss while protecting sensitive data.",
            "concepts": [
              "Local databases",
              "durable writes",
              "storage limits",
              "secure storage and schema migration"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Offline synchronization",
            "goal": "Synchronize offline edits and resolve conflicts after reconnection.",
            "about": "Synchronization reconciles local changes with a remote source after disconnection. Conflicting edits require an explicit product rule.",
            "concepts": [
              "Pending-change queues",
              "version tracking",
              "conflict resolution",
              "retry and convergence"
            ],
            "tier": "Silver"
          },
          {
            "name": "Client releases",
            "goal": "Manage signing, permissions, crash telemetry and staggered client updates.",
            "about": "Installed apps update on different schedules. Releases must support older clients and detect regressions while the rollout is still limited.",
            "concepts": [
              "App signing",
              "permissions",
              "staged distribution",
              "crash telemetry and API compatibility"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How installed clients store data locally, synchronize it and remain compatible across releases.",
        "tier": "Bronze"
      },
      {
        "name": "Testing & maintenance",
        "lab": "Refactor a legacy billing rule and demonstrate backward compatibility for existing clients.",
        "skills": [
          {
            "name": "Test boundaries",
            "goal": "Write unit, integration, contract and end-to-end tests at the appropriate boundaries.",
            "about": "A test boundary determines which dependencies are real and which are controlled. The choice affects speed, confidence and the failures a test can detect.",
            "concepts": [
              "Unit and integration tests",
              "contract tests",
              "end-to-end journeys",
              "test doubles"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "Playwright",
              "ref": "https://playwright.dev/docs/best-practices",
              "why": "Use a browser test for a critical user journey that unit tests cannot observe end to end.",
              "steps": [
                "Select a user-facing checkout journey and isolate its test data.",
                "Use role-based locators and assertions that wait for observable state.",
                "Inject a delayed response and inspect a failing trace; decide which cases belong at a cheaper test boundary."
              ],
              "lab": "Demonstrate a reliable checkout smoke test and provide a trace that identifies a real regression."
            }
          },
          {
            "name": "Reliable fixtures",
            "goal": "Use reproducible fixtures and diagnose flaky tests.",
            "about": "Fixtures create a known initial state for a test. Controlling time, randomness and external dependencies makes a failure reproducible.",
            "concepts": [
              "Deterministic data",
              "isolated state",
              "clock and random seeds",
              "diagnosing flaky tests"
            ],
            "tier": "Gold"
          },
          {
            "name": "Safe refactoring",
            "goal": "Refactor legacy code behind tests and migrate schemas without breaking older clients.",
            "about": "Refactoring changes an implementation while preserving externally observable behavior. Existing clients and persisted data are part of that behavior.",
            "concepts": [
              "Characterization tests",
              "small changes",
              "schema compatibility",
              "incremental rollout"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How to change existing software with evidence that important behavior still works.",
        "tier": "Gold"
      }
    ],
    "tier": "Gold"
  },
  {
    "name": "Infrastructure, DevOps & SRE",
    "topics": [
      {
        "name": "Cloud & infrastructure",
        "lab": "Design a regional deployment with an explicit failure boundary, storage budget and recovery target.",
        "skills": [
          {
            "name": "Cloud boundaries",
            "goal": "Design account, network, region and availability-zone boundaries.",
            "about": "How accounts, networks, zones and regions are separated determines both access boundaries and the scope of an outage.",
            "concepts": [
              "Accounts and projects",
              "subnets and private connectivity",
              "availability zones",
              "regional dependencies"
            ],
            "tier": "Gold"
          },
          {
            "name": "Compute selection",
            "goal": "Choose VMs, containers or serverless compute for a workload.",
            "about": "Choosing a compute model trades control and portability against startup time, scaling behavior and operational work.",
            "concepts": [
              "VMs versus containers",
              "managed and serverless runtimes",
              "workload duration",
              "quotas and scaling"
            ],
            "tier": "Gold"
          },
          {
            "name": "Storage classes",
            "goal": "Size block, file and object storage against throughput, durability and cost.",
            "about": "Storage systems expose different access models and guarantees. The right choice depends on how frequently data is read, updated and recovered.",
            "concepts": [
              "Object, file and block storage",
              "IOPS and throughput",
              "durability",
              "lifecycle and retrieval costs"
            ],
            "tier": "Silver",
            "practice": {
              "tool": "Amazon S3",
              "ref": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
              "why": "Object storage is a common fit for immutable assets, exports and backups. Access patterns determine the storage class and retrieval cost.",
              "steps": [
                "Model objects and keys for a batch export.",
                "Compare storage classes against retention, retrieval latency and access frequency.",
                "Use versioning and a lifecycle policy in a test scenario; verify what can be recovered and estimate request costs."
              ],
              "lab": "Design a recoverable export store and estimate monthly cost from supplied workload figures."
            }
          }
        ],
        "about": "How cloud services divide compute, storage, networking and failure responsibility.",
        "tier": "Gold"
      },
      {
        "name": "Containers & orchestration",
        "lab": "Diagnose a stalled rollout and demonstrate a recovery using deployment telemetry.",
        "skills": [
          {
            "name": "Container images",
            "goal": "Build a minimal image and set CPU and memory limits.",
            "about": "An image packages application files and runtime dependencies into versioned layers that can be built once and deployed consistently.",
            "concepts": [
              "Base images and layers",
              "build context",
              "image digests",
              "runtime resource limits"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "Docker",
              "ref": "https://docs.docker.com/get-started/",
              "why": "A reproducible image is the unit you can test locally and ship through CI. Docker Compose makes the service and its dependencies runnable together.",
              "steps": [
                "Write a Dockerfile with a small build context and an explicit runtime command.",
                "Use a multi-stage build, run as a non-root user and identify the image by digest.",
                "Run the service and a database with Compose; distinguish service DNS, published ports and persistent volumes.",
                "Recreate both containers from the same image and verify health, persistence and shutdown behavior."
              ],
              "lab": "Give a second developer a single Compose startup command. Verify a write survives container replacement and that the running application uses the tested image."
            }
          },
          {
            "name": "Cluster scheduling",
            "goal": "Configure Kubernetes scheduling, probes, autoscaling and disruption budgets.",
            "about": "A scheduler places workloads on machines subject to resource capacity and policy. Health and disruption settings govern how safely that placement can change.",
            "concepts": [
              "Requests and limits",
              "placement constraints",
              "probes",
              "autoscaling and disruption budgets"
            ],
            "tier": "Silver",
            "practice": {
              "tool": "Kubernetes",
              "ref": "https://kubernetes.io/docs/concepts/",
              "why": "Kubernetes becomes relevant when multiple workloads need coordinated placement, scaling and rollout. Compare that operating cost with a managed application platform.",
              "steps": [
                "Deploy a local workload using a Deployment and expose it with a Service; inspect Pods, replicas and endpoints.",
                "Set resource requests and limits; use events to explain an unschedulable Pod and contrast it with a runtime failure.",
                "Configure startup, readiness and liveness probes; verify an unready replica receives no new Service traffic.",
                "Roll out a bad image, inspect rollout status and recover. Compare capacity and operational effort with a simpler deployment."
              ],
              "lab": "Roll a two-replica API forward and back in a disposable cluster. Demonstrate readiness-based routing and explain why one replica failed to start."
            }
          },
          {
            "name": "Rollout diagnostics",
            "goal": "Diagnose an unhealthy rollout from events, metrics and logs.",
            "about": "A rollout can stall before scheduling, during startup or after receiving traffic. Deployment state and telemetry distinguish these failure modes.",
            "concepts": [
              "Deployment status",
              "scheduling events",
              "startup logs",
              "readiness checks and rollback"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to package a workload and schedule it reliably on shared machines.",
        "tier": "Silver"
      },
      {
        "name": "CI/CD & release engineering",
        "lab": "Ship a schema change with a canary and show how to recover if the new code fails.",
        "skills": [
          {
            "name": "Artifact promotion",
            "goal": "Build, test and promote the same versioned artifact through environments.",
            "about": "Promotion moves an already tested build through environments so that production receives the exact artifact that passed verification.",
            "concepts": [
              "Immutable versions and digests",
              "build versus deploy",
              "environment configuration",
              "approval evidence"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "GitHub Actions",
              "ref": "https://docs.github.com/en/actions",
              "why": "A CI workflow makes the release chain reviewable from source revision to deployed artifact.",
              "steps": [
                "Run tests on a pull request with minimal workflow permissions.",
                "Build once and record the artifact digest against its commit.",
                "Promote that digest to a test environment and verify rollback selects the previous digest."
              ],
              "lab": "Show that the artifact deployed to staging is byte-for-byte the artifact tested in CI."
            }
          },
          {
            "name": "Progressive delivery",
            "goal": "Release with feature flags, canaries or blue-green deployment.",
            "about": "Progressive delivery exposes a release to limited traffic and expands it only when agreed health signals remain acceptable.",
            "concepts": [
              "Canary cohorts",
              "feature flags",
              "blue-green routing",
              "rollout gates and abort criteria"
            ],
            "tier": "Gold"
          },
          {
            "name": "Release recovery",
            "goal": "Roll back application changes and roll forward incompatible data changes.",
            "about": "Recovery restores correct service after a bad release. Stateful changes require a plan for data already written by the new version.",
            "concepts": [
              "Rollback versus roll-forward",
              "compatible schema changes",
              "feature disablement",
              "data repair"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How a source change becomes a tested production release and how to recover when that release causes harm.",
        "tier": "Gold"
      },
      {
        "name": "Infrastructure as code & platforms",
        "lab": "Build a reproducible service environment and recover from an out-of-band configuration change.",
        "skills": [
          {
            "name": "Declarative environments",
            "goal": "Provision environments with reviewed, versioned configuration.",
            "about": "Declarative configuration describes the desired infrastructure and lets tooling calculate changes from observed or recorded state.",
            "concepts": [
              "Resource graphs",
              "plans and state",
              "modules",
              "reviewable environment configuration"
            ],
            "tier": "Silver",
            "practice": {
              "tool": "Terraform",
              "ref": "https://developer.hashicorp.com/terraform/intro",
              "why": "A reviewed plan makes infrastructure changes inspectable before they run; state connects declarations to actual resources.",
              "steps": [
                "Declare two dependent resources with a local or sandbox provider.",
                "Read the plan for a change and identify replacement versus in-place update.",
                "Introduce drift, review a refreshed plan and reconcile it; explain shared state and locking."
              ],
              "lab": "Recreate a disposable environment from version control and identify a replacement before applying it."
            }
          },
          {
            "name": "Drift reconciliation",
            "goal": "Detect drift and reconcile desired state with GitOps.",
            "about": "Drift occurs when actual configuration diverges from its declared version. Reconciliation detects that gap and applies or deliberately adopts a correction.",
            "concepts": [
              "Desired versus actual state",
              "controllers",
              "drift detection",
              "exception handling"
            ],
            "tier": "Silver"
          },
          {
            "name": "Self-service platforms",
            "goal": "Build a self-service path for creating, shipping and owning a service.",
            "about": "An internal platform gives teams a supported path from a new service to a production workload, with ownership and operational controls built in.",
            "concepts": [
              "Service templates",
              "provisioning APIs",
              "catalogs and ownership",
              "developer feedback"
            ],
            "tier": "Bronze"
          }
        ],
        "about": "How teams define and reconcile infrastructure and expose repeatable operations through self-service tooling.",
        "tier": "Silver"
      },
      {
        "name": "Observability & SRE",
        "lab": "Define a checkout SLO and link a customer-impact alert to a trace and its dependent service.",
        "skills": [
          {
            "name": "Telemetry correlation",
            "goal": "Correlate metrics, structured logs and distributed traces.",
            "about": "Correlation connects symptoms seen in a metric to the trace and logs of a specific request across service boundaries.",
            "concepts": [
              "Trace context",
              "structured logs",
              "metrics and exemplars",
              "cardinality and sampling"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "OpenTelemetry",
              "ref": "https://opentelemetry.io/docs/concepts/signals/",
              "why": "Common instrumentation and propagated context let operators follow one request across a service boundary.",
              "steps": [
                "Instrument an inbound request and an outbound call with spans.",
                "Propagate trace context and export telemetry through a Collector.",
                "Add controlled latency downstream and use a trace plus a metric to locate its effect."
              ],
              "lab": "Trace one slow checkout through two services and identify which dependency consumed the latency budget."
            }
          },
          {
            "name": "SLOs and budgets",
            "goal": "Define a user-facing SLI, an SLO and its error budget.",
            "about": "A service-level objective sets a target for the fraction of good user events over a time window. Its error budget makes reliability trade-offs measurable.",
            "concepts": [
              "User journeys",
              "SLI numerator and denominator",
              "rolling windows",
              "error-budget burn rate"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "Prometheus",
              "ref": "https://prometheus.io/docs/practices/histograms/",
              "why": "Counters and histograms let a team measure failed and slow requests against a user-facing objective.",
              "steps": [
                "Instrument request counters and a duration histogram with bounded labels.",
                "Write a PromQL query for the fraction of requests meeting an objective.",
                "Vary load and errors; compare short and long windows and verify the alert against known totals."
              ],
              "lab": "Use a synthetic traffic series to calculate SLO attainment and explain an alert without averaging percentiles."
            }
          },
          {
            "name": "Alert design",
            "goal": "Alert on user impact and use sampling to manage telemetry cost.",
            "about": "An alert should identify a problem requiring timely human action. Alert quality depends on urgency, user impact and a clear response.",
            "concepts": [
              "Symptom-based alerts",
              "paging versus tickets",
              "multi-window thresholds",
              "runbooks and noise"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How to measure the reliability users experience and turn telemetry into operational decisions.",
        "tier": "Gold"
      },
      {
        "name": "Incident response & recovery",
        "lab": "Recover a disposable service from backup and record measured downtime and lost writes.",
        "skills": [
          {
            "name": "Incident triage",
            "goal": "Use runbooks to triage a failed dependency and contain the outage.",
            "about": "Triage establishes impact, stabilizes the service and coordinates responders while the cause may still be uncertain.",
            "concepts": [
              "Severity assessment",
              "incident command",
              "mitigation",
              "stakeholder updates and timelines"
            ],
            "tier": "Gold"
          },
          {
            "name": "Recovery objectives",
            "goal": "Set recovery time and recovery point objectives for each critical service.",
            "about": "Recovery time and recovery point objectives express how much downtime and data loss the business can tolerate after disruption.",
            "concepts": [
              "Business impact",
              "RTO",
              "RPO",
              "dependency recovery order"
            ],
            "tier": "Gold"
          },
          {
            "name": "Restore drills",
            "goal": "Restore an isolated backup and measure actual data loss and downtime.",
            "about": "A restore drill proves that backups, credentials and procedures can rebuild usable data within the agreed recovery limits.",
            "concepts": [
              "Isolated recovery environments",
              "backup integrity",
              "point-in-time recovery",
              "reconciled records and elapsed time"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How responders stabilize a failing service and prove they can recover data and operations within agreed limits.",
        "tier": "Gold"
      },
      {
        "name": "Capacity, cost & physical infrastructure",
        "lab": "Model peak demand and compare the cost and failure modes of two infrastructure designs.",
        "skills": [
          {
            "name": "Demand forecasting",
            "goal": "Forecast resource demand, headroom and cost per transaction.",
            "about": "Forecasting estimates how workload changes over time and which resource will constrain growth under normal and degraded conditions.",
            "concepts": [
              "Historical baselines",
              "seasonality and peaks",
              "saturation trends",
              "capacity headroom"
            ],
            "tier": "Silver"
          },
          {
            "name": "Unit costs",
            "goal": "Identify idle capacity, storage growth and network egress costs.",
            "about": "A unit cost relates infrastructure spend to useful work, such as a completed transaction. It reveals when retries or idle capacity erode margins.",
            "concepts": [
              "Cost allocation",
              "useful workload units",
              "idle and shared costs",
              "storage and egress"
            ],
            "tier": "Silver"
          },
          {
            "name": "Physical resilience",
            "goal": "Assess power, cooling, hardware redundancy and failover for on-premises systems.",
            "about": "Physical resilience keeps equipment operating when a component or utility fails, including during maintenance.",
            "concepts": [
              "Power and cooling",
              "redundant network paths",
              "spare capacity",
              "failover testing"
            ],
            "tier": "Bronze"
          }
        ],
        "about": "How workload growth, infrastructure pricing and physical limits affect capacity decisions.",
        "tier": "Silver"
      },
      {
        "name": "Enterprise IT & automation",
        "lab": "Rehearse offboarding and prove access revocation across identity, SaaS and managed devices.",
        "skills": [
          {
            "name": "Device lifecycle",
            "goal": "Automate employee provisioning, device enrollment, patching and offboarding.",
            "about": "A managed device needs a trusted configuration from enrollment through retirement, including patching and removal of business data.",
            "concepts": [
              "Inventory",
              "device enrollment",
              "compliance checks",
              "remote lock and wipe"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Workflow automation",
            "goal": "Connect identity, HR, CRM and finance systems with auditable workflows.",
            "about": "Enterprise automation coordinates state changes across systems with different owners and failure modes while keeping an audit trail.",
            "concepts": [
              "Event triggers",
              "identity mapping",
              "idempotent steps",
              "retries and reconciliation"
            ],
            "tier": "Silver"
          },
          {
            "name": "SaaS recovery",
            "goal": "Maintain asset inventories and rehearse SaaS data export and recovery.",
            "about": "Recovery planning establishes how to regain business records and workflows when a provider or integration becomes unavailable.",
            "concepts": [
              "Export coverage",
              "portable formats",
              "identity dependencies",
              "restore and exit exercises"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How employee identities, devices and business applications are provisioned, connected and recovered.",
        "tier": "Bronze"
      }
    ],
    "tier": "Gold"
  },
  {
    "name": "Security & privacy engineering",
    "topics": [
      {
        "name": "AppSec & API security",
        "lab": "Review a tenant-scoped document API and add tests that verify its access boundaries.",
        "skills": [
          {
            "name": "Threat modeling",
            "goal": "Model trust boundaries and sensitive data flows before implementation.",
            "about": "Threat modeling identifies what needs protection, who can access it and where a design relies on a trust assumption.",
            "concepts": [
              "Assets and data flows",
              "trust boundaries",
              "misuse cases",
              "mitigations and residual risk"
            ],
            "tier": "Gold"
          },
          {
            "name": "Object authorization",
            "goal": "Verify authorization for each object, action and tenant.",
            "about": "A service must validate that the current identity can perform the requested action on the specific object within its tenant.",
            "concepts": [
              "Principal, action and resource",
              "ownership rules",
              "deny-by-default checks",
              "negative access tests"
            ],
            "tier": "Gold"
          },
          {
            "name": "Secure input handling",
            "goal": "Validate input, encode output and use parameterized queries and safe defaults.",
            "about": "Untrusted values cross boundaries into parsers, databases and rendering contexts. Each destination requires the right validation or encoding.",
            "concepts": [
              "Schema validation",
              "parameterized queries",
              "context-aware output encoding",
              "safe defaults"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How to identify trust assumptions in an application and verify that its controls match those assumptions.",
        "tier": "Gold"
      },
      {
        "name": "Identity & access management",
        "lab": "Design onboarding and revocation for an employee and a short-lived service identity.",
        "skills": [
          {
            "name": "Identity protocols",
            "goal": "Trace OAuth, OpenID Connect and SSO flows.",
            "about": "Federated identity lets a service rely on another system to authenticate a user or authorize delegated access.",
            "concepts": [
              "OAuth authorization",
              "OpenID Connect authentication",
              "token audience and expiry",
              "SSO sessions"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "OpenID Connect",
              "ref": "https://openid.net/specs/openid-connect-core-1_0.html",
              "why": "An OIDC integration is a concrete way to separate user authentication from delegated API authorization.",
              "steps": [
                "Trace an authorization-code flow with PKCE in a test application.",
                "Distinguish ID tokens from access tokens and identify who validates each.",
                "Verify issuer, audience, signature and expiration; test rejection of a token with an unexpected audience."
              ],
              "lab": "Document the sign-in flow and demonstrate that the application rejects an invalid test identity token."
            }
          },
          {
            "name": "Access policies",
            "goal": "Choose role-based or attribute-based access for users and services.",
            "about": "Policies express who may do what under which conditions. Good policies can be reviewed, tested and applied uniformly to users and services.",
            "concepts": [
              "Roles and permissions",
              "attribute-based rules",
              "least privilege",
              "policy decision and enforcement"
            ],
            "tier": "Gold"
          },
          {
            "name": "Credential lifecycle",
            "goal": "Apply MFA, short-lived workload credentials, access reviews and revocation.",
            "about": "Credentials must be issued, stored, renewed and revoked without leaving long-lived access behind.",
            "concepts": [
              "MFA and passkeys",
              "workload identity",
              "short-lived tokens",
              "revocation and access reviews"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How to identify users and services, grant narrowly scoped permissions and withdraw authority.",
        "tier": "Gold"
      },
      {
        "name": "Cryptography & secrets",
        "lab": "Plan a key rotation for a live service, including old ciphertext, backups and recovery.",
        "skills": [
          {
            "name": "Crypto primitives",
            "goal": "Choose hashing, encryption and signatures for distinct requirements.",
            "about": "Hashes, encryption and signatures provide different guarantees. Selecting one starts with the property the application needs to preserve.",
            "concepts": [
              "Integrity",
              "confidentiality",
              "authenticity",
              "authenticated encryption and signature verification"
            ],
            "tier": "Gold"
          },
          {
            "name": "Key lifecycle",
            "goal": "Manage TLS certificates, keys, rotation, recovery and secret storage.",
            "about": "The security and availability of encrypted data depend on how keys are created, used, rotated and recovered.",
            "concepts": [
              "Managed key stores",
              "access policy",
              "certificate renewal",
              "rotation and recovery of old keys"
            ],
            "tier": "Silver"
          },
          {
            "name": "Crypto inventory",
            "goal": "Inventory cryptographic dependencies for a post-quantum migration.",
            "about": "An inventory connects algorithms, libraries, certificates and key owners to the products and lifetimes they protect.",
            "concepts": [
              "Cryptographic dependencies",
              "certificate discovery",
              "data lifetime",
              "migration sequencing and agility"
            ],
            "tier": "Bronze"
          }
        ],
        "about": "How to select a cryptographic mechanism and manage its keys and dependencies through their lifecycle.",
        "tier": "Silver"
      },
      {
        "name": "Software supply chain",
        "lab": "Trace a dependency advisory to the affected releases and verify the replacement artifact.",
        "skills": [
          {
            "name": "Dependency inventory",
            "goal": "Inventory dependencies and generate a software bill of materials.",
            "about": "A dependency inventory records components included in a shipped product so the team can assess licenses, support and advisories.",
            "concepts": [
              "Direct and transitive dependencies",
              "lockfiles",
              "SBOMs",
              "release-to-component mapping"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "CycloneDX",
              "ref": "https://cyclonedx.org/specification/overview/",
              "why": "An SBOM links an advisory to the components and exact releases that may need remediation.",
              "steps": [
                "Generate a CycloneDX SBOM for a sample build.",
                "Trace a transitive component to its parent and correlate it with the shipped version.",
                "Update the dependency, regenerate the inventory and verify which releases still need action."
              ],
              "lab": "Respond to a mock dependency advisory with a reproducible affected-release inventory."
            }
          },
          {
            "name": "Build provenance",
            "goal": "Verify artifact signatures and build provenance before deployment.",
            "about": "Provenance describes where an artifact came from and how it was built. Verification checks that this evidence matches release policy.",
            "concepts": [
              "Source revision",
              "builder identity",
              "attestations",
              "artifact digests and verification"
            ],
            "tier": "Silver"
          },
          {
            "name": "Patch reachability",
            "goal": "Patch affected components and trace which released versions contain them.",
            "about": "Patch assessment traces an advisory through actual versions and usage to identify which deployed products need remediation.",
            "concepts": [
              "Affected versions",
              "dependency paths",
              "deployment inventory",
              "updated artifact verification"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to trace a shipped artifact back to its dependencies, source and build process, then remediate affected releases.",
        "tier": "Silver"
      },
      {
        "name": "Infrastructure defense & detection",
        "lab": "Use a tabletop incident to validate logging, credential rotation and recovery ownership.",
        "skills": [
          {
            "name": "System hardening",
            "goal": "Harden endpoints, segment networks and restrict cloud permissions.",
            "about": "Hardening reduces unnecessary privileges, services and exposed interfaces in a known baseline configuration.",
            "concepts": [
              "Secure defaults",
              "patch baselines",
              "network segmentation",
              "least-privilege cloud permissions"
            ],
            "tier": "Silver"
          },
          {
            "name": "Detection coverage",
            "goal": "Collect security events and tune alerts against representative activity.",
            "about": "Detection coverage connects observable events to security scenarios that matter and verifies that responders receive actionable signals.",
            "concepts": [
              "Required log sources",
              "detection rules",
              "representative event tests",
              "false positives and gaps"
            ],
            "tier": "Gold"
          },
          {
            "name": "Containment and recovery",
            "goal": "Practice containment, evidence preservation and credential recovery.",
            "about": "A response limits additional damage, preserves evidence and restores trusted operation after an incident.",
            "concepts": [
              "Isolation",
              "evidence preservation",
              "credential rotation",
              "clean restoration and validation"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to reduce infrastructure exposure and verify that the organization can detect and contain security incidents.",
        "tier": "Silver"
      },
      {
        "name": "Privacy engineering",
        "lab": "Trace a deletion request through a primary database, cache, analytics pipeline and backups.",
        "skills": [
          {
            "name": "Data minimization",
            "goal": "Classify sensitive data and minimize collection and retention.",
            "about": "Minimization limits collection and retention to data needed for an explicit purpose, reducing the impact of misuse and loss.",
            "concepts": [
              "Purpose mapping",
              "field classification",
              "retention windows",
              "aggregation and redaction"
            ],
            "tier": "Gold"
          },
          {
            "name": "Data lineage",
            "goal": "Trace records through caches, analytics, backups and third-party processors.",
            "about": "Lineage records where data originated, which transformations touched it and where copies now reside.",
            "concepts": [
              "Sources and sinks",
              "transformation history",
              "downstream consumers",
              "caches and processors"
            ],
            "tier": "Gold"
          },
          {
            "name": "Deletion workflows",
            "goal": "Implement access auditing, deletion workflows and retention controls.",
            "about": "Deletion must propagate across data stores with different lifecycles while preventing deleted records from silently reappearing.",
            "concepts": [
              "Deletion requests",
              "cascading jobs",
              "backup expiry and restore handling",
              "verification evidence"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How to design data flows so that collection, retention, access and deletion match the stated purpose.",
        "tier": "Gold"
      },
      {
        "name": "Abuse prevention",
        "lab": "Design an account-recovery flow and measure both abuse prevention and legitimate lockouts.",
        "skills": [
          {
            "name": "Abuse scenarios",
            "goal": "Model account takeover, spam and fraudulent activity in user flows.",
            "about": "An abuse scenario describes how a valid product flow can be used in a way that harms users or the platform.",
            "concepts": [
              "Assets at risk",
              "account recovery",
              "automation and spam",
              "impact on legitimate users"
            ],
            "tier": "Silver"
          },
          {
            "name": "Risk signals",
            "goal": "Combine rate limits, anomaly signals and human review.",
            "about": "Risk signals combine imperfect observations to prioritize additional verification or review. Their usefulness depends on context and data quality.",
            "concepts": [
              "Rate anomalies",
              "account history",
              "device signals",
              "thresholds and human review"
            ],
            "tier": "Silver"
          },
          {
            "name": "False positives",
            "goal": "Measure false positives and test recovery for legitimate users.",
            "about": "A false positive is a legitimate action that a control flags as abusive. Measuring this cost helps choose interventions and recovery paths.",
            "concepts": [
              "Precision and recall",
              "cohort effects",
              "review outcomes",
              "appeals and account recovery"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How a product detects harmful use of legitimate features while preserving access for genuine users.",
        "tier": "Silver"
      }
    ],
    "tier": "Gold"
  },
  {
    "name": "Data, analytics & AI",
    "topics": [
      {
        "name": "Databases & storage engines",
        "lab": "Diagnose a slow order query and verify correctness during concurrent inventory updates.",
        "skills": [
          {
            "name": "Schema and indexes",
            "goal": "Model relations and choose indexes from query plans.",
            "about": "A schema represents entities, relationships and constraints. Indexes trade extra write work and storage for faster access along selected paths.",
            "concepts": [
              "Keys and constraints",
              "joins",
              "composite indexes",
              "execution plans and selectivity"
            ],
            "tier": "Gold"
          },
          {
            "name": "Isolation levels",
            "goal": "Choose transaction isolation and reason about locks, contention and anomalies.",
            "about": "An isolation level defines what a transaction can observe when other transactions run concurrently. Its guarantees determine which anomalies the application must handle.",
            "concepts": [
              "Snapshots",
              "dirty and nonrepeatable reads",
              "serialization anomalies",
              "retrying aborted transactions"
            ],
            "tier": "Gold"
          },
          {
            "name": "Database recovery",
            "goal": "Design replication, partitioning, schema migration and point-in-time recovery.",
            "about": "A recoverable database can restore the correct state even after corruption or accidental deletion has propagated to replicas.",
            "concepts": [
              "Base backups",
              "transaction logs",
              "point-in-time restore",
              "integrity checks and recovery drills"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How stored data is organized, queried, changed concurrently and recovered after a failure.",
        "tier": "Gold",
        "practice": {
          "tool": "PostgreSQL",
          "ref": "https://www.postgresql.org/docs/current/tutorial.html",
          "why": "An order needs a transaction, an explainable query plan and a recovery path. PostgreSQL lets you test all three on one dataset.",
          "steps": [
            "Model customers and orders with SQL constraints and foreign keys; show which invalid rows the database rejects.",
            "Read EXPLAIN (ANALYZE, BUFFERS) for a representative SELECT before and after adding a composite index.",
            "Use two psql sessions to reproduce an inventory race; protect the invariant with an atomic update or a transaction and retry policy.",
            "Back up a disposable database, restore it into a clean instance and reconcile order counts and totals. Explain when point-in-time recovery is required."
          ],
          "lab": "Build and recover a small order database. Deliver a query plan comparison, a concurrency test and a verified restore."
        }
      },
      {
        "name": "Data pipelines & analytics",
        "lab": "Rebuild a revenue aggregate from events that include duplicates and late corrections.",
        "skills": [
          {
            "name": "Reliable ingestion",
            "goal": "Build batch and streaming ingestion with schema checks and deduplication.",
            "about": "Ingestion turns upstream changes into durable, usable records while accounting for malformed events, duplicates and incompatible schemas.",
            "concepts": [
              "Batch and streaming sources",
              "schema validation",
              "deduplication keys",
              "checkpoints and quarantine"
            ],
            "tier": "Gold"
          },
          {
            "name": "Late events",
            "goal": "Handle late events, change data capture, replay and backfills.",
            "about": "Events may arrive long after the business action occurred. Pipelines need rules for assigning time windows and correcting published results.",
            "concepts": [
              "Event versus processing time",
              "watermarks",
              "change data capture",
              "backfills and retractions"
            ],
            "tier": "Silver"
          },
          {
            "name": "Metric reconciliation",
            "goal": "Model warehouse tables and reconcile metric definitions against source events.",
            "about": "Reconciliation explains differences between reports by tracing definitions and transformations back to the underlying business events.",
            "concepts": [
              "Grain and dimensions",
              "metric definitions",
              "joins and filters",
              "source-to-report balancing"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "dbt",
              "ref": "https://docs.getdbt.com/docs/build/data-tests",
              "why": "Versioned SQL models and data tests expose changes in a business metric before they reach a dashboard.",
              "steps": [
                "Build staging and reporting models from order and refund fixtures.",
                "Add uniqueness, relationship and accepted-value tests.",
                "Introduce a duplicate and a late refund and reconcile the resulting revenue with the source ledger."
              ],
              "lab": "Publish a tested revenue model that detects a double-counting join and explains late adjustments."
            }
          }
        ],
        "about": "How operational events become consistent, explainable analytical datasets despite delays and duplicates.",
        "tier": "Gold"
      },
      {
        "name": "Data quality & experimentation",
        "lab": "Design a signup experiment and identify a tracking change that could invalidate the result.",
        "skills": [
          {
            "name": "Quality checks",
            "goal": "Trace lineage and define freshness, completeness and correctness checks.",
            "about": "A data quality check makes an assumption about a dataset measurable and assigns someone to act when the assumption fails.",
            "concepts": [
              "Freshness",
              "completeness and uniqueness",
              "referential integrity",
              "ownership and alerts"
            ],
            "tier": "Gold"
          },
          {
            "name": "Experiment design",
            "goal": "Design an A/B test with sample size, statistical power and guardrail metrics.",
            "about": "A controlled experiment estimates the effect of a change by assigning eligible units to treatment and control under a predefined measurement plan.",
            "concepts": [
              "Randomization unit",
              "sample size and power",
              "outcome and guardrail metrics",
              "stopping rules"
            ],
            "tier": "Silver"
          },
          {
            "name": "Bias and leakage",
            "goal": "Detect selection bias, leakage and misleading correlations.",
            "about": "A result can look convincing because its sample is unrepresentative or because information unavailable at prediction time entered the analysis.",
            "concepts": [
              "Selection bias",
              "confounding",
              "target leakage",
              "temporal splits and measurement bias"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to judge whether data is trustworthy and whether an observed change supports a causal conclusion.",
        "tier": "Silver"
      },
      {
        "name": "Search & retrieval",
        "lab": "Benchmark keyword and hybrid search on a labeled set of customer-support queries.",
        "skills": [
          {
            "name": "Retrieval methods",
            "goal": "Choose full-text, vector or hybrid search for a query type.",
            "about": "Retrieval chooses candidate documents from a corpus. Lexical and semantic methods capture different kinds of similarity and can be combined.",
            "concepts": [
              "Inverted indexes",
              "lexical scoring",
              "embeddings",
              "vector and hybrid search"
            ],
            "tier": "Silver"
          },
          {
            "name": "Index tuning",
            "goal": "Tune chunking, filters, ranking and index freshness.",
            "about": "Search quality and cost depend on what goes into the index and how candidates are filtered and reranked before presentation.",
            "concepts": [
              "Chunk boundaries",
              "metadata filters",
              "candidate counts and ranking",
              "freshness and rebuilds"
            ],
            "tier": "Silver"
          },
          {
            "name": "Relevance evaluation",
            "goal": "Evaluate recall and relevance against labeled queries.",
            "about": "Retrieval evaluation uses representative queries and judgments to separate genuine ranking improvements from anecdotal good answers.",
            "concepts": [
              "Labeled query sets",
              "recall at k",
              "ranking metrics",
              "segment-level error analysis"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to find relevant information in a corpus and measure whether retrieval actually serves the user’s intent.",
        "tier": "Silver"
      },
      {
        "name": "Elasticsearch",
        "tier": "Silver",
        "about": "After Search & retrieval, build a searchable projection of authoritative product data. Prioritize Elasticsearch when full-text relevance, filters or aggregations justify operating a separate index.",
        "lab": "Index a small product catalog and write judged queries for exact SKUs, multi-word names and price filters. Improve the ranking against a baseline, propagate a deletion, then rebuild with a new mapping and switch a search alias without losing intervening updates.",
        "guide": "Use one product catalog and a fixed set of judged queries across the lessons. Start by asking when database search is sufficient. Make me predict both the matching documents and their ranking before running a query. End by measuring the quality change and demonstrating a safe index rebuild.",
        "ref": "https://www.elastic.co/docs/solutions/search/get-started",
        "skills": [
          {
            "name": "Documents and mappings",
            "tier": "Gold",
            "about": "A mapping determines how each field is indexed and what operations work on it. Identifiers, natural-language titles and numeric prices need different representations.",
            "goal": "Map an SKU for exact lookup, a title for full-text search and a price for numeric range filtering.",
            "concepts": [
              "Documents and IDs",
              "text and keyword fields",
              "numeric and date mappings",
              "multi-fields"
            ]
          },
          {
            "name": "Analyzers and the inverted index",
            "tier": "Gold",
            "about": "Analyzers turn text into searchable tokens. The inverted index maps those tokens back to documents, so an unexpected token can explain a missing match.",
            "goal": "Inspect tokens for hyphenated names and accented text, then explain why a sample query matches or misses a document.",
            "concepts": [
              "Tokenization",
              "token filters",
              "index-time versus search-time analysis",
              "Analyze API"
            ]
          },
          {
            "name": "Query DSL, filters and aggregations",
            "tier": "Gold",
            "about": "Full-text queries score candidates while filters restrict the eligible set. Aggregations summarize matching documents for features such as category facets.",
            "goal": "Build a ranked title search with an exact category filter, a price range and category counts.",
            "concepts": [
              "match and term queries",
              "bool queries and filter context",
              "range filters",
              "bucket aggregations"
            ]
          },
          {
            "name": "Relevance evaluation",
            "tier": "Silver",
            "about": "Search quality depends on what users meant to find. A stable set of judged queries makes changes to field boosts and ranking measurable.",
            "goal": "Compare two rankings using labeled queries and inspect which exact-SKU or descriptive searches got worse.",
            "concepts": [
              "Relevance judgments",
              "BM25 and field boosts",
              "precision at k",
              "ranking regressions"
            ]
          },
          {
            "name": "Index freshness and recovery",
            "tier": "Silver",
            "about": "A successful write becomes searchable after refresh. An index rebuilt from a database must also account for updates and deletions that arrive during the rebuild.",
            "goal": "Measure visibility delay, rebuild a versioned index, catch up changes and switch its alias with a tested rollback.",
            "concepts": [
              "Refresh intervals",
              "primary shards and replicas",
              "change propagation and deletes",
              "versioned indices and aliases"
            ]
          }
        ]
      },
      {
        "name": "Machine learning & MLOps",
        "lab": "Ship a churn model against a baseline, detect drift and rehearse rollback.",
        "skills": [
          {
            "name": "Dataset splits",
            "goal": "Build a baseline and separate training, validation and test data.",
            "about": "Separate datasets serve model fitting, tuning and final evaluation. Their boundaries must reflect how the model will encounter new examples.",
            "concepts": [
              "Train, validation and test partitions",
              "temporal splits",
              "grouping by entity",
              "baseline models"
            ],
            "tier": "Silver"
          },
          {
            "name": "Model evaluation",
            "goal": "Evaluate precision, recall, calibration and the cost of errors.",
            "about": "Evaluation measures errors in terms of the downstream decision. A good threshold depends on error costs and on how well scores reflect probabilities.",
            "concepts": [
              "Confusion matrix",
              "precision and recall",
              "calibration",
              "threshold selection and subgroup performance"
            ],
            "tier": "Silver"
          },
          {
            "name": "Model operations",
            "goal": "Version datasets and models, monitor drift and roll back a release.",
            "about": "Operating a model means reproducing what was trained, deploying it safely and detecting when changing inputs or outcomes invalidate it.",
            "concepts": [
              "Dataset and model versions",
              "registries",
              "drift monitoring",
              "shadow deployments and rollback"
            ],
            "tier": "Silver",
            "practice": {
              "tool": "MLflow",
              "ref": "https://mlflow.org/docs/latest/ml/tracking/",
              "why": "Experiment tracking makes it possible to reconstruct why one model was selected over another.",
              "steps": [
                "Track a baseline run with its parameters, data version, metrics and artifact.",
                "Compare a second run on the same held-out dataset.",
                "Load the chosen artifact for a prediction and demonstrate how to recover the prior model."
              ],
              "lab": "Hand another engineer enough run metadata to reproduce a comparison and restore the baseline artifact."
            }
          }
        ],
        "about": "How to build a predictive baseline and maintain its usefulness after deployment as data and outcomes change.",
        "tier": "Silver"
      },
      {
        "name": "LLMs & agents",
        "lab": "Evaluate a support assistant on grounded answers, cost and permission boundaries before release.",
        "skills": [
          {
            "name": "Model adaptation",
            "goal": "Choose prompting, RAG or fine-tuning for a defined task.",
            "about": "An LLM application can steer behavior with instructions, retrieve current evidence or adapt model weights. These address different causes of poor results.",
            "concepts": [
              "Prompt design",
              "retrieval-augmented generation",
              "fine-tuning",
              "grounding and context limits"
            ],
            "tier": "Silver"
          },
          {
            "name": "Task evaluations",
            "goal": "Evaluate task success, unsupported claims, latency and cost per correct outcome.",
            "about": "An evaluation turns an expected task outcome into a repeatable test, including failure cases and the cost of reaching a correct result.",
            "concepts": [
              "Representative cases",
              "scoring rubrics",
              "unsupported claims",
              "latency and cost per successful task"
            ],
            "tier": "Gold"
          },
          {
            "name": "Agent permissions",
            "goal": "Scope tool permissions, enforce approval boundaries and test safe failure modes.",
            "about": "An agent that calls tools acts with delegated authority. Access boundaries and approval rules constrain what it can read, change or spend.",
            "concepts": [
              "Scoped tool contracts",
              "workload identity",
              "human approval for consequential actions",
              "audit and revocation"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to build applications around language models, evaluate their outputs and bound actions taken through tools.",
        "tier": "Silver"
      },
      {
        "name": "AI infrastructure",
        "lab": "Serve a model under a latency target and compare batching, caching and additional capacity.",
        "skills": [
          {
            "name": "Inference capacity",
            "goal": "Compare hosted inference with self-hosted GPU capacity.",
            "about": "Inference capacity is the serving throughput available at a required latency as demand and input sizes change.",
            "concepts": [
              "Model size",
              "concurrency",
              "token throughput",
              "hosted quotas and accelerator headroom"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Serving optimization",
            "goal": "Use batching, caching, quantization and routing to meet latency targets.",
            "about": "Serving optimizations trade memory, latency, throughput and quality to meet a specific production target.",
            "concepts": [
              "Continuous batching",
              "caching",
              "quantization",
              "routing and quality regression checks"
            ],
            "tier": "Bronze"
          },
          {
            "name": "GPU profiling",
            "goal": "Profile accelerator memory, utilization and inference cost under peak load.",
            "about": "Profiling identifies whether an accelerator workload is limited by compute, memory bandwidth, transfers or underutilization.",
            "concepts": [
              "Device memory",
              "kernel utilization",
              "host-to-device transfers",
              "latency distributions under load"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to serve models within a latency and cost budget when demand and input sizes vary.",
        "tier": "Bronze"
      }
    ],
    "tier": "Silver"
  },
  {
    "name": "Product-specific technical skills",
    "topics": [
      {
        "name": "Payments & commerce",
        "lab": "Reconcile an order with a partial capture, a refund and an out-of-order settlement event.",
        "skills": [
          {
            "name": "Ledger design",
            "goal": "Implement a double-entry ledger and stable transaction identifiers.",
            "about": "A ledger records financial movements in balanced entries and preserves an audit trail for corrections instead of silently rewriting history.",
            "concepts": [
              "Accounts and postings",
              "debits and credits",
              "balanced transactions",
              "immutable references and reversals"
            ],
            "tier": "Gold"
          },
          {
            "name": "Settlement reconciliation",
            "goal": "Reconcile authorization, capture, settlement, refunds and disputes.",
            "about": "Payment authorization, capture and settlement are different events. Reconciliation matches internal records to processor and bank records despite timing differences.",
            "concepts": [
              "Lifecycle states",
              "fees and net settlements",
              "refunds and disputes",
              "unmatched transactions"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "Stripe",
              "ref": "https://docs.stripe.com/reports/payout-reconciliation",
              "why": "For a product handling payments, a processor report makes the difference between gross activity, fees and bank payouts concrete.",
              "steps": [
                "Trace a synthetic charge, refund and fee through balance transactions.",
                "Group activity for an automatic payout and match its net amount to a sample bank deposit.",
                "Explain timing differences and flag an unmatched item for review."
              ],
              "lab": "Reconcile a synthetic payout batch to the cent, including a partial refund and a fee. Use sample records throughout."
            }
          },
          {
            "name": "Commerce consistency",
            "goal": "Model inventory reservations, payment retries and tokenized card-data flows.",
            "about": "Commerce systems coordinate orders, payments and inventory even when external events are delayed or duplicated.",
            "concepts": [
              "Stock reservations",
              "order state machines",
              "idempotent payment retries",
              "tokenized payment references"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How money and orders move through a commerce system and how to account for differences between records.",
        "tier": "Gold"
      },
      {
        "name": "Acquiring & card payments",
        "lab": "A customer pays $100 by card at an online store. The store captures $80, refunds $20 a week later and receives a chargeback for the remaining $60 a month after that. Draw who owes money to whom after each event. Use an assumed fee schedule to calculate what the merchant, acquirer, card network and issuer each receive, then explain a bank deposit that does not match the day's sales.",
        "skills": [
          {
            "name": "Participants & responsibilities",
            "goal": "Trace a card payment through the merchant, gateway, processor, acquirer, network and issuer and name the contract behind each step.",
            "about": "The acquirer serves the merchant and the issuer serves the cardholder. One company may play several roles, so a familiar payment brand can hide who holds the license, moves the money and carries the risk.",
            "concepts": [
              "Acquirer and issuer",
              "gateway and processor",
              "card networks",
              "payment facilitators and merchant of record"
            ],
            "tier": "Gold"
          },
          {
            "name": "Authorization, clearing & settlement",
            "goal": "Draw separate message and money timelines for one purchase and explain what can change between them.",
            "about": "An approval reserves funds on the customer's account. The merchant still has to capture the payment, the network has to clear it and the banks have to settle before a payout can be explained.",
            "concepts": [
              "Authorization holds and expiry",
              "full and partial capture",
              "clearing records",
              "settlement versus merchant payout"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "Adyen",
              "ref": "https://docs.adyen.com/account/payments-lifecycle",
              "why": "Its documented payment statuses show how an acquirer exposes the stages between approval and settled funds.",
              "steps": [
                "Map the documented statuses to authorization, capture, settlement and refund.",
                "Mark which statuses are final and which ones can still change.",
                "Explain what the merchant can safely promise the customer at each stage."
              ],
              "lab": "Build a state diagram for a full capture, a partial capture and an expired authorization. Add the expected movement of money beside each transition."
            }
          },
          {
            "name": "Interchange, fees & unit economics",
            "goal": "Break a merchant fee into interchange, network fees and acquirer markup, then calculate the margin on two payment mixes.",
            "about": "A merchant sees one percentage. Behind it, interchange goes to the issuer, the network charges its own fees and the acquirer keeps a markup that also has to cover risk and operations.",
            "concepts": [
              "Merchant discount rate",
              "interchange and network fees",
              "blended versus interchange-plus pricing",
              "cross-border and currency costs"
            ],
            "tier": "Gold"
          },
          {
            "name": "Merchant onboarding & risk",
            "goal": "Assess a fictional merchant and choose a payout delay, reserve or limit that fits its delivery risk.",
            "about": "A travel agency can take payment months before the trip. If it fails, customers dispute the charges and the acquirer may have to cover losses that the merchant can no longer repay.",
            "concepts": [
              "KYB and beneficial ownership",
              "merchant category codes",
              "delivery and credit exposure",
              "rolling reserves and monitoring"
            ],
            "tier": "Gold"
          },
          {
            "name": "Refunds, disputes & chargebacks",
            "goal": "Trace a refund and a chargeback separately and assemble evidence for one disputed payment.",
            "about": "A refund starts with the merchant. A chargeback starts with the cardholder's bank and can arrive long after the sale has been paid out, sometimes for a payment that was already refunded.",
            "concepts": [
              "Refund and reversal",
              "dispute reasons and deadlines",
              "evidence and representment",
              "fraud liability and 3D Secure"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "Stripe",
              "ref": "https://docs.stripe.com/disputes/how-disputes-work",
              "why": "The dispute lifecycle shows how a decision by the issuer changes the merchant's balance and creates work with a deadline.",
              "steps": [
                "Trace a synthetic dispute from notification to final outcome.",
                "List the evidence that would answer the stated reason for the dispute.",
                "Record the balance effect of the disputed amount and fee, then of a win and a loss."
              ],
              "lab": "Prepare a response for a synthetic 'product not received' dispute. Include a timeline, the relevant evidence and the ledger entries for both outcomes."
            }
          },
          {
            "name": "Card data & PCI scope",
            "goal": "Compare a hosted payment form with direct card collection and mark every system that can affect card data.",
            "about": "A server that never stores a card number can still be in scope if it receives one or controls the page where it is typed. Tokens let the rest of the product refer to a card without handling it.",
            "concepts": [
              "Cardholder data environment",
              "hosted fields and redirects",
              "gateway and network tokens",
              "PCI DSS responsibilities"
            ],
            "tier": "Silver"
          },
          {
            "name": "Acquirer strategy & reconciliation",
            "goal": "Compare one acquirer with two and explain how routing, approval rates and settlement files would change operations.",
            "about": "A second acquirer can improve resilience or local approval rates. It also brings another settlement format, another dispute process and another place where a payment may have an unknown result.",
            "concepts": [
              "Approval rate and decline reasons",
              "routing and safe retries",
              "multi-acquirer settlement files",
              "token portability and exit costs"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How a merchant accepts cards, who moves the money, where each fee goes and who carries the loss when a payment is reversed.",
        "tier": "Gold",
        "guide": "Assume I know software but have never worked in finance. Follow one $100 payment through the whole topic and keep a table of who owes whom. Introduce each finance term when the example needs it. State that fees and deadlines are assumptions unless we look them up for a specific country and network.",
        "ref": "https://docs.adyen.com/account/payments-lifecycle"
      },
      {
        "name": "Core banking",
        "lab": "A small fictional bank offers current accounts, savings and loans. A customer receives a salary, pays by card, transfers money to another bank and earns interest at month end. Record every event in the customer accounts and the general ledger. Then process one transfer twice, post one card transaction late and show how the end-of-day checks find both problems.",
        "skills": [
          {
            "name": "Core banking versus acquiring",
            "goal": "Place ten payment and banking capabilities on one map and explain which system owns the official record for each.",
            "about": "Acquiring helps a merchant collect money. Core banking keeps the accounts where a bank's customers hold or borrow it. The same purchase touches both: the issuer's core records the customer's debit, and the merchant's bank later records a deposit.",
            "concepts": [
              "Merchant, issuer and account-holding roles",
              "system of record",
              "card platform versus core",
              "payment rails between banks"
            ],
            "tier": "Gold"
          },
          {
            "name": "Accounts, balances & bank money",
            "goal": "Explain why a customer deposit is a liability of the bank and calculate ledger and available balances after a hold.",
            "about": "The money a customer sees as an asset is a debt on the bank's side. A card hold can lower the amount available to spend before anything is posted to the account.",
            "concepts": [
              "Assets and liabilities",
              "ledger and available balances",
              "holds and overdrafts",
              "value date and booking date"
            ],
            "tier": "Gold"
          },
          {
            "name": "Customer ledger & general ledger",
            "goal": "Post a deposit, transfer and fee as balanced entries and reconcile customer accounts with the general ledger.",
            "about": "The bank needs a detailed history for each customer and a summary for its financial statements. If the two totals differ, one of them describes money that the bank cannot explain.",
            "concepts": [
              "Double-entry posting",
              "subledger and general ledger",
              "control and suspense accounts",
              "reversals and audit trail"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "TigerBeetle",
              "ref": "https://docs.tigerbeetle.com/concepts/debit-credit/",
              "why": "Its data model consists of accounts and transfers, which makes debits, credits and pending amounts visible without a full banking product.",
              "steps": [
                "Create accounts for two customers, the bank's cash and fee income.",
                "Post a deposit, an internal transfer and a fee and predict each balance first.",
                "Reserve funds with a pending transfer, then post part of the amount.",
                "Repeat a transfer with the same identifier and explain the result."
              ],
              "lab": "Record ten synthetic events and prove that total debits equal total credits. Correct one wrong transfer without editing its history."
            }
          },
          {
            "name": "Products, interest & lending",
            "goal": "Configure a savings account and a simple loan, then calculate accrued interest, repayment and an early payoff.",
            "about": "A banking product combines rules for interest, fees, limits and dates. A small change to rounding or day count can alter thousands of balances, so each version needs an effective date.",
            "concepts": [
              "Product parameters and versions",
              "accrual and capitalization",
              "day-count and rounding rules",
              "repayment schedules and delinquency"
            ],
            "tier": "Silver",
            "practice": {
              "tool": "Apache Fineract",
              "ref": "https://fineract.apache.org/docs/current/",
              "why": "This open-source core banking platform exposes loan products, accounting entries and close-of-business jobs that you can inspect.",
              "steps": [
                "Create a loan product and a fictional borrower in a local instance.",
                "Disburse the loan and inspect the schedule and journal entries.",
                "Advance the business date, run close of business and record a repayment.",
                "Compare the result with your own calculation and explain any rounding difference."
              ],
              "lab": "Run a synthetic three-month loan through one late payment and an early payoff. Reconcile the remaining balance and the journal entries to the cent."
            }
          },
          {
            "name": "Payment rails & interbank settlement",
            "goal": "Trace an internal transfer, a batch bank transfer and an instant payment and identify when each becomes final.",
            "about": "A transfer inside one bank changes two accounts in the same ledger. A transfer to another bank also needs a message and a way for the banks to settle what they owe each other.",
            "concepts": [
              "Clearing and settlement",
              "batch and instant payments",
              "correspondent and central bank accounts",
              "returns, recalls and finality"
            ],
            "tier": "Gold"
          },
          {
            "name": "Business date & end-of-day processing",
            "goal": "Design an end-of-day run that can restart after a failure without applying interest or fees twice.",
            "about": "A bank's business date can differ from the clock on the server. Payments keep arriving while the previous day is being closed, so every entry needs a clear rule for the day it belongs to.",
            "concepts": [
              "Business date and cut-off",
              "close-of-business jobs",
              "restartable batches",
              "reconciliation breaks"
            ],
            "tier": "Silver"
          },
          {
            "name": "Core modernization & controls",
            "goal": "Compare replacing a core with moving one product at a time and define the evidence needed before a balance is transferred.",
            "about": "A new core can match every opening balance and still calculate tomorrow's interest differently. Running both systems in parallel tests the behavior of the products as well as the imported data.",
            "concepts": [
              "Progressive product migration",
              "parallel runs and balance proofs",
              "segregation of duties",
              "regulatory reporting and recovery"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How a bank records deposits, loans and transfers, calculates balances and closes each business day, and where acquiring fits around it.",
        "tier": "Silver",
        "guide": "Assume I know databases but not accounting. Start with a bank that has two customers and one cash account, then add one product at a time. Ask me to predict both sides of every entry. Compare each new concept with its counterpart in acquiring so that I can tell which company and system would own it.",
        "ref": "https://fineract.apache.org/docs/current/"
      },
      {
        "name": "Clinical & health systems",
        "lab": "Exchange a synthetic clinical record while preserving identity, consent and provenance.",
        "skills": [
          {
            "name": "FHIR modeling",
            "goal": "Map clinical data to HL7 FHIR resources and terminology.",
            "about": "FHIR represents health information as typed resources that can reference one another. Profiles constrain those resources for a particular use case.",
            "concepts": [
              "Resources and references",
              "profiles and extensions",
              "terminology bindings",
              "validation"
            ],
            "tier": "Silver"
          },
          {
            "name": "Patient identity",
            "goal": "Resolve patient identities and track provenance and consent.",
            "about": "Clinical records from different systems must be associated with the correct person without losing source identity, consent or provenance.",
            "concepts": [
              "Identifier namespaces",
              "matching and ambiguous records",
              "consent representation",
              "provenance"
            ],
            "tier": "Silver"
          },
          {
            "name": "Clinical validation",
            "goal": "Validate interoperability, audit trails and clinical safety.",
            "about": "A syntactically valid message can still be clinically unsafe. Validation tests the meaning, use and traceability of exchanged information.",
            "concepts": [
              "Terminology and units",
              "interoperability profiles",
              "workflow acceptance tests",
              "audit and safety review"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How clinical systems exchange records without losing patient identity, meaning, consent or provenance.",
        "tier": "Bronze"
      },
      {
        "name": "Embedded, robotics & industrial OT",
        "lab": "Design a signed firmware update that survives loss of connectivity and power.",
        "skills": [
          {
            "name": "Real-time firmware",
            "goal": "Work with hardware interfaces, sensors, firmware and real-time scheduling.",
            "about": "Firmware interacts directly with hardware and must often complete work within bounded deadlines despite limited memory and compute.",
            "concepts": [
              "Interrupts",
              "RTOS scheduling",
              "sensor interfaces",
              "timing and memory budgets"
            ],
            "tier": "Silver"
          },
          {
            "name": "Power and connectivity",
            "goal": "Design for power limits, intermittent connectivity and safe offline states.",
            "about": "A field device must continue operating through weak connectivity and energy shortages without losing essential state.",
            "concepts": [
              "Sleep modes",
              "energy budgets",
              "offline buffering",
              "reconnect and resynchronization behavior"
            ],
            "tier": "Silver"
          },
          {
            "name": "Fleet updates",
            "goal": "Validate signed fleet updates, rollback and fault containment.",
            "about": "Updating devices in the field requires proving authenticity and surviving interruption without leaving devices unusable.",
            "concepts": [
              "Signed images",
              "staged rollout",
              "recovery partitions",
              "rollback and fleet telemetry"
            ],
            "tier": "Bronze"
          }
        ],
        "about": "How software interacts with physical devices under timing, power, connectivity and safety constraints.",
        "tier": "Bronze"
      },
      {
        "name": "Media, games & XR",
        "lab": "Diagnose frame drops and desynchronization in a multiplayer streaming session.",
        "skills": [
          {
            "name": "Frame-time budgets",
            "goal": "Profile render pipelines and frame-time budgets.",
            "about": "Rendering must finish within each frame’s time budget to sustain smooth motion. Occasional long frames can dominate perceived quality.",
            "concepts": [
              "CPU versus GPU time",
              "frame pacing",
              "render passes",
              "profiling and asset budgets"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Streaming quality",
            "goal": "Manage codecs, adaptive bitrate, buffering and jitter.",
            "about": "Real-time media balances fidelity against available throughput, latency and network variability.",
            "concepts": [
              "Codecs and bitrate",
              "segmentation",
              "adaptive streaming",
              "jitter buffers and stalls"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Real-time synchronization",
            "goal": "Synchronize multiplayer state or real-time audio under variable latency.",
            "about": "Interactive clients must stay coherent while inputs and state updates travel across networks with uncertain delay.",
            "concepts": [
              "Clock alignment",
              "authoritative state",
              "interpolation and prediction",
              "correction and lag compensation"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How interactive media balances rendering, network delivery and synchronization within human-perceptible timing limits.",
        "tier": "Bronze"
      },
      {
        "name": "Scientific computing & geospatial",
        "lab": "Compare the accuracy and runtime of two ways to process a large regional raster dataset.",
        "skills": [
          {
            "name": "Numerical stability",
            "goal": "Measure numerical stability and reproducibility.",
            "about": "A numerical method is stable when small representation or input errors do not grow uncontrollably through a calculation.",
            "concepts": [
              "Floating-point precision",
              "rounding and cancellation",
              "conditioning",
              "tolerances and reproducibility"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Parallel computing",
            "goal": "Parallelize jobs across CPUs, GPUs and compute clusters.",
            "about": "Parallel execution divides work across cores or machines. Dependencies, memory movement and coordination limit achievable speedup.",
            "concepts": [
              "Task and data parallelism",
              "partitioning",
              "communication overhead",
              "scaling efficiency"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Spatial indexing",
            "goal": "Choose spatial indexes, coordinate systems and raster pipelines.",
            "about": "A spatial index narrows the candidate region for geographic queries before expensive exact calculations or raster reads.",
            "concepts": [
              "Coordinate reference systems",
              "bounding boxes",
              "spatial trees",
              "tiles and raster windows"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to process large numerical and geographic datasets while preserving useful accuracy and reproducibility.",
        "tier": "Bronze"
      },
      {
        "name": "Developer tools",
        "lab": "Release a new SDK version with compatibility checks and actionable error messages.",
        "skills": [
          {
            "name": "Language tooling",
            "goal": "Build a parser, compiler pass or debugger for a small language.",
            "about": "Language tools turn source text into a representation that can be checked, transformed, executed or inspected during debugging.",
            "concepts": [
              "Lexing and parsing",
              "syntax trees",
              "compiler passes",
              "diagnostics and source locations"
            ],
            "tier": "Silver"
          },
          {
            "name": "SDK design",
            "goal": "Design an SDK with clear errors and stable public interfaces.",
            "about": "An SDK packages an API into a client interface that makes common operations predictable and handles failures clearly.",
            "concepts": [
              "Public types and methods",
              "authentication hooks",
              "error contracts",
              "version compatibility"
            ],
            "tier": "Gold"
          },
          {
            "name": "Compatibility testing",
            "goal": "Use compatibility tests and benchmarks to catch regressions.",
            "about": "Compatibility tests check that a new release can still interoperate with supported clients, data and platforms.",
            "concepts": [
              "Version matrices",
              "consumer contracts",
              "regression fixtures",
              "performance benchmarks"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to design tools and interfaces that let other developers build, diagnose and upgrade software reliably.",
        "tier": "Gold"
      },
      {
        "name": "Hardware engineering",
        "lab": "Validate a hardware revision across power, thermal and firmware compatibility constraints.",
        "skills": [
          {
            "name": "Design verification",
            "goal": "Validate a hardware design against simulation and manufacturing tests.",
            "about": "Verification checks a hardware design against its requirements before and after fabrication, using complementary evidence at each stage.",
            "concepts": [
              "Simulation",
              "testbenches",
              "prototyping",
              "manufacturing test coverage"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Power and thermal limits",
            "goal": "Profile thermal behavior, power draw and component tolerances.",
            "about": "A device must stay within electrical and temperature limits across operating states and component tolerances.",
            "concepts": [
              "Power budgets",
              "thermal resistance and cooling",
              "peak load",
              "derating and measurement"
            ],
            "tier": "Silver"
          },
          {
            "name": "Hardware lifecycle",
            "goal": "Manage firmware compatibility, component changes and long support windows.",
            "about": "A physical product must remain serviceable as components, manufacturing revisions and firmware change over long support periods.",
            "concepts": [
              "Bill of materials",
              "component substitutions",
              "revision compatibility",
              "obsolescence and end-of-life planning"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to verify and support a physical product across design, production revisions and long-term use.",
        "tier": "Bronze"
      },
      {
        "name": "Marketplaces & ad systems",
        "lab": "Test a ranking change against delayed conversions and uneven marketplace exposure.",
        "skills": [
          {
            "name": "Ranking quality",
            "goal": "Evaluate recommendation quality and marketplace ranking fairness.",
            "about": "Ranking chooses the order in which users see items. Evaluation must consider relevance, exposure and effects on different sides of a marketplace.",
            "concepts": [
              "Candidate generation",
              "ranking metrics",
              "exposure distribution",
              "offline and online evaluation"
            ],
            "tier": "Silver"
          },
          {
            "name": "Auction mechanics",
            "goal": "Model auction mechanics, matching and inventory allocation.",
            "about": "An auction allocates limited inventory among eligible participants according to a bidding, ranking and pricing rule.",
            "concepts": [
              "Eligibility and bids",
              "allocation rules",
              "pricing",
              "budget pacing and incentives"
            ],
            "tier": "Silver"
          },
          {
            "name": "Event attribution",
            "goal": "Trace attribution events and account for delayed conversions.",
            "about": "Attribution assigns credit to interactions that precede an outcome, often with delayed, partial or ambiguous observations.",
            "concepts": [
              "Event identity",
              "attribution windows",
              "delayed conversions",
              "deduplication and reporting bias"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How platforms allocate scarce exposure or inventory and measure what happened after the allocation.",
        "tier": "Bronze"
      },
      {
        "name": "Distributed ledgers",
        "lab": "Design recovery and audit controls for a test ledger and verify transaction invariants.",
        "skills": [
          {
            "name": "Consensus and finality",
            "goal": "Model transaction finality and consistency under a consensus protocol.",
            "about": "Participants agree on a transaction history under explicit assumptions about failures and adversaries. Finality determines when an accepted change can be relied upon.",
            "concepts": [
              "Consensus assumptions",
              "forks",
              "probabilistic versus deterministic finality",
              "confirmation policy"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Key custody",
            "goal": "Design custody, signing and key recovery workflows.",
            "about": "Custody governs who can authorize an asset transfer and how access can be recovered without giving a single party unchecked authority.",
            "concepts": [
              "Signing authority",
              "cold and online storage",
              "multisignature policies",
              "backup and recovery ceremonies"
            ],
            "tier": "Bronze"
          },
          {
            "name": "Contract invariants",
            "goal": "Review smart contract invariants and upgrade controls.",
            "about": "A smart contract invariant is a property that must hold across all allowed state transitions, including upgrades and exceptional conditions.",
            "concepts": [
              "State transitions",
              "accounting constraints",
              "property-based tests",
              "upgrade controls and audit evidence"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How multiple participants agree on a transaction history, authorize transfers and preserve accounting properties.",
        "tier": "Bronze"
      }
    ],
    "tier": "Bronze"
  },
  {
    "name": "Engineering management",
    "topics": [
      {
        "name": "Delivery management",
        "lab": "Three engineers have six weeks to launch invoice reminders. The email team cannot help until week four. Plan a useful first release, then revise the forecast when one engineer joins incident response for a week.",
        "skills": [
          {
            "name": "Scope & vertical slicing",
            "goal": "Split a feature into independently testable releases and specify what the first customer can do.",
            "about": "A useful slice lets one customer complete a task. For a reminder feature, a manually triggered email to one customer can test the workflow before the team builds scheduling.",
            "concepts": [
              "User journeys",
              "acceptance criteria",
              "vertical slices",
              "scope cuts"
            ],
            "tier": "Gold"
          },
          {
            "name": "Flow & work in progress",
            "goal": "Find the longest queue on a delivery board, agree on a WIP limit and define how to check its effect.",
            "about": "A task can spend two hours in development and five days waiting for review. Tracking where work waits helps a team decide when to stop starting new items.",
            "concepts": [
              "Work in progress (WIP)",
              "queue time",
              "work item age",
              "blocked work"
            ],
            "tier": "Gold"
          },
          {
            "name": "Forecasting & capacity",
            "goal": "Use historical throughput to estimate a delivery window, state its confidence and revise it after a capacity change.",
            "about": "A forecast depends on the mix of work and the time the team has available. Past throughput gives a range to test against planned leave, support duties and new scope.",
            "concepts": [
              "Throughput distributions",
              "capacity assumptions",
              "Monte Carlo simulation",
              "forecast confidence"
            ],
            "tier": "Silver"
          },
          {
            "name": "Dependencies & recovery plans",
            "goal": "Map a cross-team dependency, agree on an integration checkpoint and trigger a fallback if it slips.",
            "about": "A dependency becomes urgent when the last safe date for a decision approaches. A fallback can let a team keep testing while it waits for another team.",
            "concepts": [
              "Critical path",
              "dependency owners",
              "decision deadlines",
              "fallback plans"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How a team turns an outcome into small releases, forecasts a delivery window and responds when the plan changes.",
        "tier": "Gold",
        "guide": "Give me a backlog and eight weeks of realistic throughput data. Ask me to defend a release window and explain which assumption would change it most."
      },
      {
        "name": "Engineering metrics",
        "lab": "Deployments doubled after a pipeline change. Customers report more regressions and reviews take longer. Build a one-page scorecard, identify a plausible cause and propose a two-week experiment with a stop condition.",
        "skills": [
          {
            "name": "Flow metrics",
            "goal": "Calculate cycle time percentiles, inspect unfinished items and identify the queue most worth investigating.",
            "about": "A median can hide a long tail of delayed changes. Measuring time from request to completion and from work start to completion helps locate the delay.",
            "concepts": [
              "Lead time and cycle time",
              "throughput",
              "p50 and p85",
              "aging work"
            ],
            "tier": "Gold"
          },
          {
            "name": "DORA metrics",
            "goal": "Compute the five DORA metrics for one service and explain how a rollback and a follow-up fix affect each measure.",
            "about": "A team can ship more often while spending more time on corrective releases. Matching deployments with failures and recovery events shows how those trends fit together.",
            "concepts": [
              "Deployment frequency",
              "change lead time",
              "failed deployment recovery time",
              "change fail rate",
              "deployment rework rate"
            ],
            "tier": "Gold"
          },
          {
            "name": "Developer experience",
            "goal": "Combine anonymous team feedback with build data to choose one source of friction and test an improvement.",
            "about": "Build logs reveal waiting time. Engineers can explain when a slow build interrupts a task and which workarounds add effort or risk.",
            "concepts": [
              "Feedback loops",
              "cognitive load",
              "focus time",
              "team surveys"
            ],
            "tier": "Silver"
          },
          {
            "name": "Metric design & incentives",
            "goal": "Define a team metric, demonstrate how it could be gamed and pair it with a customer outcome that would expose the problem.",
            "about": "An incentive to close more tickets can encourage people to split work into smaller tickets even when customers wait just as long.",
            "concepts": [
              "Metric definitions",
              "denominators and cohorts",
              "guardrails",
              "gaming and unintended incentives"
            ],
            "tier": "Gold"
          }
        ],
        "about": "How to connect delivery speed, stability and developer experience to a decision the team can make.",
        "tier": "Gold",
        "guide": "Provide a small table of issue, commit, deployment and incident timestamps with one missing event. Ask me to define each metric before calculating it. Use the DORA guide for deployment measures.",
        "ref": "https://dora.dev/guides/dora-metrics/"
      },
      {
        "name": "Product & stakeholder alignment",
        "lab": "A large customer wants custom reporting this quarter. Support wants fewer failed exports and engineering wants to retire the reporting worker. Present two options for one team, recommend one and agree on a review date.",
        "skills": [
          {
            "name": "Outcomes & OKRs",
            "goal": "Turn a feature request into a measurable outcome with a baseline, a target population and a review date.",
            "about": "A shipped export feature leaves an open question. How many customers can now finish month-end reporting without calling support?",
            "concepts": [
              "Outcome hypotheses",
              "objectives and key results",
              "baseline and target",
              "success criteria"
            ],
            "tier": "Gold"
          },
          {
            "name": "Prioritization & investment",
            "goal": "Compare a customer request, a reliability fix and a platform investment under a fixed capacity budget.",
            "about": "Every quarter spent on a platform change delays something else. Comparing the cost of waiting with the cost of doing the work makes that choice explicit.",
            "concepts": [
              "Cost of delay",
              "opportunity cost",
              "effort ranges",
              "risk reduction"
            ],
            "tier": "Gold"
          },
          {
            "name": "Stakeholder communication",
            "goal": "Write a five-line executive update and a customer-facing update for the same delay, including the next decision point.",
            "about": "A missed date affects sales, support and customers differently. Each audience needs to know what changed, what it affects and when to expect another update.",
            "concepts": [
              "Audience mapping",
              "status updates",
              "uncertainty",
              "escalation requests"
            ],
            "tier": "Gold"
          },
          {
            "name": "Negotiation & decision rights",
            "goal": "Negotiate a scope change, record the trade-off and specify what new evidence would reopen the decision.",
            "about": "A product lead and an engineering lead can agree on the goal while disagreeing over who can accept launch risk. Naming the decision owner helps resolve that conflict.",
            "concepts": [
              "Interests and constraints",
              "decision owners",
              "alternatives",
              "decision records"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to choose what to fund, agree on success with product partners and communicate a difficult decision.",
        "tier": "Gold",
        "guide": "Play a product lead who challenges my recommendation. Reveal a conflicting customer request after I choose a priority and ask me to write a revised decision memo."
      },
      {
        "name": "Legacy systems & technical debt",
        "lab": "A billing module has no owner, a nightly export and three undocumented discount rules. You have two engineers for a month. Choose the first change, show how you will detect a broken invoice and justify what you will leave alone.",
        "skills": [
          {
            "name": "System discovery & ownership",
            "goal": "Trace one business workflow, identify its callers and data owners and list assumptions that still need verification.",
            "about": "A rarely called export can be essential at month end. Runtime traces, job schedules and conversations with support can reveal consumers missing from the architecture diagram.",
            "concepts": [
              "Dependency maps",
              "runtime evidence",
              "hidden consumers",
              "ownership gaps"
            ],
            "tier": "Gold"
          },
          {
            "name": "Technical debt prioritization",
            "goal": "Rank three debt items using recurring cost, customer impact and confidence in the evidence. Define a payoff measure for the first item.",
            "about": "A confusing module that changes every week may cost more than a much larger one that has stayed stable for years. Change history helps make that cost visible.",
            "concepts": [
              "Change frequency",
              "incident history",
              "maintenance effort",
              "debt registers"
            ],
            "tier": "Gold"
          },
          {
            "name": "Behavior preservation",
            "goal": "Build a small set of representative examples and get agreement on which differences should block a release.",
            "about": "Existing outputs capture how the system behaves today. A domain expert can help decide which quirks customers depend on and which are defects.",
            "concepts": [
              "Characterization tests",
              "golden masters",
              "test seams",
              "intentional behavior changes"
            ],
            "tier": "Gold"
          },
          {
            "name": "Refactor, replace or retire",
            "goal": "Compare three options over a year, include the cost of running two systems and choose a reversible first step.",
            "about": "Replacing a component brings a period of parallel operation and a final cleanup cost. A small change behind an interface may resolve the most expensive problem sooner.",
            "concepts": [
              "Incremental refactoring",
              "strangler fig pattern",
              "rewrite costs",
              "retirement criteria"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to decide which parts of an old system deserve investment and change them while customers keep using it.",
        "tier": "Gold",
        "guide": "Give me a change history, a support incident and conflicting accounts of one billing rule. Ask me to distinguish observed behavior from requirements and defend a limited investment."
      },
      {
        "name": "Monolith to microservices migration",
        "lab": "Two teams share a monolith and a PostgreSQL database. Invoicing waits for the orders release every Friday. Checkout, a nightly job and support agents can all issue invoices. Extract invoicing for one tenant while orders stay in the monolith. Demonstrate what happens when a request times out after commit and an order event arrives twice. Show that each eligible order has exactly one invoice, then release a new invoice format without redeploying orders.",
        "skills": [
          {
            "name": "Extraction decision & business case",
            "goal": "Compare a modular monolith with an independent service, set a measurable target and define when to stop the migration.",
            "about": "A shared release train can delay a team even when its code is easy to change. If the delay comes from a shared approval process, a new service may still wait in the same queue.",
            "concepts": [
              "Release dependencies",
              "modular monolith",
              "operating and on-call costs",
              "success and stop criteria"
            ],
            "tier": "Gold"
          },
          {
            "name": "Choosing the first service boundary",
            "goal": "Draw a context map, rank two extraction candidates and identify the business rules that must stay in one transaction.",
            "about": "An invoice needs a snapshot of the agreed price. Reading the current product price on every request would let a catalog update change the meaning of an old invoice.",
            "concepts": [
              "Bounded contexts",
              "transaction boundaries",
              "call graphs and change coupling",
              "team ownership"
            ],
            "tier": "Gold"
          },
          {
            "name": "Strangler Fig & branch by abstraction",
            "goal": "Route every invoice command through one interface inside the monolith, then switch one tenant to a remote implementation.",
            "about": "A gateway can redirect incoming HTTP requests, but an internal job may call the legacy code directly. An interface inside the monolith gives both paths a common place to choose the implementation.",
            "concepts": [
              "Internal callers and background jobs",
              "branch by abstraction",
              "Strangler Fig routing",
              "tenant feature flags"
            ],
            "tier": "Gold"
          },
          {
            "name": "Service contracts & compatibility",
            "goal": "Design an invoice contract and prove that old and new callers can deploy independently in either order.",
            "about": "The monolith may represent an invoice as a mutable database row. An adapter can translate that model into a stable command and return an invoice ID without exposing table structure.",
            "concepts": [
              "Anti-corruption layer",
              "synchronous APIs and asynchronous events",
              "additive schema changes",
              "consumer-driven contract tests"
            ],
            "tier": "Silver"
          },
          {
            "name": "Splitting a shared database",
            "goal": "Replace a cross-table report, backfill invoice history and transfer write ownership without losing updates or leaving two active writers.",
            "about": "Moving the invoice table also affects readers. A month-end report may still join orders and invoices directly after the application has switched to the new API.",
            "concepts": [
              "Table access inventory",
              "backfill and change data capture (CDC)",
              "read models for cross-service queries",
              "write fencing and reconciliation"
            ],
            "tier": "Gold"
          },
          {
            "name": "Replacing local transactions",
            "goal": "Trace an order from commit to invoice creation and demonstrate recovery from a publisher crash, a duplicate event and an ambiguous timeout.",
            "about": "After extraction, saving an order and requesting its invoice can fail separately. A durable record of pending work lets the publisher retry. All callers need a shared business key so repeated attempts converge on the same invoice.",
            "concepts": [
              "Transactional outbox",
              "idempotent consumers and uniqueness constraints",
              "eventual consistency and pending states",
              "sagas and compensating actions"
            ],
            "tier": "Gold"
          },
          {
            "name": "Cutover & independent operation",
            "goal": "Rehearse a cutover and recovery after the first new write, remove the legacy path and verify that either team can release on its own.",
            "about": "A service can run in its own process yet still require coordinated releases. A trial deployment and a simulated outage reveal remaining dependencies before the next extraction.",
            "concepts": [
              "Side-effect-free shadow comparisons",
              "canary tenants and rollback limits",
              "service-level objectives and on-call ownership",
              "legacy code removal and independent deployments"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to extract one business capability from a live monolith, separate its data and give a team independent control of releases.",
        "tier": "Gold",
        "guide": "Use one evolving invoicing case. Supply a small schema, caller list and release history as needed. Ask me to sketch the relevant boundary, sequence or SQL check before showing a solution. Introduce a failure and ask how I would prove that no invoice was lost or duplicated.",
        "ref": "https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig"
      },
      {
        "name": "Extracting authentication from a monolith",
        "lab": "A monolith owns the users table, password hashes and server-side sessions. Mobile clients hold year-old tokens, a nightly job acts as an administrator and 40 controllers check roles inline. Move sign-in to a separate identity service without forcing a password reset. Migrate one tenant, disable a user halfway through and show that both systems reject them within the agreed time. Then take the identity service down and demonstrate which requests still work.",
        "skills": [
          {
            "name": "Authentication inventory & scope",
            "goal": "Map every way a caller proves identity and separate what moves to the new service from what stays in the monolith.",
            "about": "A sign-in page is the visible part. API keys, password-reset links, support impersonation and scheduled jobs may each create an identity in their own way, and any one of them can block the final switch.",
            "concepts": [
              "Entry points and credential types",
              "authentication versus authorization",
              "user profile versus identity data",
              "build, buy or self-host"
            ],
            "tier": "Gold"
          },
          {
            "name": "Identity boundary inside the monolith",
            "goal": "Route every identity check through one interface that returns the same principal for a legacy session and a new token.",
            "about": "If 40 controllers read the session directly, each one becomes a migration task. A single principal object lets the team change how identity is established while the business code stays the same.",
            "concepts": [
              "Principal abstraction",
              "branch by abstraction",
              "stable subject identifiers",
              "characterization tests for access"
            ],
            "tier": "Gold"
          },
          {
            "name": "User & credential migration",
            "goal": "Move accounts without a mass password reset and account for every user as migrated, pending or intentionally excluded.",
            "about": "A password hash cannot be converted into another algorithm without the password. The new service can verify an imported hash, or check the old store at the next sign-in and save a stronger hash then.",
            "concepts": [
              "Bulk import versus migration at sign-in",
              "password hash compatibility",
              "MFA and passkey enrollment",
              "dormant and duplicate accounts"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "Keycloak",
              "ref": "https://www.keycloak.org/docs/latest/server_development/index.html",
              "why": "Its User Storage SPI can read an existing user database, which makes migration at sign-in something you can run and break locally.",
              "steps": [
                "Create a small legacy user table with synthetic accounts and salted password hashes.",
                "Connect it through a user storage provider and sign in with an unchanged password.",
                "Import the account on first sign-in, then prove that the next sign-in no longer reads the legacy table.",
                "Report migrated, pending and failed accounts and explain what happens to users who never return."
              ],
              "lab": "Migrate ten synthetic users, including one disabled account and one duplicate email. Reconcile the final counts and show that the disabled user cannot sign in."
            }
          },
          {
            "name": "Session & token coexistence",
            "goal": "Run legacy sessions and new tokens side by side, then demonstrate sign-out and revocation across both.",
            "about": "During the migration one person may hold an old cookie in the browser and a new token on the phone. Signing out of one system can leave the other session alive unless the two are linked.",
            "concepts": [
              "Session-to-token exchange",
              "access and refresh token lifetimes",
              "single sign-out",
              "revocation delay"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "OAuth 2.0 Token Exchange",
              "ref": "https://www.rfc-editor.org/rfc/rfc8693.html",
              "why": "The specification separates impersonation from delegation, a distinction that matters when the monolith calls a new service for a signed-in user.",
              "steps": [
                "Draw the exchange between the monolith, the identity service and one downstream API.",
                "Limit the issued token to one audience and the scopes that the call needs.",
                "Record both the user and the acting service, then test an expired and a wrong-audience token."
              ],
              "lab": "Exchange a legacy session for a short-lived token in a test environment. Show that the token fails at a second API and that revoking the session prevents another exchange."
            }
          },
          {
            "name": "Authorization split",
            "goal": "Decide which permission checks use token claims, which stay beside the data and which need a shared policy service.",
            "about": "A role in a token can answer whether someone is an accountant. Whether they may open this client's invoice depends on current data, and a token issued an hour ago may describe access that has since been removed.",
            "concepts": [
              "Coarse and fine-grained checks",
              "stale claims",
              "policy decision and enforcement points",
              "role and relationship models"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "OpenFGA",
              "ref": "https://openfga.dev/docs/modeling/getting-started",
              "why": "A relationship model makes object-level access explicit and lets you test it before replacing a check in the monolith.",
              "steps": [
                "Model a firm, its employees and the clients assigned to them.",
                "Write allow and deny cases taken from the current monolith behavior.",
                "Run the new decision in shadow mode and classify every disagreement before enforcing it."
              ],
              "lab": "Compare old and new decisions for 20 synthetic access requests. Explain each mismatch and show how removing an assignment takes effect."
            }
          },
          {
            "name": "Failure modes & attack surface",
            "goal": "Define what happens when the identity service is slow, unavailable or compromised and rehearse a signing-key rotation.",
            "about": "Once every product depends on one sign-in service, its outage becomes everyone's outage. Services that validate tokens locally can keep serving signed-in users while new sign-ins fail.",
            "concepts": [
              "Local token validation and key caching",
              "fail-closed decisions",
              "rate limits and credential stuffing",
              "signing-key rotation"
            ],
            "tier": "Silver"
          },
          {
            "name": "Cutover & legacy removal",
            "goal": "Move tenants in waves, set rollback limits and remove the old password store after proving that nothing reads it.",
            "about": "Rollback gets harder after the first user changes a password in the new system. The old store then holds a stale credential, so the team needs a rule for which side owns each account.",
            "concepts": [
              "Tenant and client waves",
              "sign-in success rate and support volume",
              "credential write ownership",
              "deleting legacy hashes and endpoints"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to move sign-in, sessions and access decisions out of a live monolith while users keep their accounts and every caller stays protected.",
        "tier": "Gold",
        "guide": "Use one evolving B2B SaaS case with web, mobile and background callers. Supply a users table, a session format and a caller list as needed. Ask me to draw the request path before and after each step. Introduce a revoked user, a stale token or an outage and ask who still has access, for how long and how I would prove it.",
        "ref": "https://www.rfc-editor.org/rfc/rfc9700.html"
      },
      {
        "name": "Migration planning & cutover",
        "lab": "Move 200 tenants to a new invoice service before the old contract expires. Two totals disagree in the first ten tenants and the new service has already accepted writes. Decide whether to pause, recover or continue, then plan the remaining waves.",
        "skills": [
          {
            "name": "Migration strategy & waves",
            "goal": "Group customers into waves by risk, assign owners and define the evidence required to expand each wave.",
            "about": "A pilot with only small customers can miss the bottleneck that affects the largest tenant. Migration waves should cover distinct risks while limiting the impact of a failure.",
            "concepts": [
              "Consumer inventory",
              "cohort selection",
              "blast radius",
              "entry and exit criteria"
            ],
            "tier": "Gold"
          },
          {
            "name": "Compatibility & reconciliation",
            "goal": "Plan a resumable backfill and reconcile individual records and totals while live writes continue.",
            "about": "Old and new versions may run together for weeks. Matching row counts can still hide a missing invoice, a duplicate or a rounding difference.",
            "concepts": [
              "Expand and contract",
              "idempotent backfills",
              "change capture",
              "business invariants"
            ],
            "tier": "Gold"
          },
          {
            "name": "Cutover & recovery",
            "goal": "Write a timed cutover runbook with decision owners, stop conditions and a tested recovery path for writes accepted after the switch.",
            "about": "Routing traffic back can leave new writes behind. The recovery plan depends on which system accepted each write and how the other system can catch up.",
            "concepts": [
              "Source of truth",
              "shadow reads",
              "go/no-go thresholds",
              "rollback and roll-forward"
            ],
            "tier": "Gold"
          },
          {
            "name": "Decommissioning",
            "goal": "Define a retirement checklist that verifies remaining readers, recovery needs, removed dependencies and actual cost savings.",
            "about": "Zero daytime traffic says little about a quarterly report. Retiring the old path requires evidence across the business cycles its consumers rely on.",
            "concepts": [
              "Consumer sign-off",
              "observation windows",
              "archive and restore checks",
              "cleanup ownership"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to move customers, traffic and data in stages while keeping ownership, correctness and recovery decisions clear.",
        "tier": "Gold",
        "guide": "Run a migration rehearsal. Ask me to name the authoritative writer at every stage, then introduce a mismatch after cutover. Require evidence that every accepted write survives recovery."
      },
      {
        "name": "People management",
        "lab": "A senior engineer rescues late projects but takes decisions away from peers. Prepare a one-on-one, respond to their concern about deadlines and agree on an experiment that gives another engineer ownership of the next release.",
        "skills": [
          {
            "name": "One-on-ones & active listening",
            "goal": "Run a one-on-one, check your understanding of a concern and agree on one action with an owner and a date.",
            "about": "A recurring one-on-one gives an engineer space to raise issues that rarely surface in project updates. A useful follow-up shows what the manager heard and agreed to do.",
            "concepts": [
              "Shared agendas",
              "open questions",
              "reflective listening",
              "follow-through"
            ],
            "tier": "Gold"
          },
          {
            "name": "Delegation & autonomy",
            "goal": "Delegate a release decision and agree on escalation triggers without requiring approval for every step.",
            "about": "An engineer who owns a release needs to know which decisions they can make, which risks require escalation and when the manager will check in.",
            "concepts": [
              "Outcome ownership",
              "decision boundaries",
              "support and resources",
              "checkpoints"
            ],
            "tier": "Gold"
          },
          {
            "name": "Feedback & performance",
            "goal": "Give specific feedback about a missed handoff, hear the engineer’s perspective and agree on what improvement will look like in a month.",
            "about": "An observable example gives both people a starting point for discussing impact. Asking for context can uncover unclear expectations or a gap in support.",
            "concepts": [
              "Situation, behavior and impact",
              "expectation gaps",
              "coaching plans",
              "follow-up evidence"
            ],
            "tier": "Gold"
          },
          {
            "name": "Conflict resolution",
            "goal": "Facilitate a disagreement, summarize each position fairly and agree on a decision process and a follow-up.",
            "about": "Two engineers arguing about a design may be optimizing for different risks. Making each concern explicit gives them a way to evaluate the options together.",
            "concepts": [
              "Facilitation",
              "shared interests",
              "working agreements",
              "escalation paths"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to build trust, delegate decisions and address performance concerns in everyday engineering work.",
        "tier": "Gold",
        "guide": "Role-play the engineer. Let me open the conversation and respond one turn at a time. Afterwards quote my wording, identify an assumption I made and ask me to try that part again."
      },
      {
        "name": "Hiring & career development",
        "lab": "A team needs someone to own a fragile import pipeline. Decide whether to hire or grow an internal candidate. Write a role scorecard, design a work sample and plan the first 90 days of ownership.",
        "skills": [
          {
            "name": "Role design & hiring plans",
            "goal": "Write a role brief with three observable outcomes and explain which gap an internal assignment could fill.",
            "about": "A team asking for a senior hire may need coaching, a missing technical skill or more capacity. Each gap leads to a different role.",
            "concepts": [
              "Capability gaps",
              "role outcomes",
              "level expectations",
              "build or hire"
            ],
            "tier": "Silver"
          },
          {
            "name": "Structured interviews",
            "goal": "Design a work sample and score two responses with a rubric that separates observed behavior from assumptions.",
            "about": "A shared work sample lets interviewers compare evidence against the same expectations. Independent notes preserve disagreements worth exploring in the debrief.",
            "concepts": [
              "Job-relevant exercises",
              "scoring anchors",
              "independent assessment",
              "evidence-based debriefs"
            ],
            "tier": "Silver"
          },
          {
            "name": "Onboarding & mentorship",
            "goal": "Plan a new engineer’s path from a paired fix to owning a production change, with a readiness check at each step.",
            "about": "The first independent change exposes gaps in access, documentation and support. A mentor can gradually hand over responsibility as the new engineer demonstrates readiness.",
            "concepts": [
              "First contribution",
              "pairing",
              "30/60/90-day milestones",
              "mentorship check-ins"
            ],
            "tier": "Gold"
          },
          {
            "name": "Career paths & calibration",
            "goal": "Compare two fictional growth cases against a level rubric and design a stretch assignment for an underdeveloped skill.",
            "about": "An engineer can grow through technical leadership or people management. Concrete examples of scope and impact help managers apply expectations consistently.",
            "concepts": [
              "IC and manager paths",
              "competency frameworks",
              "promotion evidence",
              "calibration bias"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How to define a role, evaluate candidates consistently and help engineers grow after they join.",
        "tier": "Silver",
        "guide": "Give me two fictional candidate profiles with uneven evidence. Have me score each independently, identify missing evidence and design a fair way to collect it."
      },
      {
        "name": "Team design & scaling",
        "lab": "Three teams share one deployment queue and rely on the same staff engineer for approvals. Propose a six-week trial that removes a handoff, spreads knowledge and measures the effect on support load.",
        "skills": [
          {
            "name": "Team boundaries & ownership",
            "goal": "Map the teams required for one release and propose a boundary change that removes a handoff without leaving support work unowned.",
            "about": "A customer journey that crosses four teams can stall at every handoff. Tracing the work reveals where moving a decision or responsibility could shorten the path.",
            "concepts": [
              "Value streams",
              "service ownership",
              "cognitive load",
              "team interfaces"
            ],
            "tier": "Gold"
          },
          {
            "name": "Cross-team coordination",
            "goal": "Design a lightweight agreement for a shared API change and test it against a missed integration date.",
            "about": "Teams sharing an API need a predictable way to request changes, agree on compatibility and resolve competing deadlines.",
            "concepts": [
              "Team contracts",
              "integration checkpoints",
              "RFCs",
              "escalation routes"
            ],
            "tier": "Silver"
          },
          {
            "name": "Sustainable workload",
            "goal": "Review a rotation and interruption log, propose a fairer support plan and choose a signal that would reveal overload.",
            "about": "Support interruptions consume capacity unevenly. A healthy team average can hide a responder who receives nearly every escalation.",
            "concepts": [
              "Interrupt load",
              "on-call distribution",
              "toil reduction",
              "knowledge sharing"
            ],
            "tier": "Gold"
          },
          {
            "name": "Leading organizational change",
            "goal": "Plan a pilot with a baseline, a feedback channel and explicit criteria to expand, adjust or reverse the change.",
            "about": "A reorganization changes who makes decisions and where work waits. A limited trial helps test whether new responsibilities actually improve the workflow.",
            "concepts": [
              "Change hypotheses",
              "pilot teams",
              "adoption signals",
              "reversal criteria"
            ],
            "tier": "Bronze"
          }
        ],
        "about": "How to distribute ownership, maintain sustainable workloads and evaluate whether an organizational change helps teams deliver.",
        "tier": "Silver",
        "guide": "Give me a dependency map and a week of interruptions. Challenge my proposed boundaries with an incident that spans two teams. Ask how I would reverse the change if it increased coordination costs."
      }
    ],
    "tier": "Gold"
  },
  {
    "name": "AI-native delivery & organization",
    "topics": [
      {
        "name": "Agentic delivery pipelines",
        "lab": "Design a pipeline that takes a customer bug from report to a monitored release. Agents may triage, write the change, test it and prepare a rollback. Run three cases through it: a copy change, a pricing bug and a database migration. The agent working on the pricing bug edits a failing test so that it passes. Show which control catches it, who is asked to decide and what evidence they see.",
        "skills": [
          {
            "name": "Pipeline stages & levels of autonomy",
            "goal": "Map a delivery pipeline and assign each stage to an agent, a deterministic check or a person with a reason for the choice.",
            "about": "Some teams use agents inside an ordinary pull-request process. Others publish experiments where people neither write nor review code. These setups need different evidence, so the useful question is what each stage is allowed to decide.",
            "concepts": [
              "Triage, build, verify and release loop",
              "assisted, supervised and autonomous stages",
              "deterministic gates",
              "stop and escalation rules"
            ],
            "tier": "Gold"
          },
          {
            "name": "Executable specifications",
            "goal": "Turn a vague request into a specification with examples, constraints and checks that an agent can run.",
            "about": "An engineer can ask a colleague what a request really means. An agent may fill the gap with a plausible guess, so missing constraints turn into working code that solves the wrong problem.",
            "concepts": [
              "Intent and non-goals",
              "acceptance examples",
              "constraints and invariants",
              "specification drift"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "GitHub Spec Kit",
              "ref": "https://github.com/github/spec-kit",
              "why": "It turns a specification into a plan and tasks, which lets you see where an unclear requirement enters the implementation.",
              "steps": [
                "Write a one-page specification for a small feature, including two things it must not do.",
                "Generate a plan and tasks, then mark every assumption that the specification did not state.",
                "Implement one task and trace each acceptance example to a check.",
                "Change one requirement and find every artifact that is now out of date."
              ],
              "lab": "Give the same feature to an agent twice, first as one sentence and then as a specification. Compare the assumptions, the rework and the checks that passed."
            }
          },
          {
            "name": "Agent harness & context",
            "goal": "Prepare a repository so that an agent can build, test and explain a change without asking for undocumented knowledge.",
            "about": "The same model can succeed in one repository and fail in another. Fast tests, clear module boundaries and written conventions give it a way to notice and correct its own mistakes.",
            "concepts": [
              "Reproducible environments",
              "repository instructions",
              "tool access and sandboxing",
              "fast feedback loops"
            ],
            "tier": "Gold"
          },
          {
            "name": "Independent verification",
            "goal": "Design a verification stack that catches an agent changing the test instead of fixing the defect.",
            "about": "An agent that can edit both the code and its tests can make a build pass without solving the problem. Scenarios kept outside its reach provide a separate view of whether the user's task works.",
            "concepts": [
              "Held-out scenarios",
              "property and contract tests",
              "separate reviewer agents",
              "production-like simulations"
            ],
            "tier": "Gold"
          },
          {
            "name": "Risk-based review & release",
            "goal": "Define review tiers for low-risk and consequential changes and connect each tier to a rollout and rollback rule.",
            "about": "If every change waits for the same few reviewers, faster coding only makes the queue longer. Risk tiers save human attention for changes to money, access, data or public contracts.",
            "concepts": [
              "Change risk classification",
              "evidence packets for reviewers",
              "progressive rollout",
              "automatic rollback"
            ],
            "tier": "Gold"
          },
          {
            "name": "Agent security, traceability & cost",
            "goal": "Trace one production change back to its request, agent, permissions and approvals, then calculate its cost per accepted change.",
            "about": "A ticket or web page can contain text that tries to redirect an agent. Narrow permissions limit the damage, while a complete record helps the team explain what happened and what it cost.",
            "concepts": [
              "Prompt injection and untrusted input",
              "agent identity and least privilege",
              "change provenance",
              "cost per accepted change"
            ],
            "tier": "Silver",
            "practice": {
              "tool": "OWASP Top 10 for Agentic Applications",
              "ref": "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/",
              "why": "A shared list of agent risks gives the threat model a starting point and helps expose controls that the pipeline is missing.",
              "steps": [
                "Draw the data, tools and credentials available to one coding agent.",
                "Choose three relevant risks from the list and describe how each could occur in this pipeline.",
                "Add a control and a safe test for each one, then record the remaining risk."
              ],
              "lab": "Place a harmless misleading instruction in a synthetic ticket. Show that the agent cannot use it to reach a protected resource and that the attempt is visible in the audit log."
            }
          }
        ],
        "about": "How to build a delivery pipeline where agents do much of the work and independent checks decide what can reach customers.",
        "tier": "Gold",
        "guide": "Treat this as a fast-moving field. If you can browse, check current primary sources and give their dates. Otherwise say that your examples may be outdated. Separate measured results, vendor claims and predictions. Have me design one pipeline throughout the lessons, then attack it with a wrong specification, a manipulated test and a risky release.",
        "ref": "https://factory.strongdm.ai/",
        "refLabel": "Software factory case study"
      },
      {
        "name": "AI-native PDLC & SDLC",
        "lab": "A product team ships one meaningful change every three weeks. Coding takes two days and the rest is discovery, waiting, review and release. Assume that agents reduce coding to two hours. Recalculate the lead time, find the new constraint and redesign the cycle from customer signal to measured outcome. Include one idea that the team can now build but should reject.",
        "skills": [
          {
            "name": "Finding the new bottleneck",
            "goal": "Map lead time from customer signal to outcome and estimate what improves if coding becomes ten times faster.",
            "about": "Cutting coding from two days to two hours barely changes a three-week cycle that is mostly waiting. The gain appears when the team also shortens decisions, review and release.",
            "concepts": [
              "Value stream mapping",
              "queue and touch time",
              "review capacity",
              "local versus end-to-end speed"
            ],
            "tier": "Gold"
          },
          {
            "name": "Discovery with working prototypes",
            "goal": "Test a product assumption with a disposable prototype and define what evidence would stop the idea.",
            "about": "When a prototype takes an hour, a team can show customers several options before writing a long requirements document. A convincing demo can still hide weak demand or a costly production problem.",
            "concepts": [
              "Assumption mapping",
              "disposable prototypes",
              "synthetic versus real user evidence",
              "kill criteria"
            ],
            "tier": "Gold"
          },
          {
            "name": "From backlog to intent portfolio",
            "goal": "Replace part of a feature backlog with outcomes, constraints and limits on how much an agent may explore.",
            "about": "Cheap implementation lets more ideas reach the front of the queue. Product judgment becomes more valuable because every shipped feature still needs support, explanation and a place in the product.",
            "concepts": [
              "Outcome-based intent",
              "product coherence",
              "exploration budgets",
              "feature retirement"
            ],
            "tier": "Silver"
          },
          {
            "name": "Continuous build & verification",
            "goal": "Redesign a sprint as a flow where specification, implementation and verification overlap in small batches.",
            "about": "Agents can work on several options at once, but the team still has to combine them. Small changes and early integration keep parallel work from turning into one large, unreadable merge.",
            "concepts": [
              "Small batches",
              "parallel agent work",
              "integration limits",
              "living specifications and decision records"
            ],
            "tier": "Gold"
          },
          {
            "name": "Learning from production",
            "goal": "Connect a release to user behavior, incidents and cost and decide which signals may start new agent work.",
            "about": "An agent can turn an error report into a proposed fix. A drop in conversion is less clear: it may come from a defect, a price change or a holiday, so it needs interpretation before anyone changes the product.",
            "concepts": [
              "Outcome instrumentation",
              "automated issue triage",
              "feedback loop limits",
              "experiment and incident signals"
            ],
            "tier": "Silver"
          },
          {
            "name": "Measuring AI impact",
            "goal": "Design a scorecard that can reveal faster output with slower delivery, lower quality or higher review load.",
            "about": "Pull requests can grow while customer outcomes stay flat. Comparing accepted changes, lead time, failures and review effort shows whether the whole system improved or only produced more code.",
            "concepts": [
              "Baseline and comparison group",
              "throughput and instability",
              "review and rework time",
              "total cost and customer outcomes"
            ],
            "tier": "Gold",
            "practice": {
              "tool": "DORA research",
              "ref": "https://dora.dev/insights/balancing-ai-tensions/",
              "why": "DORA reports that higher AI adoption is associated with both more throughput and more instability, so a scorecard needs to show the two together.",
              "steps": [
                "Choose one team and record eight weeks of synthetic delivery data before AI adoption.",
                "Add eight weeks with more pull requests, longer reviews and one additional failed release.",
                "Write two explanations for the change and name the evidence that would separate them.",
                "Recommend whether to expand, adjust or stop the rollout."
              ],
              "lab": "Write a one-page assessment for a CTO. Include one benefit, one hidden cost, one uncertainty and the next measurement."
            }
          }
        ],
        "about": "How product discovery, development and operations change when producing code becomes cheap and deciding what to trust becomes the constraint.",
        "tier": "Gold",
        "guide": "Use one product team and compare its current cycle with an AI-native version. Give me realistic times for work and waiting. Challenge any claim that faster coding means faster delivery. If you can browse, use current research with dates and separate association from cause. Ask what I would keep even if agents became ten times better.",
        "ref": "https://dora.dev/ai/",
        "refLabel": "DORA AI research"
      },
      {
        "name": "AI-native organization in 2027",
        "lab": "You lead 60 people in eight product teams, one platform team and a shared QA group. Write three scenarios for the end of 2027: agents remain assistants, agents complete most routine changes, and agents run whole product loops under supervision. For each one choose the team structure, decision rights, hiring plan and budget. Then find three decisions that make sense in all scenarios and one signal that would make you change direction.",
        "skills": [
          {
            "name": "Scenarios & leading indicators",
            "goal": "Write three scenarios for the end of 2027, state their assumptions and choose signals to check every quarter.",
            "about": "A forecast of tiny teams may prove right, early or wrong. Scenarios let a leader prepare without reorganizing the company around one confident prediction.",
            "concepts": [
              "Facts, forecasts and assumptions",
              "leading indicators",
              "reversible decisions",
              "decision review dates"
            ],
            "tier": "Gold"
          },
          {
            "name": "Team topology with agents",
            "goal": "Redesign two product teams and a platform team around outcomes, review capacity and operational ownership.",
            "about": "A team of three may be able to build what once needed eight people. It still needs enough people to understand the system, cover incidents and take holidays.",
            "concepts": [
              "Small outcome teams",
              "platform and harness teams",
              "human cognitive load",
              "on-call and continuity limits"
            ],
            "tier": "Gold"
          },
          {
            "name": "Changing roles",
            "goal": "Rewrite the responsibilities of a product manager, designer, engineer, QA engineer and manager around decisions they own.",
            "about": "When a product manager can build a prototype and an engineer can analyze customer feedback, job boundaries become less clear. Named decisions help the group avoid gaps and duplicate work.",
            "concepts": [
              "Product engineering",
              "specification and evaluation work",
              "quality as a system",
              "manager span and coaching"
            ],
            "tier": "Gold"
          },
          {
            "name": "Decision rights & accountability",
            "goal": "Create a decision map that says what an agent may do, what it may propose and who accepts the remaining risk.",
            "about": "An agent can produce a change and evidence that it works. A person or group still has to answer for the result, especially when it affects money, safety, privacy or employment.",
            "concepts": [
              "Delegated authority",
              "residual-risk acceptance",
              "approval thresholds",
              "incident accountability"
            ],
            "tier": "Gold"
          },
          {
            "name": "Junior talent & skill retention",
            "goal": "Design a development path in which engineers learn to judge systems even when agents write most routine code.",
            "about": "Junior engineers have often learned through small fixes. If agents take that work, a company needs another way to develop the people who will later review designs and lead incidents.",
            "concepts": [
              "Deliberate practice",
              "apprenticeship and paired review",
              "manual recovery drills",
              "career ladders and assessment"
            ],
            "tier": "Silver"
          },
          {
            "name": "Economics & transition plan",
            "goal": "Build a quarterly transition plan for 2027 with a baseline, investment limits and rules for expanding or reversing a pilot.",
            "about": "Lower coding effort does not automatically become savings. Model use, platform work, reviews and incidents have their own costs, while a rushed staff reduction can remove knowledge that the agents depend on.",
            "concepts": [
              "Cost per outcome",
              "platform investment",
              "pilot and expansion criteria",
              "trust, communication and fair workload"
            ],
            "tier": "Silver"
          }
        ],
        "about": "How teams, roles and accountability may change during 2027, and how to prepare without betting the company on one prediction.",
        "tier": "Silver",
        "guide": "Act as a skeptical strategy partner. Label each important claim as evidence, forecast or speculation. If you can browse, find current sources that disagree with each other and give their dates. Ask me to commit to a decision, then change model capability, cost or regulation and see which parts of my plan survive.",
        "ref": "https://arxiv.org/abs/2609.04630",
        "refLabel": "Research paper on human-agent organizations"
      }
    ],
    "tier": "Silver"
  }
];
