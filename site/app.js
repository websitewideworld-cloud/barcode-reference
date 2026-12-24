(function () {
  "use strict";
  const DB = window.BARCODE_DB;
  const app = document.getElementById("app");
  const searchInput = document.getElementById("globalSearch");
  const themeBtn = document.getElementById("themeBtn");
  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");

  let state = {
    categoryFilter: "ALL",
    lengthFilter: "ALL",
    verificationFilter: "ALL",
    onlyNumeric: false,
    onlyBinary: false,
    onlyGS1: false,
    onlyOptical: true,
    sortKey: "name",
    sortDir: 1,
    query: ""
  };

  function esc(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusBadge(status) {
    if (!status) return `<span class="badge badge-muted">Unknown</span>`;
    const s = status.toLowerCase();
    if (s.includes("verified (standard)") || s.includes("independently verified") || s === "verified") return `<span class="badge badge-green">${esc(status)}</span>`;
    if (s.includes("implemented") || s.includes("verified (ecosystem)") || s.includes("limited") || s.includes("partial")) return `<span class="badge badge-amber">${esc(status)}</span>`;
    if (s.includes("unsupported")) return `<span class="badge badge-red">${esc(status)}</span>`;
    return `<span class="badge badge-muted">${esc(status)}</span>`;
  }

  function boolBadge(val) {
    return val ? `<span class="badge badge-green">Yes</span>` : `<span class="badge badge-muted">No</span>`;
  }

  function symbologySvg(category) {
    if (category === "2D" || category === "Color") {
      return `<svg viewBox="0 0 60 60" width="52" height="52" aria-hidden="true">
        <rect width="60" height="60" fill="#fff" rx="4"/>
        <rect x="6" y="6" width="16" height="16" fill="#111"/><rect x="9" y="9" width="10" height="10" fill="#fff"/><rect x="12" y="12" width="4" height="4" fill="#111"/>
        <rect x="38" y="6" width="16" height="16" fill="#111"/><rect x="41" y="9" width="10" height="10" fill="#fff"/><rect x="44" y="12" width="4" height="4" fill="#111"/>
        <rect x="6" y="38" width="16" height="16" fill="#111"/><rect x="9" y="41" width="10" height="10" fill="#fff"/><rect x="12" y="44" width="4" height="4" fill="#111"/>
        <rect x="26" y="8" width="4" height="4" fill="#111"/><rect x="26" y="16" width="4" height="4" fill="#111"/><rect x="26" y="26" width="8" height="8" fill="#111"/>
        <rect x="38" y="26" width="6" height="4" fill="#111"/><rect x="48" y="32" width="6" height="6" fill="#111"/><rect x="32" y="40" width="8" height="4" fill="#111"/>
        <rect x="44" y="44" width="10" height="10" fill="#111"/>
      </svg>`;
    }
    if (category === "Postal") {
      return `<svg viewBox="0 0 110 36" width="96" height="32" aria-hidden="true">
        <rect width="110" height="36" fill="#fff" rx="4"/>
        <rect x="8" y="6" width="3" height="24" fill="#111"/><rect x="14" y="14" width="3" height="16" fill="#111"/>
        <rect x="20" y="6" width="3" height="16" fill="#111"/><rect x="26" y="14" width="3" height="8" fill="#111"/>
        <rect x="32" y="6" width="3" height="24" fill="#111"/><rect x="38" y="14" width="3" height="16" fill="#111"/>
        <rect x="44" y="14" width="3" height="8" fill="#111"/><rect x="50" y="6" width="3" height="16" fill="#111"/>
        <rect x="56" y="6" width="3" height="24" fill="#111"/><rect x="62" y="14" width="3" height="16" fill="#111"/>
        <rect x="68" y="6" width="3" height="16" fill="#111"/><rect x="74" y="14" width="3" height="8" fill="#111"/>
        <rect x="80" y="6" width="3" height="24" fill="#111"/><rect x="86" y="14" width="3" height="16" fill="#111"/>
        <rect x="92" y="6" width="3" height="24" fill="#111"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 110 40" width="96" height="34" aria-hidden="true">
      <rect width="110" height="40" fill="#fff" rx="4"/>
      <rect x="8" y="6" width="3" height="28" fill="#111"/><rect x="13" y="6" width="1.5" height="28" fill="#111"/>
      <rect x="17" y="6" width="5" height="28" fill="#111"/><rect x="24" y="6" width="2" height="28" fill="#111"/>
      <rect x="29" y="6" width="1.5" height="28" fill="#111"/><rect x="33" y="6" width="4" height="28" fill="#111"/>
      <rect x="40" y="6" width="2" height="28" fill="#111"/><rect x="45" y="6" width="5" height="28" fill="#111"/>
      <rect x="53" y="6" width="1.5" height="28" fill="#111"/><rect x="58" y="6" width="3" height="28" fill="#111"/>
      <rect x="64" y="6" width="1.5" height="28" fill="#111"/><rect x="69" y="6" width="5" height="28" fill="#111"/>
      <rect x="77" y="6" width="2" height="28" fill="#111"/><rect x="82" y="6" width="4" height="28" fill="#111"/>
      <rect x="89" y="6" width="1.5" height="28" fill="#111"/><rect x="94" y="6" width="3" height="28" fill="#111"/>
    </svg>`;
  }

  function findReposFor(id, list) {
    return list.filter(r =>
      (r.supported_1d || []).includes(id) ||
      (r.supported_2d || []).includes(id) ||
      (r.supported_postal || []).includes(id) ||
      (r.partial_formats || []).includes(id)
    );
  }

  function renderHome() {
    const optical = DB.symbologies.filter(s => s.is_barcode_symbology);
    const cats = DB.categories.filter(c => c.is_optical_barcode);
    const openScanners = DB.scanners.filter(s => s.is_open_source).length;
    const openGenerators = DB.generators.filter(g => g.is_open_source).length;
    return `
      <div class="hero">
        <span class="hero-tag">Open-Source Technical Reference</span>
        <h1>Every Barcode. Every Format. Every Detail.</h1>
        <p class="lead">Verified technical specifications, character sets, data capacities, checksum algorithms, error correction, standards, and separate scanner &amp; generator ecosystem inventories.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <a class="btn" href="#directory">Explore Master Directory</a>
          <a class="btn btn-secondary" href="#scanners">Scanner Repos</a>
          <a class="btn btn-secondary" href="#generators">Generator Repos</a>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${optical.length}</div><div class="stat-label">Optical Barcode Records</div></div>
        <div class="stat-card"><div class="stat-value">${openScanners}</div><div class="stat-label">Open-Source Scanner Repos</div></div>
        <div class="stat-card"><div class="stat-value">${openGenerators}</div><div class="stat-label">Open-Source Generator Repos</div></div>
        <div class="stat-card"><div class="stat-value">${DB.standards.length}</div><div class="stat-label">ISO / AIM / GS1 / Postal Standards</div></div>
        <div class="stat-card"><div class="stat-value">3</div><div class="stat-label">Primary Owner Comparison Repos</div></div>
      </div>

      <h2>Browse by Category</h2>
      <div class="card-grid">
        ${cats.map(c => {
          const count = DB.symbologies.filter(s => s.category === c.name).length;
          const route = c.name === "1D" ? "1d" : (c.name === "2D" || c.name === "Color") ? "2d" : (c.name === "Stacked" || c.name === "Composite") ? "stacked" : c.name === "Postal" ? "postal" : "directory";
          return `<a class="card" href="#${route}" style="color:inherit;text-decoration:none">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="card-title">${esc(c.title)}</span>
              <span class="badge badge-blue">${count}</span>
            </div>
            <div class="card-meta">${esc(c.description)}</div>
          </a>`;
        }).join("")}
      </div>

      <h2>Primary Comparison Repositories</h2>
      <div class="notice">${esc(DB.primary_repos.verification_notice)}</div>
      <div class="card-grid">
        ${DB.primary_repos.repositories.map(r => `
          <div class="card">
            <div class="card-title"><a href="#repo/${esc(r.id)}">${esc(r.name)}</a></div>
            <div class="card-meta">${esc(r.language)} · License: ${esc(r.license)}</div>
            <div style="font-size:0.84rem"><strong>Gallery/Image:</strong> ${esc(r.gallery_image_decoding || "Unknown")}</div>
            <div style="font-size:0.84rem"><strong>Direct Camera:</strong> ${esc(r.direct_camera || "Unknown")}</div>
            <div style="font-size:0.88rem">${esc(r.description)}</div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="badge badge-amber">${esc(r.verification_status)}</span>
              <a href="#repo/${esc(r.id)}" style="font-size:0.82rem;font-weight:600">View decoder table →</a>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function filteredSymbologies(forcedCategories) {
    const q = state.query.trim().toLowerCase();
    return DB.symbologies.filter(s => {
      if (forcedCategories && !forcedCategories.includes(s.category)) return false;
      if (!forcedCategories && state.onlyOptical && !s.is_barcode_symbology) return false;
      if (!forcedCategories && state.categoryFilter !== "ALL" && s.category !== state.categoryFilter) return false;
      if (state.lengthFilter !== "ALL" && s.length_type !== state.lengthFilter) return false;
      if (state.verificationFilter !== "ALL" && s.verification_status !== state.verificationFilter) return false;
      if (state.onlyNumeric && !(s.numeric_support && !s.uppercase_support && !s.lowercase_support)) return false;
      if (state.onlyBinary && !s.binary_support) return false;
      if (state.onlyGS1 && !String(s.gs1_support || "").toLowerCase().match(/yes|native|used/)) return false;
      if (q) {
        const hay = [s.name, s.id, s.category, s.family, s.standard, s.capacity, s.checksum, (s.applications || []).join(" ")].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const av = String(a[state.sortKey] || "").toLowerCase();
      const bv = String(b[state.sortKey] || "").toLowerCase();
      return av.localeCompare(bv) * state.sortDir;
    });
  }

  function renderDirectory(title, subtitle, forcedCategories) {
    const items = filteredSymbologies(forcedCategories);
    const prim = DB.primary_repos.repositories;
    const matrix = DB.primary_repos.compatibility_matrix;

    return `
      <h1>${esc(title)}</h1>
      <p class="lead">${esc(subtitle)} Showing <strong>${items.length}</strong> record(s).</p>

      <div class="filters">
        ${!forcedCategories ? `
          <select id="fCategory" aria-label="Filter by category">
            <option value="ALL">All Categories</option>
            ${DB.categories.map(c => `<option value="${esc(c.name)}" ${state.categoryFilter === c.name ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
          </select>
        ` : ""}
        <select id="fLength" aria-label="Filter by length type">
          <option value="ALL">All Lengths</option>
          <option value="fixed" ${state.lengthFilter === "fixed" ? "selected" : ""}>Fixed</option>
          <option value="fixed-set" ${state.lengthFilter === "fixed-set" ? "selected" : ""}>Fixed Set</option>
          <option value="variable" ${state.lengthFilter === "variable" ? "selected" : ""}>Variable</option>
        </select>
        <select id="fVerif" aria-label="Filter by verification status">
          <option value="ALL">All Verification</option>
          <option value="Verified (standard)" ${state.verificationFilter === "Verified (standard)" ? "selected" : ""}>Verified (standard)</option>
          <option value="Verified (ecosystem)" ${state.verificationFilter === "Verified (ecosystem)" ? "selected" : ""}>Verified (ecosystem)</option>
          <option value="Documented (proprietary)" ${state.verificationFilter === "Documented (proprietary)" ? "selected" : ""}>Documented (proprietary)</option>
        </select>
        <label><input type="checkbox" id="fNumeric" ${state.onlyNumeric ? "checked" : ""}> Numeric-only</label>
        <label><input type="checkbox" id="fBinary" ${state.onlyBinary ? "checked" : ""}> Binary</label>
        <label><input type="checkbox" id="fGS1" ${state.onlyGS1 ? "checked" : ""}> GS1</label>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th class="sortable" data-sort="name">Format ↕</th>
              <th class="sortable" data-sort="category">Category ↕</th>
              <th>Charset (0-9 / A-Z / a-z / Bin)</th>
              <th class="sortable" data-sort="length_type">Length ↕</th>
              <th>Error Correction</th>
              <th>${esc(prim[0].name)}</th>
              <th>${esc(prim[1].name)}</th>
              <th>${esc(prim[2].name)}</th>
              <th>Scanners</th>
              <th>Generators</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${items.map(s => {
              const sc = findReposFor(s.id, DB.scanners.filter(r => r.is_open_source)).length;
              const gn = findReposFor(s.id, DB.generators.filter(r => r.is_open_source)).length;
              const pm = matrix[s.id] || {};
              return `<tr>
                <td><a href="#symbology/${esc(s.id)}"><strong>${esc(s.name)}</strong></a><div class="card-meta">${esc(s.standard)}</div></td>
                <td><span class="badge badge-blue">${esc(s.category)}</span></td>
                <td class="mono">${s.numeric_support ? "0-9 " : ""}${s.uppercase_support ? "A-Z " : ""}${s.lowercase_support ? "a-z " : ""}${s.binary_support ? "BIN" : ""}</td>
                <td>${esc(s.length_type)}</td>
                <td style="max-width:200px">${esc(s.error_correction)}</td>
                <td>${statusBadge(pm[prim[0].id] || "Unknown")}</td>
                <td>${statusBadge(pm[prim[1].id] || "Unknown")}</td>
                <td>${statusBadge(pm[prim[2].id] || "Unknown")}</td>
                <td>${sc}</td>
                <td>${gn}</td>
                <td>${statusBadge(s.verification_status)}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderDetail(id) {
    const s = DB.symbologies.find(x => x.id === id);
    if (!s) return `<h1>Not Found</h1><p class="lead">No symbology with ID <code>${esc(id)}</code>.</p><a class="btn" href="#directory">Back to Directory</a>`;
    const scanners = findReposFor(s.id, DB.scanners.filter(r => r.is_open_source));
    const generators = findReposFor(s.id, DB.generators.filter(r => r.is_open_source));
    const prim = DB.primary_repos.repositories;
    const pm = DB.primary_repos.compatibility_matrix[s.id] || {};

    return `
      <p><a href="#directory">← Back to Directory</a></p>
      <h1>${esc(s.name)}</h1>
      <p class="lead">${esc(s.family)} · ${statusBadge(s.verification_status)} ${s.is_barcode_symbology ? "" : `<span class="badge badge-amber">Not an optical barcode symbology</span>`}</p>

      <div class="diagram-box">
        ${symbologySvg(s.category)}
        <div>
          <div style="font-weight:600">Format ID: <code>${esc(s.id)}</code></div>
          <div class="card-meta">Schematic representation only (not a scannable payload).</div>
          <div class="card-meta">Standard: ${esc(s.standard)}</div>
        </div>
      </div>

      <h2>Technical Specifications</h2>
      <div class="table-wrap">
        <table class="kv-table">
          <tbody>
            <tr><td>Category / Family</td><td>${esc(s.category)} / ${esc(s.family)}</td></tr>
            <tr><td>Variants</td><td>${esc((s.variants || []).join(", ") || "—")}</td></tr>
            <tr><td>Numeric / Upper / Lower / Binary</td><td>${boolBadge(s.numeric_support)} ${boolBadge(s.uppercase_support)} ${boolBadge(s.lowercase_support)} ${boolBadge(s.binary_support)}</td></tr>
            <tr><td>Alphabetic Restrictions</td><td>${esc(s.alphabetic_restrictions || "—")}</td></tr>
            <tr><td>Alphanumeric Support</td><td>${esc(s.alphanumeric_support)}</td></tr>
            <tr><td>Special Characters</td><td>${esc(s.special_characters)}</td></tr>
            <tr><td>ASCII Support</td><td>${esc(s.ascii_support)}</td></tr>
            <tr><td>Unicode Support</td><td>${esc(s.unicode_support)}</td></tr>
            <tr><td>Character Encoding</td><td>${esc(s.character_encoding)}</td></tr>
            <tr><td>Input Length / Classification</td><td>${esc(s.input_length)} <span class="badge badge-blue">${esc(s.length_type)}</span></td></tr>
            <tr><td>Data Capacity</td><td>${esc(s.capacity)}</td></tr>
            <tr><td>Encoding Modes</td><td>${esc((s.encoding_modes || []).join(" · "))}</td></tr>
            <tr><td>Checksum Algorithm</td><td>${esc(s.checksum)}</td></tr>
            <tr><td>Check Digit</td><td>${esc(s.check_digit)}</td></tr>
            <tr><td>Error Correction</td><td>${esc(s.error_correction)}</td></tr>
            <tr><td>Start / Stop / Finder Patterns</td><td>${esc(s.start_stop_patterns || "—")}</td></tr>
            <tr><td>Quiet Zone</td><td>${esc(s.quiet_zone || "—")}</td></tr>
            <tr><td>Orientation</td><td>${esc(s.orientation)}</td></tr>
            <tr><td>Color Support</td><td>${esc(s.color_support)}</td></tr>
            <tr><td>GS1 Support</td><td>${esc(s.gs1_support)}</td></tr>
            <tr><td>Typical Applications</td><td>${esc((s.applications || []).join(", "))}</td></tr>
            <tr><td>Official Specification</td><td>${s.official_spec_url ? `<a href="${esc(s.official_spec_url)}" target="_blank" rel="noopener">${esc(s.official_spec_url)}</a>` : "Not publicly available"}</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Primary Owner Repositories Compatibility</h2>
      <div class="card-grid">
        ${prim.map(r => `<div class="card">
          <div class="card-title">${esc(r.name)}</div>
          <div>${statusBadge(pm[r.id] || "Unknown")}</div>
        </div>`).join("")}
      </div>

      <div class="detail-grid">
        <div class="card">
          <h3>Open-Source Scanner Support (${scanners.length})</h3>
          ${scanners.length ? scanners.map(r => `<div>• <a href="${esc(r.github_url)}" target="_blank" rel="noopener">${esc(r.name)}</a> <span class="card-meta">(${esc(r.license)})</span></div>`).join("") : `<div class="card-meta">No verified open-source decoder in current inventory.</div>`}
        </div>
        <div class="card">
          <h3>Open-Source Generator Support (${generators.length})</h3>
          ${generators.length ? generators.map(r => `<div>• <a href="${esc(r.github_url)}" target="_blank" rel="noopener">${esc(r.name)}</a> <span class="card-meta">(${esc(r.license)})</span></div>`).join("") : `<div class="card-meta">No verified open-source encoder in current inventory.</div>`}
        </div>
      </div>
    `;
  }

  function renderRepos(list, title, subtitle) {
    return `
      <h1>${esc(title)}</h1>
      <p class="lead">${esc(subtitle)}</p>
      <div class="card-grid">
        ${list.map(r => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:start;gap:8px">
              <a class="card-title" href="${esc(r.github_url)}" target="_blank" rel="noopener">${esc(r.name)}</a>
              <span class="badge ${r.is_open_source ? "badge-green" : "badge-red"}">${r.is_open_source ? "Open Source" : "Commercial"}</span>
            </div>
            <div class="card-meta">${esc((r.languages || []).join(", "))} · ${esc(r.license)}</div>
            ${r.implementation_type ? `<div style="font-size:0.82rem"><strong>Type:</strong> ${esc(r.implementation_type)}</div>` : ""}
            ${r.camera_integration ? `<div style="font-size:0.82rem"><strong>Camera:</strong> ${esc(r.camera_integration)}</div>` : ""}
            ${r.image_input ? `<div style="font-size:0.82rem"><strong>Image Input:</strong> ${esc(r.image_input)}</div>` : ""}
            <div style="font-size:0.86rem"><strong>Status:</strong> ${esc(r.maintenance_status)} (${esc(r.latest_release)})</div>
            <div style="font-size:0.86rem"><strong>Platforms:</strong> ${esc((r.platforms || []).join(", "))}</div>
            ${r.output_formats ? `<div style="font-size:0.86rem"><strong>Outputs:</strong> ${esc(r.output_formats.join(", "))}</div>` : ""}
            <div style="font-size:0.84rem;color:var(--muted)">1D: ${(r.supported_1d || []).length} · 2D: ${(r.supported_2d || []).length}${(r.supported_postal || []).length ? ` · Postal: ${r.supported_postal.length}` : ""}</div>
            <div style="font-size:0.8rem;color:var(--muted)">${esc(r.verification_evidence)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderPrimaryRepoPage(id) {
    const r = DB.primary_repos.repositories.find(x => x.id === id);
    if (!r) return `<h1>Repository Not Found</h1><p class="lead">No primary repository with ID <code>${esc(id)}</code>.</p><a class="btn" href="#home">Back to Home</a>`;
    const rows = r.formats || [];
    const dim1 = rows.filter(f => f.dimension === "1D" && f.category !== "Postal").length;
    const dim2 = rows.filter(f => f.dimension === "2D").length;
    const stacked = rows.filter(f => f.category === "Stacked").length;
    const postal = rows.filter(f => f.category === "Postal").length;
    return `
      <p><a href="#home">← Back to Home</a> · <a href="#compare-scanners">Compare All Scanners</a></p>
      <h1>${esc(r.name)} — Complete Decoder Coverage</h1>
      <p class="lead">${esc(r.description)}</p>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${rows.length}</div><div class="stat-label">Registered Format IDs</div></div>
        <div class="stat-card"><div class="stat-value">${r.decoder_files_verified || rows.length}</div><div class="stat-label">Decoder .cpp Files Verified</div></div>
        <div class="stat-card"><div class="stat-value">${r.test_files_count || 0}</div><div class="stat-label">Test Files in Repo</div></div>
        <div class="stat-card"><div class="stat-value">${dim1} / ${dim2} / ${postal}</div><div class="stat-label">1D / 2D / Postal (Stacked: ${stacked})</div></div>
      </div>
      <div class="notice">${esc(DB.primary_repos.verification_notice)}</div>
      <div class="table-wrap" style="margin-bottom:20px">
        <table class="kv-table"><tbody>
          <tr><td>GitHub URL</td><td><a href="${esc(r.github_url)}" target="_blank" rel="noopener">${esc(r.github_url)}</a></td></tr>
          <tr><td>Inspected Commit</td><td><code>${esc(r.inspected_commit || "N/A")}</code></td></tr>
          <tr><td>Language / Build</td><td>${esc(r.language)}</td></tr>
          <tr><td>License</td><td>${esc(r.license)}</td></tr>
          <tr><td>Gallery / Image Decoding</td><td><span class="badge badge-green">${esc(r.gallery_image_decoding)}</span></td></tr>
          <tr><td>Direct Camera Scanning</td><td><span class="badge badge-green">${esc(r.direct_camera)}</span></td></tr>
          <tr><td>Frontend Integration</td><td><span class="badge ${r.frontend_integration === "Included" ? "badge-green" : "badge-amber"}">${esc(r.frontend_integration || "See repo docs")}</span></td></tr>
          <tr><td>Real-Device Camera Optimization</td><td><span class="badge badge-amber">${esc(r.real_device_camera_optimization || "Can improve")}</span></td></tr>
          <tr><td>Development Testing</td><td><span class="badge badge-green">${esc(r.development_testing || "Previously tested during development")}</span></td></tr>
          <tr><td>Current Audit Env Re-run</td><td><span class="badge badge-muted">${esc(r.audit_env_execution || "Not re-run")}</span></td></tr>
          <tr><td>Generator Capability</td><td>${esc(r.generator_capability || "None (decoder-only)")}</td></tr>
          <tr><td>Markdown Report</td><td><code>${esc(r.report_file || "")}</code></td></tr>
        </tbody></table>
      </div>
      <h2>Complete Registered Format Inventory (${rows.length} formats)</h2>
      <div class="filters">
        <input type="text" id="repoFilter" placeholder="Filter formats, enum names, or decoder files..." aria-label="Filter repository formats" style="flex:1;min-width:220px">
        <select id="repoCat" aria-label="Filter by category">
          <option value="ALL">All Categories</option>
          <option value="1D">1D</option>
          <option value="2D">2D</option>
          <option value="Stacked">Stacked</option>
          <option value="Composite">Composite</option>
          <option value="Postal">Postal</option>
          <option value="Color">Color</option>
        </select>
      </div>
      <div class="table-wrap">
        <table id="repoTable">
          <thead><tr><th>ID</th><th>Enum Identifier</th><th>Format Name</th><th>Dim</th><th>Category</th><th>Decoder File</th><th>Status</th></tr></thead>
          <tbody>
            ${rows.map(f => `<tr data-cat="${esc(f.category)}">
              <td class="mono">${esc(f.enum_id)}</td>
              <td class="mono" style="font-size:0.78rem">${esc(f.enum_name)}</td>
              <td><strong>${esc(f.name)}</strong></td>
              <td>${esc(f.dimension || "")}</td>
              <td><span class="badge badge-blue">${esc(f.category)}</span></td>
              <td class="mono" style="font-size:0.78rem">${esc(f.decoder_file || "")}</td>
              <td>${statusBadge(f.status)}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function bindRepoFilter() {
    const inp = document.getElementById("repoFilter");
    const sel = document.getElementById("repoCat");
    if (!inp || !sel) return;
    function apply() {
      const q = inp.value.trim().toLowerCase();
      const cat = sel.value;
      document.querySelectorAll("#repoTable tbody tr").forEach(tr => {
        const matchCat = cat === "ALL" || tr.dataset.cat === cat;
        const matchText = !q || tr.textContent.toLowerCase().includes(q);
        tr.style.display = matchCat && matchText ? "" : "none";
      });
    }
    inp.addEventListener("input", apply);
    sel.addEventListener("change", apply);
  }

  function renderComparison(list, title, role) {
    const repos = list.filter(r => r.is_open_source);
    const prim = role === "decoder" ? DB.primary_repos.repositories : [];
    const matrix = DB.primary_repos.compatibility_matrix;
    const syms = DB.symbologies.filter(s => s.is_barcode_symbology);
    return `
      <h1>${esc(title)}</h1>
      <p class="lead">Matrix comparing ${role === "decoder" ? "all 3 primary repositories individually alongside " : ""}open-source ${esc(role)} support across documented symbologies.</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Symbology</th>
              <th>Category</th>
              ${prim.map(p => `<th><a href="#repo/${esc(p.id)}">${esc(p.name)}</a></th>`).join("")}
              ${repos.map(r => `<th>${esc(r.name.split(" ")[0])}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${syms.map(s => `<tr>
              <td><a href="#symbology/${esc(s.id)}"><strong>${esc(s.name)}</strong></a></td>
              <td><span class="badge badge-blue">${esc(s.category)}</span></td>
              ${prim.map(p => {
                const pm = (matrix[s.id] || {})[p.id] || "Unknown";
                return `<td>${statusBadge(pm)}</td>`;
              }).join("")}
              ${repos.map(r => {
                const full = (r.supported_1d || []).includes(s.id) || (r.supported_2d || []).includes(s.id) || (r.supported_postal || []).includes(s.id);
                const part = (r.partial_formats || []).includes(s.id);
                return `<td>${full ? `<span class="badge badge-green">Yes</span>` : part ? `<span class="badge badge-amber">Partial</span>` : `<span class="badge badge-muted">—</span>`}</td>`;
              }).join("")}
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderSimpleTable(title, lead, headers, rows) {
    return `
      <h1>${esc(title)}</h1>
      <p class="lead">${esc(lead)}</p>
      <div class="table-wrap">
        <table>
          <thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
    `;
  }

  function bindDirectoryEvents(rerender) {
    ["fCategory", "fLength", "fVerif"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", () => {
        if (id === "fCategory") state.categoryFilter = el.value;
        if (id === "fLength") state.lengthFilter = el.value;
        if (id === "fVerif") state.verificationFilter = el.value;
        rerender();
      });
    });
    [["fNumeric", "onlyNumeric"], ["fBinary", "onlyBinary"], ["fGS1", "onlyGS1"]].forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", () => { state[key] = el.checked; rerender(); });
    });
    document.querySelectorAll("th.sortable").forEach(th => {
      th.addEventListener("click", () => {
        const key = th.dataset.sort;
        if (state.sortKey === key) state.sortDir *= -1;
        else { state.sortKey = key; state.sortDir = 1; }
        rerender();
      });
    });
  }

  function route() {
    const hash = (location.hash || "#home").slice(1);
    sidebar.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");

    document.querySelectorAll(".nav a").forEach(a => {
      a.classList.toggle("active", a.dataset.route === hash || (hash.startsWith("symbology/") && a.dataset.route === "directory"));
    });

    if (hash.startsWith("symbology/")) {
      app.innerHTML = renderDetail(hash.slice("symbology/".length));
      return;
    }
    if (hash.startsWith("repo/")) {
      app.innerHTML = renderPrimaryRepoPage(hash.slice("repo/".length));
      bindRepoFilter();
      return;
    }

    switch (hash) {
      case "home":
      case "":
        app.innerHTML = renderHome();
        break;
      case "directory":
        app.innerHTML = renderDirectory("Complete Barcode Directory", "Searchable master compatibility table across all documented symbologies.", null);
        bindDirectoryEvents(route);
        break;
      case "1d":
        app.innerHTML = renderDirectory("1D / Linear Barcodes", "Single-row linear barcode symbologies.", ["1D"]);
        bindDirectoryEvents(route);
        break;
      case "2d":
        app.innerHTML = renderDirectory("2D / Matrix & Color Barcodes", "Two-dimensional matrix, QR, and polychrome symbologies.", ["2D", "Color"]);
        bindDirectoryEvents(route);
        break;
      case "stacked":
        app.innerHTML = renderDirectory("Stacked & Composite Barcodes", "Stacked linear rows and linked composite symbologies.", ["Stacked", "Composite"]);
        bindDirectoryEvents(route);
        break;
      case "postal":
        app.innerHTML = renderDirectory("Postal Barcodes", "2-state, 4-state, and postal routing formats.", ["Postal"]);
        bindDirectoryEvents(route);
        break;
      case "other":
        app.innerHTML = renderDirectory("Related Technologies (Non-Barcode)", "RF/NFC/DPM profiles that are NOT optical barcode symbologies.", ["Related Technology"]);
        bindDirectoryEvents(route);
        break;
      case "scanners":
        app.innerHTML = renderRepos(DB.scanners, "Scanner Repositories", "Open-source barcode decoding libraries (commercial sample repos explicitly segregated).");
        break;
      case "generators":
        app.innerHTML = renderRepos(DB.generators, "Generator Repositories", "Open-source barcode encoding and rendering libraries (kept separate from scanners).");
        break;
      case "compare-scanners":
        app.innerHTML = renderComparison(DB.scanners, "Scanner Compatibility Comparison", "decoder");
        break;
      case "compare-generators":
        app.innerHTML = renderComparison(DB.generators, "Generator Compatibility Comparison", "encoder");
        break;
      case "standards":
        app.innerHTML = renderSimpleTable(
          "Standards Directory",
          "ISO/IEC, GS1, AIM, and national postal specifications.",
          ["Code", "Title", "Organization", "Scope"],
          DB.standards.map(s => [`<a href="${esc(s.url)}" target="_blank" rel="noopener"><strong>${esc(s.code)}</strong></a>`, esc(s.title), esc(s.organization), esc(s.scope)])
        );
        break;
      case "iso15424":
        app.innerHTML = `
          <div class="notice">${esc(DB.iso15424.note)}</div>
          ${renderSimpleTable(
            "ISO/IEC 15424:2025 Symbology Identifier Registry",
            DB.iso15424.standard,
            ["Identifier", "Symbology", "Category", "Database Record", "Verification", "Notes"],
            DB.iso15424.entries.map(e => [
              `<code>${esc(e.code)}</code>`,
              `<strong>${esc(e.symbology_name)}</strong>`,
              `<span class="badge badge-blue">${esc(e.category)}</span>`,
              e.record_id ? `<a href="#symbology/${esc(e.record_id)}"><code>${esc(e.record_id)}</code></a>` : `<span class="badge badge-muted">None</span>`,
              statusBadge(e.verification_status),
              esc(e.notes)
            ])
          )}
        `;
        break;
      case "charsets":
        app.innerHTML = renderSimpleTable(
          "Character Sets & Control Mechanisms",
          "Encoding ranges, ECI designators, Code 128 sets, and FNC1.",
          ["Name", "Range", "Description", "Used By"],
          DB.character_sets.map(c => [`<strong>${esc(c.name)}</strong>`, `<code>${esc(c.range)}</code>`, esc(c.description), esc(c.used_by.join(", "))])
        );
        break;
      case "checksums":
        app.innerHTML = renderSimpleTable(
          "Checksum & Error Correction Algorithms",
          "Exact check digit calculations and Reed-Solomon/CRC/BCH methods.",
          ["Algorithm", "Formula", "Example / Notes", "Used By"],
          DB.checksums.map(a => [`<strong>${esc(a.name)}</strong>`, esc(a.formula), esc(a.example), esc(a.used_by.join(", "))])
        );
        break;
      case "gs1":
        app.innerHTML = `
          <div class="notice">${esc(DB.gs1.note)}</div>
          ${renderSimpleTable("GS1 Application Identifiers", "Core supply-chain and retail Application Identifiers (AIs).", ["AI", "Title", "Format", "Description"], DB.gs1.application_identifiers.map(a => [`<code>(${esc(a.ai)})</code>`, `<strong>${esc(a.title)}</strong>`, esc(a.format), esc(a.description)]))}
          <h2>GS1 Carrier Symbologies</h2>
          <div class="table-wrap"><table><thead><tr><th>GS1 Name</th><th>Base Symbology</th><th>Framing</th><th>Typical Use</th></tr></thead><tbody>
          ${DB.gs1.gs1_carriers.map(c => `<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.base_symbology)}</td><td>${esc(c.prefix)}</td><td>${esc(c.typical_use)}</td></tr>`).join("")}
          </tbody></table></div>
          ${DB.gs1_validators ? `
            <h2>GS1 Parsers, Validators &amp; Syntax Tools (Not Scanners/Generators)</h2>
            <p class="card-meta">${esc(DB.gs1_validators.note)}</p>
            <div class="card-grid">
              ${DB.gs1_validators.repositories.map(r => `<div class="card">
                <a class="card-title" href="${esc(r.github_url)}" target="_blank" rel="noopener">${esc(r.name)}</a>
                <div class="card-meta">${esc(r.languages.join(", "))} · ${esc(r.license)}</div>
                <div style="font-size:0.86rem">${esc(r.purpose)}</div>
              </div>`).join("")}
            </div>
          ` : ""}
        `;
        break;
      case "glossary":
        app.innerHTML = renderSimpleTable(
          "Technical Glossary",
          "Core barcode engineering terminology.",
          ["Term", "Definition"],
          DB.glossary.map(g => [`<strong>${esc(g.term)}</strong>`, esc(g.definition)])
        );
        break;
      case "methodology":
        app.innerHTML = `
          <h1>Sources &amp; Research Methodology</h1>
          <p class="lead">Evidence-first rules separating optical symbologies, payload conventions, scanners, and generators.</p>
          <div class="card">
            <h3>Verification Priority</h3>
            <ol>
              <li>Official ISO/IEC, AIM, GS1, and national postal specifications.</li>
              <li>Official open-source project documentation and license files.</li>
              <li>Official source code and automated test suites.</li>
              <li>Independent reference implementations.</li>
            </ol>
            <p class="card-meta">Full details: <code>RESEARCH_METHODOLOGY.md</code>, <code>DATA_SOURCES.md</code>, <code>verification/sources.json</code>.</p>
          </div>
        `;
        break;
      case "contributing":
        app.innerHTML = `
          <h1>Contribution Guide</h1>
          <p class="lead">All records are maintained as validated JSON under <code>data/</code>.</p>
          <div class="card">
            <h3>Validation Pipeline</h3>
            <pre class="mono" style="margin:6px 0;padding:10px;background:var(--bg);border-radius:8px;overflow:auto">python scripts/verify_taxonomy.py
python scripts/validate_database.py
python scripts/build_site_data.py</pre>
            <p class="card-meta">See <code>CONTRIBUTING.md</code> and <code>data/schema/symbology.schema.json</code> before submitting a pull request.</p>
          </div>
        `;
        break;
      default:
        app.innerHTML = renderHome();
    }
  }

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    if (location.hash !== "#directory" && !["#1d", "#2d", "#stacked", "#postal", "#other"].includes(location.hash)) {
      location.hash = "#directory";
    } else {
      route();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  const savedTheme = localStorage.getItem("bd-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("bd-theme", next);
  });

  menuBtn.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  window.addEventListener("hashchange", route);
  route();
})();
