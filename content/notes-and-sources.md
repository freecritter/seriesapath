# Notes and Sources

*Back to [Seed → Series A](/). Snapshot: 29 December 2026. Public sources only; no internal Maple information.*

## How this was built

This is an outside-in analysis assembled from public sources: Maple's website, docs, pricing, proof page, changelog, blog, public repository and public filings; market reports; and competitors' public pricing pages. No internal Maple information was used.

**Labels:** `[C]` confirmed from a primary public source; `[C*]` confirmed through reliable secondary citation; `[N]` not public or not verified; `[X]` contradicted by newer evidence; `[inference]` analysis from public facts; `[assumption]` scenario input; `[validate with Maple]` only Maple can confirm.

**Limits:** This is not a forecast, fundraising memo, internal plan, legal, tax or accounting advice. Sources conflict in places (total revenue vs ARR, growth cohorts, NRR definitions, AI gross margin); conflicts are shown rather than resolved on Maple's behalf. Some figures are company-reported or modeled and are labelled. This is independent analysis, not an official Maple document.

---

## 1. Maple public facts (29 Dec 2026)

### Financing and corporate

- **Form D (SEC):** Maple Privacy Labs, Inc. (Delaware), **$5,368,887 equity**, six investors, first sale **29 September 2026**, filed **20 November 2026**. `[C]`
- **Prior funding:** press reports ~$800k–$950k, including a $150k OpenSats non-cash grant; exact additivity unknown `[C*]` / `[validate with Maple]`.

### Pricing (public page, 29 Dec 2026)

| Tier | Price | Included usage / limits |
|---|---|---|
| Free | $0 | 100 requests/day; no API keys |
| Pro | $20/month | $20 usage + Maple Work + API access |
| Max | $100/month | $200 usage |
| Max+ | $200/month | $400 usage |
| Team | $30/user/month | 2–100 seats, $40/member pooled usage, one admin, one bill |
| API | Usage-based | Per-1M-token rates, drawn from plan balance |

### Product, proof and public gaps

- **Product:** Chat, Work (MIT-licensed desktop agent), Teams and Proxy API; Nix reproducible builds and Sigstore Rekor v2 transparency; public five-step proof/verify path. `[C]`
- **Enclave wording:** "chats encrypted on-device; decrypted only inside attested enclaves — Maple's AWS Nitro enclave + the model's own attested enclave, verified by Maple's enclave; no training on chats." `[C]`
- **Usage signals:** 60× daily usage growth over three months (no base/unit; TechCrunch 24 Nov 2026) and >90% monthly retention of paying customers (Maple blog, 16 Jan 2026; company-reported; not annual NRR). `[C*]` / `[validate with Maple]`
- **Public gaps:** no published SOC 2 report, BAA, DPA, subprocessor list, trust centre, MFA/passkeys, SSO/SCIM, organization audit logs, RBAC or Work local-store encryption found on public surfaces. Public ZDR wording conflicts across pages. `[C]` / `[X]`
- **Team:** About page lists four people (Suman, Ronning, Atwood, Sears); public announcements add Head of Design Stephen DeLorme (22 Dec) and Head of Customer Experience QnA (starts 4 Jan). `[C]`
- **Public plan:** TechCrunch (24 Nov 2026): Series A planned for **H1 2027**; enterprise pilots "next year" (2027), not specifically H1 2027. `[C]`
- **Public key-recovery critique (29 Dec 2026):** a third-party audit note by johnbwick, summarised at `hanshan.io/learn/maple-tee-audit`, argues that every input needed to unwrap an account's chat key is server-stored (KMS master key plus stored password hash or provider account number), that OAuth accounts add a provider-compelled path, and that the recovery code does not remove the operator path. The note says it is not a break-in and not a claim that Maple has read chats. Existence `[C]`; technical claims `[N]` pending Maple's threat-model response `[validate with Maple]`.

**Sources:** maple.ai (`/pricing`, `/teams`, `/work`, `/proof`, `/proof/verify`, `/docs/proxy/models`, `/about`, `/careers`, `/changelog`, `/blog`, `/privacy`, `/terms`, `/open-weights`, `/llms.txt`); SEC Form D; TechCrunch 24 Nov 2026; GitHub `MaplePrivacyLabs/Maple`.

---

## 2. Detailed market benchmarks

*US data unless noted. Access date 29 Dec 2026 unless another date is given.*

| Metric | Detail and sources |
|---|---|
| Seed→Series A time | Latest explicit median **~1.9 years** (Carta, Q4 2025, 9,843 rounds); Q2 2025 median 616 days (~20.2 months); Q3 2026 report says timelines shortened at most stages but does not publish an exact interval. `[C]` |
| Graduation | Carta rough portfolio guide: year 1 5/10/20% (low/median/high); year 2 15/25/35%; year 3 20/35/45%. SVB/First Citizens: ~10% of recent seeds reach A in 36 months vs ~20% historically. Different cohorts; graduation is not the complement of failure. `[C]` |
| Seed round | Carta software cohort: $4.1M on $24.3M post, 18% dilution; PitchBook–NVCA Q3 2026 YTD: $3.0M median deal, $18.3M pre-money. `[C]` |
| Series A round | Carta software cohort: **$14.4M on $80M post, 18% dilution**; PitchBook–NVCA Q3 2026 YTD: **$17.4M deal, $60.3M pre-money** (implied ~$77.7M post, ~22.4% dilution). Do not average separate datasets. `[C]` |
| Step-up | PitchBook–NVCA Q3 2026: **AI Series A 2.1×**; across all stages AI 2.2× vs non-AI 1.4×. Older 2.5–2.8× figures are dated context. `[C]` |
| Revenue at raise | SVB/First Citizens H1 2026: **$2.5M median total revenue** (recurring + one-time), middle 50% **$1.0M–$6.5M**, 75th $6.5M, 90th $11.4M, 25th $1M. Not ARR-only. `[C]` |
| ARR guidance | CRV 2026: competitive B2B SaaS generally starts at **$2M–$5M ARR**; security may raise earlier; consumer differs. Investor guidance, not an observed threshold. `[C]` |
| YoY growth | SVB/First Citizens H2 2026 Series A fundraising cohort: median **77%**, 75th **254%**, 90th **422%** (trailing four quarters). ChartMogul 2026 $1M–$5M ARR operating sample: median **13%**, top quartile **43%**. High Alpha 2026 self-report: AI-era median **185%**, top quartile **245%**; AI-core 100% median. Separate populations. `[C]` |
| NRR / GRR | Benchmarkit 2026: NRR overall 102%, <$5M ARR 94%, $25k–$50k ACV 105%; GRR overall 84%, PLG 79%, $50k–$100k ACV 91%. ChartMogul 2026 $1M–$3M self-serve-heavy sample: NRR 73.2%, GRR 63.0%. No universal floor. `[C]` |
| Gross margin | Benchmarkit early SaaS (<$5M): software GM 72% median (IQR 63–77%); usage-only total-revenue GM 62%. ICONIQ 2026 AI product average: 45% (2025) → 52% projected (2026); application layer 38%/45%. Bessemer practitioner: 50–60%. High Alpha AI-core: 78% median, inference COGS ~5% of revenue. `[C]` / `[C*]` |
| Multiples | No robust public Series A ARR-multiple median found `[N]`. Do not use `$80M post ÷ $2.5M revenue = 32×` as a market multiple; those are separate medians. `[inference]` |

**Sources:** Carta (`state-of-private-markets-q3-2026`, Q4 2025 timing archive, July 2026 software round benchmarks, Q4 2025 valuations); PitchBook–NVCA Q3 2026 Venture Monitor; SVB/First Citizens Innovation Banking State of the Markets H1/H2 2026; Benchmarkit 2026 B2B SaaS & AI report; ChartMogul 2026 benchmarks; ICONIQ State of AI and Scaling 2026; High Alpha 2026 Startup Benchmarks; CRV Series A metrics; Bessemer AI pricing playbook.

---

## 3. Seed-investor context

Form D lists six seed investors: EPIC Ventures, Draper Associates, Planetary, Epoch, plus two unnamed; earlier pre-seed backer Ten31 is separate from the seed round. Per standard seed-to-Series A market structure, $14M–$17M Series A rounds are typically priced by a new institutional lead while seed backers provide conviction, bridges and introductions. This is context, not an assessment of Maple's investors or their track records.

## 4. Enterprise pricing and demand — detail

The full enterprise AI price/functionality benchmark is in [Competitor Battlecards](/battlecards/). Summary anchors (29 Dec 2026):

- **Claude Enterprise:** $20/seat/month billed annually plus API usage, 20-seat minimum self-serve; includes SSO/SCIM, RBAC, audit logs, Compliance API, custom retention, HIPAA-ready option.
- **ChatGPT Business:** $25 monthly/$20 annual standard; $125/$100 premium; Enterprise quote-only and contract-specific.
- **Microsoft 365 Copilot:** $30/user/month paid yearly plus usage; M365 apps extra; EDP/Purview/Entra, SOC 2/ISO/HIPAA defaults.
- **Microsoft Security Copilot:** $4/provisioned SCU-hour, $6/overage SCU-hour (~$35,040 per SCU-year); E5/E7 includes 400 SCUs/month per 1,000 seats capped at 10,000.
- **Google Gemini Enterprise:** $30/seat/month or $0 seat fee PAYG. **GitHub Copilot:** Business $19, Enterprise $39. **Perplexity Enterprise:** Pro $40/seat/month, Max $325/seat/month.
- **Azure OpenAI / AWS Bedrock:** consumption or provisioned capacity; quote/workload-specific, not a fixed seat ACV.
- **Intercom Fin:** $0.99/outcome (voice $1.99), base $49/month with 50 resolutions.

**What demand evidence shows:** McKinsey 2026 (n=1,719, 97 nations): ~90% regular AI use, 44% scaling enterprise-wide, 60% expect higher investment, 37% report EBIT contribution. Ramp Nov 2026 (100k+ firms): 57.8% paid for AI; median $16.10/employee/month; top 10% $739.87; top 1% $9,656.30; population excludes self-hosted. Wharton/GBK 2026 (n=1,007): 87% expect AI budget growth, 80% positive departmental ROI, cost is leading barrier at 34%. ICONIQ Nov 2026 (n=132): $100k+ procurement median 4 months; ~70% start with a POC; 65% cap initial term at ≤1 year; 64% want spend caps; 79% require a formal ROI model; finance/insurance spend less than half per employee vs tech. a16z 2026 CIO survey (n=100): average enterprise LLM spend ~$7.0M, projected $11.6M in 2026; OpenAI, Anthropic and Google ~89% wallet share. Menlo 2026 estimates $176.8B enterprise AI deployment spend (investor model, not independently observed; open-source 19% usage / 4% spend is directional) `[C]` / `[C*]`.

**What it does not show:** no public evidence of Maple-specific ACV or willingness to pay a premium for attestation over compliant incumbents. For Maple, the $25k/$50k/$100k/$250k+ bands remain `[assumption]` scenario sensitivities, not observed Maple prices or fixed feature tiers.

---

## 4b. Actual enterprise AI contract evidence (2025–2026)

Public contract evidence (rather than list-price arithmetic alone) was checked across USAspending.gov award records (134 clean FY25–FY27 OpenAI/Anthropic/Ask Sage task orders plus 39 award detail records), EU TED eForms awards, UK Contracts Finder awards, SEC EDGAR 2026 Form 8-K Exhibit 99.1 filings, Azure Retail Prices API, GSA OneGov agreements, Ramp and Zylo spend panels, and ICONIQ buyer data (all accessed 29 Dec 2026).

- **Bands are populated but bimodal:** SMB/mid-market card spend clusters below $25k (Ramp Nov 2026 median paying firm $16.10/employee/month); formal enterprise/public-sector horizontal AI production clusters at $100k–$250k and $250k+ (USAspending clean medians: OpenAI/ChatGPT $130k across n=21; Anthropic/Claude $238.8k across n=13; security-first multi-model workspace Ask Sage $99k across n=100, with 22 orders at its standardized $49.5k tier) `[C]`. Public procurement examples are pricing comparables, not target accounts.
- **$50k is a departmental / initial-land default, not an enterprise-wide average:** real small-agency/departmental contracts exist at ~$30k–$60k (for example, NEA Claude for Government $29,760/yr; State Department ChatGPT $33,150/yr; Iceland government ChatGPT Enterprise €50,000/yr; 22 Ask Sage DoD orders at $49,500/yr) `[C]`.
- **Year-1 committed ACV vs headline ceiling:** buyers routinely cap initial commitments while reserving multi-year ceilings (examples range from 2× to 63× Year-1 commitments) (SEC ChatGPT Enterprise $250k Year 1 / $9.85M ceiling; CFTC Claude for Government $150k / $9.45M ceiling; PBGC ChatGPT $130k / $930k ceiling; DFC Perplexity $100k / $500k 5-year ceiling) `[C]`; ICONIQ Nov 2026: 65% cap initial term at ≤1 year, ~70% require a POC for $100k+, 64% want spend caps `[C]`.
- **Negotiated vs list pricing:** negotiated public-sector seats commonly clear at $17–$29/seat/month (Münster ChatGPT Enterprise €27.00/seat/month on 300 seats; US Commerce Claude for Government $28.43/seat/month all-in with pooled tokens; DoD M365 Copilot $28.81/seat/month; Bundeswehr €16.90/user/month blended) `[C]`. GSA OneGov moved Anthropic (40% off tokens, no minimum) and OpenAI ($0 seat fee + 50% off tokens) to pure consumption `[C]`/`[C*]`; Ramp Dec 2026 panel shows blended enterprise token prices at ~$0.40/1M `[C]`.
- **Services/guardrails:** UK contracts show implementation and governance services matching or exceeding license ACV (Crown Estate: £105.8k/yr M365 Copilot licenses plus £138.6k rollout services; University of Bristol: £72.5k/yr Purview/Copilot guardrails; DWP £800k / CPS £354k adoption) `[C]`. Zylo 2026: 78% of IT leaders hit unexpected AI/consumption charges; 61% cut projects due to unplanned SaaS cost increases `[C]`.
- **Privacy/security premium is not uniform:** Azure Confidential H100 GPU list price equals standard H100 ($6.98/hr, 0% premium); single-region data residency carries +100%–172% on Azure OpenAI PTUs (data zone +10%–20%); standalone AI security/governance overlays draw separate $50k–$1M+ budgets at ~80% SaaS gross margins (e.g., NEA paid $62,976 for a Copilot prompt/DLP overlay alongside $59,400 ChatGPT Enterprise) `[C]`. Maple-specific attestation willingness to pay remains `[N]` / `[validate with Maple]`.
- **Horizontal vs vertical vs security:** horizontal chat/copilot lands at $25k–$150k and scales to $250k–$1.5M+; security-first multi-model workspace packs standardize at $19.8k–$49.5k and scale to $242.5k–$820k+; AI security/governance overlays start around $50k–$150k and scale to $250k–$2M+; platform/vertical transformations run $1M–$10M+ `[C]`/`[inference]`.

**Additional sources (accessed 29 Dec 2026):** USAspending.gov API v2; EU TED API v3; UK Contracts Finder REST v2; Azure Retail Prices API; SEC EDGAR Form 8-K filings (Palantir, ServiceNow, Salesforce, GitLab, CrowdStrike, Palo Alto Networks, SentinelOne, Snowflake, C3.ai); GSA OneGov Anthropic agreement (27 Oct 2026); Ramp AI Index (Nov/Dec 2026); Zylo 2026 SaaS Management Index; Cledara 2026; Vendr/Vertice snapshots `[C*]`; ICONIQ Nov 2026; a16z 2026 CIO survey.

---

## 5. Competitor refresh sources

- **Venice:** `venice.ai/pricing` (Free / Pro $18 / Pro Plus $68 / Max $200); `docs.venice.ai/overview/privacy` (Anonymous / Private / TEE / E2EE modes); `venice.ai/subprocessors` (updated 23 Dec 2026); Series A blog (1 Jul 2026, $65M at $1B); CoinDesk (25 Dec 2026: company-reported >6M registrations and $15M–$17M November revenue; $200M annualized figure is a 30–60 day calculation, not audited ARR). No enterprise SSO/SCIM/audit logs/DPA/BAA/SOC 2 found on captured pages.
- **Phala:** `phala.com/uncensored-models`, `/models`, `/pricing`, `/trust` (SOC 2 Type I + HIPAA reports; uncensored TEE models including Kimi K3.1 Pro $2/$10 and DeepSeek V4.1 Flash $0.30/$1.20).
- **NEAR AI Cloud:** `near.ai/`, `near.ai/pricing` (abliterated Kimi/DeepSeek in Intel TDX + NVIDIA GPU TEE; $2/$10 and $0.30/$1.20; named customers include Venice; SGLang RCE incident Nov 2026).
- **Tinfoil:** `tinfoil.sh/pricing` (Chat $35; Pro $100; Ultra $200; API rates; SOC 2 Type II/BAA/SSO/audit logs).
- **Inference.net:** `inference.net/subscription/` (Pass $20/$100/$200; PAYG 0% markup; SOC 2 Type II; policy ZDR with exceptions; no TEE attestation found).
- **Kindo:** `kindo.ai` (SOC 2 Type II; on-prem/private/air-gapped; Deep Hat modules; quote-only).
- **Horizontal enterprise AI and security suites:** vendor pricing pages for Claude, ChatGPT, Microsoft 365 Copilot, Microsoft Security Copilot, Google Gemini, GitHub Copilot, Perplexity Enterprise, Azure OpenAI, AWS Bedrock, Intercom Fin; public pages/reporting for Anthropic CVP, OpenAI Daybreak/TAC and Google Gemini Titanium.

---

## 6. Model assumptions and formulas (for checking)

- **Target windows from first sale 29 Sep 2026:** H1 2027 3–9 months; H2 2027 9–15; H1 2028 15–21; H2 2028 21–27. First sale is not necessarily round close; these are scenarios, not a forecast.
- **Presets:** $1M / $2.5M / $5M ARR. These are scenarios positioned around SVB's $2.5M median total revenue and $1M–$6.5M middle 50%; CRV's $2M–$5M ARR guidance is a separate practitioner range.
- **Consumer:** Pro $240/yr, Max $1,200/yr, Max+ $2,400/yr; blended $40/mo ($480/yr) is an `[assumption]`.
- **Team:** $360/seat/yr; 2–100 seats; $36k/yr cap per organization.
- **Enterprise ACV:** $25k / $50k / $100k / $250k `[assumption]`; default $50k departmental/initial annual land. Real 2025–2026 enterprise AI contracts populate all four bands bimodally (§4b), but for Maple these remain scenario assumptions, not observed Maple pricing or fixed feature tiers.
- **API:** usage-based; account-count examples at $1k/mo or $5k/mo are `[assumption]`.
- **Mix:** shares normalized to 100%; bucket ARR = target ARR × share. Counts rounded up, prefixed ≈.
- **YoY:** only shown when current ARR is entered; compares with source cohorts separately (SVB fundraising 77%/254%; ChartMogul operating 13%/43%; High Alpha AI-era 185%/245%).
- **Gross margin:** displayed as source ranges; 40–70% sensitivity is an `[assumption]`, not a benchmark; no hidden margin applied to ARR.
- **Valuation/multiple:** default blank `[N]`; if post-money and round size are entered, implied multiple/dilution is scenario arithmetic, not a market median.
- **Readiness:** Today / Trust foundation / Enterprise controls / Audited — SOC 2 Type II. Enterprise share before Audited shows a warning, not a hard block. SOC 2 timing: quarter-scale process lift, one or two quarters `[assumption]` `[validate with Maple]`.

---

*Snapshot: 29 December 2026. Public sources only; no internal Maple information.*
