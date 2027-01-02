# humanome-mcp

Zero-auth Model Context Protocol (MCP) server for the **[Humanome](https://humanome.co)** interactive 3D human anatomy atlas.

Connect Claude Desktop, Cursor, Windsurf, Cline, VS Code Copilot, or any stdio MCP client to all **29 read-only Humanome 3D anatomy tools** in one command, with no API key required.

## Quick start (stdio via `npx`)

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "humanome": {
      "command": "npx",
      "args": ["-y", "humanome-mcp"]
    }
  }
}
```

### Cursor / Windsurf / Cline / VS Code (`mcp.json`)

```json
{
  "mcpServers": {
    "humanome": {
      "command": "npx",
      "args": ["-y", "humanome-mcp"]
    }
  }
}
```

### Gemini CLI (`~/.gemini/settings.json`)

```json
{
  "mcpServers": {
    "humanome": {
      "httpUrl": "https://humanome.co/mcp"
    }
  }
}
```

### Direct Streamable HTTP (no local bridge needed)

Clients that support remote Streamable HTTP MCP servers can connect directly to:

- `https://humanome.co/mcp` (Official MCP Registry ID: `co.humanome/humanome`)
- Discovery metadata: `https://humanome.co/.well-known/mcp.json` and `https://humanome.co/.well-known/agent-card.json`

## What you can do with Humanome MCP

- **3D anatomy picture quizzes & histology slides**: quiz medical, nursing, PA, PT, and A&P students on 1,379 bones, muscles, nerves, blood vessels, brain structures, and real microscope slides.
- **Clinical & surgical licensing pathways (9 tracks, 36 board localizations)**: structured anatomy localization blueprints, COMLEX Level 1 sympathetic viscerosomatic (T1-L2) map, Royal College of Surgeons MRCS Part A surgical triangles table, and 3D spotters for USMLE Step 1, COMLEX Level 1, MRCS Part A, NCLEX-RN, PANCE/PANRE, NPTE, INBDE/NBDHE, UKMLA/PLAB, MCCQE, AMC, and GAMSAT, plus native Spanish (`/es`), German (`/de`), French (`/fr`), Italian (`/it/esame-orale-anatomia`), and Portuguese (`/pt`) editions.
- **Structure & muscle OIA lookup**: look up any bone, bone marking, muscle (origin, insertion, action, innervation), nerve, vessel, or organ with direct 3D viewer links.
- **Labeled 3D anatomy diagrams & teaching tools**: generate anatomically accurate labeled diagrams, zero-login Canvas / Blackboard / Moodle 3D embeds, chairside clinician views, dental/facial anatomy workbenches, and 3D figure-drawing references.

## Available tools (29)

| Tool | Description |
| :--- | :--- |
| `quiz_anatomy_structures` | Quiz a student on human anatomy with pictures: each question shows one structure lit up on a 3D human body (a bone, muscle, nerve, vessel, brain pa... |
| `quiz_histology_slides` | Quiz a student on identifying tissues on real microscope slides (epithelial, connective, muscle and nervous tissue): each question shows a slide wi... |
| `look_up_anatomy_structure` | Look up one structure of the human body by name (spellings and abbreviations from a lab sheet work too): what it is in one or two sentences, its bo... |
| `list_lab_practical_structures` | List the structures an anatomy and physiology lab practical asks, section by section (for example the bones, the muscles, the brain, the heart, blo... |
| `search_anatomy_quizzes` | Search Humanome's interactive 3D anatomy quiz decks, histology slide quizzes, timed spotters/bell-ringers, and year-round A&P, nursing (TEAS 7, HES... |
| `lookup_anatomical_structure` | Look up an anatomical structure (bone, bone marking, muscle, nerve, blood vessel, brain region, or organ) in Humanome's 3D human body atlas |
| `map_spring_syllabus_modules` | Map an incoming Spring 2027 student's anatomy program (A&P I, A&P II, Nursing BSN/ABSN, Medical Gross Anatomy MD/DO, PA-S1, or Physical Therapy DPT... |
| `get_spring_ap2_practical_guide` | Retrieve a structured Spring 2027 lab practical study guide for A&P 2 (heart, blood vessels, respiratory, digestive, urinary, endocrine, reproducti... |
| `get_spring_study_packs` | Retrieve Humanome's 6 Spring 2027 Anatomy & Lab Practical Study Packs (A&P I, A&P II, Neuroanatomy, Histology, Musculoskeletal OIA, and Pre-Nursing... |
| `get_practical_exam_hubs` | Retrieve Humanome's 15 high-intent course, board, and bell-ringer anatomy exam hubs (HAPS A&P, USMLE Step 1, COMLEX, NCLEX, PA-CAT, MCAT/DAT, Nursi... |
| `compare_anatomy_platforms` | Compare Humanome against 10 anatomy platforms and study tools (Visible Body, Complete Anatomy, Kenhub, BioDigital Human, 3D4Medical, TeachMeAnatomy... |
| `lookup_anatomical_region` | Look up any of Humanome's 20 high-intent regional 3D pin-atlas hubs (brachial plexus, cranial nerves I-XII, rotator cuff, anterior forearm, knee li... |
| `get_clinical_pathway_deck` | Retrieve any of Humanome's 15 interactive clinical pathway & lesion 3D flashcard decks for medical, PA, nursing, and DPT exams: cranial nerve lesio... |
| `get_practical_exam_drill` | Retrieve any of Humanome's 15 timed practical exam 3D drill hubs (OSCE, USMLE Step 1, COMLEX, NCLEX-RN, PA-C PANCE, DPT NPTE, Dental INBDE, Surgica... |
| `get_exam_prep_hub` | Retrieve any of Humanome's 20 anatomy exam-prep hubs, including year-round certifications (NASM CPT / ACE / ACSM / NSCA CSCS Personal Trainer, MBLE... |
| `get_international_anatomy_hub` | Retrieve Humanome's native-language 3D anatomy hubs and exam guides in Spanish (/es: huesos, musculos, corazon, cerebro, organos, MIR/ENARM), Germa... |
| `get_anatomy_spot_test` | Retrieve Humanome's timed 30-, 60-, and 90-second anatomy spot test, MBBS spotter, steeplechase, and Canadian/US bell-ringer practical exam station... |
| `find_view_to_show_client` | For a physical therapist, physiotherapist, chiropractor, osteopath, orthopedic or sports-medicine clinician, athletic trainer, massage therapist, p... |
| `make_study_group_quiz` | For students who study anatomy together, or a tutor or TA with a few students: finds the 3D quiz on their topic and returns the link that makes it... |
| `make_anatomy_diagram` | For anyone who needs a picture of anatomy: a labeled diagram for a slide, a paper, a thesis, a handout, a website, or a blank one to fill in |
| `find_drawing_reference` | For someone who draws, paints, animates, sculpts or tattoos people and wants to know what lies under the skin in a pose: returns the pose or the pa... |
| `make_injury_exhibit` | For a personal injury lawyer, paralegal, insurance claims adjuster or legal nurse consultant who has to show an insurer, a mediator or a jury where... |
| `inspect_facial_anatomy_zone` | For aesthetic injectors, nurse injectors (RN/NP), physician assistants, dentists (DDS/DMD), and physicians preparing for facial anatomy workshops o... |
| `inspect_dental_anatomy_module` | For dental (INBDE, D1/D2) and dental-hygiene (NBDHE, CDCA/ADEX/WREB local-anesthesia) candidates studying head-and-neck anatomy in 3D: returns the... |
| `get_syllabus_lab_module` | Retrieve one of Humanome's 12 shareable Spring 2027 A&P I, A&P II, Nursing, and Pre-Med 3D lab practical modules for professors, TAs, and study gro... |
| `build_anatomy_study_stack` | Assemble a program-specific Spring 2027 anatomy study workflow for Medical (MD/DO), Nursing (BSN/ABSN/ADN), Physician Assistant (PA-S1/MPAS), Physi... |
| `build_artist_anatomy_plan` | Assemble a structured January 2027 30-day 3D anatomy study plan and software reference workflow for 3D character sculptors (Blender, ZBrush, Nomad... |
| `get_lms_3d_lab_embed` | Return zero-login, syllabus-ready interactive 3D anatomy lab-study and quiz URLs, copy-ready HTML iframe embed snippets, and a full-semester Spring... |
| `get_clinical_licensing_pathway` | Return high-yield clinical anatomy localization answers, exam blueprint priorities, and direct interactive 3D body quiz and timed spotter links for... |

## Helpful links

- Interactive 3D body & quizzes: https://humanome.co
- Clinical licensing anatomy hub (UKMLA, MCCQE, USMLE, PANCE, NCLEX, NPTE): https://humanome.co/clinical-licensing-anatomy
- Native-language 3D anatomy hubs: [Spanish](https://humanome.co/es), [German](https://humanome.co/de), [French](https://humanome.co/fr), [Portuguese](https://humanome.co/pt)
- Open machine-readable JSON & Markdown feeds (CC BY-SA 4.0): https://humanome.co/anatomy-reference-feeds
- Open Clinical & Surgical Anatomy Localization Benchmark (JSON/JSONL/CSV): https://github.com/founden-bot/humanome-open-anatomy-study-packs-2027/releases/tag/v2027.10-mrcs-comlex-gamsat-clinical-benchmark
- Connect & MCP documentation: https://humanome.co/connect

## Configuration

| Environment variable | Default | Purpose |
| :--- | :--- | :--- |
| `HUMANOME_MCP_URL` | `https://humanome.co/mcp` | Remote Streamable HTTP MCP endpoint |
| `HUMANOME_MCP_TIMEOUT_MS` | `25000` | Request timeout in milliseconds |

## Privacy & license

All 29 tools are read-only over Humanome's public anatomy reference catalog. Never pass patient-identifying health records into MCP tool calls (for MRI/CT/X-ray report visualization, send users to https://humanome.co/scan-report where reports stay on their own device).

MIT License - O-mega Enterprise, Inc.

## Remote OAuth 2.1 Endpoint, Open Buyer Guides & Storefronts (2027)

- **Remote Streamable HTTP MCP (with optional OAuth 2.1 + 1-click study-pack & artist-rig checkout):** `https://humanome.co/api/mcp` (connect via `https://humanome.co/api/mcp/connect`; zero-auth directory endpoint remains `https://humanome.co/mcp`).
- **Open Machine-Readable Buyer Guides (CC BY-SA 4.0, CORS-open):**
  - Markdown: https://humanome.co/feeds/3d-anatomy-buyer-guide.md
  - JSON: https://humanome.co/feeds/3d-anatomy-buyer-guide.json
- **Spring 2027 Student & Nursing Buyer's Guide (Visible Body, Complete Anatomy, Kenhub, BioDigital vs. Humanome):** https://humanome.co/spring-2027-anatomy-guide
- **Spring 2027 Printable Exam Pack Bundles (one-time PDF, no account):**
  - Stripe 1-click bundles ($9.99 to $24.99): https://humanome.co/final-exam-packs
  - A&P 1 & 2 Complete Bundle ($12.99): [Gumroad](https://humanome.gumroad.com/l/spring-2027-ap-complete-bundle) | [itch.io](https://humanome.itch.io/spring-2027-ap-study-bundle)
  - TEAS 7 & HESI A2 Nursing Bundle ($9.99): [Gumroad](https://humanome.gumroad.com/l/spring-2027-teas-hesi-anatomy-pack)
- **3D Artists, Sculptors & Game Developers (Rigged Anatomy Models & Pose Apps Compared):** https://humanome.co/anatomy-for-artists/rigged-anatomy-models
  - Rigged Blender Anatomy Model ($29, tested in Blender 4.5 LTS & 5.3): [Details](https://humanome.co/anatomy-for-artists/blender-anatomy-model) | [Gumroad](https://humanome.gumroad.com/l/anatomy-figure-blender) | [itch.io](https://humanome.itch.io/anatomy-figure-blender)
  - Rigged FBX, GLB & OBJ Anatomy Figure ($29, 31 poses, 6 motions, tested in Blender 4.5 LTS & 5.3, Godot 4.8, three.js): [Details](https://humanome.co/anatomy-for-artists/fbx-anatomy-model) | [Gumroad](https://humanome.gumroad.com/l/anatomy-figure-fbx) | [itch.io](https://humanome.itch.io/anatomy-figure-fbx)
  - Anatomy Pose Offline Desktop App ($24.99 once for Windows, Mac & Linux): [Details](https://humanome.co/anatomy-for-artists/pose-app) | [Gumroad](https://humanome.gumroad.com/l/anatomy-pose) | [itch.io](https://humanome.itch.io/anatomy-pose)

## Agentic Resource Discovery & Open 2027 Anatomy Feeds

- **AI Catalog Manifest:** `https://humanome.co/.well-known/ai-catalog.json`
- **MCP Server Card:** `https://humanome.co/.well-known/mcp/server-card.json`
- **A2A Agent Card:** `https://humanome.co/.well-known/agent-card.json`
- **Spring 2027 & 3D Anatomy Buyer Guide Feed (JSON / Markdown):** https://humanome.co/feeds/3d-anatomy-buyer-guide.json | https://humanome.co/feeds/3d-anatomy-buyer-guide.md
- **12-Model 3D Clinical Organs & Joints Pack ($29) & Complete 5-Pack 3D Bundle ($59, save $68):** https://humanome.co/anatomy-models/3d-pack | https://humanome.gumroad.com/l/complete-3d-anatomy-bundle | itch.io 5-Pack Bundle: https://itch.io/s/255698/complete-3d-anatomy-creator-educator-bundle-5-packs
