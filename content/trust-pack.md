# Enterprise Trust Pack

*Appendix to [Seed → Series A](/). Public-source snapshot: 29 December 2026.*

**Not legal or audit advice.** Every statement about Maple below is assembled from Maple's public website, docs, public repositories and cited third-party sources — no internal Maple information was used. Where public evidence conflicts or runs out, the conflict or gap is named and flagged for confirmation.

## How to read

This is a **public-source enterprise trust snapshot of Maple Privacy Labs**, written for a buyer-side security review (CISO, GC, security reviewer) at a prospective design partner. It answers one question: *if we put Maple through an enterprise security review today, what can it prove, what remains open, and what would it take to close?*

**What this is — and is not.** It is what an external reviewer can piece together from public sources, the shape of requirements a CISO or GC at a prospective enterprise design partner will likely test, and the gaps that need remediating. It is **not** an official Maple document, a completed questionnaire response, or legal/audit advice. Where a fix needs a Maple decision — a technical control, a legal position, a product commitment — this pack states the requirement and the acceptance bar; the answer belongs to Maple's CEO, CTO, Legal or engineering owners. The candidate's job would be to absorb legal, vendor, evidence and documentation work, batch engineering validation behind live buyer requirements and keep owners and deadlines clear; it is not to design Maple's architecture or create a standing compliance ticket queue. Answers are drafts from public evidence; anything marked `Needs internal confirmation` or `[validate with Maple]` must be confirmed with Maple before it goes to a buyer.


### Status legend (used throughout)

| Status | Meaning |
|---|---|
| `Available` | Public evidence answers the question today |
| `Partial` | Partly answered, scoped, or evidenced only in part |
| `Gap` (public evidence gap) | Not answered on the public surfaces inspected; internal control status and buyer materiality remain unverified. This is not an audit finding or an automatic purchase blocker. |
| `Needs internal confirmation` | Public evidence is silent; only Maple can answer |

### Evidence labels

`[C]` confirmed from a public source · `[C*]` confirmed with a correction/refinement · `[N]` not verified · `[X]` contradicted · `[inference]` analysis from public facts · `[assumption]` · `[validate with Maple]` needs confirmation with Maple.

Public-source claims carry `[C]` unless otherwise labelled. Nothing labelled `[N]`, `[X]`, `[assumption]` or `[validate with Maple]` is presented as confirmed. Where a claim rests on a search snippet only (the source page blocked automated retrieval), it says so; re-verify before quoting.

### Contents

| § | Section | What it answers |
|---|---|---|
| 1 | [Summary](#summary) | What Maple proves today, top 5 gaps, one-line verdict |
| 2 | [Trust Snapshot](#snapshot) | Capability rows with status, evidence, impact and next step |
| 3 | [Security questionnaire dry run](#questionnaire) | 12 domains, 50 questions with status, evidence and validation flag |
| 4 | [ZDR and data-flow truth table](#zdr) | Eight routes + the ZDR contradiction broken down |
| 5 | [Remediation roadmap — readiness stages](#roadmap) | Sequencing plus effort/cost benchmarks (assumptions) |
| 6 | [Appendix A — Enterprise controls requirements](#appendix-a) | 15 buyer-side controls with acceptance criteria and priority |
| 7 | [Appendix B — Customer-facing Security & Trust Overview](#appendix-b) | Plain-language FAQ, 5-step verification, proposed Design/CX hand-off |
| 8 | [Sources and assumptions](#sources) | Public sources, validation items, method |

---

**Demand gate:** this is a buyer-question inventory, not a control rating or a requirement to complete all 15 controls before any pilot. Public silence can mean non-disclosure rather than absence. Requirements and acceptance criteria become priorities only after Maple confirms the design partner’s data, workflow, policy and procurement needs.

<a id="summary"></a>

## 1. Summary — what Maple can prove today, where the gaps are

Maple's public evidence is strongest exactly where enterprise buyers are most sceptical of AI vendors: **confidential inference and verifiability**. Chats are encrypted on-device and decrypted only inside attested enclaves — Maple's AWS Nitro enclave and the model's own attested enclave, verified by Maple's enclave; no training on chats `[C]`. Builds are reproducible Nix builds with a signed production PCR history, the client verifies nonce, AWS root cert, P-384 signature and PCR0, and the proof page now walks through **five** verification steps including a Sigstore release statement checked in the browser `[C]`. Transport uses a hybrid post-quantum key exchange (X25519MLKEM768) bound to the Nitro attestation with per-request ChaCha20-Poly1305, and Transport V1 is retired `[C]`. Code is public, the status page is public, and users can revoke sessions.

**Why this matters for the raise.** The gaps below are the same items a Series A lead's diligence and IC will probe. Closing Trust foundation and Enterprise controls is financing proof, not only product work. This pack is the evidence instrument for both buyer reviews and the raise.

**Public critique to name (29 December 2026).** A third-party audit note by johnbwick, summarised at `hanshan.io/learn/maple-tee-audit`, argues that Maple can rebuild an account's chat key because every wrapping input is server-stored (KMS master key plus a stored password hash or provider account number); that OAuth accounts add a provider-compelled path; and that the recovery code does not remove the operator path. The critique says it is not a break-in and not a claim that Maple has read anyone's chats. Its existence is public `[C]`; its technical claims are `[N]` pending a Maple response. It belongs in the threat-model/claim-scope conversation `[validate with Maple]`.

**Wedge → control translation.** The proof wedge strengthens enterprise value only when mapped to buyer controls: attestation → logical-access and scope evidence; reproducible builds/Sigstore → change-management/supply-chain evidence; Maple Work → endpoint/agent governance and permission defaults; pooled seats → commercial packaging (annual invoicing/PO/MSA, 100-seat Team cap). Without these controls it remains a technical differentiator rather than an enterprise purchase.

**Top 5 gaps** (each covered in the section noted):

1. **Assurance gaps** — no SOC 2 report, no BAA, no independent penetration test or cryptographic/TEE audit, no trust centre. The proof page still says: *"Not yet. Maple is working toward a SOC 2 audit."* (§3.9, §3.12, §5, Appendix A)
2. **Identity and governance gaps** — no MFA/passkeys, no SAML/OIDC SSO or SCIM, one flat Team Administrator role, no org-level audit log or SIEM export, no org feature controls. (§3.1, §3.3, Appendix A)
3. **ZDR contradiction** — the Teams page says the Proxy API provides zero data retention, System One docs say inputs are "never stored", the Privacy Notice records API metadata logs and describes a memory feature that is not shipped, and TechCrunch places "its own version of zero data retention" in a 2027 enterprise pilot. (§4, §3.6)
4. **Contract and privacy baseline gaps** — no public DPA/SCCs, no subprocessor register, no incident-response plan or breach-notification SLA, no `security.txt`/CVD policy, no availability SLA or DR statement. (§3.4, §3.5, §3.7, §3.8)
5. **Scope-of-promise gaps** — Maple Work stores local history in plain SQLite with plaintext attachments, and web search (Kagi v1, Exa v2), connected apps/MCP, and external agents sit outside the enclave promise; there are no org controls or "HIPAA mode". (§3.2, §3.5, §3.6, §3.12)

**Critical landmark:** paid design partners and actual contracts are the proof, especially if enterprise is a significant part of the path. A no-client-data design-partner review can consume this pack before SOC 2 is complete.

**What a CISO will expect to see first (sequence assumption — how each is met is Maple's decision):** one signed-off per-route retention position across the four public statements → DPA/SCCs, subprocessor list, `security.txt` and breach SLA → an audit path (SOC 2) and penetration test → MFA, admin roles and SSO/SCIM.

**Buyer-side hypothesis from public evidence:** strong confidential-inference primitives and unusually verifiable builds for a company at this stage; the enterprise trust programme is early — no SOC 2, BAA, identity controls or audit logs, an unresolved ZDR contradiction in public wording, and off-enclave routes that must be scoped. A credible design partner; not yet a procurement-ready vendor.

---

<a id="snapshot"></a>

## 2. Trust Snapshot

*Capability / status / public evidence / enterprise impact / next step.*

| Capability or control | Status | Public evidence | Enterprise impact | Next step (gap → move) |
|---|---|---|---|---|
| **A. Provable today** | | | | |
| **Confidential chat and inference path** — chats encrypted on-device; decrypted only inside attested enclaves (Maple's AWS Nitro enclave + the model's own attested enclave, verified by Maple's enclave); no training on chats | `Available` (scope caveat) | `maple.ai/proof`; `maple.ai/privacy`; Maple public repo `[C]` | Core differentiator for the shipped path; operator-trust/key-management scope is a diligence question (see §2 Key management / Q2.3) | Keep claim scoped to the enclave path; name off-enclave routes and operator-trust limits in every conversation |
| **Verifiable builds and attestation** — reproducible Nix builds, signed production PCR history; client verifies nonce, AWS root cert, P-384 signature, PCR0; Sigstore release statement verified in-browser as step 5 of 5 on `proof/verify` (in-toto, AWS KMS P-384 key, Rekor v2 log, PCR0/1/2 match) | `Available` (limits: see Attestation scope limits, block B) | `maple.ai/proof`; `maple.ai/proof/verify`; repo `[C]` | Buyer can verify instead of trusting; rare at this stage | Make SDK Sigstore enforcement the default for enterprise clients (opt-in today) `[validate with Maple]` |
| **Transport encryption** — hybrid post-quantum X25519MLKEM768 bound to Nitro attestation + per-request ChaCha20-Poly1305; Transport V1 retired Nov 2026 | `Available` | `maple.ai/proof`; blog; `maple.ai/changelog` 3.4.10 `[C]` | Clean answer to "encryption in transit" | None |
| **No training on chats; data-minimisation posture** — prompts/responses encrypted on-device; privacy notice bars ad/profiling use of sensitive inputs | `Available` (contract warranty `[validate with Maple]`) | `maple.ai/proof`; `maple.ai/privacy` §1 `[C]` | Core promise buyers test first | Add an explicit no-training warranty to the MSA/DPA `[validate with Maple]` |
| **Open code, public status, session revocation** — public repos (client/Work MIT; backend AGPL-3.0); status page (90 days no downtime, checked 29 Dec 2026); per-user "Sessions & Devices" revocation; changelog 3.4.14 checks releases with Sigstore first | `Available` | `github.com/MaplePrivacyLabs/Maple`; `maple.ai/status`; `maple.ai/changelog` `[C]` | Supports self-service diligence | Keep status scope and claims precise |
| **B. Partial / scoped** | | | | |
| **Attestation scope limits** — users do not directly attest the model enclave (Maple's enclave verifies it); a PCR0 match shows Maple approved the image, not that it was built from the public source (a Nix rebuild ties the two); signed release-statement checks are report-only by default (opt-in fail-closed in SDK); web-check JavaScript is Maple-served; no third-party crypto/TEE audit | `Partial` | `maple.ai/proof`; `maple.ai/proof/verify`; repo report `[C]` | Sophisticated reviewers ask "what does this actually prove?" | Publish threat model + enforcement default; commission independent crypto/TEE audit `[validate with Maple]` |
| **Key management** — cloud history encrypted as per-user blobs with keys inside the Nitro enclave; seed wrapped to password verifier; optional 32-byte recovery code; server-stored wrapping inputs (KMS master key + stored password hash or provider account number); no BYOK/CMK; KMS policy/rotation not provable from code; public critique (johnbwick) argues operator can rebuild account keys and OAuth adds provider-compelled path | `Partial` | `maple.ai/proof`; repo `services/opensecret`; recovery-code settings; hanshan.io/learn/maple-tee-audit `[C]` critique existence; technical claims `[N]` | Key ownership/rotation questions blocked for regulated buyers; public critique must be answered | Publish KMS/key-rotation policy + threat-model response; decide user-held-key/BYOK path `[validate with Maple]` |
| **Maple Work local store & off-enclave routes** — local history in plain SQLite (password mode debug-only), attachments plaintext; web search (Kagi v1, Exa v2), 26–27 MCP apps, external agents outside the enclave promise; T3 Code/ACP tasks run with Full access by default; no org controls | `Partial` | `maple.ai/work`; repo docs `[C]`; `docs/proxy/guides/t3-code` (28 Dec) | Endpoint + scope-of-promise gap for regulated buyers | Ship local-store encryption (SQLCipher/keychain); publish scope-of-promise table; org kill switches |
| **ZDR and retention** — four public statements disagree (Teams FAQ vs System One docs vs Privacy Notice vs TechCrunch 2027 pilot); API metadata logs collected; stale memory text | `Partial` (contradiction) | `maple.ai/teams`; `maple.ai/docs/proxy/system-one`; `maple.ai/privacy`; TechCrunch 24 Nov 2026 `[C*]` | Blocks security/legal review; see §4 | Reconcile wording; publish per-route retention truth table + DPA/ZDR addendum `[validate with Maple]` |
| **Subprocessor and vendor governance** — no public subprocessor register or change-notice subscription; privacy notice says contracts restrict processing; Tinfoil public DPA/SOC 2 II/BAA scope; whether Maple holds a BAA is unknown | `Partial` | `maple.ai/privacy` §3; Tinfoil public docs `[C]` | GDPR Art. 28 / vendor-review gap | Publish `/subprocessors` + notice clause; confirm downstream BAAs `[validate with Maple]` |
| **C. Open gaps** | | | | |
| **Audits and assurance** — no SOC 2 report, no BAA, no independent penetration test, no crypto/TEE audit, no trust centre | `Gap` | `maple.ai/proof` ("Not yet. Maple is working toward a SOC 2 audit."); `maple.ai/terms` `[C]` | Formal enterprise procurement commonly gates here `[inference]`; design partners can start earlier with no client data | Lock auditor + pentest; publish trust centre + redacted pentest summary (§5) |
| **Identity and governance** — no TOTP/WebAuthn/passkeys; no SAML/OIDC SSO or SCIM; single "Team Administrator" role; no org audit log/SIEM export; no org feature toggles; no org model allowlist | `Gap` | `maple.ai/teams`; `maple.ai/terms` §5.5; repo code search `[C]` | CISO sign-off blocker; SSO/SCIM commonly required in >50-seat deals `[inference]` | MFA/passkeys + admin roles + SSO/SCIM + audit log (P0/P1, Appendix A) |
| **Incident response and privacy contracts** — no public IR plan, breach SLA, CVD/`security.txt`; no DPA/SCCs; no DSAR SLA/DPO; no uptime SLA/DR statement; legal-name records still show Mutiny Wallet Inc. in TX/DE mirrors | `Gap` | `maple.ai/terms`; `maple.ai/privacy`; state records `[C*]` | Legal/procurement blocker | IRP + tabletop, 48–72 h breach SLA, `security.txt`; DPA/SCCs; entity filings (§5) |
| **Data location and BAA/HIPAA** — configs target AWS `us-east-2`; EU partner mention; no customer residency pinning; no BAA; no "HIPAA mode"; downstream BAAs unknown | `Gap` | `maple.ai/terms` §5.1; therapy guide; repo configs `[C]` | Excludes US healthcare and EU-residency buyers today | Publish region matrix; BAA programme after SOC 2; exclude US healthcare until then |

---

<a id="questionnaire"></a>

## 3. Security questionnaire dry run — 12 domains, 50 questions

A buyer-style security questionnaire answered from public evidence only. Each question has a draft answer, a status, the public evidence, and what still needs confirming with Maple. **Statuses are not upgraded to make the picture look better** — a `Gap` today is a gap.

### 3.0 Rollup

| # | Domain | Questions | `Available` | `Partial` | `Gap` | `Needs internal confirmation` |
|---|---|---|---|---|---|---|
| 3.1 | Access control | 5 | 0 | 0 | 4 | 1 |
| 3.2 | Encryption / key management | 4 | 1 | 3 | 0 | 0 |
| 3.3 | Logging / agent activity | 5 | 0 | 2 | 3 | 0 |
| 3.4 | Incident response | 4 | 0 | 1 | 2 | 1 |
| 3.5 | Vendor / subprocessor management | 4 | 0 | 3 | 1 | 0 |
| 3.6 | Retention / ZDR | 4 | 1 | 3 | 0 | 0 |
| 3.7 | Privacy | 4 | 0 | 2 | 1 | 1 |
| 3.8 | Availability | 4 | 0 | 1 | 2 | 1 |
| 3.9 | Audits | 4 | 0 | 1 | 3 | 0 |
| 3.10 | Personnel | 4 | 0 | 1 | 1 | 2 |
| 3.11 | Data location | 4 | 0 | 2 | 2 | 0 |
| 3.12 | BAA / HIPAA | 4 | 0 | 0 | 3 | 1 |
| | **Total** | **50** | **2** | **19** | **22** | **7** |

*Note: 3.10 Q10.3 is counted as `Gap` — security training is absent publicly; code review is only partly evidenced.*

### 3.1 Access control

*What buyers test here: can access be tied to an identity provider, enforced with strong authentication, scoped by role, and governed at the org level?*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 1.1 | Do you support MFA/TOTP or phishing-resistant passkeys? | No TOTP, WebAuthn or passkeys found in the UI or code. Login is email/password, Google/Apple/GitHub OAuth, or anonymous ID + password. Recovery codes exist; "Sessions & Devices" revocation shipped in v3.4.12 `[C]`. | `Gap` | `maple.ai/changelog`; repo auth code | MFA/passkey roadmap; internal workforce IdP/MFA `[validate with Maple]` |
| 1.2 | SAML 2.0/OIDC SSO + SCIM provisioning/deprovisioning? | No SSO, no SCIM `[C]`. Teams uses manual email invites (7-day expiry); removing a member revokes seat access but their Maple account stays active as Free. | `Gap` | `maple.ai/teams`; `maple.ai/blog` (team setup); repo | Build-vs-buy; offboarding model `[validate with Maple]` |
| 1.3 | Granular RBAC / org-wide feature controls? | Single "Team Administrator" role (seats 2–100; invites; billing); no Auditor or Security Admin roles; no org toggles to disable web search, MCP apps or external agents `[C]`. | `Gap` | `maple.ai/terms` §5.5; `maple.ai/work` | Planned roles/toggles `[validate with Maple]` |
| 1.4 | How is internal operator access to production AWS/IAM/KMS restricted? | No public proof. Backend README says source cannot prove deployed IAM/KMS policies, SSH/operator access or least privilege; dev sites use Cloudflare Access; CI separates signing secrets `[C]`. | `Needs internal confirmation` | repo `services/opensecret` README; dev docs | Internal IAM/KMS policy summary `[validate with Maple]` |
| 1.5 | Can org admins restrict which models members can use (allowlist), including blocking uncensored/abliterated or PRC-origin models? What is the model licensing/provenance position? | No org model allowlist found publicly; uncensored/abliterated and PRC-origin models are selectable today; GLM-5.4 is recorded in Maple's open-weights policy (MaaS security-review threshold $1B, down from $10B for GLM-5.3) but not served in pricing `[C]`. | `Gap` | `maple.ai/docs/proxy/models`; `maple.ai/open-weights`; repo | Org model allowlist; model-provenance policy; sector answer `[validate with Maple]` |

### 3.2 Encryption / key management

*What buyers test here: is data encrypted in transit and at rest, who holds keys, and what does attestation actually prove?*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 2.1 | Encryption in transit? | Transport V3 hybrid post-quantum `X25519MLKEM768` bound to Nitro attestation, with ChaCha20-Poly1305 per-request AEAD; Cloudflare edge TLS; Transport V1 retired Nov 2026 `[C]`. | `Available` | `maple.ai/proof`; post-quantum blog; `maple.ai/changelog` 3.4.10 | — |
| 2.2 | Encryption at rest (cloud + desktop)? | Cloud chat history encrypted as per-user blobs, keys inside the Nitro enclave `[C]`. Maple Work desktop stores local history in plain SQLite (password mode debug-only); attachments plaintext even in password mode `[C*]`. | `Partial` | `maple.ai/proof`; repo local-store docs | SQLCipher/DB encryption release timing `[validate with Maple]` |
| 2.3 | Who holds decryption keys; rotation/recovery? | Keys are held inside the Nitro enclave; seed wrapped to stored password hash/provider account number; optional 32-byte recovery code; no BYOK/CMK; KMS policy/rotation not provable from code `[C]`. Public critique (johnbwick, 29 Dec) argues wrapping inputs are server-stored so the operator can rebuild account keys, recovery code does not remove operator path, and OAuth adds a provider-compelled path; technical claims `[N]` pending Maple response. | `Partial` | `maple.ai/proof`; repo `services/opensecret`; recovery-code settings; hanshan.io/learn/maple-tee-audit `[C]` critique existence | KMS policy + rotation; threat-model/user-held-key response `[validate with Maple]` |
| 2.4 | What does attestation prove — and not prove? | Client verifies nonce, AWS root cert, P-384 signature and PCR0 against signed `pcrProdHistory.json` (Nix-reproducible); `proof/verify` now has 5 steps, the fifth verifying a Sigstore in-toto release statement (AWS KMS P-384 key, Rekor v2 transparency log, timestamp) against PCR0/1/2 `[C]`. Limits: the client does **not** directly attest the model enclave (Maple's enclave verifies it); signed release-statement checks are report-only by default with opt-in fail-closed enforcement in the SDK; web-check JavaScript is Maple-served; a PCR0 match means Maple approved that software, not that it was built from the public source (the documented Nix rebuild ties them together) `[C]`. | `Partial` | `maple.ai/proof`; `maple.ai/proof/verify`; repo | Enforcement default for enterprise; threat-model doc `[validate with Maple]` |

### 3.3 Logging / agent activity

*What buyers test here: can they see what happened in their tenant, export it, and trust that logs do not leak content?*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 3.1 | Tenant-scoped audit logs / SIEM export? | No org-level audit log UI/API or SIEM streaming (Splunk/Datadog/S3) `[C]`. Only per-user 90-day "Sessions & Devices" history (v3.4.12). Status page monitors health, not security events. Per-API-key spend tracking/limits and spend filters shipped Dec 2026 (not an audit log). API keys now have `public_id`, soft-delete and budget caps `[C]`. | `Gap` | `maple.ai/changelog`; `maple.ai/status`; repo | Audit-event catalog, retention, SIEM plan `[validate with Maple]` |
| 3.2 | How are infrastructure logs protected from leaking prompts/secrets? | Enclave streams operational logs via vsock to CloudWatch (`us-east-2`); Rust AST guard `security_invariants.rs` blocks `trace` macros and sensitive identifiers (`decrypted_data`, `session_key`, `plaintext_seed`) `[C]`. Deployed retention/SIEM alerting is private. | `Partial` | repo `services/opensecret/src/security_invariants.rs`; README | Deployed log retention/alerting `[validate with Maple]` |
| 3.3 | Are Maple Work tool calls/permission prompts centrally logged? | Permission decisions and classifier hazard reasons are saved only in local SQLite task transcripts; `Auto` mode is "judgment, not a sandbox"; no central export `[C]`. T3 Code/ACP docs (28 Dec) say new ACP tasks run with **Full access** (edit files/run commands without per-action approval; user-account access beyond the project folder). | `Gap` | repo permissions doc; `maple.ai/work`; `docs/proxy/guides/t3-code` | Agent-permission log design; org controls `[validate with Maple]` |
| 3.4 | Vulnerability scanning / patch SLAs? | CI runs `cargo-deny`, Nix checks, SQLCipher advisory audits; Dec 2026 commits show kernel/dependency updates and auth-throttling hardening `[C]`. No public cloud/host vulnerability scanning cadence or remediation SLAs. | `Partial` | repo workflows; `maple.ai/changelog` | Scanning cadence + patch SLA `[validate with Maple]` |
| 3.5 | What permission modes/defaults exist for Maple Work and ACP hand-offs? | Work exposes Auto/Full modes; T3 Code/ACP tasks default to Full access; no org-level default or restriction found `[C]`. | `Gap` | `maple.ai/work`; `docs/proxy/guides/t3-code`; repo | Org policy controls and safer defaults `[validate with Maple]` |

### 3.4 Incident response

*What buyers test here: is there a tested plan, a contractual notification clock, a way to report vulnerabilities, and a containment path?*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 4.1 | Formal, tested IR plan? | No public IR plan, severity tiers, on-call rotation or tabletop history `[C]`. Only an operational SQL runbook for bounded multi-account deletion is public. | `Gap` | repo account-deletion doc; `maple.ai/terms` | IR plan + tabletop status `[validate with Maple]` |
| 4.2 | Contractual breach-notification SLA? | None published (24 h / 48 h / 72 h) `[C]`. Terms §1.2 requires *users* to notify Maple of suspected breaches; the privacy notice has no breach timeline. | `Gap` | `maple.ai/terms` §1.2; `maple.ai/privacy` | Breach SLA target `[validate with Maple]` |
| 4.3 | Vulnerability reporting / CVD? | The proof page lists an email contact; GitHub is public; no `security.txt`, CVD policy, triage SLA or bug bounty found `[C]`. | `Partial` | `maple.ai/proof`; repo | `security@` monitoring, safe harbour, ack SLA `[validate with Maple]` |
| 4.4 | Containment / key revocation / forensics? | Server-side session revocation and a bounded cascade-deletion runbook exist `[C]`. Enclave PCR emergency rotation, forensic retainer and cyber insurance are not disclosed. | `Needs internal confirmation` | repo remote-security/account-deletion docs | Rotation/forensics/insurance status `[validate with Maple]` |

### 3.5 Vendor / subprocessor management

*What buyers test here: can they see who touches their data, on what terms, and what happens if a supplier fails?*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 5.1 | Public subprocessor register + advance change notice? | No public list or notice subscription `[C]`. Scattered public/code mentions: AWS, Tinfoil, Kagi (web search), Stripe (billing), Cloudflare (edge/Access), OAuth providers; code also references Continuum/Edgeless and — added Dec 2026 — Exa for Web Search V2. | `Gap` | `maple.ai/privacy` §3; repo configs | Complete production subprocessor list `[validate with Maple]` |
| 5.2 | How are subprocessors assessed and contractually bound? | Privacy Notice §3 says third-party contracts restrict processing to Maple's instructions `[C]`. Tinfoil holds SOC 2 Type II + DPA (15 Dec 2026) + Enterprise BAA scope; Maple's vendor-review cadence and executed contracts are undisclosed. | `Partial` | `maple.ai/privacy` §3; Tinfoil public docs | Vendor-review cadence; executed contracts `[validate with Maple]` |
| 5.3 | Inference-supplier concentration / failover? | Dedicated uncensored models run as a **separate attested release with no quiet fallback** (16 Dec blog) `[C]`; the host appears only in code/configs `[inference]`, not in the dedicated-inference posts. Other models are routed via Tinfoil + Continuum/Edgeless (code) `[inference]`; Tinfoil is both supplier and competitor. Dec 2026 repo adds Tinfoil sandbox/CUA wiring and Tinfoil OAuth apps `[C]`. | `Partial` | `maple.ai/blog`; repo `proxy_config.rs`; Tinfoil public pages | Contract terms, SLA, continuity plan `[validate with Maple]` |
| 5.4 | Third-party MCP connectors & external agents governance? | Maple Work integrates 26–27 catalog apps, custom MCP servers and external agent hand-offs (Claude Code / Codex / ACP; new T3 Code/ACP tasks run with Full access by default per 28 Dec docs); explicitly **outside** the enclave promise; no org allow/blocklist `[C]`. | `Partial` | `maple.ai/work`; `maple.ai/terms` §5.3; `maple.ai/privacy` §4; `docs/proxy/guides/t3-code` | Org-level allow/blocklist; per-connector data map `[validate with Maple]` |

### 3.6 Retention / ZDR

*What buyers test here: exactly what is retained, for how long, who can read it, and how deletion propagates.*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 6.1 | Contractual and technical ZDR? | **Contradictory public wording:** Teams page says the Proxy API provides ZDR (no retained prompts/responses); System One docs say state, images and answers "are never stored"; TechCrunch (24 Nov) describes "its own version of zero data retention" as a 2027 enterprise pilot; Privacy Notice §1 records API volume/timestamps/error logs `[C*]`. | `Partial` | `maple.ai/teams`; `maple.ai/docs/proxy/system-one`; `maple.ai/privacy` §1; TechCrunch | Reconcile; per-route retention truth `[validate with Maple]` |
| 6.2 | Retention durations & org-configurable TTLs? | Privacy Notice §7 claims non-memory chats are not retained after the session, while legal docs describe persistent memory; chat history persists encrypted in Postgres until deleted; memory table dormant (no UI toggle); Work history local SQLite; no org TTL `[C*]`. | `Partial` | `maple.ai/privacy` §7; `maple.ai/terms` §5.2; repo | Memory roadmap + stale legal text `[validate with Maple]` |
| 6.3 | Deletion propagation across DB/backups? | Synchronous billing cleanup + Postgres `ON DELETE CASCADE` (keeps `account_deletion_requests` audit record + legal/billing metadata); backup purge window unpublished; Work drafts swept after 7 days excluding OS backups `[C]`. | `Partial` | repo account-deletion doc; `maple.ai/privacy` §7; repo local-store doc | Backup purge window `[validate with Maple]` |
| 6.4 | Do you or inference partners train on customer data? | No: prompts/responses encrypted on device, decrypted only inside attested enclaves; Privacy Notice §1 bars ad/profiling use of sensitive inputs `[C]`. | `Available` | `maple.ai/proof`; `maple.ai/about`; `maple.ai/privacy` §1 | Contractual no-training warranty in MSA/DPA `[validate with Maple]` |

### 3.7 Privacy

*What buyers test here: is there a data-processing agreement, can data subjects exercise rights, what metadata is collected, and is the contracting entity clean?*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 7.1 | GDPR Art. 28 DPA with SCCs? | No published DPA/SCCs `[C]`. Privacy Notice §3 says Maple is a processor for API developers and places GDPR/CCPA compliance on the developer. | `Gap` | `maple.ai/privacy` §3; sitemap | DPA/SCCs target `[validate with Maple]` |
| 7.2 | DSARs (access/export/erasure) and privacy governance? | Self-serve chat/account deletion + email requests for access/deletion/portability; no response SLA, no DPO/EU-UK representative, no admin-driven team export `[C]`. | `Partial` | `maple.ai/privacy` §7, §11 | DSAR SLA, DPO/representative `[validate with Maple]` |
| 7.3 | Personal/usage metadata and trackers? | Collects name, email, phone, social login data, billing, IP, OS/device, usage/API logs, cookies/web beacons/pixels (§1, §5); ignores DNT (§9); anonymous accounts (ID+BTC) exist for individuals, not Teams `[C]`. | `Partial` | `maple.ai/privacy` §1, §5, §9; `maple.ai/pricing` | Exact analytics/cookie tools; Teams disable option `[validate with Maple]` |
| 7.4 | Is the contracting legal entity unambiguous across registries? | Site/Terms/EDGAR/App Store name **Maple Privacy Labs, Inc.**; some public state registry mirrors still reflect the prior corporate name. Confirm current Delaware/Texas entity filings before enterprise contracting. | `Needs internal confirmation` | `maple.ai/terms`; `maple.ai/privacy`; public registry records | Current legal entity and filings `[validate with Maple]` |

### 3.8 Availability

*What buyers test here: uptime commitments, redundancy, disaster recovery and support.*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 8.1 | Contractual uptime SLA and support tiers? | None published `[C]`. Terms §2.2–2.3 allow modification/discontinuation without notice and disclaim support/maintenance obligations. | `Gap` | `maple.ai/terms` §2.2–2.3; `maple.ai/teams` | SLA/support target `[validate with Maple]` |
| 8.2 | Independent live status monitoring/incident history? | Public status page (mirrored at `/status`) shows 90 days no downtime (checked 29 Dec 2026); `/health-check` excludes DB and upstream inference providers `[C]`. | `Partial` | `maple.ai/status`; repo README | Health-check scope `[validate with Maple]` |
| 8.3 | Multi-AZ / multi-region redundancy? | Deploy configs reference AWS `us-east-2` and multi-provider routing; uncensored models fail closed without fallback. Multi-AZ enclave/DB failover topology and live dedicated-host redundancy are not published externally `[C]`. | `Needs internal confirmation` | repo `provider_registry.rs`; nitro-deploy doc; `maple.ai/changelog` | Topology / failover / region `[validate with Maple]` |
| 8.4 | BCP/DR plans with RPO/RTO and restore tests? | None public `[C]`. Work local stores are user-managed, with no Maple backup. | `Gap` | repo local-store doc | DR plan / RPO-RTO / test cadence `[validate with Maple]` |

### 3.9 Audits

*What buyers test here: has an independent party checked the controls, the code and the enclave?*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 9.1 | Current SOC 2 Type II report (and any interim Type I), its scope (system boundary, trust-services criteria, subservice organizations) and observation-window timing? | No: proof page (29 Dec 2026) still says "Not yet. Maple is working toward a SOC 2 audit."; TechCrunch/TFTC note SOC 2 starting/in progress; no auditor, scope, criteria or date is public `[C]`. | `Gap` | `maple.ai/proof`; TechCrunch | Auditor, scope/criteria, timetable `[validate with Maple]` |
| 9.2 | Independent annual penetration test summary? | None public `[C]`. Repo cites Cure53's 2022 review of upstream 1Password `cpace`, not a Maple audit. | `Gap` | `maple.ai/proof`; repo docs | Pentest plan/date `[validate with Maple]` |
| 9.3 | Independent audit of enclave/cryptographic implementation? | Code public (client/Work MIT; backend AGPL-3.0) with reproducible Nix builds + signed production PCR history; Sigstore release statements now verifiable in browser; no independent third-party crypto/TEE audit `[C]`. | `Partial` | `maple.ai/proof`; `maple.ai/proof/verify`; repo | Third-party audit plan `[validate with Maple]` |
| 9.4 | Trust Center and contractual customer audit rights? | No Trust Center; no audit-rights clause in public Terms `[C]`. | `Gap` | `maple.ai/terms` | Trust centre / audit-rights plan `[validate with Maple]` |

### 3.10 Personnel

*What buyers test here: who is behind the controls, key-person risk, and people-process hygiene.*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 10.1 | Security/engineering team structure and key-person risk? | Small seed-stage team (four profiles on maple.ai/about plus announced Head of Design and Head of Customer Experience). Engineering is founder-led and highly concentrated, which is normal at seed but a standard key-person / bus-factor diligence item for enterprise buyers `[C]`. | `Partial` | `maple.ai/about`; public profiles; git | Full team/contractor map `[validate with Maple]` |
| 10.2 | Background checks, NDAs, offboarding procedures? | No public disclosure of background checks, signed confidentiality/IP agreements, or revocation SLAs `[C]`. | `Needs internal confirmation` | `maple.ai/about` | HR/people-process summary `[validate with Maple]` |
| 10.3 | Security training and mandatory human code review? | No public record of annual training; heavy AI-agent commit volume backed by CI gates; branch protection/2-person review not provable from source `[C]`. Counted as `Gap`: training absent; code review only partly evidenced. | `Gap` | repo workflows; git history | Training cadence; branch-protection settings `[validate with Maple]` |
| 10.4 | Corporate laptops managed via MDM with disk encryption/EDR? | No public disclosure `[C]`. | `Needs internal confirmation` | repo docs | MDM/EDR confirmation `[validate with Maple]` |

### 3.11 Data location

*What buyers test here: where data lives, where it flows, and whether residency can be pinned or transferred lawfully.*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 11.1 | Where are enclaves, DB, logs hosted? | Repo configs target AWS `us-east-2` (Nitro enclaves, CloudWatch, SQS, Secrets Manager, sample Postgres); TechCrunch confirms "U.S.-based data center"; exact prod DB host/region not on maple.ai `[C]`. | `Partial` | repo nitro-deploy doc; TechCrunch | Production region map `[validate with Maple]` |
| 11.2 | Where do downstream confidential-GPU inference enclaves run? | Not published; TechCrunch mentions a European partner server for EU support; code mentions Continuum/Edgeless + Tinfoil; model-level GPU regions unknown `[C]`. | `Partial` | TechCrunch; repo `proxy_config.rs`; docs | Downstream GPU regions `[validate with Maple]` |
| 11.3 | Can customers pin data residency (US-only/EU-only)? | No customer-selectable pinning or contractual residency commitment `[C]`. | `Gap` | `maple.ai/teams`; `maple.ai/privacy` | Residency roadmap `[validate with Maple]` |
| 11.4 | Cross-border transfer mechanisms for EEA/UK data? | None specified (no EU SCCs, UK IDTA, DPF or TIA) `[C]`. | `Gap` | `maple.ai/privacy` | Transfer mechanism plan `[validate with Maple]` |

### 3.12 BAA / HIPAA

*What buyers test here: can Maple take protected health information under a signed BAA, and is the surrounding programme real?*

| # | Question | Draft answer (public evidence) | Status | Evidence | `[validate with Maple]` |
|---|---|---|---|---|---|
| 12.1 | Will Maple execute a HIPAA BAA? | No: Terms §5.1 (not a HIPAA covered entity); therapy guide (19 Nov 2026) says "we don't offer a BAA today. It's a work in progress" `[C]`. | `Gap` | `maple.ai/terms` §5.1; `maple.ai/blog` | BAA target quarter `[validate with Maple]` |
| 12.2 | HIPAA Security Rule safeguards and annual Risk Analysis? | Guidance cites HHS accurately (an encrypted no-view CSP still needs a BAA), but there is no public SRA, HIPAA officer, MFA, BA audit logs or training `[C]`. | `Gap` | therapy guide; HHS cloud guidance search snippet only | SRA/security officer status `[validate with Maple]` |
| 12.3 | Downstream BAAs with every subcontractor handling ePHI? | Unknown: AWS offers BAAs; Tinfoil says Enterprise BAAs can cover Inference API, Containers and Bunkers, per agreement (not Chat or web search); whether Maple holds signed BAAs is unknown `[N]`. | `Needs internal confirmation` | Tinfoil public docs; `maple.ai/privacy` | Executed downstream BAAs `[validate with Maple]` |
| 12.4 | Can org admins enforce a "HIPAA mode"? | No org-level kill switch; web search (Kagi v1 / Exa v2), 26–27 MCP connectors, external agent hand-offs and plaintext local Work SQLite/attachments sit outside the enclave/BAA boundary `[C]`. | `Gap` | `maple.ai/work`; repo local-store docs | HIPAA-mode design `[validate with Maple]` |

---

<a id="zdr"></a>

## 4. ZDR and data-flow truth table

One table a GC or CISO can use to ask precise, answerable questions. It is a **public-source reconstruction**: what public sources say per route, who can read the data, and what Maple has to confirm.

| Route | What happens / retention (public evidence) | Who can read | Evidence | Open question `[validate with Maple]` |
|---|---|---|---|---|
| **Chat** | Prompts/responses encrypted on-device, decrypted only inside the attested enclave; chat history stored encrypted in the cloud (Postgres) until deleted; Privacy Notice §7 says non-memory chats are not retained after the session, while persistent history exists; Terms/Privacy still describe "memory" although the memory feature is dormant `[C*]` | User and attested enclave on shipped path (key-management scope in §2 Key management / Q2.3) | `maple.ai/proof`; `maple.ai/privacy` §7; `maple.ai/terms` | Reconcile privacy notice vs actual retention; backup purge window; stale memory text `[validate with Maple]` |
| **Maple Work** | Local history in plain SQLite in release builds (password mode debug-only); attachments plaintext; drafts swept after 7 days (excludes OS backups); model calls use the same enclaves; hand-offs, web search and connected apps sit outside the enclave promise `[C]` | Local device user; enclave for model calls; third parties for hand-offs | `maple.ai/work`; repo local-store docs | SQLCipher/local-store encryption date; org agent-permission logs `[validate with Maple]` |
| **Proxy API** | Teams page: "provides zero data retention (ZDR), so API prompts and responses are not retained"; Privacy Notice §1 logs API volume, timestamps and error logs; TechCrunch (24 Nov 2026) places "its own version of zero data retention" in a 2027 enterprise pilot; upstream Tinfoil API says prompt/response content is not retained apart from temporary encrypted prompt caching `[C*]` | User and attested enclave on shipped path; metadata retained; upstream enclave for inference (key-management scope in §2 Key management / Q2.3) | `maple.ai/teams`; `maple.ai/privacy` §1; TechCrunch; Tinfoil public FAQ | Reconcile ZDR claim vs 2027 pilot; exact log fields and retention `[validate with Maple]` |
| **Web search** | Kagi is the search provider in public mentions (v1 endpoints); **Exa** was added in Dec 2026 for Web Search V2 endpoints `/v2/web/search` and `/v2/web/contents` (code only — not named on the public privacy page); web search is outside the enclave promise `[C*]` | Search provider sees queries; whether/what Maple sees is not public | `maple.ai/work` blog; `maple.ai/privacy` §3; repo | What leaves to Kagi/Exa; their retention; per-route retention `[validate with Maple]` |
| **Connected apps / MCP** | Maple Work integrates 26–27 catalog apps and custom MCP servers; third-party practices are governed by their own terms; explicitly outside the enclave promise; no org allowlist `[C]` | Third-party app; user; Maple metadata | `maple.ai/work`; `maple.ai/terms` §5.3; `maple.ai/privacy` §4 | Org-level MCP allow/blocklist; per-connector data map `[validate with Maple]` |
| **External agents (Claude Code / Codex / ACP)** | Hand-off to an external agent is explicitly outside the enclave promise `[C]` | External vendor (Anthropic/OpenAI), per their terms | `maple.ai/work`; `maple.ai/privacy` §4 | Org controls; what context is sent by default `[validate with Maple]` |
| **Account / billing metadata** | Name, email, phone, social login data, billing (Stripe), IP, OS/device, usage/API logs, cookies/beacons/pixels; anonymous accounts (ID+BTC) exist for individuals, not Teams; DNT is ignored `[C]` | Maple (account/billing staff) | `maple.ai/privacy` §1, §5, §9; `maple.ai/pricing` | Exact analytics/cookie tools; retention schedule; Teams opt-out `[validate with Maple]` |
| **Tinfoil (inference supplier)** | Tinfoil's public docs say it does not see prompts or completions; it sees per-request billing metadata (input/output token counts, model name, timestamp) and network metadata, and — in Tinfoil Chat only — safeguard violation flags plus a conversation ID. Its API retains no prompt/response content after the response apart from temporary prompt caching in encrypted enclave memory `[C]` | Tinfoil's enclave only; Tinfoil sees billing and network metadata | Tinfoil public security FAQ / llms docs | Whether Maple holds a Tinfoil BAA; flow-down terms `[validate with Maple]` |

> ### The ZDR contradiction — what public sources say
>
> Four public statements describe **three different retention regimes**. All four were unchanged as of 29 Dec 2026.
>
> 1. **Teams FAQ (`maple.ai/teams`):** "Maple Proxy API … provides zero data retention (ZDR), so API prompts and responses are not retained." — present tense, scoped to the Proxy API in that sentence, no plan/date caveat.
> 2. **System One docs (`maple.ai/docs/proxy/system-one`, updated 12 Dec 2026):** "The state, the images and the answers are decrypted only inside Maple's attested enclave and the model provider's attested confidential-computing enclave, and are **never stored**."
> 3. **Privacy Notice (revised 20 Oct 2026, §1 and §7):** API: "we collect information about your API usage, including **request volume, timestamps, and error logs**"; §7: "**minimal** data retention"; conversational data without memory enabled "is not retained after your session ends"; memory-vault retention if memory is enabled; account metadata retained. (The memory feature is not shipped; the text is stale.)
> 4. **TechCrunch (24 Nov 2026):** "**Next year**, Maple plans to enter the enterprise market with pilot work, where it will offer **its own version of** zero data retention. (Maple **doesn't retain most** of the customers' data, but when it has to, that data is encrypted.)"
>
> **Three distinct conflicts:**
> - **Time/scope** — is ZDR live today (Teams page) or a 2027 enterprise "own version" (TechCrunch)? Is the Teams sentence describing the same capability as the pilot?
> - **Content vs metadata** — "prompts and responses are not retained" and "never stored" vs "we collect API usage: volume, timestamps, error logs" and "minimal retention". ZDR can coexist with metadata logging, but the public text never says so, and error-log contents and retention periods are undefined.
> - **Chat/route family** — "not retained after your session ends" vs encrypted history persisted until deletion, plus a memory paragraph for a feature that does not exist in the product.
>
> **Why it matters:** it is the single place a CISO or GC is most likely to stop. The answer to "do you have ZDR?" depends on which page the buyer read; procurement will ask for a DPA/ZDR addendum with data categories, retention periods, deletion, logs and subprocessors — and no DPA/SCCs is published. For a company whose brand is "don't trust, verify", aligning these four surfaces is primarily coordination/documentation work after batched engineering/security validation of actual route behavior; it is a fast trust win before enterprise legal reviews start.
>
> **What a satisfactory resolution looks like — decision and wording owned by Maple's CEO/CTO/Legal; the enterprise/trust owner surfaces it and tracks it to closure:** (1) one per-route position agreed — content vs metadata, at rest, logs, retention duration, backups, who can read; (2) one consistent public statement across the four surfaces, including what the 2027 pilot changes; (3) a route-by-route retention table plus a DPA/ZDR addendum covering definitions, exclusions, deletion, subprocessors and Tinfoil flow-down.
>
> **Approach:** this is what a buyer can piece together publicly plus the conflict. The internal truth is not guessed here — it needs confirmation from Maple (see the `[validate with Maple]` column).

---

<a id="roadmap"></a>

## 5. Remediation roadmap — readiness stages

**Sequencing hypothetical, not a 90-day product plan.** The non-feature coordination lane can begin immediately if Maple wants it. Engineering controls are undated until the CTO scopes them against validated buyer needs and current product priorities. No Type I/II, BAA, IAM or pentest date is implied for Maple.

**Assumptions, not commitments.** The main page's H1 2027 / H2 2027 / H1 2028 / H2 2028 windows are alternative scenario targets; these are sequential readiness stages, not calendar commitments. Relative phases; modelled on a team of 6 public roles plus a fractional vCISO/counsel; excludes US healthcare until a BAA exists. Benchmarks are public industry ranges or labelled estimates — not Maple dates, costs or promises. Not legal or audit advice; counsel and the auditor confirm.

**Shape of expectations, not technical answers.** This is the order in which a CISO or design partner will expect to see evidence. How each item is met — architecture, build-vs-buy, legal position — is Maple's decision (CEO/CTO/Legal/engineering). The enterprise/trust owner surfaces gaps, owns the buyer-facing work (questionnaire answers, DPA/subprocessor/trust-centre coordination, evidence and status), secures the answer from the owner, and keeps the process moving.

### Table A — sequencing (Today → Trust foundation → Enterprise controls → Audited — SOC 2 Type II; Type I optional interim)

| Phase | Workstreams | Outcome / done-when | Owner model | Dependency |
|---|---|---|---|---|
| **Trust foundation** — coordination/documentation blockers after batched engineering/security validation (roughly first 30 days `[assumption]`) | Secure a signed-off per-route retention position and remove stale memory text (CEO/CTO/Legal); confirm the current legal name and registry filings (CEO/Legal); draft DPA + EU SCCs + 48–72 h breach SLA; publish `/subprocessors` (with 14–30-day notice), `security.txt`, region disclosure, v1 trust centre; stand up GRC platform, MDM/EDR, background checks, security training, IR plan + tabletop; lock SOC 2 audit firm and pentest vendor | ZDR conflict surfaced and position signed off; baseline legal/IR artefacts live; auditor and pentest booked | CEO + Legal + CTO; fractional vCISO; Enterprise/trust owner | Counsel, vCISO, external auditor/vendors |
| **Enterprise controls — part 1**: P0 product controls and third-party proof (roughly days 31–60 `[assumption]`) | MFA/passkeys available and org-enforceable; admin roles + org feature controls; external pentest + remediation + redacted attestation letter; SOC 2 Type I readiness + fieldwork; Sigstore release-verification enforcement decided/set; Work local-store encryption decided with engineering | MFA and RBAC shipped or scheduled with engineering; shareable pentest letter; Type I fieldwork under way | Product/Engineering + auditor + pentest firm (decisions: CTO) | Engineering capacity; auditor schedule |
| **Enterprise controls — part 2**: scale and the SOC 2 bridge (roughly days 61–90 `[assumption]`) | SOC 2 Type I report (or readiness letter) + open a 3–6 month Type II observation window; SAML/OIDC SSO + SCIM; tenant metadata-only audit logs + SIEM drain + Work agent-permission export; publish enterprise uptime SLA and a tested DR restore | Type I report/readiness; SSO/SCIM and audit log live; SLA and DR documented | Engineering + GRC + IdP broker | Type I findings; IdP vendor |
| **Audited — SOC 2 Type II / post-SOC 2** (after 90 days; observation 3–12 months `[assumption]`) | SOC 2 Type II report; downstream AWS/Tinfoil/DB BAAs + HIPAA security risk analysis + "HIPAA mode" before US healthcare; EU residency pinning for EU expansion | Type II report; BAA programme; residency option | CEO/Legal + CTO + Enterprise/trust owner | Type II observation period; supplier BAAs |

**SOC 2 timing assumption:** SOC 2 readiness is a process and evidence lift, not a multi-quarter product build; the final target is a Type II report, which adds a 3–12 month observation window (roughly 3–6+ months here). Type I is optional as an interim milestone. `[assumption]` `[validate with Maple]` The longer constraints are buyer-required controls, procurement and referenceable contracts.

**Target-window cross-link (only if enterprise is in the mix).** These are scenario dependencies, not Maple commitments:

| Series A target window | Readiness minimum ahead of enterprise revenue `[inference]` |
|---|---|
| H1 2027 | Trust foundation + Enterprise controls substantially complete; SOC 2 readiness/audit in progress (Type II target; Type I optional interim) |
| H2 2027 | Trust foundation + Enterprise controls substantially complete; SOC 2 Type I complete (optional interim) and Type II observation underway |
| H1 2028 | Trust foundation + Enterprise controls complete; SOC 2 Type II complete; BAA/residency only if sector requires |
| H2 2028 | All prior stages complete; repeatable controls evidence; BAA/residency only if sector requires |

### Table B — public benchmarks (labelled assumptions, not Maple commitments)

*Public market references, including vendor names and prices, are for scoping only — not vendor recommendations.*

| Workstream | Benchmark effort / timeline | Benchmark external cost | Source / label |
|---|---|---|---|
| SOC 2 Type I → II | Pre-audit prep 1–3 months; observation period 3–12 months; report turnaround 2–6 weeks; ~300–700 internal hours in year 1 `[assumption]` | Audit fee $10k–$50k (Vanta) / $5k–$60k (Secureframe); all-in first year $10k–$80k+ (Vanta) vs $80k–$350k (Secureframe); GRC platform ~$7.5k–$25k/yr `[assumption]` | Vanta and Secureframe published benchmarks (Dec 2026) `[assumption]` |
| HIPAA BAA programme | 3–6 months layered onto SOC 2 (risk analysis, policies, training, downstream BAAs, HIPAA mode); BAA legal review 1–4 weeks `[assumption]` | ~$22k–$110k+ all-in is a derived estimate (sum of Vanta line items) `[assumption]` | Vanta line items (derived); HHS sample BAA provisions search snippet only |
| 2FA / passkeys | TOTP MVP 1–2 engineering weeks; WebAuthn/passkeys with recovery + cross-device 4–12 engineering weeks `[assumption]` | $0 open-source libraries + internal engineering | NIST SP 800-63B-4; W3C WebAuthn |
| SSO / SCIM | Standard SaaS IdP overlay: 1–3 engineering weeks; likely longer on Maple given enclave key-wrapping and encrypted org offboarding semantics `[assumption]` | WorkOS published pricing: $125/mo per SSO connection + $125/mo per Directory Sync connection (volume tiers down to $65) | WorkOS pricing page (captured Dec 2026) |
| Audit logs & SIEM | Overlay 1–2 engineering weeks; custom immutable store + drains 1–3 engineering months `[assumption]` | WorkOS: capture/export $0/mo; SIEM streaming $125/mo per connection; retention $99/mo per 1M events (confirm tiers) | WorkOS pricing page (captured Dec 2026) |
| Trust centre | 1–2 weeks once policies and subprocessors exist `[assumption]` | Bundled in GRC platform, or $0 static page + manual NDA `[assumption]` | Vanta/Secureframe trust-centre pages |
| Penetration test | 3–5 weeks end-to-end `[assumption]` | $5k–$20k typical SaaS web/API `[assumption]`; higher with enclave, crypto and desktop scope | General market range `[assumption]` |
| IR plan / SLA | 2–4 weeks for IR plan, severity matrix, SLA, `security.txt` and first tabletop `[assumption]` | $2k–$10k fractional vCISO/counsel review `[assumption]`; $0 with NIST 800-61r3 templates | NIST SP 800-61r3; GDPR Art. 33 |
| Subprocessor list & DPA | 1–2 weeks inventory + publish `/subprocessors` + notice clause `[assumption]` | ~$1.5k–$5k privacy counsel for DPA/SCCs/UK IDTA `[assumption]` | GDPR Art. 28; Tinfoil DPA benchmark |

---

<a id="appendix-a"></a>

## 6. Appendix A — Enterprise controls requirements

Written from the **buyer procurement side**: the requirements a CISO or GC would expect in an MSA or security addendum. This is a requirements list, not a Maple roadmap. The enterprise/trust owner surfaces these requirements and their acceptance criteria; how Maple meets them (design, build-vs-buy, sequencing) is for engineering and the CTO to decide.

**Enterprise pricing & controls reality (2025–2026 public contracts):** observed annual AI contracts populate all four bands: <$25k (SMB/pilots), $25k–$50k (departmental/initial land, often capped packs), $100k–$250k (core agency/mid-market production, often with much larger multi-year ceilings), and $250k+ (enterprise-wide/FedRAMP/platform rollouts) `[C]`. Baseline controls (SSO/SCIM, RBAC, audit logs, DPA, SOC 2) are now expected even at $25k–$50k in horizontal enterprise products, while $100k+ deals add spend caps and residency. Data residency is the clearest empirically priced privacy lever: Azure PTUs carry +10%–20% data-zone and +100%–172% single-region premiums, while Confidential H100 GPU list prices match standard H100 (0% premium) `[C]`. Full list-versus-negotiated evidence is in [Competitor Battlecards](/battlecards/).

**How to use:** **P0** = a potential deal blocker only when a specific buyer policy or chosen deployment makes it one, not a universal Maple priority; **P1** = blocks scale deals when buyer policy requires it; **P2** = sector/region expansion.

| # | Control | Buyer requirement | Current state (public) | Acceptance criteria | Dependency | Priority |
|---|---|---|---|---|---|---|
| 1 | **MFA / passkeys** | Mandatory 2FA (TOTP + phishing-resistant WebAuthn) for users and admins (NIST SP 800-63B-4; SOC 2 CC6.1) | Absent; password/OAuth + recovery code + Sessions & Devices; signup/login throttling hardened Dec 2026 | TOTP + FIDO2 passkeys; org "require MFA"; tested recovery | Product/Engineering (auth) | **P0** |
| 2 | **SSO / SCIM** | SAML 2.0/OIDC + SCIM JIT provisioning and instant offboarding (CC6.2; RFC 7644) | Manual invites; removed member reverts to Free | Okta/Entra/Google SAML+OIDC self-serve; SCIM revokes tokens and locks org data | IdP broker (e.g. WorkOS) + Engineering | **P1** |
| 3 | **Audit log / export** | Tamper-evident org security/admin/usage log + CSV/JSON + SIEM streaming (CC7.2; ISO 27001 A.8.15) | Personal 90-day Sessions & Devices only; per-API-key spend tracking is not an audit log | Metadata-only event stream (auth, admin, seat, API key, policy), ≥1 year retention, webhook/S3/SIEM | Engineering (+ audit store) | **P1** |
| 4 | **Admin roles** | Least-privilege RBAC (Owner / Security Admin / Billing / Auditor) + org feature locks (CC6.3; ISO 27001 A.5.15) | Single flat Team Administrator; no toggles | ≥3 roles; toggles for models, web search (Kagi/Exa), MCP apps, external agents, local plain store | Product/Engineering | **P0** |
| 5 | **Retention / ZDR controls** | Unambiguous ZDR + org-configurable retention/auto-purge across Chat/Work/API (C1.1–1.2; GDPR Art. 5) | Contradictory statements (Teams ZDR vs 2027 pilot vs System One "never stored"); stale memory text; no TTL | Reconciled ZDR truth table; enforced zero-persistence mode; org TTL 0–365 days; verified cascade/backup purge | Product/Engineering + Legal | **P0** |
| 6 | **BAA / HIPAA mode** | Signed BAA + isolated eligible configuration + downstream BAAs (45 CFR 164; HHS cloud guidance) | No BAA; Terms §5.1 permits health-related data input while disclaiming HIPAA covered-entity status; therapy guide says no identifiable client data without a BAA (none offered); downstream chain unknown | Executed AWS/Tinfoil/DB BAAs; security risk analysis; HIPAA mode disabling web search/MCP/external agents/plain store; signed BAA | Legal + vCISO + Engineering + AWS/Tinfoil | **P2** |
| 7 | **Data residency** | Transparent hosting regions + opt-in US/EU pinning (GDPR Chapter V); explicit cloud price premium exists (+10%–20% data zone, +100%–172% single-region on Azure PTUs) `[C]` | AWS `us-east-2` in configs; EU partner mention; no pinning | Published region matrix; contractual pinning for Nitro + DB + inference | Infrastructure + suppliers + Legal | **P0** for publishing the region matrix / **P2** for residency pinning |
| 8 | **Subprocessor notice** | Public register + purpose/location + ≥14–30-day notice and objection (Art. 28(2)) | None; vendors scattered (now incl. Exa for Web Search V2) | Live `/subprocessors` + subscribe + DPA notice clause | Legal + CTO/Ops | **P0** |
| 9 | **Incident SLA** | Written IR plan + breach-notification SLA (24–72 h) + CVD `security.txt` (NIST 800-61r3; GDPR Art. 33) | No public IR plan/SLA/CVD; Terms only asks users to notify Maple | Tested IR plan; MSA/DPA SLA ≤48–72 h; `/.well-known/security.txt` + CVD SLA | Legal + CTO + vCISO | **P0** |
| 10 | **Trust centre** | Self-serve portal: security overview, status/attestation links, policies, NDA-gated reports | `/proof` and `/status` only | `trust.maple.ai` (GRC tool or static + clickwrap NDA) with architecture, subprocessors, pentest summary, SOC 2 | GRC vendor + Enterprise/trust owner | **P0** |
| 11 | **Pen-test summary** | Annual independent penetration test (enclave/API/auth/Work) + shareable letter (OWASP WSTG; CC4.1) | None public (upstream Cure53 2022 note only) | Reputable firm test; High/Critical remediated and retested; redacted summary in trust centre | External pentest firm + Engineering | **P0** |
| 12 | **Agent permission logs** | Tamper-evident org log of Maple Work tool executions, classifier hazards, approvals, hand-offs (CSA AICM; OWASP Agentic) | Local SQLite transcripts only | Metadata-only org stream (tool, mode, hazard/decision, approve/deny, hand-off target; no contents) to SIEM | Product/Engineering | **P1** |
| 13 | **Model allowlist / model governance** | Org-enforceable model allowlist incl. blocking uncensored/abliterated and PRC-origin models; model provenance/licensing disclosure | No org allowlist found; uncensored/abliterated and PRC-origin models selectable; GLM-5.4 licensing note | Org policy to allow/block models; provenance/licensing statement; sector-policy answer | Product/Engineering + Legal | **P1** (P0 for PRC-restricted buyers) |
| 14 | **Commercial packaging** | Annual invoicing/PO/MSA, order forms, spend caps and seat/usage terms; enterprise SKU above the 100-seat Team cap | Team self-serve, 2–100 seat cap ($36k/yr per org); no enterprise package | Enterprise order form + annual billing; cap lift/enterprise pricing; PO/security addendum process | Sales ops/Business ops + Legal | **P1** |
| 15 | **Org spend caps / budget ceilings** | Hard org-level and project-level spend caps, alerts, overage controls and committed-use discounts; annual capped packs | No org controls; per-API-key spend limits only; 64% of enterprise buyers demand caps (ICONIQ); 78% of IT leaders hit unexpected AI charges (Zylo) | Org/project hard caps, alerts, overage policy, committed-use discount structure | Product/Engineering + Finance | **P1** |

---

<a id="appendix-b"></a>

## 7. Appendix B — Customer-facing Security & Trust Overview (plain language)

*A working draft for Maple's customer-facing team — written to hand off to **Maple's design and customer-experience teams**. Everything here traces to §3, §4 and Appendix A. Do not publish until Maple's security/legal owners confirm the open items and Design/CX own the page. Not legal advice.*

### What Maple can see and cannot see

- **Your chats and model calls:** messages are encrypted on your device and decrypted only inside attested enclaves — Maple's AWS Nitro enclave and the model's own attested enclave, verified by Maple's enclave. Maple does not train on chats. **Key-management scope:** confirm and publish Maple's official threat-model note on enclave key wrapping, KMS attestation policies and recovery tradeoffs before shipping this page to buyers `[validate with Maple]`.
- **What Maple can see:** account and billing details (name, email, payment, device/IP, usage logs) needed to run the service.
- **What is outside the enclave promise:** web search, connected apps/MCP, and external agent hand-offs. Those providers see what you send them.
- **On your device:** in the current Maple Work release, local history and attachments are stored unencrypted on your machine (local encryption is not shipped yet). Treat the device as the trust boundary.

### What attestation proves — and doesn't

- **Proves:** your browser can check that the enclave is running software Maple approved. It verifies a fresh nonce, Amazon's Nitro certificate chain, an ECDSA P-384 signature, and the PCR0 fingerprint against Maple's signed release history — plus a **Sigstore release statement** logged in Sigstore's public Rekor v2 log (in-toto statement, AWS KMS P-384 key, timestamp, PCR0/1/2 match).
- **Doesn't prove:** that the model enclave is what you think (Maple's enclave verifies it before forwarding a prompt; you do not attest it directly); that every release check is enforced (release-statement checks are report-only by default with opt-in fail-closed enforcement in the SDK); that the approved image was built from the public source (a documented Nix rebuild ties the two together); or that the code running the browser check is honest (that JavaScript is served by Maple — verify locally with Cosign). There is no independent third-party crypto/TEE audit yet.

### ZDR — what Maple can say today

Maple's pages are not yet consistent about zero data retention. The Teams FAQ says the Proxy API does not retain API prompts and responses; the System One docs say state, images and answers are never stored; the Privacy Notice says API usage metadata (request volume, timestamps, error logs) is collected and describes a memory feature that is not shipped; press coverage places "its own version of zero data retention" in a 2027 enterprise pilot. **Open item for Maple:** publish one per-route retention table and a DPA/ZDR addendum stating which statement governs each route. Until then, treat "ZDR" as route-specific and ask Maple for the current per-route position.

### Third parties

- **Tinfoil** is an inference supplier (and a competitor). Its public docs say no prompt/response content is retained after the response apart from temporary encrypted prompt caching in enclave memory. Its BAA scope is published by Tinfoil; whether Maple holds one, and on what terms, is not public.
- **Web search:** Kagi (v1) and Exa (v2 endpoints, added December 2026). Neither is covered by the enclave promise; queries leave Maple's enclave.
- **Connected apps/MCP and external agents (Claude Code, Codex, ACP; T3 Code/ACP tasks run with Full access by default):** governed by the third party's terms, outside the enclave promise. There is no org-level allow/blocklist yet.

### 10-minute verification — 5 steps at `maple.ai/proof/verify`

1. **Nonce** — your browser makes a random number and checks it comes back inside the signed document.
2. **Amazon's certificate** — the document's chain ends at Amazon's published Nitro root certificate.
3. **Signature** — the ECDSA P-384 signature over the document verifies.
4. **Fingerprint** — PCR0 matches an entry in Maple's signed release history on GitHub.
5. **Sigstore release statement** — the in-toto statement verifies in your browser and matches PCR0, PCR1 and PCR2.

What this check does not cover: the JavaScript served by Maple, and anything beyond chat contents. **Then verify locally:** download the bundle, public key and trusted root and run the Sigstore check with Cosign v3.1.4+; rebuild the enclave with the documented Nix command and compare the PCR values to tie the approved image to the public source.

### Buyer FAQ

| Question | Plain-language answer |
|---|---|
| Can Maple read my chats? | Not on the shipped enclave path: messages are encrypted on your device and decrypted only inside attested enclaves. Account/billing metadata is visible to Maple. [Draft placeholder — confirm final threat-model and key-recovery wording with CTO/Security before customer release.] |
| Do you train on my data? | No. Chats are encrypted to attested enclaves on the shipped path, and Maple's privacy notice bars ad/profiling use of sensitive inputs. Ask for a contractual no-training warranty in the DPA. |
| Where is my data stored? | Repo configs target AWS `us-east-2`; downstream GPU regions are not published; no customer-selectable residency yet. |
| Can I get a SOC 2 report or a BAA? | Not today. Maple is working toward a SOC 2 audit and does not offer a BAA yet. |
| What happens when I delete my account? | Account deletion cascades through the database, with billing metadata kept for legal obligations; the backup purge window is not published. |
| Do you support SSO, MFA or audit logs? | Not yet. Login is email/password or OAuth, with recovery codes and session revocation; there is no SAML/OIDC SSO, SCIM, MFA/passkeys or org audit log/export yet. |
| Who are your subprocessors? | No public register yet. Public/code references include AWS, Tinfoil, Continuum, Edgeless, Kagi, Exa, Stripe, Cloudflare and OAuth providers. |
| What is outside the enclave promise? | Web search, connected apps/MCP, external agent hand-offs, and local Maple Work history/attachments in the current release. |
| What does "zero data retention" mean here? | It is not yet stated consistently across Maple's pages. Ask Maple for the current per-route retention position. |

### Collaboration boundary

This appendix is raw input for Maple's CTO, counsel, Design, CX and Growth to use, adapt or discard. It does not prescribe internal owners, publication or an approval chain. Maple's owners decide what is accurate and what ships. If useful, Chris can coordinate validated evidence and drafts without becoming a gate for other teams.

### Ask us / next step

Request list: current per-route retention position; draft DPA/ZDR addendum when available; subprocessor list; pentest summary when available; architecture walkthrough; NDA-gated documents.

---

<a id="sources"></a>

## 8. Sources and assumptions

### 8.1 Public sources

- **Maple public surfaces:** `maple.ai/` (home); `maple.ai/proof`, `maple.ai/proof/verify`, `maple.ai/privacy`, `maple.ai/terms`, `maple.ai/teams`, `maple.ai/work`, `maple.ai/pricing`, `maple.ai/changelog`, `maple.ai/blog`, `maple.ai/docs/proxy/models`, `maple.ai/docs/proxy/system-one`, `maple.ai/docs/proxy/guides/t3-code`, `maple.ai/about`, `maple.ai/careers`, `maple.ai/status`, `maple.ai/open-weights`, `maple.ai/privacy-timeline` (all captured 29 Dec 2026).
- **Public code and release history:** `github.com/MaplePrivacyLabs/Maple` (client/Work MIT; backend AGPL-3.0; docs, release history and signed PCR history), inspected 29 Dec 2026.
- **Third-party reporting and public benchmarks:** TechCrunch, 24 Nov 2026 (seed round / 2027 enterprise pilot); TFTC (Nov 2026); Tinfoil public docs (security FAQ, DPA, trust centre, HIPAA guidance, pricing); WorkOS pricing; Vanta and Secureframe SOC 2 / HIPAA benchmark pages; Texas Comptroller franchise-tax record and OpenCorporates Delaware mirror; EDGAR/Form D; Apple App Store listing; public team profiles; johnbwick third-party TEE audit note summarised at hanshan.io/learn/maple-tee-audit (29 Dec 2026); USAspending.gov, Azure Retail Prices API, ICONIQ (Nov 2026) and Zylo (2026) for Appendix A pricing and control benchmarks.
- **Standards and frameworks (for orientation only):** AICPA Trust Services Criteria (2017, rev. 2022); ISO/IEC 27001:2022 (search snippet only); NIST CSF 2.0 (CSWP 29); NIST SP 800-63B-4; W3C WebAuthn; NIST SP 800-61 Rev. 3; HHS HIPAA cloud computing guidance (FAQ 2076, search snippet only); HHS sample BAA provisions (search snippet only); HIPAA Security Rule 45 CFR Part 164 Subpart C; GDPR (EU) 2016/679 Art. 28, 32, 33; OASIS SAML 2.0; OpenID Connect Core 1.0; IETF RFC 7644 (SCIM 2.0); CSA Cloud Controls Matrix / CAIQ; CSA AI Controls Matrix (AICM) v1.1; OWASP Web Security Testing Guide; NIST AI RMF 1.0.

### 8.2 Assumptions and validation items

- **Benchmarks are assumptions, not Maple commitments:** effort, timelines, external costs and the 30/60/90 sequencing in §5 are public industry ranges or labelled estimates for a team of 6 public roles plus a fractional vCISO/counsel. They are not Maple dates, budgets or promises.
- **Maple validation still required** (the open items behind `Needs internal confirmation` / `[validate with Maple]`): SOC 2 scope, auditor and timetable; pen-test and TEE/Nitro audit plan; enterprise pilot details; per-route ZDR truth and DPA/ZDR spec; identity and governance roadmap (MFA/passkeys, SSO/SCIM, RBAC, org controls, audit-log export); Tinfoil relationship terms, any BAA and flow-down; downstream BAAs (AWS/Tinfoil/others); production data regions incl. GPU regions; IAM/KMS policy and rotation; incident-response plan and breach SLA; subprocessor register; DSAR SLA and DPO/EU-UK representative; background checks, training and MDM/EDR; memory roadmap and stale legal text; whether Sigstore release verification becomes the default; current Delaware legal name and name-change filing.
- **`[N]` / search-snippet items:** whether Maple holds a Tinfoil BAA; HHS cloud guidance and HHS sample BAA provisions are known from search snippets only (pages blocked at review) — re-verify before quoting; some third-party compliance tier details.
- **Team at snapshot:** six publicly known roles (CEO, CTO, Head of Growth, Software Engineer, Head of Design, Head of Customer Experience joining 4 Jan 2027); `maple.ai/about` still listed four on the snapshot date.

### 8.3 Method

Public sources only (website, docs, public repositories, third-party reporting, public records); snapshot 29 December 2026. Evidence labels: `[C]` confirmed · `[C*]` confirmed with correction/refinement · `[N]` not verified · `[X]` contradicted · `[inference]` analysis from public facts · `[assumption]` · `[validate with Maple]` needs confirmation with Maple. Where public sources conflict, the conflict is shown and not resolved on Maple's behalf. Method, cross-deliverable checks and full source notes are in [Notes and Sources](/notes-and-sources/) and [About](/about/#how-this-was-built). **Not legal or audit advice** — counsel and the auditor confirm.
