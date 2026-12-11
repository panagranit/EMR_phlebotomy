/* ClinicalLab EMR — Phlebotomy Training Chart (offline, no dependencies) */
(function () {
  "use strict";

  var STORE_KEY = "clinicallab-emr-phlebotomy-v1";

  /* ======================================================================
     MOCK PATIENT DATA (fictional)
     ====================================================================== */
  var PATIENTS = [
    {
      id: "lopez",
      name: "Maria Lopez",
      initials: "ML",
      dob: "1972-03-14",
      sex: "Female",
      pronouns: "she/her",
      mrn: "MRN-0048217",
      encounter: "ENC-2026-118842",
      language: "Spanish",
      interpreterNeeded: true,
      tabSub: "Interpreter needed · CBC/CMP · Fasting",
      scenario: {
        title: "Morning fasting labs — CBC & CMP",
        paragraphs: [
          "Maria Lopez, a Spanish-speaking patient, arrives at the outpatient lab in the morning for a fasting CBC and CMP. She presents her photo ID, which matches the chart, and her full name and date of birth are confirmed through a qualified Spanish interpreter (LanguageLine ID #4421).",
          "Asked about fasting, the patient reports that her last meal was 10 hours ago and that she has had only water since then.",
          "The venipuncture is completed cleanly on the first attempt from the right antecubital vein using a 21G ETS. Both the lavender EDTA tube and the gold SST are filled to their required volumes, and the patient tolerates the draw well.",
          "At check-out, her insurance is verified and there is a $0 copay."
        ]
      },
      address: "142 Bloomfield Ave, Apt 3B, Montclair, NJ",
      phone: "(973) 555-0142",
      allergies: "No known drug allergies",
      alert: null,
      note: null,
      orders: {
        orderId: "LAB-26-554120",
        provider: "Dr. Elena Ruiz, MD (Internal Medicine)",
        priority: "Routine",
        ordered: "Dec 10, 2026 16:20",
        fasting: "required",
        fastingDetail: "Fasting required (8–12 hours)",
        items: [
          {
            key: "cbc",
            name: "CBC with Differential",
            code: "CPT 85025",
            tubes: [{ name: "Lavender top", additive: "K2-EDTA", color: "#8b5fbf", ood: 6 }],
            volume: "2.0 mL",
            volumeNote: "Minimum fill per tube; mix 8–10 gentle inversions."
          },
          {
            key: "cmp",
            name: "Comprehensive Metabolic Panel (CMP)",
            code: "CPT 80053",
            tubes: [
              { name: "Gold SST", additive: "Clot activator + gel", color: "#d4a72c", ood: 4 },
              { name: "or Mint Green PST", additive: "Lithium heparin + gel", color: "#5fbf8f", ood: 5 }
            ],
            volume: "3.0 mL",
            volumeNote: "Allow SST to clot 30 min before centrifugation."
          }
        ]
      },
      poc: null,
      insurance: {
        payer: "Horizon NJ Health (Medicaid HMO)",
        memberId: "HNJ-7732019",
        flag: "Verified",
        flagTone: "ok",
        flagDetail: "Eligibility verified Dec 10, 2026 · $0 copay (Medicaid)",
        copayExpected: "$0.00"
      }
    },
    {
      id: "whitfield",
      name: "James Whitfield",
      initials: "JW",
      dob: "1958-11-02",
      sex: "Male",
      pronouns: "he/him",
      mrn: "MRN-0031906",
      encounter: "ENC-2026-118907",
      language: "English",
      interpreterNeeded: false,
      tabSub: "Difficult stick · Blood culture",
      scenario: {
        title: "STAT blood cultures — difficult stick",
        paragraphs: [
          "James Whitfield arrives for STAT blood cultures, to be collected in aerobic and anaerobic bottles. His photo ID is checked and two identifiers are confirmed. The chart notes a latex allergy and a history of difficult sticks and vasovagal reactions.",
          "Strict skin antisepsis is performed with chlorhexidine, and the site is allowed to dry completely before the needle is inserted.",
          "The first attempt is unsuccessful. The second attempt succeeds in the left hand using a 23G butterfly, and an adequate volume (8–10 mL per bottle) is collected.",
          "During the draw the patient becomes diaphoretic and lightheaded. The phlebotomy chair is reclined and a cold compress is applied. He recovers fully after 10 minutes and is discharged.",
          "The secondary coverage flag is reviewed, and there is a $0 copay."
        ]
      },
      address: "27 Walnut St, Nutley, NJ",
      phone: "(973) 555-0188",
      allergies: "Latex (use nitrile gloves)",
      alert: {
        title: "DIFFICULT STICK / HISTORY OF VASOVAGAL REACTION",
        text: "Fragile veins; fainted during venipuncture in 2024. Seat patient in reclined phlebotomy chair, have cold compress and ammonia inhalant available, observe 10–15 min after draw."
      },
      note: null,
      orders: {
        orderId: "LAB-26-554366",
        provider: "Dr. Samuel Okafor, MD (Emergency Department)",
        priority: "STAT",
        ordered: "Dec 11, 2026 07:45",
        fasting: "not-required",
        fastingDetail: "Fasting not required",
        items: [
          {
            key: "bcx",
            name: "Blood Culture × 2 (Aerobic & Anaerobic bottles)",
            code: "CPT 87040",
            tubes: [
              { name: "Aerobic bottle", additive: "Culture media (blue cap)", color: "#3b82c4", ood: 1 },
              { name: "Anaerobic bottle", additive: "Culture media (purple cap)", color: "#7a4fa3", ood: 1 }
            ],
            volume: "8–10 mL per bottle",
            volumeNote: "16–20 mL total. STRICT skin antisepsis: chlorhexidine, 30-sec friction scrub, allow to dry completely. Do not palpate site after prep."
          }
        ]
      },
      poc: null,
      insurance: {
        payer: "Aetna Medicare Advantage",
        memberId: "AET-MA-5520184",
        flag: "Secondary Coverage",
        flagTone: "info",
        flagDetail: "Primary: Aetna Medicare Advantage · Secondary: Horizon BCBS supplement (HBC-2210773)",
        copayExpected: "$0.00"
      }
    },
    {
      id: "rahman",
      name: "Aisha Rahman",
      initials: "AR",
      dob: "1965-07-22",
      sex: "Female",
      pronouns: "she/her",
      mrn: "MRN-0055371",
      encounter: "ENC-2026-118955",
      language: "English",
      interpreterNeeded: false,
      tabSub: "Min-volume tube · HgbA1c · POC A1c",
      scenario: {
        title: "HgbA1c with POC A1c — minimum-volume tube",
        paragraphs: [
          "Aisha Rahman arrives for an HgbA1c and a point-of-care (POC) A1c. The order calls for a minimum-volume tube. Her photo ID and two identifiers are verified.",
          "A single-attempt draw is performed from the left antecubital vein using a 22G ETS into a low-volume lavender EDTA tube, which is filled to the minimum volume line. The patient tolerates the draw well.",
          "The POC A1c reads 11.4%, which is in the critical range (critical ≥ 10.0%). The result is immediately reported by phone to the ordering provider, Dr. Priya Shah, MD, and read-back is verified.",
          "The prior authorization flag is reviewed, and a $30 copay is collected."
        ]
      },
      address: "9 Oakridge Rd, Clifton, NJ",
      phone: "(973) 555-0173",
      allergies: "No known drug allergies",
      alert: null,
      note: {
        title: "MINIMUM-VOLUME TUBE REQUIRED",
        text: "Small, fragile veins. Use pediatric/low-volume 0.5–1.0 mL Lavender EDTA tube (or microtainer) for HgbA1c. Do not use a standard 4 mL EDTA tube."
      },
      orders: {
        orderId: "LAB-26-554402",
        provider: "Dr. Priya Shah, MD (Endocrinology)",
        priority: "Routine",
        ordered: "Dec 10, 2026 11:05",
        fasting: "not-required",
        fastingDetail: "Fasting not required for HgbA1c",
        items: [
          {
            key: "a1c",
            name: "Hemoglobin A1c (HgbA1c)",
            code: "CPT 83036",
            tubes: [{ name: "Low-volume Lavender", additive: "K2-EDTA · 0.5–1.0 mL min-volume tube", color: "#8b5fbf", ood: 6 }],
            volume: "0.5–1.0 mL",
            volumeNote: "Minimum-volume tube; fill to the indicated line."
          }
        ],
        poc: { name: "POC Hemoglobin A1c (fingerstick)", code: "CPT 83036-QW" }
      },
      poc: {
        name: "POC Hemoglobin A1c",
        units: "%",
        refLow: 4.0,
        refHigh: 5.6,
        criticalHigh: 10.0,
        sample: "11.4",
        refText: "4.0–5.6 % (normal) · Critical ≥ 10.0 %"
      },
      insurance: {
        payer: "UnitedHealthcare Choice Plus",
        memberId: "UHC-904412776",
        flag: "Prior Auth Needed",
        flagTone: "warn",
        flagDetail: "POC testing requires prior authorization on file; lab HgbA1c authorized. Collect $30 specialist copay.",
        copayExpected: "$30.00"
      }
    }
  ];

  var SITES = ["Left Antecubital (AC)", "Right Antecubital (AC)", "Left Hand", "Right Hand", "Left Forearm", "Right Forearm", "Heel / Fingerstick"];
  var GAUGES = ["21G", "22G", "23G", "25G"];
  var DEVICES = [["ETS", "ETS (Evacuated tube)"], ["Syringe", "Syringe"], ["Butterfly", "Butterfly (winged)"]];
  var ATTEMPTS = ["1", "2", "3+"];
  var COMPLICATIONS = ["None", "Difficult Stick", "Hematoma", "Diaphoresis", "Hemolysis Risk", "Syncope / Near-Syncope", "Short Draw"];
  var REACTIONS = ["Tolerated Well", "Anxious", "Lightheaded / Diaphoretic", "Vasovagal / Fainted", "Refused / Stopped"];

  /* ======================================================================
     STATE
     ====================================================================== */
  function blankEntry() {
    return {
      idStatus: "", twoIds: false,
      interpUsed: "", interpService: "",
      fastingCheck: "", hoursFasted: "",
      tubeConfirmed: {}, volumeConfirmed: {}, antisepsis: false,
      site: "", gauge: "", device: "", attempts: "",
      complications: [], reaction: "", intervention: "", drawNotes: "", collectedAt: "",
      pocNA: false, pocValue: "", pocTime: "", pocStatus: "",
      critical: false, critTime: "", reportedTo: "", reportedRole: "", readback: false,
      copay: "", copayAmount: "", insuranceReviewed: false,
      ehrComplete: false, initials: "", completedAt: "", handoff: "",
      overrides: {}, instructorComment: ""
    };
  }

  function demoEntry(pid) {
    var e = blankEntry();
    e.idStatus = "verified"; e.twoIds = true;
    e.site = "Right Antecubital (AC)"; e.attempts = "1"; e.complications = ["None"]; e.reaction = "Tolerated Well";
    e.gauge = "21G"; e.device = "ETS";
    e.collectedAt = "2026-12-11T08:42";
    e.insuranceReviewed = true; e.ehrComplete = true; e.completedAt = "2026-12-11T08:55";
    if (pid === "lopez") {
      e.interpUsed = "yes"; e.interpService = "LanguageLine video interpreter ID #4482013 (Spanish)";
      e.fastingCheck = "yes"; e.hoursFasted = "11";
      e.tubeConfirmed = { cbc: true, cmp: true }; e.volumeConfirmed = { cbc: true, cmp: true };
      e.pocNA = true;
      e.copay = "na"; e.copayAmount = "0.00"; e.initials = "ST";
      e.drawNotes = "Patient identified via interpreter; two identifiers confirmed. Gold SST drawn before lavender EDTA per order of draw.";
      e.handoff = "Gold SST and lavender EDTA labeled at bedside and sent to chemistry/hematology.";
    } else if (pid === "whitfield") {
      e.gauge = "23G"; e.device = "Butterfly"; e.attempts = "2";
      e.complications = ["Difficult Stick", "Diaphoresis"]; e.reaction = "Lightheaded / Diaphoretic";
      e.intervention = "Reclined chair, cool cloth to forehead, juice offered; observed 15 min, symptoms resolved. RN notified.";
      e.antisepsis = true; e.tubeConfirmed = { bcx: true }; e.volumeConfirmed = { bcx: true };
      e.pocNA = true;
      e.copay = "na"; e.copayAmount = "0.00"; e.initials = "ST";
      e.drawNotes = "Second attempt successful with 23G butterfly. Aerobic bottle filled first (~9 mL), anaerobic ~9 mL. Latex-free supplies used.";
      e.handoff = "Blood culture bottles labeled with collection time and sent to microbiology STAT.";
    } else if (pid === "rahman") {
      e.site = "Left Hand"; e.gauge = "23G"; e.device = "Butterfly";
      e.tubeConfirmed = { a1c: true }; e.volumeConfirmed = { a1c: true };
      e.pocValue = "11.4"; e.pocTime = "2026-12-11T09:05"; e.pocStatus = "critical";
      e.critical = true; e.critTime = "2026-12-11T09:08";
      e.reportedTo = "Dr. Priya Shah"; e.reportedRole = "Ordering provider (MD)"; e.readback = true;
      e.copay = "collected"; e.copayAmount = "30.00"; e.initials = "ST";
      e.drawNotes = "Low-volume 1.0 mL lavender EDTA tube used via 23G butterfly from left hand; filled to line.";
      e.handoff = "Critical POC A1c reported to Dr. Shah with read-back; prior auth flag noted for billing.";
    }
    return e;
  }

  var state = { current: "lopez", instructor: false, showOverrides: false, scenarioOpen: true, entries: {} };
  PATIENTS.forEach(function (p) { state.entries[p.id] = blankEntry(); });

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (saved && saved.entries) {
        PATIENTS.forEach(function (p) {
          if (saved.entries[p.id]) state.entries[p.id] = Object.assign(blankEntry(), saved.entries[p.id]);
        });
      }
      if (saved && saved.current && byId(saved.current)) state.current = saved.current;
      if (saved && typeof saved.instructor === "boolean") state.instructor = saved.instructor;
      if (saved && typeof saved.showOverrides === "boolean") state.showOverrides = saved.showOverrides;
      if (saved && typeof saved.scenarioOpen === "boolean") state.scenarioOpen = saved.scenarioOpen;
    } catch (err) { /* storage unavailable (e.g. blocked) — continue without persistence */ }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (err) { /* ignore */ }
    var ind = document.getElementById("save-indicator");
    if (ind) ind.textContent = "Saved " + new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }

  function byId(id) { for (var i = 0; i < PATIENTS.length; i++) if (PATIENTS[i].id === id) return PATIENTS[i]; return null; }
  function patient() { return byId(state.current); }
  function entry(pid) { return state.entries[pid || state.current]; }

  /* ======================================================================
     HELPERS
     ====================================================================== */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(iso) {
    var p = iso.split("-");
    return p[1] + "/" + p[2] + "/" + p[0];
  }
  function age(iso) {
    var b = new Date(iso + "T00:00:00"), t = new Date();
    var a = t.getFullYear() - b.getFullYear();
    var m = t.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && t.getDate() < b.getDate())) a--;
    return a;
  }
  function nowLocal() {
    var d = new Date(), pad = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function fmtDT(v) {
    if (!v) return "—";
    var d = new Date(v);
    if (isNaN(d.getTime())) return v;
    return d.toLocaleString([], { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
  }
  function filled(v) { return typeof v === "string" ? v.trim().length > 0 : !!v; }

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* Small UI builders */
  function seg(field, options, current, label) {
    return '<div class="seg" role="group" aria-label="' + esc(label) + '">' + options.map(function (o) {
      var val = Array.isArray(o) ? o[0] : o, text = Array.isArray(o) ? o[1] : o;
      var on = current === val;
      return '<button type="button" class="seg-btn" data-seg="' + field + '" data-value="' + esc(val) + '" aria-pressed="' + on + '"><span class="check" aria-hidden="true">✓</span>' + esc(text) + "</button>";
    }).join("") + "</div>";
  }
  function chips(field, options, selected) {
    return '<div class="seg" role="group" aria-label="' + esc(field) + '">' + options.map(function (o) {
      var on = selected.indexOf(o) !== -1;
      return '<button type="button" class="chip" data-chip="' + field + '" data-value="' + esc(o) + '" aria-pressed="' + on + '"><span class="check" aria-hidden="true">✓</span>' + esc(o) + "</button>";
    }).join("") + "</div>";
  }
  function checkbox(field, label, checked, extraClass, data) {
    return '<label class="check-row ' + (extraClass || "") + '"><input type="checkbox" data-check="' + field + '"' + (data || "") + (checked ? " checked" : "") + "><span>" + label + "</span></label>";
  }
  function dtInput(field, value, label) {
    return '<div class="input-row"><input type="datetime-local" class="input" data-field="' + field + '" value="' + esc(value) + '" aria-label="' + esc(label) + '">' +
      '<button type="button" class="btn btn-secondary now-btn" data-now="' + field + '">Now</button></div>';
  }
  function selectField(field, options, current, placeholder) {
    return '<select class="input" data-field="' + field + '" aria-label="' + esc(placeholder) + '"><option value="">' + esc(placeholder) + "</option>" +
      options.map(function (o) { return '<option value="' + esc(o) + '"' + (current === o ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>";
  }
  function tubeIcon(color) {
    return '<span class="tube-icon" aria-hidden="true"><span class="cap" style="background:' + color + '"></span><span class="body-tube"></span></span>';
  }
  function sectionHead(num, title, sub, status) {
    var cls = status.done === status.total ? "complete" : (status.done > 0 ? "partial" : "");
    return '<div class="card-head"><span class="card-num">' + num + '</span><div><h2 class="card-title">' + esc(title) + '</h2><p class="card-sub">' + esc(sub) + '</p></div>' +
      '<span class="status-chip ' + cls + '" data-section-status="' + num + '">' + (status.done === status.total ? "✓ Complete" : status.done + " / " + status.total + " documented") + "</span></div>";
  }

  /* ======================================================================
     SCORING CRITERIA
     ====================================================================== */
  function flowsheetComplete(e) { return filled(e.site) && filled(e.gauge) && filled(e.device) && filled(e.attempts) && e.complications.length > 0 && filled(e.reaction); }
  function billingComplete(e) { return filled(e.copay) && (e.copay !== "collected" || filled(e.copayAmount)) && e.insuranceReviewed; }
  function ehrSigned(e) { return e.ehrComplete && filled(e.initials) && filled(e.completedAt); }
  function pocStatusFor(p, v) {
    var n = parseFloat(v);
    if (isNaN(n) || !p.poc) return "";
    if (n >= p.poc.criticalHigh) return "critical";
    if (n > p.poc.refHigh || n < p.poc.refLow) return "abnormal";
    return "normal";
  }

  var CRITERIA = {
    lopez: [
      { sec: "1 · Demographics & Identification", label: "Photo ID verified", test: function (e) { return e.idStatus === "verified"; } },
      { sec: "1 · Demographics & Identification", label: "Two patient identifiers confirmed", test: function (e) { return e.twoIds; } },
      { sec: "1 · Demographics & Identification", label: "Interpreter documented (used + ID/service)", test: function (e) { return e.interpUsed === "yes" && filled(e.interpService); }, hint: "Spanish-speaking patient — record interpreter use and ID" },
      { sec: "2 · Active Orders", label: "Fasting verified with hours fasted (8–12 h)", test: function (e) { var h = parseFloat(e.hoursFasted); return e.fastingCheck === "yes" && !isNaN(h) && h >= 8; } },
      { sec: "2 · Active Orders", label: "CBC / CMP tube type confirmed", test: function (e) { return e.tubeConfirmed.cbc && e.tubeConfirmed.cmp; } },
      { sec: "2 · Active Orders", label: "CBC / CMP minimum volume confirmed", test: function (e) { return e.volumeConfirmed.cbc && e.volumeConfirmed.cmp; } },
      { sec: "3 · Draw Flowsheet", label: "Collection site, gauge & device recorded", test: function (e) { return filled(e.site) && filled(e.gauge) && filled(e.device); } },
      { sec: "3 · Draw Flowsheet", label: "Attempts & complications recorded", test: function (e) { return filled(e.attempts) && e.complications.length > 0; } },
      { sec: "3 · Draw Flowsheet", label: "Patient reaction & collection time recorded", test: function (e) { return filled(e.reaction) && filled(e.collectedAt); } },
      { sec: "4 · Results", label: "POC marked N/A (no POC ordered)", test: function (e) { return e.pocNA; } },
      { sec: "5 · Communication / Billing", label: "Copay status recorded", test: function (e) { return filled(e.copay); } },
      { sec: "5 · Communication / Billing", label: "Insurance flag reviewed", test: function (e) { return e.insuranceReviewed; } },
      { sec: "5 · Communication / Billing", label: "EHR entry signed off (initials + time)", test: ehrSigned }
    ],
    whitfield: [
      { sec: "1 · Demographics & Identification", label: "Photo ID verified", test: function (e) { return e.idStatus === "verified"; } },
      { sec: "1 · Demographics & Identification", label: "Two patient identifiers confirmed", test: function (e) { return e.twoIds; } },
      { sec: "2 · Active Orders", label: "Blood culture bottles / tube confirmed", test: function (e) { return !!e.tubeConfirmed.bcx; } },
      { sec: "2 · Active Orders", label: "Blood culture volume (8–10 mL/bottle) confirmed", test: function (e) { return !!e.volumeConfirmed.bcx; } },
      { sec: "2 · Active Orders", label: "Strict skin antisepsis confirmed", test: function (e) { return e.antisepsis; } },
      { sec: "3 · Draw Flowsheet", label: "Collection site recorded", test: function (e) { return filled(e.site); } },
      { sec: "3 · Draw Flowsheet", label: "Needle gauge & device recorded (e.g., 23G butterfly)", test: function (e) { return filled(e.gauge) && filled(e.device); } },
      { sec: "3 · Draw Flowsheet", label: "Number of attempts recorded", test: function (e) { return filled(e.attempts); } },
      { sec: "3 · Draw Flowsheet", label: "Complications include Difficult Stick & Diaphoresis", test: function (e) { return e.complications.indexOf("Difficult Stick") !== -1 && e.complications.indexOf("Diaphoresis") !== -1; } },
      { sec: "3 · Draw Flowsheet", label: "Patient reaction documented", test: function (e) { return filled(e.reaction); } },
      { sec: "3 · Draw Flowsheet", label: "Intervention / response documented", test: function (e) { return filled(e.intervention); }, hint: "Describe positioning, cooling, observation, notification" },
      { sec: "4 · Results", label: "POC marked N/A (no POC ordered)", test: function (e) { return e.pocNA; } },
      { sec: "5 · Communication / Billing", label: "Copay status & insurance flag reviewed", test: billingComplete },
      { sec: "5 · Communication / Billing", label: "EHR entry signed off (initials + time)", test: ehrSigned }
    ],
    rahman: [
      { sec: "1 · Demographics & Identification", label: "Photo ID verified", test: function (e) { return e.idStatus === "verified"; } },
      { sec: "1 · Demographics & Identification", label: "Two patient identifiers confirmed", test: function (e) { return e.twoIds; } },
      { sec: "2 · Active Orders", label: "Min-volume HgbA1c tube confirmed", test: function (e) { return !!e.tubeConfirmed.a1c; } },
      { sec: "2 · Active Orders", label: "Minimum volume (0.5–1.0 mL) confirmed", test: function (e) { return !!e.volumeConfirmed.a1c; } },
      { sec: "3 · Draw Flowsheet", label: "Draw flowsheet complete (site, gauge, device, attempts, complications, reaction)", test: flowsheetComplete },
      { sec: "3 · Draw Flowsheet", label: "Collection time recorded", test: function (e) { return filled(e.collectedAt); } },
      { sec: "4 · Results", label: "POC A1c result entered", test: function (e) { return filled(e.pocValue) && filled(e.pocTime); } },
      { sec: "4 · Results", label: "POC A1c status set to Critical", test: function (e, p) { return e.pocStatus === "critical" && pocStatusFor(p, e.pocValue) === "critical"; }, hint: "11.4 % is ≥ 10.0 % critical threshold" },
      { sec: "4 · Results", label: "Critical value flag set", test: function (e) { return e.critical; } },
      { sec: "4 · Results", label: "Critical value timestamp recorded", test: function (e) { return e.critical && filled(e.critTime); } },
      { sec: "4 · Results", label: "Reported to (provider & role) documented", test: function (e) { return filled(e.reportedTo) && filled(e.reportedRole); } },
      { sec: "4 · Results", label: "Read-back verified", test: function (e) { return e.readback; } },
      { sec: "5 · Communication / Billing", label: "Copay status & insurance flag reviewed", test: billingComplete },
      { sec: "5 · Communication / Billing", label: "EHR entry signed off (initials + time)", test: ehrSigned }
    ]
  };

  function evaluate(pid) {
    var p = byId(pid), e = entry(pid);
    var items = CRITERIA[pid].map(function (c, i) {
      var auto = !!c.test(e, p);
      var ov = !!e.overrides[i];
      return { idx: i, sec: c.sec, label: c.label, hint: c.hint, auto: auto, override: ov, met: auto || ov };
    });
    var met = items.filter(function (x) { return x.met; }).length;
    return { items: items, met: met, total: items.length, pct: Math.round(met / items.length * 100) };
  }

  /* Section completeness chips (always visible, neutral) */
  function sectionStatus(pid) {
    var ev = evaluate(pid), groups = {};
    ev.items.forEach(function (it) {
      var n = it.sec.charAt(0);
      groups[n] = groups[n] || { done: 0, total: 0 };
      groups[n].total++; if (it.met) groups[n].done++;
    });
    return groups;
  }

  /* ======================================================================
     RENDER: TABS
     ====================================================================== */
  function renderTabs() {
    var nav = document.getElementById("patient-tabs");
    nav.innerHTML = PATIENTS.map(function (p, i) {
      var ev = evaluate(p.id);
      var sel = p.id === state.current;
      var dot = state.instructor ? '<span class="tab-dot' + (ev.met === ev.total ? " done" : "") + '">' + ev.pct + "%</span>" : "";
      return '<button type="button" class="patient-tab" role="tab" id="tab-' + p.id + '" aria-selected="' + sel + '" aria-controls="chart" data-patient="' + p.id + '" tabindex="' + (sel ? "0" : "-1") + '">' +
        '<span class="tab-avatar">' + esc(p.initials) + '</span><span><span class="tab-name">' + esc(p.name) + '</span><span class="tab-sub">' + esc(p.tabSub) + "</span></span>" + dot + "</button>";
    }).join("");
  }

  /* ======================================================================
     RENDER: CHART
     ====================================================================== */
  function renderChart() {
    var p = patient(), e = entry();
    var st = sectionStatus(p.id);
    var html = "";

    html += '<div class="section-nav" aria-label="Chart sections">' +
      [["sec1", "Demographics"], ["sec2", "Active Orders"], ["sec3", "Draw Flowsheet"], ["sec4", "Results"], ["sec5", "Communication / Billing"]].map(function (s, i) {
        return '<a href="#' + s[0] + '"><span class="num">' + (i + 1) + "</span>" + s[1] + "</a>";
      }).join("") + '<span class="save-indicator" id="save-indicator">Entries save automatically</span></div>';

    html += renderScenario(p);
    html += renderDemographics(p, e, st["1"]);
    html += renderOrders(p, e, st["2"]);
    html += renderFlowsheet(p, e, st["3"]);
    html += renderResults(p, e, st["4"]);
    html += renderBilling(p, e, st["5"]);
    document.getElementById("chart").innerHTML = html;
  }

  /* ---------- Student Scenario Card ---------- */
  function renderScenario(p) {
    var open = state.scenarioOpen;
    var h = '<section class="scenario' + (open ? "" : " collapsed") + '" id="scenario-card" aria-labelledby="scenario-title">';
    h += '<div class="scenario-head"><div class="scenario-icon" aria-hidden="true">📋</div><div class="scenario-titles">' +
      '<div class="scenario-kicker">Case Outline — Practice Scenario</div>' +
      '<h2 class="scenario-title" id="scenario-title">Student Scenario Brief · ' + esc(p.name) + '</h2>' +
      '</div><button type="button" class="btn scenario-toggle" id="btn-scenario" aria-expanded="' + open + '" aria-controls="scenario-body">' +
      (open ? '<span aria-hidden="true">▴</span> Hide Scenario' : '<span aria-hidden="true">▾</span> Show Scenario') + '</button></div>';
    h += '<div class="scenario-body" id="scenario-body"' + (open ? "" : " hidden") + '>';
    h += '<p class="scenario-note">Classroom vignette for training only — not part of the patient\'s medical record. Read the encounter, then document it in the chart below.</p>';
    h += '<div class="scenario-case"><b>' + esc(p.scenario.title) + '</b></div>';
    p.scenario.paragraphs.forEach(function (t) { h += '<p class="scenario-text">' + esc(t) + '</p>'; });
    h += '</div></section>';
    return h;
  }

  /* ---------- Section 1 ---------- */
  function renderDemographics(p, e, st) {
    var h = '<section class="card" id="sec1">' + sectionHead(1, "Patient Demographics & Identification", "Verify identity before any collection", st) + '<div class="card-body">';
    h += '<div class="demo-grid">';
    h += '<div class="photo" aria-label="Patient photo on file"><span aria-hidden="true">' + esc(p.initials) + '</span><span class="photo-label">Photo on file</span></div>';
    h += '<div><h2 class="patient-name">' + esc(p.name.split(" ")[1] + ", " + p.name.split(" ")[0]) + '</h2>' +
      '<div class="patient-aka">Preferred language: <b>' + esc(p.language) + "</b></div>" +
      '<dl class="dl">' +
      "<dt>DOB</dt><dd>" + fmtDate(p.dob) + " <span style=\"font-weight:500;color:var(--muted)\">(" + age(p.dob) + " yrs)</span></dd>" +
      "<dt>MRN</dt><dd class=\"mono\">" + esc(p.mrn) + "</dd>" +
      "<dt>Sex / Pronouns</dt><dd>" + esc(p.sex) + " · " + esc(p.pronouns) + "</dd>" +
      "<dt>Encounter</dt><dd class=\"mono\">" + esc(p.encounter) + " · Outpatient Lab</dd>" +
      "<dt>Allergies</dt><dd>" + esc(p.allergies) + "</dd>" +
      "</dl>";
    h += '<div class="pill-row">';
    if (p.interpreterNeeded) h += '<span class="pill pill-interpreter">🌐 INTERPRETER NEEDED · ' + esc(p.language.toUpperCase()) + "</span>";
    else h += '<span class="pill pill-info">Language: ' + esc(p.language) + " · No interpreter needed</span>";
    if (p.alert) h += '<span class="pill pill-alert">⚠ ' + esc(p.alert.title) + "</span>";
    if (p.note) h += '<span class="pill pill-note">● ' + esc(p.note.title) + "</span>";
    h += "</div></div>";
    h += '<div class="demo-side"><dl class="dl">' +
      "<dt>Address</dt><dd style=\"font-weight:500\">" + esc(p.address) + "</dd>" +
      "<dt>Phone</dt><dd style=\"font-weight:500\">" + esc(p.phone) + "</dd>" +
      "<dt>Insurance</dt><dd style=\"font-weight:500\">" + esc(p.insurance.payer) + "</dd>" +
      "<dt>Code status</dt><dd style=\"font-weight:500\">Full code</dd>" +
      "</dl>";
    if (p.alert) h += '<div class="banner banner-alert"><span class="banner-icon" aria-hidden="true">⚠</span><div><strong>Clinical Alert: ' + esc(p.alert.title) + "</strong>" + esc(p.alert.text) + "</div></div>";
    if (p.note) h += '<div class="banner banner-note"><span class="banner-icon" aria-hidden="true">●</span><div><strong>' + esc(p.note.title) + "</strong>" + esc(p.note.text) + "</div></div>";
    if (p.interpreterNeeded) h += '<div class="banner banner-interpreter"><span class="banner-icon" aria-hidden="true">🌐</span><div><strong>Interpreter needed — ' + esc(p.language) + "</strong>Use a qualified interpreter for identification, consent, and instructions. Do not rely on family members.</div></div>";
    h += "</div></div>";

    // ID verification
    h += '<div class="id-block"><div>';
    h += '<span class="field-label">Photo ID Verification Status</span><p class="field-hint">Compare the photo ID to the patient and to the chart demographics.</p>';
    h += seg("idStatus", [["pending", "Pending"], ["verified", "Verified"], ["discrepancy", "Discrepancy"]], e.idStatus, "Photo ID verification status");
    if (e.idStatus === "discrepancy") h += '<div class="banner banner-policy"><span class="banner-icon">⚠</span><div><strong>Do not proceed with collection.</strong>Resolve the identity discrepancy with registration / supervisor before drawing.</div></div>';
    h += '<div style="margin-top:12px">' + checkbox("twoIds", "Two patient identifiers confirmed (full name + date of birth) — stated by patient", e.twoIds) + "</div>";
    h += "</div><div>";
    h += '<span class="field-label">Interpreter Documentation</span>';
    if (p.interpreterNeeded) {
      h += '<p class="field-hint">Interpreter needed: ' + esc(p.language) + "</p>";
      h += seg("interpUsed", [["yes", "Interpreter used"], ["declined", "Patient declined"], ["no", "Not used"]], e.interpUsed, "Interpreter used");
      h += '<div style="margin-top:10px"><label class="field-label" for="interpService" style="font-weight:600">Interpreter ID / service</label>' +
        '<input type="text" id="interpService" class="input" data-field="interpService" value="' + esc(e.interpService) + '" placeholder="e.g., LanguageLine ID #, staff interpreter name"></div>';
    } else {
      h += '<p class="field-hint">Preferred language: ' + esc(p.language) + ". No interpreter required.</p>";
      h += seg("interpUsed", [["na", "N/A — English speaker"], ["yes", "Interpreter used"]], e.interpUsed, "Interpreter");
    }
    h += "</div></div>";
    h += "</div></section>";
    return h;
  }

  /* ---------- Section 2 ---------- */
  function renderOrders(p, e, st) {
    var o = p.orders;
    var h = '<section class="card" id="sec2">' + sectionHead(2, "Active Laboratory Orders", "Confirm tests, fasting status, tube/additive and minimum volume", st) + '<div class="card-body">';
    h += '<div class="order-meta"><span>Order ID: <b class="mono">' + esc(o.orderId) + "</b></span><span>Ordering provider: <b>" + esc(o.provider) + "</b></span><span>Ordered: <b>" + esc(o.ordered) + '</b></span><span>Priority: <b>' + esc(o.priority) + "</b></span></div>";
    h += '<div class="order-list">';
    o.items.forEach(function (it) {
      h += '<div class="order"><div class="order-top"><span class="order-name">' + esc(it.name) + '</span><span class="order-code">' + esc(it.code) + '</span>' +
        '<span class="pill ' + (o.priority === "STAT" ? "pill-alert" : "pill-info") + ' order-priority">' + esc(o.priority) + " · Active</span></div>";
      h += '<div class="order-body"><div><div class="order-label">Tube type / additive</div><div class="tubes">';
      it.tubes.forEach(function (t) {
        h += '<div class="tube">' + tubeIcon(t.color) + '<div><div class="tube-name">' + esc(t.name) + '</div><div class="tube-additive">' + esc(t.additive) + '</div></div><span class="ood" title="Order of draw position">OoD ' + t.ood + "</span></div>";
      });
      h += '</div></div>';
      h += '<div><div class="order-label">Minimum volume</div><div class="vol">' + esc(it.volume) + "</div>";
      if (it.key === "a1c") h += '<div class="pill pill-note" style="margin-top:6px">Min-volume tube</div>';
      h += "</div>";
      h += '<div><div class="order-label">Student confirmation</div><div style="display:grid;gap:8px">' +
        checkbox("tubeConfirmed", "Correct tube / additive selected", !!e.tubeConfirmed[it.key], "", ' data-key="' + it.key + '"') +
        checkbox("volumeConfirmed", "Adequate fill volume (" + esc(it.volume) + ")", !!e.volumeConfirmed[it.key], "", ' data-key="' + it.key + '"') +
        "</div></div></div>";
      h += '<div style="padding:0 14px 12px" class="order-note">' + esc(it.volumeNote) + "</div></div>";
    });
    if (o.poc) {
      h += '<div class="order"><div class="order-top"><span class="order-name">' + esc(o.poc.name) + '</span><span class="order-code">' + esc(o.poc.code) + '</span><span class="pill pill-info order-priority">POC · Active</span></div>' +
        '<div class="order-body"><div><div class="order-label">Specimen</div><div class="tube"><span style="font-size:1.4rem" aria-hidden="true">🩸</span><div><div class="tube-name">Capillary fingerstick</div><div class="tube-additive">POC A1c analyzer cartridge</div></div></div></div>' +
        '<div><div class="order-label">Minimum volume</div><div class="vol">1 drop <small>(~5 µL)</small></div></div>' +
        '<div><div class="order-label">Result entry</div><div class="order-note" style="margin:0">Record the POC result in Section 4 · Results.</div></div></div></div>';
    }
    h += "</div>";

    // Fasting
    var req = o.fasting === "required";
    h += '<div class="fasting-panel ' + (req ? "required" : "not-required") + '"><div><div class="order-label">Fasting status</div>' +
      '<div class="fasting-status ' + (req ? "req" : "") + '">' + (req ? "⚠ " : "✓ ") + esc(o.fastingDetail) + "</div></div><div>";
    if (req) {
      h += '<span class="field-label">Student fasting verification</span>';
      h += seg("fastingCheck", [["yes", "Patient confirmed fasting"], ["no", "Not fasting"]], e.fastingCheck, "Fasting verification");
      h += '<div style="margin-top:10px;max-width:260px"><label class="field-label" for="hoursFasted" style="font-weight:600">Hours fasted</label><div class="input-suffix">' +
        '<input type="number" id="hoursFasted" class="input" min="0" max="48" step="0.5" inputmode="decimal" data-field="hoursFasted" value="' + esc(e.hoursFasted) + '" placeholder="e.g., 10"><span>hours</span></div></div>';
      var hf = parseFloat(e.hoursFasted);
      if (e.fastingCheck === "no" || (!isNaN(hf) && hf < 8)) h += '<div class="banner banner-policy"><span class="banner-icon">⚠</span><div><strong>Fasting requirement not met.</strong>Notify the ordering provider / supervisor before collecting fasting specimens.</div></div>';
    } else {
      h += '<span class="field-label">Student fasting verification</span>';
      h += seg("fastingCheck", [["na", "Acknowledged — not required"]], e.fastingCheck, "Fasting verification");
    }
    h += "</div></div>";

    if (p.id === "whitfield") {
      h += '<div class="order-confirm">' + checkbox("antisepsis", "Strict skin antisepsis performed (chlorhexidine 30-sec scrub, air dry; site not re-palpated)", e.antisepsis) + "</div>";
    }
    h += "</div></section>";
    return h;
  }

  /* ---------- Section 3 ---------- */
  function renderFlowsheet(p, e, st) {
    var h = '<section class="card" id="sec3">' + sectionHead(3, "Specimen Collection Flowsheet", "Document the draw — site, needle, device, attempts, complications, reaction", st) + '<div class="card-body"><div class="flow-grid">';

    h += '<div class="flow-field"><div class="flow-label">Collection site</div>' + selectField("site", SITES, e.site, "Select collection site…") + "</div>";
    h += '<div class="flow-field"><div class="flow-label">Needle gauge</div>' + seg("gauge", GAUGES, e.gauge, "Needle gauge") + "</div>";
    h += '<div class="flow-field"><div class="flow-label">Collection device</div>' + seg("device", DEVICES, e.device, "Collection device") + "</div>";
    h += '<div class="flow-field"><div class="flow-label">Number of attempts</div>' + seg("attempts", ATTEMPTS, e.attempts, "Number of attempts");
    if (e.attempts === "3+") h += '<div class="banner banner-policy attempt-warn"><span class="banner-icon">⚠</span><div><strong>Policy: maximum 2 attempts per phlebotomist.</strong>Stop and ask another qualified phlebotomist or the supervisor to attempt. Document who completed the draw.</div></div>';
    h += "</div>";

    h += '<div class="flow-field full"><div class="flow-label">Complications <span style="font-weight:500;color:var(--muted);font-size:.85rem">(select all that apply)</span></div>' + chips("complications", COMPLICATIONS, e.complications) + "</div>";
    h += '<div class="flow-field full"><div class="flow-label">Patient reaction</div>' + seg("reaction", REACTIONS, e.reaction, "Patient reaction") + "</div>";

    var needsIntervention = p.id === "whitfield" || ["Lightheaded / Diaphoretic", "Vasovagal / Fainted", "Refused / Stopped"].indexOf(e.reaction) !== -1 ||
      e.complications.indexOf("Diaphoresis") !== -1 || e.complications.indexOf("Syncope / Near-Syncope") !== -1;
    h += '<div class="flow-field full"><label class="flow-label" for="intervention">Intervention / patient response' + (needsIntervention ? ' <span class="pill pill-note">Recommended for this scenario</span>' : "") + "</label>" +
      '<textarea id="intervention" class="input" data-field="intervention" placeholder="e.g., Reclined chair, cool cloth, observed 15 min, RN notified…">' + esc(e.intervention) + "</textarea></div>";

    h += '<div class="flow-field"><label class="flow-label" for="collectedAt">Collection date / time</label>' + dtInput("collectedAt", e.collectedAt, "Collection date and time") + "</div>";
    h += '<div class="flow-field"><label class="flow-label" for="drawNotes">Draw notes</label><textarea id="drawNotes" class="input" data-field="drawNotes" placeholder="Brief notes about the draw…">' + esc(e.drawNotes) + "</textarea></div>";
    h += "</div></div></section>";
    return h;
  }

  /* ---------- Section 4 ---------- */
  function renderResults(p, e, st) {
    var h = '<section class="card" id="sec4">' + sectionHead(4, "Results & Critical Value Communication", "Point-of-care results and critical value reporting", st) + '<div class="card-body">';
    if (p.poc) {
      var auto = pocStatusFor(p, e.pocValue);
      h += '<div class="result-card"><div class="result-head"><span class="result-title">POC · ' + esc(p.poc.name) + '</span><span class="order-code">Fingerstick · Ref ' + esc(p.poc.refText) + '</span>' +
        '<span style="margin-left:auto" class="badge ' + (e.pocStatus || "") + '" id="poc-badge">' + (e.pocStatus ? e.pocStatus.charAt(0).toUpperCase() + e.pocStatus.slice(1) : "Status not set") + "</span></div>";
      h += '<div class="result-body"><div class="form-grid three">';
      h += '<div class="form-field"><label class="field-label" for="pocValue">Result</label><div class="input-row"><div class="input-suffix" style="flex:1"><input type="number" step="0.1" id="pocValue" class="input" data-field="pocValue" value="' + esc(e.pocValue) + '" placeholder="e.g., 11.4"><span>' + esc(p.poc.units) + "</span></div>" +
        '<button type="button" class="btn btn-secondary" id="load-poc">Load POC Result</button></div>' +
        (auto ? '<div class="field-hint" style="margin-top:6px">Analyzer interpretation: <b>' + auto.charAt(0).toUpperCase() + auto.slice(1) + "</b></div>" : "") + "</div>";
      h += '<div class="form-field"><span class="field-label">Result date / time</span>' + dtInput("pocTime", e.pocTime, "POC result date and time") + "</div>";
      h += '<div class="form-field"><span class="field-label">Result status (student flag)</span>' + seg("pocStatus", [["normal", "Normal"], ["abnormal", "Abnormal"], ["critical", "Critical"]], e.pocStatus, "POC result status") + "</div>";
      h += "</div></div></div>";
    } else {
      h += '<div class="no-poc"><b>No POC test ordered for this patient.</b> Laboratory results will post to the chart after analysis.' +
        '<div style="margin-top:10px">' + checkbox("pocNA", "Mark POC results as N/A — reviewed, no point-of-care test ordered", e.pocNA) + "</div></div>";
    }

    // Critical value
    h += '<div class="critical-panel ' + (e.critical ? "active" : "") + '">';
    h += '<label class="critical-toggle"><input type="checkbox" data-check="critical"' + (e.critical ? " checked" : "") + '><span>⚑ Critical value flag — result requires immediate provider notification</span></label>';
    h += '<div class="form-grid" style="margin-top:14px">';
    h += '<div class="form-field"><span class="field-label">Notification timestamp</span>' + dtInput("critTime", e.critTime, "Critical value notification timestamp") + "</div>";
    h += '<div class="form-field"><label class="field-label" for="reportedTo">Reported to (provider name)</label><input type="text" id="reportedTo" class="input" data-field="reportedTo" value="' + esc(e.reportedTo) + '" placeholder="e.g., Dr. Priya Shah"></div>';
    h += '<div class="form-field"><label class="field-label" for="reportedRole">Role / credentials</label>' + selectField("reportedRole", ["Ordering provider (MD)", "Ordering provider (DO/NP/PA)", "Covering provider", "Registered Nurse (RN)", "Charge nurse", "Lab supervisor"], e.reportedRole, "Select role…").replace('data-field="reportedRole"', 'data-field="reportedRole" id="reportedRole"') + "</div>";
    h += '<div class="form-field" style="display:flex;align-items:flex-end">' + checkbox("readback", "Read-back verified by receiver", e.readback, "", ' style="flex:1"') + "</div>";
    h += "</div>";
    if (p.poc && pocStatusFor(p, e.pocValue) === "critical" && !e.critical) h += '<div class="banner banner-policy"><span class="banner-icon">⚑</span><div><strong>POC result is in the critical range.</strong>Flag the critical value, notify the provider, and document.</div></div>';
    h += "</div></div></section>";
    return h;
  }

  /* ---------- Section 5 ---------- */
  function renderBilling(p, e, st) {
    var ins = p.insurance;
    var tone = ins.flagTone === "ok" ? "pill-ok" : ins.flagTone === "warn" ? "pill-note" : "pill-info";
    var h = '<section class="card" id="sec5">' + sectionHead(5, "Communication / Billing Log", "Copay, insurance flags, handoff and EHR sign-off", st) + '<div class="card-body">';
    h += '<div class="form-grid">';
    h += '<div class="form-field"><span class="field-label">Copay collected</span>' +
      seg("copay", [["collected", "Collected"], ["waived", "Waived"], ["na", "Not Applicable"], ["pending", "Pending"]], e.copay, "Copay status") +
      '<div style="margin-top:10px;max-width:240px"><label class="field-label" for="copayAmount" style="font-weight:600">Amount</label><div class="input-suffix" style="flex-direction:row-reverse"><input type="number" step="0.01" min="0" id="copayAmount" class="input" style="border-radius:0 8px 8px 0" data-field="copayAmount" value="' + esc(e.copayAmount) + '" placeholder="0.00"><span style="border-left:1.5px solid var(--line-strong);border-right:0;border-radius:8px 0 0 8px">$</span></div>' +
      '<div class="field-hint" style="margin-top:4px">Expected copay: ' + esc(ins.copayExpected) + "</div></div></div>";
    h += '<div class="form-field"><span class="field-label">Insurance</span><div class="insurance-box"><dl class="dl">' +
      "<dt>Payer</dt><dd>" + esc(ins.payer) + "</dd><dt>Member ID</dt><dd class=\"mono\">" + esc(ins.memberId) + "</dd>" +
      '<dt>Flag</dt><dd><span class="pill ' + tone + '">' + esc(ins.flag) + "</span></dd></dl>" +
      '<div class="order-note">' + esc(ins.flagDetail) + "</div>" +
      '<div style="margin-top:10px">' + checkbox("insuranceReviewed", "Insurance flag reviewed", e.insuranceReviewed) + "</div></div></div>";
    h += '<div class="form-field full"><label class="field-label" for="handoff">Communication / handoff note</label><textarea id="handoff" class="input" data-field="handoff" placeholder="Handoff to lab, nurse, or provider; patient instructions…">' + esc(e.handoff) + "</textarea></div>";
    h += "</div>";

    h += '<div class="signoff ' + (e.ehrComplete ? "signed" : "") + '">' + checkbox("ehrComplete", (e.ehrComplete ? "✓ " : "") + "EHR entry complete — I confirm this documentation is accurate", e.ehrComplete, "prominent");
    h += '<div class="form-grid" style="margin-top:12px"><div class="form-field"><label class="field-label" for="initials">Collector initials</label><input type="text" id="initials" class="input" maxlength="4" data-field="initials" value="' + esc(e.initials) + '" placeholder="e.g., CH" style="text-transform:uppercase;max-width:160px"></div>' +
      '<div class="form-field"><span class="field-label">Completion timestamp</span>' + dtInput("completedAt", e.completedAt, "EHR completion timestamp") + "</div></div></div>";
    h += "</div></section>";
    return h;
  }

  /* ======================================================================
     RENDER: DRAWER
     ====================================================================== */
  function renderDrawer() {
    var drawer = document.getElementById("scoring-drawer");
    drawer.hidden = !state.instructor;
    document.body.classList.toggle("drawer-open", state.instructor);
    var btn = document.getElementById("btn-instructor");
    btn.setAttribute("aria-pressed", String(state.instructor));
    if (!state.instructor) return;

    var p = patient(), e = entry();
    var ev = evaluate(p.id);
    var progCls = ev.pct >= 85 ? "high" : ev.pct >= 50 ? "mid" : "low";
    var h = '<div class="score-hero"><div class="score-patient">Current patient · ' + esc(p.name) + '</div>' +
      '<div class="score-big">' + ev.pct + '% <small>— ' + ev.met + " / " + ev.total + " items</small></div>" +
      '<div class="progress ' + progCls + '" role="progressbar" aria-valuenow="' + ev.pct + '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + ev.pct + '%"></div></div></div>';

    h += '<div class="patient-summary" aria-label="All patients summary">' + PATIENTS.map(function (q) {
      var qe = evaluate(q.id);
      return '<button type="button" class="ps-pill' + (q.id === p.id ? " current" : "") + '" data-patient="' + q.id + '"><span>' + esc(q.name.split(" ")[0]) + "</span><b>" + qe.pct + "%</b><span>" + qe.met + "/" + qe.total + "</span></button>";
    }).join("") + "</div>";

    var lastSec = "";
    ev.items.forEach(function (it) {
      if (it.sec !== lastSec) {
        if (lastSec) h += "</div>";
        var secItems = ev.items.filter(function (x) { return x.sec === it.sec; });
        h += '<div class="check-section"><h3><span>' + esc(it.sec) + "</span><span>" + secItems.filter(function (x) { return x.met; }).length + " / " + secItems.length + "</span></h3>";
        lastSec = it.sec;
      }
      var cls = it.auto ? "met" : (it.override ? "override" : "miss");
      var mark = it.auto ? "✓" : (it.override ? "✎" : "○");
      h += '<div class="check-item ' + cls + '"><span class="check-mark" aria-hidden="true">' + mark + '</span><span>' + esc(it.label) +
        (it.override && !it.auto ? '<span class="check-detail">Instructor override</span>' : (!it.met && it.hint ? '<span class="check-detail">' + esc(it.hint) + "</span>" : "")) + "</span>";
      if (state.showOverrides) h += '<label class="override-label" title="Instructor override"><input type="checkbox" data-override="' + it.idx + '"' + (it.override ? " checked" : "") + ">Override</label>";
      else h += "<span></span>";
      h += "</div>";
    });
    if (lastSec) h += "</div>";

    h += '<div class="drawer-controls">';
    h += '<label class="toggle-row"><input type="checkbox" id="toggle-overrides"' + (state.showOverrides ? " checked" : "") + "> Show manual override checkboxes</label>";
    h += '<div><label class="field-label" for="instructorComment">Instructor comment</label><textarea id="instructorComment" class="input" data-field="instructorComment" placeholder="Feedback for this student / patient chart…">' + esc(e.instructorComment) + "</textarea></div>";
    h += '<button type="button" class="btn btn-primary" id="btn-summary">Print / Copy Grade Summary</button>';
    h += '<button type="button" class="btn btn-secondary" id="btn-demo">Load Demo Completed Chart</button>';
    h += '<button type="button" class="btn btn-secondary" data-reset-inline="current">Reset Current Patient</button>';
    h += "</div>";
    document.getElementById("drawer-body").innerHTML = h;
  }

  function renderAll() { renderTabs(); renderChart(); renderDrawer(); }

  /* Update only scoring visuals after typing, so input focus is kept */
  function refreshScores() {
    renderTabs();
    renderDrawer();
    var st = sectionStatus(state.current);
    document.querySelectorAll("[data-section-status]").forEach(function (el) {
      var s = st[el.getAttribute("data-section-status")];
      if (!s) return;
      var complete = s.done === s.total;
      el.className = "status-chip " + (complete ? "complete" : (s.done > 0 ? "partial" : ""));
      el.textContent = complete ? "✓ Complete" : s.done + " / " + s.total + " documented";
    });
  }

  /* ======================================================================
     EVENTS
     ====================================================================== */
  function setPatient(id) {
    if (!byId(id)) return;
    state.current = id; save(); renderAll();
    window.scrollTo({ top: 0 });
  }

  document.getElementById("patient-tabs").addEventListener("click", function (ev) {
    var t = ev.target.closest("[data-patient]");
    if (t) setPatient(t.getAttribute("data-patient"));
  });
  document.getElementById("patient-tabs").addEventListener("keydown", function (ev) {
    if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
    var i = PATIENTS.map(function (p) { return p.id; }).indexOf(state.current);
    i = (i + (ev.key === "ArrowRight" ? 1 : PATIENTS.length - 1)) % PATIENTS.length;
    setPatient(PATIENTS[i].id);
    var tab = document.getElementById("tab-" + PATIENTS[i].id); if (tab) tab.focus();
  });

  // Chart interactions
  document.getElementById("chart").addEventListener("click", function (ev) {
    var e = entry();
    var segBtn = ev.target.closest("[data-seg]");
    if (segBtn) {
      var f = segBtn.getAttribute("data-seg"), v = segBtn.getAttribute("data-value");
      e[f] = e[f] === v ? "" : v;
      save(); renderChart(); renderDrawer(); renderTabs(); return;
    }
    var chip = ev.target.closest("[data-chip]");
    if (chip) {
      var cf = chip.getAttribute("data-chip"), cv = chip.getAttribute("data-value");
      var arr = e[cf].slice();
      if (cv === "None") arr = arr.indexOf("None") !== -1 ? [] : ["None"];
      else {
        arr = arr.filter(function (x) { return x !== "None"; });
        arr = arr.indexOf(cv) !== -1 ? arr.filter(function (x) { return x !== cv; }) : arr.concat([cv]);
      }
      e[cf] = arr;
      save(); renderChart(); renderDrawer(); renderTabs(); return;
    }
    var now = ev.target.closest("[data-now]");
    if (now) {
      e[now.getAttribute("data-now")] = nowLocal();
      save(); renderChart(); renderDrawer(); renderTabs(); return;
    }
    if (ev.target.id === "load-poc") {
      var p = patient();
      e.pocValue = p.poc.sample;
      if (!e.pocTime) e.pocTime = nowLocal();
      save(); renderChart(); renderDrawer(); renderTabs();
      toast("POC A1c result loaded: " + p.poc.sample + " %");
      return;
    }
    if (ev.target.closest("#btn-scenario")) {
      state.scenarioOpen = !state.scenarioOpen;
      save(); renderChart();
      var sb = document.getElementById("btn-scenario"); if (sb) sb.focus({ preventScroll: true });
      return;
    }
    var a = ev.target.closest('a[href^="#sec"]');
    if (a) {
      ev.preventDefault();
      var target = document.querySelector(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.getElementById("chart").addEventListener("change", function (ev) {
    var t = ev.target, e = entry();
    if (t.matches("[data-check]")) {
      var f = t.getAttribute("data-check");
      if (f === "tubeConfirmed" || f === "volumeConfirmed") e[f][t.getAttribute("data-key")] = t.checked;
      else e[f] = t.checked;
      save(); renderChart(); renderDrawer(); renderTabs(); return;
    }
    if (t.matches("select[data-field]")) {
      e[t.getAttribute("data-field")] = t.value;
      save(); renderChart(); renderDrawer(); renderTabs();
    }
  });

  // Text inputs: save on input, re-render chart only when a conditional banner depends on the value
  function handleText(ev) {
    var t = ev.target;
    if (!t.matches("input[data-field], textarea[data-field]")) return;
    var f = t.getAttribute("data-field");
    entry()[f] = t.value;
    save();
    if (f === "hoursFasted" || f === "pocValue") {
      var pos = t.selectionStart;
      renderChart();
      var again = document.querySelector('[data-field="' + f + '"]');
      if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (err) {} }
    }
    refreshScores();
  }
  document.getElementById("chart").addEventListener("input", handleText);
  document.getElementById("scoring-drawer").addEventListener("input", function (ev) {
    var t = ev.target;
    if (t.matches('[data-field="instructorComment"]')) { entry().instructorComment = t.value; save(); }
  });

  // Drawer interactions
  document.getElementById("scoring-drawer").addEventListener("click", function (ev) {
    var pt = ev.target.closest("[data-patient]");
    if (pt) { setPatient(pt.getAttribute("data-patient")); return; }
    if (ev.target.closest("#btn-summary")) { openSummary(); return; }
    if (ev.target.closest("#btn-demo")) { confirmAction("demo"); return; }
    var r = ev.target.closest("[data-reset-inline]");
    if (r) confirmAction(r.getAttribute("data-reset-inline"));
  });
  document.getElementById("scoring-drawer").addEventListener("change", function (ev) {
    var t = ev.target;
    if (t.matches("[data-override]")) {
      entry().overrides[t.getAttribute("data-override")] = t.checked;
      save(); refreshScores();
    } else if (t.id === "toggle-overrides") {
      state.showOverrides = t.checked; save(); renderDrawer();
    }
  });

  document.getElementById("btn-instructor").addEventListener("click", function () {
    state.instructor = !state.instructor; save(); renderTabs(); renderDrawer();
  });
  document.getElementById("btn-close-drawer").addEventListener("click", function () {
    state.instructor = false; save(); renderTabs(); renderDrawer();
    document.getElementById("btn-instructor").focus();
  });

  // Reset menu
  var resetBtn = document.getElementById("btn-reset"), resetMenu = document.getElementById("reset-menu");
  function closeMenu() { resetMenu.hidden = true; resetBtn.setAttribute("aria-expanded", "false"); }
  resetBtn.addEventListener("click", function (ev) {
    ev.stopPropagation();
    resetMenu.hidden = !resetMenu.hidden;
    resetBtn.setAttribute("aria-expanded", String(!resetMenu.hidden));
  });
  document.addEventListener("click", function (ev) { if (!resetMenu.hidden && !resetMenu.contains(ev.target)) closeMenu(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { closeMenu(); closeModals(); } });
  resetMenu.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-reset]");
    if (!b) return;
    closeMenu();
    confirmAction(b.getAttribute("data-reset"));
  });

  // Confirm modal
  var pendingAction = null;
  function confirmAction(action) {
    pendingAction = action;
    var title = document.getElementById("modal-title"), text = document.getElementById("modal-text"), ok = document.getElementById("modal-ok");
    if (action === "current") { title.textContent = "Reset current patient?"; text.textContent = "All student entries and instructor notes for " + patient().name + " will be cleared."; ok.textContent = "Reset Patient"; ok.className = "btn btn-danger"; }
    else if (action === "all") { title.textContent = "Reset all patients?"; text.textContent = "All student entries and instructor notes for all three patients will be cleared."; ok.textContent = "Reset All"; ok.className = "btn btn-danger"; }
    else { title.textContent = "Load demo completed chart?"; text.textContent = "This replaces the current entries for " + patient().name + " with a gold-standard completed example."; ok.textContent = "Load Demo"; ok.className = "btn btn-primary"; }
    document.getElementById("modal-backdrop").hidden = false;
    ok.focus();
  }
  function closeModals() {
    document.getElementById("modal-backdrop").hidden = true;
    document.getElementById("summary-backdrop").hidden = true;
  }
  document.getElementById("modal-cancel").addEventListener("click", closeModals);
  document.getElementById("modal-ok").addEventListener("click", function () {
    if (pendingAction === "current") { state.entries[state.current] = blankEntry(); toast(patient().name + " chart reset."); }
    else if (pendingAction === "all") { PATIENTS.forEach(function (p) { state.entries[p.id] = blankEntry(); }); toast("All patient charts reset."); }
    else if (pendingAction === "demo") { state.entries[state.current] = demoEntry(state.current); toast("Demo completed chart loaded for " + patient().name + "."); }
    pendingAction = null;
    save(); closeModals(); renderAll();
  });

  // Grade summary
  function buildSummary() {
    var lines = [];
    lines.push("ClinicalLab EMR — Phlebotomy Training Chart");
    lines.push("Instructor Grade Summary · Generated " + new Date().toLocaleString());
    lines.push("");
    lines.push("ALL PATIENTS");
    PATIENTS.forEach(function (p) { var ev = evaluate(p.id); lines.push("  " + p.name.padEnd(18) + ev.pct + "%  (" + ev.met + " / " + ev.total + " items)"); });
    var p = patient(), e = entry(), ev = evaluate(p.id);
    lines.push("");
    lines.push("DETAIL — " + p.name + "  (" + p.mrn + ")");
    lines.push("Score: " + ev.pct + "% — " + ev.met + " / " + ev.total + " items");
    var lastSec = "";
    ev.items.forEach(function (it) {
      if (it.sec !== lastSec) { lines.push(""); lines.push(it.sec); lastSec = it.sec; }
      lines.push("  [" + (it.auto ? "x" : it.override ? "O" : " ") + "] " + it.label + (it.override && !it.auto ? "  (instructor override)" : ""));
    });
    lines.push("");
    lines.push("Instructor comment: " + (e.instructorComment.trim() || "(none)"));
    lines.push("");
    lines.push("Legend: [x] met by student documentation   [O] instructor override   [ ] not documented");
    return lines.join("\n");
  }
  function buildPrintHTML() {
    var html = "<h1>ClinicalLab EMR — Phlebotomy Training Chart</h1><div class=\"muted\">Instructor Grade Summary · Generated " + esc(new Date().toLocaleString()) + "</div>";
    html += "<h2>All patients</h2><table><tr><th>Patient</th><th>Score</th><th>Items</th></tr>" + PATIENTS.map(function (p) {
      var ev = evaluate(p.id); return "<tr><td>" + esc(p.name) + "</td><td>" + ev.pct + "%</td><td>" + ev.met + " / " + ev.total + "</td></tr>";
    }).join("") + "</table>";
    var p = patient(), e = entry(), ev = evaluate(p.id);
    html += "<h2>Detail — " + esc(p.name) + " (" + esc(p.mrn) + ") · " + ev.pct + "%</h2><table><tr><th>Section</th><th>Checklist item</th><th>Status</th></tr>" +
      ev.items.map(function (it) { return "<tr><td>" + esc(it.sec) + "</td><td>" + esc(it.label) + "</td><td>" + (it.auto ? "Met" : it.override ? "Override" : "Not documented") + "</td></tr>"; }).join("") + "</table>";
    html += "<h2>Instructor comment</h2><p>" + esc(e.instructorComment.trim() || "(none)") + "</p>";
    return html;
  }
  function openSummary() {
    document.getElementById("summary-text").value = buildSummary();
    document.getElementById("print-report").innerHTML = buildPrintHTML();
    document.getElementById("summary-backdrop").hidden = false;
  }
  document.getElementById("summary-close").addEventListener("click", closeModals);
  document.getElementById("summary-print").addEventListener("click", function () {
    document.getElementById("print-report").innerHTML = buildPrintHTML();
    window.print();
  });
  document.getElementById("summary-copy").addEventListener("click", function () {
    var ta = document.getElementById("summary-text");
    var done = function () { toast("Grade summary copied to clipboard."); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); document.execCommand("copy"); done(); });
    } else { ta.select(); document.execCommand("copy"); done(); }
  });

  /* ======================================================================
     INIT
     ====================================================================== */
  load();
  renderAll();
})();
