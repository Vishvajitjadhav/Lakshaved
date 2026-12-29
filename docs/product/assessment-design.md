# Assessment design: how tests work

- Version 1.0 · 29 Dec 2026 · Levels per ADR-0015 · Content rules: `.claude/skills/content-authoring`
- Goal: if a learner clears **Emerging, Proficient and Advanced** in a subject, they can answer that subject at the **15–20 LPA bar** in Indian product, fintech and large service companies.

## 1. The flow

```mermaid
flowchart TD
  A[Default questions in git<br/>content/question-banks] --> C[Question bank<br/>subject · level · topic]
  B[Admin questions<br/>Excel upload or form → DB] --> C
  C --> D[Paper generator<br/>covers every topic · mix of kinds<br/>avoids recent repeats · brings back wrong ones]
  D --> E[Learner takes paper<br/>15–25 MCQs · 20–30 min]
  E --> F[After each answer<br/>right/wrong · simple explanation · Indian example · links]
  F --> G[Result<br/>score vs 80% · weak topics]
  G -->|below 80%| H[Learn these, then go again<br/>revision after 1, 3, 7 days]
  H --> D
  G -->|80% or more| I{2 different papers<br/>at 80%+?}
  I -->|no| D
  I -->|yes| J[Level cleared<br/>badge + 100 XP · next level unlocks]
  J --> K[Readiness % and portfolio update]
```

## 2. What a level means

| Level          | Interview bar (India)                          | Question style                                    | Paper            |
| -------------- | ---------------------------------------------- | ------------------------------------------------- | ---------------- |
| **Emerging**   | Screening / online MCQ round of any company    | 50% concept, 30% code/output, 20% scenario        | 15 Q · 20 min    |
| **Proficient** | Technical round at 12–15 LPA product / fintech | 30% concept, 30% code, 40% scenario/debug/compare | 15–20 Q · 25 min |
| **Advanced**   | The 20 LPA bar: trade-offs, internals, LLD     | 15% concept, 25% code, 60% scenario/design        | 20–25 Q · 30 min |

All questions are multiple choice: 4 options, exactly one correct, 1 point each, no negative marking.

## 3. What target companies expect (research summary)

Sources are candidate reports and prep guides, so treat them as direction, not official syllabi.

| Company group                                         | What they test                                                                                                                                                                                                                        | So our papers must…                                                          |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Product: Amazon, Google, Microsoft, Salesforce        | Panels probe OOP, DBMS and OS even for backend roles, and test **application, not recall**. LLD rounds expect SOLID; SDE-2 adds design. Salesforce India LLD: SOLID, concurrency safety, clean APIs (job scheduler, connection pool). | Lean on scenarios and "what breaks if…" at Proficient/Advanced               |
| Fintech / banks: Mastercard, Barclays, Citi, HSBC     | Mastercard: explain OOP simply, then design a small system (a car with engine and models); scenario questions on your own projects; SOLID mentioned.                                                                                  | Include "explain simply" concept questions and small class-design scenarios  |
| Large service + engineering: Tata (TCS), Cummins, UPS | Fundamentals, SQL, OOP definitions, aptitude; scenarios like processing a 10 GB log without running out of memory (answer: generators/streaming).                                                                                     | Emerging must cover definitions crisply; Proficient adds practical scenarios |
| Everyone (OS)                                         | Most asked: deadlock (conditions, prevention, avoidance), paging and virtual memory, thrashing, process vs thread, context switch, mutex vs semaphore.                                                                                | These topics appear in every OS level                                        |
| Everyone (Python, experienced)                        | Mid-level: decorators, generators, error handling; senior: GIL, threading vs multiprocessing vs asyncio, memory.                                                                                                                      | Python Proficient = decorators/generators; Advanced = GIL/concurrency/memory |

Gaps: no reliable public detail for Citi, Barclays or HSBC specifically; refresh with real interview reports when the founder shares them.

## 4. Modules (default syllabus)

Each topic below gets at least 3× the questions one paper needs, so "a new paper" is really new.

### Python

| Emerging                                                                                                                                                                                                                                                              | Proficient                                                                                                                                                                                                                                                                                                                     | Advanced                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Data types and mutability · strings, f-strings · list/tuple/set/dict and their costs · comprehensions · functions, `*args/**kwargs`, default-argument trap · scope (LEGB) · exceptions (`try/except/else/finally`) · modules, `pip`, virtual envs · files with `with` | Classes, dunder methods, `@property`, `classmethod`/`staticmethod`, MRO · iterators and generators · decorators (with arguments, `functools.wraps`) · context managers · shallow vs deep copy, `is` vs `==` · `collections` (Counter, defaultdict, deque) · sorting with `key` · typing, dataclasses, Pydantic · pytest basics | GIL and what it means · threading vs multiprocessing vs asyncio (I/O vs CPU work) · async/await and the event loop · memory: reference counting, garbage collector, leaks · streaming big data with generators · profiling (`cProfile`, `timeit`) · descriptors/metaclasses (light) · packaging and dependencies · free-threaded Python 3.13 (awareness) |

### Operating systems

| Emerging                                                                                                                                                                                                  | Proficient                                                                                                                                                                                                                                                                                      | Advanced                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| What an OS does · program vs process vs thread · process states, PCB · context switch · user vs kernel mode, system calls · scheduling basics (FCFS, SJF, Round Robin) · memory basics (RAM, cache, disk) | Race condition, critical section · mutex vs semaphore, producer–consumer · deadlock: 4 conditions, prevention, avoidance (Banker's idea), detection · paging, page faults, virtual memory, TLB · page replacement (FIFO, LRU, Optimal) · thrashing · IPC (pipes, shared memory, message queues) | Debugging high CPU / high load scenarios · thread pools in servers · starvation and priority inversion · segmentation vs paging trade-offs · file systems and inodes · I/O models (blocking, non-blocking, async, epoll) · containers vs VMs (namespaces, cgroups) |

### OOPs

| Emerging                                                                                                                                                                          | Proficient                                                                                                                                                                                                                                 | Advanced                                                                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Class and object · 4 pillars with real examples · constructors · access modifiers · overloading vs overriding · interface vs abstract class · composition vs inheritance (basics) | Compile-time vs run-time polymorphism · association, aggregation, composition · is-a vs has-a · small class models (UPI payment, parking lot) · patterns: Singleton, Factory, Strategy, Observer · immutability · equals/hashCode contract | LLD scenarios (BookMyShow seat booking, Swiggy order flow, Splitwise) · pattern trade-offs · thread-safe classes · dependency injection and testability |

### SOLID (and clean design)

Part of the "OOPs and SOLID" subject in content: Emerging is the `SOLID basics` topic of OOPs Emerging, Proficient is `SOLID in practice`. A separate SOLID subject (own papers and badge) needs a roadmap change later.

| Emerging                                             | Proficient                                                                                                                                                                                  | Advanced                                                                                                                    |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| What each letter means, with one simple example each | Spot the violation in a code snippet · pick the right refactor · SRP in services · OCP with Strategy · LSP pitfalls (Rectangle/Square) · ISP fat interfaces · DIP with dependency injection | Apply SOLID in an LLD round · when SOLID becomes over-engineering · DRY, KISS, YAGNI · how SOLID helps testing and services |

## 5. Question format (default banks, in git)

Stored by topic, not by paper: `content/question-banks/<subject>/<level>/<topic-id>.yaml`. Papers are assembled from these. Template: `content/question-banks/_TEMPLATE.yaml`.

````yaml
- id: py-em-mutable-default-01 # never reuse or repurpose an id
  topic: functions # must exist in that level's topic list
  kind: code # concept | code | scenario | debug | compare | complexity
  difficulty: 2 # 1 easy · 2 medium · 3 hard (within the level)
  prompt: |
    What does this print?
    ```python
    def add(item, cart=[]):
        cart.append(item)
        return cart

    add("chai")
    print(add("samosa"))
    ```
  options:
    - { id: a, text: "['samosa']" }
    - { id: b, text: "['chai', 'samosa']", correct: true }
    - { id: c, text: "['chai']" }
    - { id: d, text: "TypeError" }
  explanation: >
    The default list is made once, when Python reads the function. Every call without a cart
    shares that same list. Use cart=None and create a new list inside.
  example: >
    Like a canteen that keeps one shared tray for everyone who forgets their own: the second
    customer finds the first customer's chai already on it.
  references:
    - {
        title: "GeeksforGeeks: default arguments in Python",
        url: "https://www.geeksforgeeks.org/default-arguments-in-python/",
      }
  tags: [product, service] # optional: who asks this kind of question
````

Rules: simple English (short sentences, no jargon without a one-line meaning), one correct option, plausible wrong options, no "all of the above", explanation ≤ 3 sentences, an Indian example when it helps understanding, 1–2 trusted links (official docs, GeeksforGeeks, javatpoint, well-known blogs).

## 6. Sample questions (one per module, showing the style)

**OS · Proficient · deadlock (scenario)**

> During Tatkal booking, thread A locks _seat 21_ then waits for _payment_, while thread B locks _payment_ then waits for _seat 21_. Both wait forever. What is the simplest fix?
> a) Give thread A higher priority · **b) Make every thread lock seat first, then payment (fixed order)** · c) Add more CPU cores · d) Increase the timeout
> _Why:_ a fixed lock order breaks "circular wait", one of the four conditions for deadlock.

**OOPs · Emerging · polymorphism (concept)**

> PhonePe, Google Pay and Paytm each have a `pay(amount)` method, and the checkout calls `payment.pay(499)` without knowing which app it is. Which OOP idea is this?
> a) Encapsulation · b) Inheritance only · **c) Polymorphism** · d) Abstraction only
> _Why:_ the same call does different work depending on the object; that is polymorphism.

**SOLID · Proficient · OCP (debug)**

> `calculate_delivery_fee()` has a growing `if city == "Mumbai" … elif city == "Pune" …` chain, and every new city needs an edit and a re-test. Which principle is broken, and what fixes it?
> **a) Open/Closed: one strategy class per city, chosen by a map** · b) Liskov: rename the function · c) Interface Segregation: split the file · d) None, this is fine
> _Why:_ the code should be open to new cities without changing tested code.

**Python · Advanced · GIL (compare)**

> You must resize 50,000 product images for a Flipkart sale on an 8-core machine. Which runs fastest in CPython?
> a) `threading` with 8 threads · **b) `multiprocessing` with 8 processes** · c) `asyncio` · d) one plain loop
> _Why:_ resizing is CPU work. Threads share one GIL, so only processes use all 8 cores.

## 7. Paper generator (rules, unit-tested)

1. Inputs: subject, level, learner history.
2. Pick N questions (by level, §2) so that every topic of the level appears at least once across a learner's first two papers.
3. Match the kind mix of the level (±10%).
4. Exclude questions seen in the learner's last 2 papers of that level, **except wrong answers**: up to 30% of a paper can be questions they got wrong before.
5. **Never in sequence.** Every attempt, for every learner, draws its own random set from the bank, then shuffles the **question order** and each question's **option order** (so "b" is not always the answer). Two friends taking "Python · Emerging" at the same time get different questions in a different order. The random seed and final order are saved with the attempt, so the result screen and later review show exactly what that learner saw.
6. Two papers are "different" if they share ≤ 30% of questions; only different papers count towards clearing.
7. Not enough questions? Use all unseen first, then oldest seen; tell the admin which topic needs more.

## 8. Scoring, weak topics and readiness

- Score = correct ÷ total. Pass mark 80% (admin can change for custom tests).
- **Weak topic** = topic accuracy below 70% in a paper → shown in "Learn these, then go again" with the explanation, example and links; added to the revision queue (day 1, 3, 7).
- **Level cleared** = 80%+ on 2 different papers. Never taken away later.
- **Readiness % per subject** = 30% × Emerging + 40% × Proficient + 30% × Advanced, where each part is the average of the best two paper scores at that level (0 if none).

## 9. Who creates questions (the process)

| Source                                                                  | How                                                                                                       | Where stored                            |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| **Default banks** (Python, OS, OOPs, SOLID, DSA, CN, DBMS, AI subjects) | Claude drafts with the content-authoring rules → founder reviews in a pull request → CI checks the schema | `content/question-banks/` (git)         |
| **Admin, one by one**                                                   | Form on Admin → Questions                                                                                 | Database (`Question`, `source = admin`) |
| **Admin, bulk**                                                         | Excel upload (§10)                                                                                        | Database                                |

The loader merges both. Admin can **hide** a default question or **copy and edit** it; git files stay unchanged. This extends ADR-0006 (content as code) with admin content in the database; it will be recorded as ADR-0016 when built.

## 10. Excel import and export (admin)

**Template columns:** `subject` · `level` (emerging/proficient/advanced) · `topic` · `kind` · `difficulty` (1–3) · `question` · `option_a` · `option_b` · `option_c` · `option_d` · `answer` (A–D) · `explanation` · `example` (optional) · `reference_title` · `reference_url` · `tags` (optional, comma-separated).

**Admin workflow (Admin → Question bank):**

- _Bank view_: subjects → levels → topics with question counts (default + custom), a "needs more questions" warning where a topic has fewer than 3× one paper, search, and filters (source, kind, difficulty, hidden).
- _Add questions_: **Upload Excel** (wizard below) · **Add one** (form with live preview of how the learner sees it) · **Copy a default** to edit.
- _Each question_: preview, edit, hide/unhide, see how often it is answered wrong.
- _Wizard_: ① Download template → ② Upload file → ③ Check (Ready/Problem per row) → ④ Fix or skip problem rows → ⑤ Publish → ⑥ Done (counts, upload log). Nothing is live until step ⑤.

**Upload steps:**

1. Admin downloads the template (with one filled example row and a sheet listing valid subjects and topics).
2. Uploads the filled sheet (.xlsx, up to 500 rows).
3. Every row is checked with the same schema as git questions: missing answer, answer not A–D, duplicate question (same text in that subject), **missing explanation = rejected** ("the explanation is what teaches"), unknown subject/topic, bad URL.
4. Preview table: Ready / Problem with the reason per row (like the founder's design screen 6).
5. Admin fixes problems in the sheet and re-uploads, or publishes only the Ready rows.
6. Published questions appear in papers at once; an upload log keeps who, when, how many.

**Export:** any bank (default + custom) or a learner's results → .xlsx with the same columns, so an exported file can be edited and re-uploaded.
Library: `exceljs` (maintained, MIT): recorded in the ADR when built.

## 11. Custom tests (admin)

Settings, as in design screen 6: name · source (a subject level, or a hand-picked list) · number of questions · minutes · pass mark · order (shuffled/fixed) · assign to (people or everyone) · bring back questions they got wrong. Default level papers always exist; custom tests are extra.

## 12. Build plan

See `docs/plans/004-next-session-tests-admin-badges.md`.
