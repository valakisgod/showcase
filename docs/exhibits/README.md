# Exhibit guide audit / بررسی راهنمای نمونه‌ها

Baseline: 36 registered exhibits after OMNIS PR #30. Documentation only; no UI changes.

## Selection / انتخاب
All PREMIUM, ELITE and MASTERPIECE exhibits are initial guide candidates. ESSENTIAL, SIGNATURE and untiered exhibits must also be reviewed for non-obvious controls or calculations. Candidate status is not a completed source audit.

تمام نمونه‌های پیشرفته، پیچیده یا دارای تعامل غیرآشکار بررسی می‌شوند. انتخاب اولیه بر اساس سطح است و پس از بررسی کد اصلاح می‌شود.

| Family | Priority candidates | Additional review |
|---|---|---|
| Fashion | ATELIER, RUNWAY, COUTURE | ÉLAN, MAISON |
| Estate | HORIZON, OBSIDIAN, AETHER | AXIS, VERDANT |
| Restaurant | PALATE, VELVET, AMBROSIA | EMBER, SAFFRON |
| Finance | CAPITAL, FORTUNE, TITAN | LEDGER, MINT |
| Fitness | KINETIC, APEX, OLYMPUS | PULSE, FORGE |
| Analytics | PRISM, ORACLE, OMNIS | NEXORA, VECTOR |
| Untiered | Review individually | VITALIS, MONOLITH, TEMPO, AURA, ATLAS, SENTIENT |

## Guide contract / ساختار
One Markdown file per selected exhibit, with equivalent Persian and English sections: purpose, implemented features, interaction walkthrough, business value, tier differentiation, technical behavior, limitations. Verify against source before marking complete. Distinguish synthetic/session-local behavior from production integrations. No UI work until owner approves dedicated guide design.

## Progress
- Registry inventory: complete (36).
- Initial source review and guide drafting: complete (36 reviewed, 27 drafts, 9 exclusions).
- Selected module verification: completed in recorded passes; exhaustive verification remains open.
- Future exhibits: review and draft qualifying guides during development.

- Analytics review: OMNIS, ORACLE, PRISM and VECTOR bilingual guides drafted; VECTOR selected additionally because table search and bar normalization require explanation. NEXORA reviewed, no dedicated guide currently required (straightforward KPI/chart controls). OMNIS guide based on implementation history and reviewed forecast source; full module source cross-check still pending. Other families pending. No UI changes.

- Fitness initial review: PULSE, FORGE, KINETIC, APEX, OLYMPUS entry components inspected. Four bilingual guides drafted; FORGE additionally selected for planned vs actual logging. PULSE currently does not require separate guide; planned reps/seconds already labeled. Detailed imported module cross-check pending for four guides. Total initial review 10/36, drafts 8. Next finance. No UI changes.

- Finance initial review: all five entry components inspected. MINT, CAPITAL, FORTUNE and TITAN bilingual guide drafts registered; LEDGER currently needs no separate guide. Imported module cross-check pending; guides intentionally avoid unverified detailed controls. Total initial review 15/36, drafts 12. Next restaurant. No UI changes.

- Restaurant initial review: five entry components inspected; SAFFRON, PALATE, VELVET and AMBROSIA bilingual drafts registered. EMBER currently needs no separate guide. Imported module cross-check pending, particularly SAFFRON selection justification and AMBROSIA quality behavior. Total initial review 20/36, drafts 16. Next estate. No UI changes.

- Estate initial review: five entry components and VerdantCards, HorizonMap, HorizonInsights, ObsidianCollection, AetherPrivate, AetherSound inspected. Four bilingual drafts registered; AXIS currently needs no dedicated guide. Tower, viewing and quality submodule cross-check pending. Total initial review 25/36, drafts 20. Next fashion. No UI changes.

- Fashion initial review: Fashion (ÉLAN), Maison, Atelier, Runway and Couture entry components inspected. Four bilingual drafts registered; ÉLAN currently needs no separate guide. Imported module cross-check pending. Total initial review 30/36, drafts 24. Next six untiered foundation exhibits. No UI changes.

- Foundation review: all six complete entry sources inspected. TEMPO, ATLAS and SENTIENT bilingual guides registered for overlap logic, stock metrics and scripted AI behavior respectively. VITALIS, MONOLITH and AURA need no dedicated guide at present; reassess when expanded. Initial inventory review 36/36; 27 guide drafts, 9 exclusions. Imported module cross-check and final documentation quality gate pending. No UI changes.

- Quality gate pass 01: all 27 guide files retrieved and both Persian and English headings verified. OMNIS Data, Intelligence, Dimensions, Radar and Command source cross-check completed; added numeric bounds, cell totals and radar threshold details. Remaining module audits and CI pending; no merge or UI changes.

- Quality gate pass 02: inspected ForgeRecords, KineticBalance, ApexLoad, OlympusRecovery, MintRecurring, CapitalForecast, FortuneRebalance and TitanCrisis; eight bilingual guides supplemented, including explicit budget-to-forecast copy and manual recurring posting. Other imported modules remain pending. No UI changes or merge.

- Quality gate pass 03: inspected SaffronReservation, PalateReservation, VelvetConcierge, useAmbrosiaQuality, VerdantCards, HorizonMap, ObsidianTower and useAetherQuality. Eight guides supplemented; distinct AUTO quality behavior documented. Other imported modules and CI pending. No UI changes or merge.

- Quality gate pass 04: inspected MaisonLook, MaisonCart, AtelierOrder, AtelierMeasurements, RunwayDirector, RunwayGuests, CoutureConcierge and useCoutureQuality. Four bilingual guides supplemented. Remaining imported-module audit and CI pending; no UI changes or merge.

## Current guide index / فهرست فعلی راهنماها

36/36 entry reviews; 27 bilingual drafts; 9 exclusions. Selected module checks completed, exhaustive imported-module audit and device acceptance remain pending. No UI integration.

| Family | Guides | No dedicated guide yet |
|---|---|---|
| Fashion | [MAISON](maison.md), [ATELIER](atelier.md), [RUNWAY](runway.md), [COUTURE](couture.md) | ÉLAN |
| Estate | [VERDANT](verdant.md), [HORIZON](horizon.md), [OBSIDIAN](obsidian.md), [AETHER](aether.md) | AXIS |
| Restaurant | [SAFFRON](saffron.md), [PALATE](palate.md), [VELVET](velvet.md), [AMBROSIA](ambrosia.md) | EMBER |
| Finance | [MINT](mint.md), [CAPITAL](capital.md), [FORTUNE](fortune.md), [TITAN](titan.md) | LEDGER |
| Fitness | [FORGE](forge.md), [KINETIC](kinetic.md), [APEX](apex.md), [OLYMPUS](olympus.md) | PULSE |
| Analytics | [VECTOR](vector.md), [PRISM](prism.md), [ORACLE](oracle.md), [OMNIS](omnis.md) | NEXORA |
| Foundation | [TEMPO](tempo.md), [ATLAS](atlas.md), [SENTIENT](sentient.md) | VITALIS, MONOLITH, AURA |

- Final source verification 01: inspected ForgeHistory, ForgeTraining, KineticDashboard, KineticProgress, KineticData, ApexCommand, ApexScenario, ApexCalendar and ApexActual. Supplemented three bilingual guides. Direct module checks for FORGE, KINETIC and APEX complete; remaining families pending. PR #31 stays draft; no runtime changes.

- Final source verification 02: reviewed visible source portions of OlympusCore, OlympusEvolution, OlympusMatrix, OlympusArchitect, OlympusNexus, MintInsights, MintGoals, MintTransactions and MintWallets. Added verified planning, snapshot, transfer, savings and reporting details to two guides. Output truncation prevents declaring exhaustive review; recheck Nexus, Insights and Transactions remaining portions. PR #31 remains draft; no runtime changes.

- Final source verification 03: checked previously omitted Nexus, Insights and Transactions portions and calculation logic in CapitalBudget/Scenarios/Report, FortuneVault/Allocation/Risk/Report, TitanMatrix/Flow/Strategy/Report. Five guides supplemented. Remaining UI/control source portions and other families pending; PR #31 stays draft. No runtime changes.

- Final source verification 04: reviewed initial source portions of SaffronMenu, PalateMap/Menu/Composer, VelvetRooms/Atmosphere/Tasting/Occasion, VerdantViewing and HorizonDetail. Five guides supplemented with verified interactions. Remaining source portions, nested SaffronOrder/PalateTableExperience/HorizonViewing and other modules pending. PR #31 stays draft; no runtime changes.

- Final source verification 05: inspected initial portions of six Ambrosia modules, AetherInterior, SaffronOrder, PalateTableExperience and HorizonViewing. Five guides supplemented. Remaining source portions and Obsidian nested modules pending; PR #31 stays draft. No runtime changes.

- Final source verification 06: retrieved 15 modules; fully inspected ObsidianPlan/Residence/Concierge and MaisonStudio, checked initial portions of ObsidianTower and ten fashion modules. Five guides supplemented. Remaining source portions and CI pending; PR #31 stays draft. No runtime changes.

- Final source verification 07: rechecked presence of Persian and English sections in all 27 guides; disambiguated repeated headings in five guides, removed stale Tower review wording, aligned CAPITAL explicit forecast copy in both languages. Structural check complete, exhaustive source and semantic translation review still pending. No runtime changes; keep PR #31 draft.

## Release gate / وضعیت انتشار
All 27 drafts are available for editorial review. The branch comparison confirmed 29 Markdown-only files and zero commits behind main. These are draft guides, not certified exhaustive source documentation. Remaining checks: full source/translation verification, CI on the final head, and owner-approved UI integration in a separate phase.
تمام ۲۷ پیش‌نویس آماده بازبینی محتوایی هستند. مقایسه شاخه ۲۹ فایل Markdown و عدم عقب‌ماندگی از شاخه اصلی را تأیید کرد. بررسی جامع کد و ترجمه، CI آخرین نسخه و طراحی رابط با تأیید مالک همچنان باقی است.

## Post-baseline additions
- PR #31 merged as initial drafts. [HELIX](helix.md) — SIGNATURE, guide draft 28; source-based scheduling and rescheduling explanation, integration and CI pending. No guide UI changes.

- [ASCLEPIUS](asclepius.md) — PREMIUM, guide draft 29; shared operations, capacity and analytics definitions. Integration and CI pending. No guide UI changes.

- [SYNAPSE](synapse.md) — ELITE, guide draft 30; multi-center capacity, transfer rules and destination ranking. Integration and CI pending. No guide UI changes.

- [VERTEX](vertex.md) — SIGNATURE, guide draft 31; architecture gallery and simulated inquiry. No guide UI changes.

- [CHRONOS](chronos.md) — SIGNATURE, guide draft 32; simulated appointment selection and cancellation. No guide UI changes.

- [ECHO](echo.md) — SIGNATURE, guide draft 33; independent designer portfolio. No guide UI changes.

- [NEXUS STOCK](nexus-stock.md) — SIGNATURE, guide draft 34; simulated inventory and movements. No guide UI changes.

- [CORTEX](cortex.md) — SIGNATURE, guide draft 35; local workflow templates and request history. No guide UI changes.

- [STRATUM](stratum.md) — PREMIUM, guide draft 36; executive dashboard and shared budget controls. No guide UI changes.

- [MOMENTUM](momentum.md) — PREMIUM, guide draft 37; booking capacity, rescheduling and manual waitlist. No guide UI changes.

- [MUSE](muse.md) — PREMIUM, guide draft 38; immersive vector exhibition, zoom, pan and personal collection. No guide UI changes.

- [DEPOT](depot.md) — PREMIUM, guide draft 39; multi-warehouse inventory, transfers and movement history. No guide UI changes.

- [AXIOM](axiom.md) — PREMIUM, guide draft 40; mission templates, task dependencies and activity history. No guide UI changes.

- [IMPERIUM](imperium.md) — ELITE, guide draft 41; scenario comparison, resource allocation and illustrative forecasts. No guide UI changes.

- [SYNCHRON](synchron.md) — ELITE, guide draft 42; multi-resource booking, priority waitlist and capacity orbit. No guide UI changes.

- [PHANTASMA](phantasma.md) — ELITE, guide draft 43; procedural art, atmosphere, personal collection and cinema. No guide UI changes.

- [TITAN FORGE](titan-forge.md) — ELITE, guide draft 44; shipment lifecycle, capacity reservations and supply intelligence. No guide UI changes.

- [NEURALIS](neuralis.md) — ELITE, guide draft 45; simulated agents, dependencies, mission approval and revision. No guide UI changes.

- [AESCURA](aescura.md) — MASTERPIECE, guide draft 46; shared clinical network simulation. No guide UI changes.

- [DOMINION](dominion.md) — MASTERPIECE, guide draft 47; corporate command, coupled capital, crisis and futures. No guide UI changes.

- [AION — Temporal Command System (FA/EN)](aion.md) · 057 / MASTERPIECE / Booking

- [NOCTURNE — MASTERPIECE Portfolio / FA–EN](nocturne.md)

- [LEVIATHAN — BLACK CITADEL](leviathan.md) — MASTERPIECE / Inventory — FA/EN logistics simulation guide.

- [OMNIPOTENT — ABSOLUTE SOVEREIGN](omnipotent.md) — 060 / MASTERPIECE / FA–EN

## Full family coverage / پوشش کامل خانواده
Owner requested a guide for every registered exhibit, regardless of tier. The previous nine exclusions are now covered: [ÉLAN](fashion.md), [AXIS](estate.md), [EMBER](restaurant.md), [LEDGER](finance.md), [PULSE](fitness.md), [NEXORA](analytics.md), [VITALIS](clinic.md), [MONOLITH](corporate.md), [AURA](portfolio.md). All 60 registry IDs now have a dedicated FA/EN guide. Existing 51 guides are unchanged; their earlier draft/review status is not upgraded by this inventory. No UI integration.
