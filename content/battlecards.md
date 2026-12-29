# Competitor Battlecards

*Appendix to [Seed → Series A](/). Independent public-source analysis by Chris Ritter; not an official Maple document; not legal or audit advice. Public source snapshot: 29 December 2026.*

## How to use this

This appendix maps what enterprise Maple would look like against the competitors a buyer or partner is likely to raise. It is a comparison, not public attack copy. Prices and claims change; every fact is dated and labelled. Use the positioning ladder, then the at-a-glance table, then one card, then the buyer proof section.

**Labels:** `[C]` confirmed from a primary public page; `[C*]` confirmed through reliable secondary citation; `[N]` not public or not verified; `[X]` contradicted by newer evidence; `[inference]` analysis from public facts; `[assumption]` scenario input; `[validate with Maple]` only Maple can confirm.

---

## 1. Market positioning ladder: below, at, and above Maple

**What "enterprise Maple" would look like (reference column):** SSO/SAML/OIDC and SCIM, MFA/passkeys, RBAC and multiple admin roles, exportable org audit logs/SIEM, admin model allowlist, DPA/SCCs, subprocessor list, trust centre, incident/breach SLA, SOC 2 Type II (Type I optional interim), annual invoicing/PO, SLA/support, Team and enterprise packaging, verifiable enclave attestation, and a local agent/Work surface.

| Tier | Competitors / categories | Why they sit there `[inference]` |
|---|---|---|
| **Below / consumer or DIY** | **Venice AI** (consumer-heavy benchmark); **self-host / OSS local stack** (Ollama/vLLM plus domain OSS tools); commodity uncensored APIs/resellers | Lower price or higher DIY effort; narrower enterprise controls/packaging; consumer scale or raw infrastructure rather than a finished self-serve plus team product |
| **Directly at Maple** | **Inference.net** (closest analogue); **Phala Network**; **NEAR AI Cloud**; **Kindo Deep Hat** (security-specialist, vertical) | Close on model access, privacy/attestation or security workflow; different mix of app/workspace, attestation, compliance and price |
| **Above / enterprise-heavy** | **Horizontal enterprise AI** (Claude Enterprise, ChatGPT Business/Enterprise, Microsoft 365 Copilot, Google Gemini Enterprise, GitHub Copilot, Perplexity Enterprise, Azure OpenAI/AWS Bedrock); **Tinfoil** (supplier + competitor); **lab-gated cyber programmes** (Anthropic CVP, OpenAI Daybreak/TAC, Google Gemini Titanium); **enterprise security suites** (Microsoft Security Copilot, CrowdStrike, SentinelOne, Palo Alto, Google SecOps/Mandiant) | They clear more procurement gates, own more enterprise budget, or control distribution. Cyber programmes and security suites are a **vertical slice**, not the default enterprise market. |

**At-a-glance table (public facts as of 29 Dec 2026):**

| Competitor | Tier | Price anchor | Data/privacy model | Published compliance | Where Maple wins `[inference]` | Biggest caveat for Maple |
|---|---|---|---|---|---|---|
| **Inference.net** | At | Pass $20/$100/$200; PAYG 0% markup `[C]` | Policy ZDR by default, with exceptions; standard GPU, no TEE attestation found `[C]` | SOC 2 Type II, dated ZDR policy, subprocessor list, DPA `[C]` | Verifiable attestation, local Maple Work, Team seats/workspace, reproducible builds | Cheaper models, SOC 2 Type II already, broad catalogue, no-application positioning |
| **Tinfoil** | Above / supplier | Chat $35; Pro $100; Ultra $200; API per token `[C]` | Direct GPU TEE; attestation; policy/controls `[C]` | SOC 2 Type II, BAA scope, DPA, SSO, audit logs `[C]` | Workspace + Maple Work + Nix/Sigstore transparency; Teams; supplier diversity | Supplier and competitor; stronger compliance and direct TEE attestation |
| **Claude Enterprise / ChatGPT / M365 Copilot / Gemini Enterprise / Azure/Bedrock** | Above | Claude Enterprise $20/seat/mo + API; M365 Copilot $30/user/mo + usage; Enterprise/cloud quote or consumption `[C]` | Policy ZDR/no-training, enterprise controls, cloud isolation; not the same cryptographic claim `[C]` | SSO/SCIM, audit logs, DPA, HIPAA options, SOC 2/ISO/FedRAMP depending product `[C]` | Verifiable confidential inference, uncensored/open-weight access, local agent, proof path | Default budget choice, frontier models, complete enterprise features, distribution |
| **Phala Network** | At | Uncensored Kimi $2/$10; DeepSeek $0.30/$1.20 per 1M tokens `[C]` | Intel TDX + NVIDIA TEE; attestation; API/proxy `[C]` | SOC 2 Type I, HIPAA report; trust centre `[C]` | Finished workspace, Team seats, Maple Work, pooled billing, Nix/Sigstore | Cheaper uncensored TEE models; compliance reports already; API-first |
| **NEAR AI Cloud** | At | Uncensored Kimi $2/$10; DeepSeek $0.30/$1.20 `[C]` | Intel TDX + NVIDIA GPU TEE; hardware-signed proof `[C]` | Attestation + incident report; no SOC 2 report found `[C]` | Workspace, Maple Work, Team seats, reproducible builds | Cheap TEE API, Venice named as customer; SGLang TEE RCE incident Nov 2026 |
| **Kindo Deep Hat** | At / vertical | Quote-only `[N]` | On-prem, private cloud, Kindo cloud, air-gapped `[C]` | SOC 2 Type II; supports ISO/PCI/HIPAA/NIST `[C]` | Hosted self-serve, open-weight model access, Maple Work, transparent pricing | Enterprise deployment, security workflow, DLP/CASB, known security brand |
| **Lab-gated cyber programmes** | Above / vertical | Restricted; Gemini Titanium reported ~$6/$30 per 1M tokens `[C*]` | Contracted programmes with monitoring/retention terms `[C]` | Lab enterprise terms; not Maple-comparable `[C]` | No application/gate; privacy architecture; open-weight choice | Frontier model access, lab brand, cyber-specific programmes; data retention/monitoring and gating |
| **Enterprise security suites** | Above / vertical | Microsoft Security Copilot $4/provisioned SCU-hour, $6 overage `[C]` | Tenant/cloud controls | SOC 2, ISO, FedRAMP, HIPAA depending product `[C]` | Lightweight, model-agnostic confidential inference; transparent pricing | Incumbent distribution, SIEM telemetry, workflows, procurement lock-in |
| **Self-host / OSS stack** | Below / DIY | Hardware + ops cost `[N]` | Zero third-party exposure if fully local `[inference]` | Depends on operator | No GPU ops, hosted 1M-context frontier-scale open models, Team seats, Maple Work, proof | Maximum control/privacy for teams with GPUs and engineers; no vendor dependency |
| **Venice AI** | Below / consumer | Free; Pro $18; Pro Plus $68; Max $200 `[C]` | Four modes: Anonymous, Private (policy ZDR), TEE (plaintext reaches Venice), E2EE (selected models) `[C]` | No enterprise SSO/SCIM/audit logs/DPA/BAA/SOC 2 found on public pages `[C]` | Default-chat cryptographic architecture; Team seats; Maple Work; proof path | Consumer scale, multimodal breadth, $18 entry; privacy model is a patchwork |

---

## 2. Battlecards

### Inference.net — closest direct comparator

- **Their promise:** low-cost access to many models, including uncensored/cyber models, with no application layer and policy ZDR.
- **What they have:** SOC 2 Type II; policy ZDR by default with stated exceptions (ad models, BYOK, webhooks, 12-month operational metadata); Inference Pass $20 / $100 / $200; PAYG 0% markup; uncensored Kimi and DeepSeek models at low rates; coding agents; no TEE attestation or local app found `[C]`.
- **Where they win:** price, model breadth, existing SOC 2 Type II, simple API, no application/approval gate, no seat/product lock-in.
- **Where Maple wins:** cryptographic enclave attestation and public proof path; local MIT Maple Work; Team seats/workspace; reproducible builds/Sigstore transparency; pooled seat billing.
- **Trap questions:** Is ZDR contractual or cryptographic? What does the policy cover on every route, including logging and backups? What can a customer independently verify in the browser? What workspace/agent surface is included?
- **Proof/demo:** Maple `proof/verify`, enclave path, local Cosign/Nix check; exact claim wording below.
- **Honest caveat:** Inference.net is already compliant enough for many buyers and materially cheaper on raw tokens; do not claim Maple is cheaper or uniquely uncensored.

### Tinfoil — supplier and competitor

- **Their promise:** private inference in GPU TEEs, now with consumer chat and coding-agent subscriptions alongside API.
- **What they have:** direct client-to-GPU TEE attestation; SOC 2 Type II; BAA scope for API/containers/bunkers; DPA; SSO; audit logs; Chat $35, Pro $100 and Ultra $200 with coding-agent support and API credits; API per-token rates; no abliterated model listed on public pricing `[C]`.
- **Where they win:** direct TEE attestation, stronger published compliance/BAA posture, supplier position; coding-agent subscription ladder.
- **Where Maple wins:** multi-surface workspace (Chat/Work/Teams/Proxy), local Maple Work, Nix reproducible builds + Sigstore Rekor transparency, pooled seat billing, multi-supplier routing `[inference]`.
- **Trap questions:** Who is the actual enclave operator and what does the attestation cover? Does the BAA flow through to all routes? What happens if the supplier competes directly? 
- **Honest caveat:** Tinfoil is both supplier and competitor; confirm routing share, exclusivity, BAA flow-down and unit costs `[validate with Maple]`. Do not attack the supplier Maple may depend on.

### Horizontal enterprise AI — Claude Enterprise, ChatGPT, M365 Copilot, Gemini Enterprise, GitHub Copilot, Perplexity, Azure/Bedrock

- **Their promise:** broad enterprise productivity and model access with procurement-ready controls and distribution.
- **What they have:** frontier models, SSO/SCIM, audit logs, compliance APIs, DPAs, HIPAA/BAA options, enterprise support and integrations; prices include Claude Enterprise $20/seat/month plus API usage (20-seat minimum), ChatGPT Business $20–$25/standard and $100–$125/premium with contracted Enterprise quote-only, M365 Copilot $30/user/month plus usage, Gemini Enterprise $30/seat/month or PAYG, GitHub Copilot $19/$39, Perplexity Enterprise $40/$325, Azure/Bedrock consumption or provisioned capacity `[C]`.
- **Where they win:** default budget line, complete controls, frontier models, depth of integrations, brand trust, sales/support.
- **Where Maple wins:** verifiable confidential inference on the shipped enclave path (see [Enterprise Trust Pack](/trust-pack/) for attestation and key-management scope), uncensored/open-weight access, local Maple Work, public proof path, transparent token pricing.
- **Trap questions:** Can the buyer independently verify the privacy claim, or is it a policy/contract promise? Which routes retain or monitor data? What is the true total cost once usage, apps and implementation are added?
- **Honest caveat:** most enterprises will buy a horizontal incumbent as the default; Maple cannot win head-on as a generic replacement. It competes as a verifiably private second lane or a high-sensitivity primary workspace `[inference]`. Most have controls Maple still lacks.

### Phala Network — attested TEE APIs

- **Their promise:** confidential/uncensored model APIs in TEEs, with an API proxy and confidential compute.
- **What they have:** Intel TDX + NVIDIA TEE; uncensored Kimi K3.1 Pro $2/$10, DeepSeek V4.1 Flash $0.30/$1.20, GLM 5.3 Uncensored $1.40/$4.40 per 1M tokens; attestation and receipts; SOC 2 Type I and HIPAA reports; trust centre `[C]`.
- **Where they win:** lower token prices for uncensored TEE models, API-only flexibility, published compliance reports, confidential compute options.
- **Where Maple wins:** finished multi-platform workspace, local Maple Work, Team seats, pooled billing, Nix/Sigstore release transparency.
- **Trap questions:** What compliance period/certification do you hold (Type I vs Type II)? What is the software stack inside the TEE and how is it hardened? What workspace or team controls exist?
- **Honest caveat:** compliant TEE APIs are now a competitive category; “attested TEE + uncensored model” alone is not a unique wedge.

### NEAR AI Cloud — attested TEE APIs

- **Their promise:** private, uncensored models in hardware TEEs with per-response proof, PAYG and no subscription minimum.
- **What they have:** Intel TDX + NVIDIA GPU TEE; abliterated DeepSeek V4.1 Flash $0.30/$1.20 and Kimi K3.1 Pro $2/$10; GLM 5.3 $1.80/$5.75; named customers include Venice; hardware-signed proof per response `[C]`.
- **Where they win:** low token prices, simple PAYG, attestation, named customer traction.
- **Where Maple wins:** workspace, Team seats, Maple Work, reproducible release proof, pooled pricing, support; NEAR had an SGLang TEE RCE incident in Nov 2026 (software-layer risk) `[C]`.
- **Trap questions:** What runs inside the TEE? How quickly are software vulnerabilities patched? What enterprise controls/contracts exist?
- **Honest caveat:** price and attestation are strong; do not imply TEE alone equals perfectly private (software bugs inside the TEE still matter).

### Kindo Deep Hat — security-specialist

- **Their promise:** enterprise AI control center plus a security-specialist agent platform (Deep Hat).
- **What they have:** SOC 2 Type II; supports ISO 27001, PCI DSS, HIPAA and NIST CSF; Okta/Entra/LDAP RBAC; AI data/model gateway with DLP; on-prem, private cloud, Kindo cloud or air-gapped; Deep Hat Attack/Sift/Shrink/Tune modules; quote-only `[C]`.
- **Where they win:** enterprise deployment and security workflow depth, DLP/governance, compliance posture, vertical fit.
- **Where Maple wins:** self-serve access, open-weight model choice, Maple Work, transparent pricing, cryptographic attestation.
- **Trap questions:** What is the deployment/onboarding time and total cost? Which model access? Does it offer independent attestation?
- **Honest caveat:** Kindo is a vertical security platform, not the default horizontal comparator; quote-only pricing prevents a direct price comparison.

### Lab-gated cyber programmes — Anthropic CVP, OpenAI Daybreak/TAC, Google Gemini Titanium

- **Their promise:** frontier-model access for defensive security work, with gated access and monitoring.
- **What they have:** vetting/approval, cyber-specific programmes, frontier models, enterprise terms; Anthropic CVP requires phishing-resistant MFA by 28 February 2027; OpenAI TAC/Daybreak includes monitoring/retention and downstream-use limits (Aug 2026 revocation incident); Google Gemini Titanium restricted to Fairwind Beacon vetted defenders, reported ~$6/$30 per 1M tokens `[C]` / `[C*]`.
- **Where they win:** frontier capability and lab brand; security programme support.
- **Where Maple wins:** no application gate, cryptographic privacy architecture, open-weight/uncensored model access, transparent pricing, local agent.
- **Trap questions:** Is approval required? What data is retained or monitored? Can the model be used in a customer-facing product? What happens if access is revoked?
- **Honest caveat:** these are a security-vertical slice, not the default enterprise market; frontier model quality may outweigh privacy for some buyers.

### Enterprise security suites — Microsoft Security Copilot, CrowdStrike, SentinelOne, Palo Alto, Google SecOps/Mandiant

- **Their promise:** AI embedded in security operations and telemetry workflows.
- **What they have:** SIEM/EDR/cloud telemetry integration, workflows, compliance, distribution; Microsoft Security Copilot is $4 per provisioned SCU-hour and $6 per overage SCU-hour (`$35,040` per continuous SCU-year before agreement adjustments); E5/E7 includes 400 SCUs/month per 1,000 seats, capped at 10k `[C]`.
- **Where they win:** incumbent security stack, workflow integration, procurement umbrella, SIEM data.
- **Where Maple wins:** lightweight model-agnostic confidential inference, local Work, transparent pricing, proof path.
- **Trap questions:** What exactly is metered (SCUs/outcomes/tokens)? Which telemetry leaves the tenant? What happens to sensitive prompts?
- **Honest caveat:** vertical slice; do not generalize Security Copilot capacity pricing to horizontal privacy chat.

### Self-host / OSS local stack — Ollama, vLLM and domain OSS

- **Their promise:** maximum control and privacy with no third-party inference.
- **What they have:** open-source runtimes and tools; zero third-party exposure if fully local; hardware and ops burden on the buyer `[inference]`.
- **Where they win:** full control, offline/air-gapped, no vendor dependency, no per-token markup for capable teams.
- **Where Maple wins:** hosted frontier-scale open models without GPU ops, Team seats, Maple Work, reproducible builds/Sigstore, pooled billing, support.
- **Trap questions:** Who operates the GPUs and updates? What is the total cost including staff and hardware? Can the team verify builds and supply chain?
- **Honest caveat:** for teams with GPUs and engineers, self-hosting is the strongest privacy answer; do not pretend Maple is cheaper or more private for them.

### Venice AI — consumer-heavy benchmark

- **Their promise:** private, uncensored consumer AI with broad multimodal features.
- **What they have:** Free; Pro $18/mo; Pro Plus $68/mo; Max $200/mo; API and bundled credits; $65M Series A at $1B (Jul 2026); company-reported >6M registrations and $15M–$17M November revenue (the $200M figure is a 30–60 day annualization, not audited ARR); four privacy modes — Anonymous, Private (contract ZDR, partner GPUs), TEE (plaintext reaches Venice API), E2EE (client-encrypted, selected text models); subprocessors updated 23 Dec 2026; no enterprise SSO/SCIM/audit logs/DPA/BAA/SOC 2 found on public pages `[C]` / `[C*]`.
- **Where they win:** consumer scale, multimodal breadth, lower entry price, credit banking, zero-commission token; privacy docs rewritten after the Nov 2026 routing controversy.
- **Where Maple wins:** default-chat cryptographic architecture (encryption to attested enclaves), Team seats, Maple Work local agent, public proof/verify path; both lack enterprise controls today.
- **Trap questions:** Which privacy mode applies to the route in use? Does the proxy see plaintext? What enterprise controls exist? What is audited revenue?
- **Honest caveat:** Venice is the consumer-heavy benchmark, not an enterprise-ready comparator; it shows what Maple is up against if it stays consumer-only and why enterprise is a harder but more defensible Series A path. Do not repeat $200M as ARR.

---

## 3. Buyer's guide and proof walkthrough

**Four claims, stated carefully:**

1. **No training on chats:** publicly documented as no training on chats.
2. **Encryption path:** chats encrypted on-device; decrypted only inside attested enclaves — Maple's AWS Nitro enclave + the model's own attested enclave, verified by Maple's enclave; no training on chats.
3. **Verifiable releases:** Nix reproducible builds and Sigstore Rekor v2 transparency; public release checks. Release checks are report-only by default, with an opt-in fail-closed SDK `[C]`.
4. **Attested enclaves:** Maple's enclave can be verified; the user does not directly attest the model's enclave `[C]`. Attestation scope and key-management/operator-trust limits are covered in the [Enterprise Trust Pack](/trust-pack/).

**Five-step verification (`maple.ai/proof/verify`):** guided steps include checking the Nitro attestation and the Sigstore release statement in the browser. Walk the buyer through what each step proves and what it does not. Honest limits: no third-party TEE/crypto audit published; software bugs inside a TEE remain possible (NEAR's Nov 2026 SGLang RCE is the cautionary example); policy ZDR and cryptographic privacy are different claims.

**60-second version:** "Maple's privacy claim is not only a policy promise; you can check the enclave path, the release statement and the source. It is still early on enterprise controls: SOC 2, SSO/SCIM and audit logs are not published yet, so the buyer conversation is about which controls they require and when."

**Buyer checklist:** Which routes touch my data? What is retained, where, for how long? Is ZDR contractual or verifiable? Who attests what? What are the subprocessors? What happens on revocation/incident? What controls are required before production?

---

## 4. Enterprise AI price and functionality benchmark

**For Maple, the $25k / $50k / $100k / $250k+ bands are `[assumption]` scenario inputs, not observed Maple pricing, a single market average, or fixed feature tiers.** Public products cross them through seats, usage, outcomes or capacity, and controls vary independently of spend.

**Observed contract reality (2025–2026 public procurement, SEC filings and spend panels).** All four bands are populated in real contracts, but spend is bimodal and Year-1 commitments are usually much smaller than headline ceilings:

| Band | What actual 2025–2026 evidence shows | What it means for Maple |
|---|---|---|
| **~$25k** | Small-team/pilot orders and starter packs; ~50–100 negotiated seats can land below $25k; self-serve Claude Enterprise already includes SSO/SCIM/audit logs from 20 seats. SMB/mid-market card spend clusters even lower (Ramp median ~$16.10/employee/month). | Entry band; baseline controls are already expected here, not only at $100k. |
| **~$50k** | Common departmental/initial annual land in public-sector/regulated comparables: standardized security-workspace packs (~$49.5k), small-agency workspaces (~$30k–$60k), capped annual usage. Note: federal/DoD comparables carry FedRAMP and US-model gates Maple does not hold; treat as packaging/range context, not a transferable commercial ACV. | Keep as **illustrative departmental land assumption**, validated via commercial pilots, not a transferable federal rate. |
| **~$100k** | Core production band: 250–700 seats all-in with pooled tokens or meter caps; effective negotiated seats ~$27–$29/seat/month; Year-1 commits often paired with $500k–$9.85M multi-year ceilings. | Strongest empirical anchor; expect seat + consumption hybrid and aggressive caps. |
| **~$250k+** | Enterprise-wide/public-sector production, FedRAMP/residency, platform plus embedded services, or AI security/platform suites; can run to $1M–$10M+ TCO/TCV. | Real but uncommon for an unaudited seed vendor; usually follows controls and referenceability. |

**Negotiated reality and hidden costs.** Negotiated horizontal seats commonly clear at **$17–$29/seat/month** (public-sector examples include €27.00, $28.43 all-in with pooled tokens, $28.81 DoD M365 Copilot, €16.90 higher-ed blended) `[C]`. GSA OneGov moved Anthropic (40% off tokens, no minimum) and OpenAI ($0 seat fee + 50% off tokens; secondary reporting) to consumption `[C]`/`[C*]`, while Ramp's Dec 2026 panel shows blended enterprise token prices falling to ~$0.40/1M `[C]`. Services and guardrails can equal or exceed software ACV: UK public contracts show Copilot licenses plus separate rollout/guardrail bills of £72k–£139k `[C]`. Buyers also report consumption shock: 78% of IT leaders hit unexpected AI charges and 61% cut projects due to unplanned SaaS cost increases (Zylo 2026) `[C]`.

| Annual spend scenario `[assumption]` | What public anchors show at that spend (list arithmetic, before usage/tax/discounts) | What it does not prove |
|---|---|---|
| **~$25k** | ~104 Claude Enterprise seats at $20/seat/mo before API; ~70 M365 Copilot seats at $30/user/mo; ~25k Fin outcomes at $0.99; <1 continuous Security Copilot SCU at $4/SCU-hour | Enterprise DPA/SOC 2/dedicated support at that price; unlimited usage; Maple willingness to pay |
| **~$50k** | ~208 Claude seats; ~139 M365 seats; ~50k Fin outcomes; ~1.4 continuous Security Copilot SCUs | A standard all-features enterprise package; Maple ACV |
| **~$100k** | ~417 Claude seats; ~278 M365 seats; ~100k outcomes; ~2.85 continuous Security Copilot SCUs | Typical AI-native startup ACV, renewal probability or implementation budget |
| **~$250k+** | ~1,041 Claude seats; ~694 M365 seats; ~250k outcomes; ~7.1 continuous Security Copilot SCUs; committed capacity | That this is normal for early vendors; private deployment/custom support/price lock are contract-specific `[N]` |

**Public product anchors (29 Dec 2026):** Claude Enterprise $20/seat/month billed annually plus API usage (20-seat minimum self-serve; SSO/SCIM, RBAC, audit logs, Compliance API, custom retention, HIPAA-ready option); ChatGPT Business $25 monthly/$20 annual standard, $125/$100 premium; ChatGPT Enterprise quote-only; M365 Copilot $30/user/month paid yearly plus usage, apps extra; Microsoft Security Copilot $4/provisioned SCU-hour and $6/overage SCU-hour (~$35,040 per SCU-year), E5/E7 400 SCUs/month per 1,000 seats capped 10k; Google Gemini Enterprise $30/seat/month or $0 seat fee PAYG; GitHub Copilot Business $19/Enterprise $39; Perplexity Enterprise Pro $40/seat/month, Max $325/seat/month; Azure OpenAI/AWS Bedrock consumption or provisioned capacity; Intercom Fin $0.99/outcome (voice $1.99); Kindo/vertical AI quote-only `[C]` / `[C*]`.

**Demand proof (and limits):** McKinsey 2026 (n=1,719): ~90% regular AI use, 44% scaling enterprise-wide, 60% expect higher investment; Ramp Nov 2026: 57.8% of US firms paid for AI, median $16.10/employee/month with extreme power-law spend; Wharton/GBK 2026 (n=1,007): 87% expect AI budget growth, 80% positive ROI; ICONIQ Nov 2026: $100k+ procurement median 4 months, ~70% POC-first, 65% cap initial term ≤1 year, 64% want spend caps; a16z 2026 CIO survey: average enterprise LLM spend ~$7.0M projected to $11.6M; Menlo 2026 estimates $176.8B enterprise AI deployment spend (investor model, not independently observed) `[C]` / `[C*]`. **Verdict:** enterprises pay for AI and are scaling; there is no public proof of Maple-specific ACV or a premium for attestation.

**Privacy/TEE premium reality.** Privacy/security-sensitive AI does not carry a uniform inference markup: Microsoft Azure lists Confidential H100 GPU capacity at the same price as standard H100 ($6.98/hr in eastus2; 0% list premium), while single-region data residency carries an explicit +100% to +172% premium on Azure OpenAI PTUs ($2.00–$2.72/hr vs $1.00 Global; data zone +10%–20%) `[C]`. Standalone AI security/governance overlays draw separate $50k–$1M+ budgets at roughly 80% SaaS gross margins (for example, a $63.0k prompt-security overlay alongside a ~$59.4k ChatGPT Enterprise order) `[C]`. Lesson: do not pitch a surcharge merely for TEE hardware; pitch verifiable isolation, controls/readiness and governance value `[inference]`.

---

## 5. Objection-handling matrix

| Objection | Honest answer | Proof/demo | Follow-up `[validate with Maple]` |
|---|---|---|---|
| "Inference.net is cheaper, has SOC 2 Type II, policy ZDR and uncensored models." | True on price/compliance. Maple's difference is cryptographic attestation, Maple Work, Team seats and reproducible builds, not raw token price. | Proof/verify, enclave path, local Cosign/Nix; show Team/Work. | Route COGS/margin; API pricing response |
| "Why not ChatGPT/Claude Enterprise or Azure/Bedrock with DPA, ZDR and SOC 2?" | They are the default and have more controls. Maple competes as a verifiably private second lane for sensitive work; it must still close its controls gap. | Attestation/proof path; local Work; open-weight access. | Which controls a specific buyer requires; willingness to pay |
| "Lab-gated cyber programmes give frontier models." | They do, but access is gated/monitored and data handling differs; Maple is no-application and open-weight-capable. | Proof path; model access; no-approval workflow. | Buyer appetite for frontier vs open-weight |
| "We can self-host." | For teams with GPUs and engineers, self-hosting is the strongest privacy answer. Maple removes GPU ops and adds Team/Work/reproducible builds. | Maple Work; hosted models; build proof. | Total cost vs ops burden |
| "Does proof matter more than SOC 2 + policy ZDR?" | Unknown publicly, and no flat TEE hardware premium exists: Azure prices Confidential H100 at parity with standard H100, while buyers pay steep premiums for data residency and separate AI security overlays `[C]`. Many accept policy ZDR; some need cryptographic proof. It is a discovery question, not a claim. | Proof walkthrough; buyer questionnaire; residency/controls comparison. | Paid design-partner evidence; proof-premium test |
| "Open-weight/uncensored models are lower quality or not needed." | Model choice depends on workflow; Maple offers open-weight/frontier alternatives; policy and quality vary by model. | Model catalogue/pricing; allowlist control. | Buyer model policy; US-origin option evaluation |
| "Maple has no SOC 2, MFA/SSO, audit logs or DPA." | Correct as public record (29 Dec 2026). Trust foundation/enterprise controls are the gap to close; design partners can start without client data. | Trust Pack roadmap; evidence baseline. | SOC 2 scope/auditor/timeline; required controls |
| "PRC-origin models are a policy blocker." | Some buyers will block them. Admin model allowlist and US-origin options are the answer; it is a real ceiling today. | Model catalogue; allowlist plan. | Which models are eligible; US-origin roadmap |

---

## 6. Sources and limits

**Maple public facts (accessed 29 Dec 2026):** maple.ai (`/proof`, `/proof/verify`, `/pricing`, `/teams`, `/work`, `/docs/proxy/models`, `/about`, `/privacy`, `/terms`, `/open-weights`, `/llms.txt`), GitHub `MaplePrivacyLabs/Maple`, TechCrunch 24 Nov 2026 (Series A H1 2027 plan; enterprise pilot “next year” 2027).

**Competitors (accessed 29 Dec 2026 unless noted):** Inference.net (`inference.net/subscription/`), Tinfoil (`tinfoil.sh/pricing`), Phala (`phala.com/pricing`, `/uncensored-models`, `/trust`), NEAR AI Cloud (`near.ai/`, `/pricing`), Kindo (`kindo.ai`), Venice (`venice.ai/pricing`, `docs.venice.ai/overview/privacy`, `/subprocessors`, Series A blog, CoinDesk 25 Dec 2026), Claude (`claude.com/pricing`, `anthropic.com/enterprise`), ChatGPT (`chatgpt.com/pricing/`, OpenAI help pages), Microsoft 365 Copilot and Security Copilot pricing pages, Google Gemini pricing, GitHub Copilot plans, Perplexity Enterprise, AWS Bedrock pricing, Azure OpenAI pricing, Intercom Fin pricing, Anthropic CVP / OpenAI Daybreak/TAC / Google Gemini Titanium public pages or reporting, Microsoft/CrowdStrike/SentinelOne/Palo Alto/Google security product pages.

**Limits:** company-reported figures are unaudited; prices change; some enterprise pricing is quote-only `[N]`; compliance controls are product/contract-specific; public procurement examples are pricing comparables only, not target accounts; no buyer pipeline is included; this is not legal/audit advice and is not an official Maple document.
