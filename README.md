# Project Title: CareGuard Portal (Health Insurance Claim Automation & Fraud Identification)


## Submitted To

Miss Umna Iftikhar

## Submitted By

Zeeshan Khan

## Date of Submission

15/6/2026

---

## Abstract

The CareGuard Portal was developed to tackle the mounting challenges of manual health insurance processing, which frequently lead to delayed approvals and high risks of undetected fraud. By simulating Operating System scheduling queues, LFU memory caching, and a Message Queue producer-consumer architecture, this software optimizes the lifecycle of a medical claim. Built-in fraud Artificial Intelligence evaluates payload anomalies while Banker's Algorithm dynamically enforces safety sequences to protect total budgets. The result is a highly efficient, transparent system that provides immediate feedback to Clients and empowers Reviewers to make data-driven decisions securely.

## Letter of Acknowledgment

Dear Miss Umna Iftikhar,
We are deeply thankful for your continuous mentorship during the creation of the CareGuard Portal. The successful mapping of complex OS theories onto this CCP project would not have been possible without your detailed lectures and support. Thank you for pushing us to explore beyond the standard curriculum.

---

## Table of Contents

1. Problem Statement
2. Scope of the System
3. Features of the System
4. Functional and Non-Functional Requirements
5. Meta Data and Use Case Diagram
6. Data Flow Diagrams
7. Suggested Process Model
8. CCP Attributes mapped

---

## Problem Statement

Medical Centers face extreme delays when submitting insurance payloads due to redundant, manual verification procedures. The absence of a unified, intelligent system prevents the immediate detection of expired policies and fraudulent billing, leading to major fiscal leaks. The CareGuard Portal intends to automate these verifications, provide Clients with a tracking interface, and employ computational algorithms to prioritize high-risk reviews immediately.

## Scope of the System

**In-Scope:**

- Message Queue-based payload submission for Medical Centers.
- Client Portal for transparent status tracking.
- Expired Policy validation protocols.
- Banker's Safety Sequence validation against Center Limits.
- Algorithmic Fraud Probability checking (based on payload data).
- LJF and Priority Scheduling for Reviewers.

**Out-of-Scope:**

- Direct bank account linkage.
- Training neural networks for unstructured document OCR.
- Integration with external pharmacy databases.

## Features of the System

1. Client Tracker Dashboard.
2. Mandatory supporting document uploads for verification.
3. Priority-based Fraud AI scoring system.
4. LFU (Least Frequently Used) RAM caching for fast file retrieval.
5. Automated System History generation.

## Functional and Non-Functional Requirements

**Functional Requirements:**

- The portal must allow Medical Centers to upload files and submit claims.
- The portal must deny claims linked to expired policies instantly.
- The portal must generate a Fraud Probability percentage.
- The portal must allow Reviewers to Approve or Deny payloads.
- The portal must allow Clients to search for their payload ID.

**Non-Functional Requirements:**

- High system availability with minimal page faults.
- Secured, isolated role-based views.
- Robust state management to prevent processing deadlocks.

---

## Meta Data and Use Case Diagram

**Meta Data:** Key entities include `Clients`, `Medical Centers`, `Reviewers`, `Payloads` (tracking Priority, Burst, Fraud Prob, Docs), and `TOTAL_BUDGET`.

```mermaid
flowchart LR
  C((Client))
  MC((Center))
  R((Reviewer))
  
  U1([Search Payload ID])
  U2([Enqueue Payload])
  U3([Attach Documents])
  U4([Process Queue])
  U5([Evaluate Fraud Prob])
  U6([Check Policy Expiry])
  U7([Check Safety Sequence])
  
  C --> U1
  MC --> U2
  MC --> U3
  
  R --> U4
  R --> U5
  
  U2 -.->|includes| U6
  U2 -.->|includes| U7
```

---

## Data Flow Diagrams (DFDs)

### Context Diagram (Level 0)

```mermaid
graph LR
  MC[Medical Center] -- Claim Payload --> CG((CareGuard Portal))
  C[Client] -- Search Query --> CG
  CG -- Status Result --> C
  CG -- Sorted Payloads --> R[Reviewer]
  R -- Verdict --> CG
```

### Parent Diagram (Level 1)

```mermaid
graph TD
  MC[Medical Center] --> P1(1.0 Upload & Validate)
  P1 --> P2(2.0 Deadlock Protection)
  P2 --> P3(3.0 Priority / Fraud AI)
  P3 --> DB[(Message Queue)]
  DB --> P4(4.0 LJF/FCFS Scheduler)
  P4 --> R[Reviewer]
  R --> P5(5.0 Record Verdict)
  P5 --> DB
  CL[Client] --> P6(6.0 Track Status)
  DB --> P6
  P6 --> CL
```

---

## Suggested Process Model

**Chosen Model:** Agile Model
**Justification:** Given the dynamic nature of Fraud AI thresholds and the need to frequently tune the Banker's safety sequence matrices, the Agile Model provided the necessary flexibility. It allowed us to deliver the core Message Queue first, then iteratively integrate advanced scheduling and LFU memory caching based on continuous feedback.

```mermaid
graph LR
  1[Sprint 1: Queue Logic] --> 2[Sprint 2: Deadlock Avoidance]
  2 --> 3[Sprint 3: Fraud Validation]
  3 --> 4[Sprint 4: Scheduling & Caching]
  4 --> 5[Final Deployment]
```

---

## CCP Attributes mapped

| Attributes of Complex Problem Solving             | Justification                                                                                                                                                                               |
| :------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **WP1 (Range of Conflicting Requirements)** | Accommodating the Reviewer's need to manually inspect payloads while maintaining an automated, rapid response for Medical Centers required balancing UI and Background OS logic.            |
| **WP2 (Depth of Analysis required)**        | Analyzing the Safety Sequence matrix demanded evaluating every incoming payload against absolute limits without causing starvation in the queue.                                            |
| **WP3 (Depth of Knowledge required)**       | Implementing LFU Page Replacement and specialized LJF (Longest Job First) scheduling algorithms required a profound understanding of OS theory.                                             |
| **WP7 (Consequences)**                      | Allowing an Unsafe State could mathematically bankrupt the system's simulated budget, highlighting the critical importance of exact calculations in the Banker's module.                    |
| **WP8 (Interdependence)**                   | The Priority Scheduling system is entirely interdependent on the Fraud AI module; if the fraud logic fails, the scheduler would prioritize the wrong payloads, destroying system integrity. |
