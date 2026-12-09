import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowRight, ArrowUpRight, BadgeCheck, Ban,
  Check, CheckCircle2, ChevronDown, CircleHelp, Clock3, FileCheck2,
  FileText, FolderOpen, KeyRound, LockKeyhole, Menu, ShieldCheck,
  Users, X, XCircle
} from "lucide-react";
import { initialDemoState, loadDemoState, resources } from "./data";

function StatusBadge({ status }) {
  const className = {
    Established: "status status-established",
    Revoked: "status status-revoked",
    Pending: "status status-pending",
    Approved: "status status-approved",
    Rejected: "status status-rejected"
  }[status] || "status";
  const Icon = status === "Approved" || status === "Established"
    ? CheckCircle2
    : status === "Rejected" || status === "Revoked"
      ? XCircle
      : Clock3;
  return <span className={className}><Icon size={13} />{status}</span>;
}

function Modal({ title, subtitle, onClose, children, wide = false }) {
  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <section className={`modal ${wide ? "modal-wide" : ""}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-heading">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button>
        </div>
        {children}
      </section>
    </div>
  );
}

function App() {
  const [demo, setDemo] = useState(loadDemoState);
  const [role, setRole] = useState("Host");
  const [resourceModal, setResourceModal] = useState(false);
  const [consentModal, setConsentModal] = useState(false);
  const [revokeModal, setRevokeModal] = useState(false);
  const [selectedResource, setSelectedResource] = useState(demo.obligation.resourceId || "");
  const [previewResourceId, setPreviewResourceId] = useState("");
  const [draftDecision, setDraftDecision] = useState(
    demo.obligation.decision === "Pending" ? "" : demo.obligation.decision
  );
  const [toast, setToast] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const revoked = demo.connection.status === "Revoked";
  const assignedResource = useMemo(
    () => resources.find((resource) => resource.id === demo.obligation.resourceId),
    [demo.obligation.resourceId]
  );
  const previewResource = useMemo(
    () => resources.find((resource) => resource.id === previewResourceId),
    [previewResourceId]
  );

  useEffect(() => {
    localStorage.setItem("anumati-dpi-demo-state", JSON.stringify(demo));
  }, [demo]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = (message) => setToast(message);

  const submitResource = () => {
    if (revoked) return;
    if (!selectedResource) {
      notify("Select a resource before submitting the obligation.");
      return;
    }
    setDemo((current) => ({
      ...current,
      obligation: {
        ...current.obligation,
        resourceId: selectedResource,
        submitted: true,
        consentStatus: "Pending",
        decision: "Pending"
      }
    }));
    setDraftDecision("");
    setResourceModal(false);
    notify("Resource submitted. Consent is now pending guest review.");
  };

  const saveDecision = () => {
    if (revoked) return;
    if (!draftDecision) {
      notify("Choose Approve or Reject before saving.");
      return;
    }
    setDemo((current) => ({
      ...current,
      obligation: {
        ...current.obligation,
        consentStatus: draftDecision,
        decision: draftDecision
      }
    }));
    notify(`Consent decision saved: ${draftDecision}.`);
  };

  const revokeConnection = () => {
    setDemo((current) => ({
      ...current,
      connection: { ...current.connection, status: "Revoked" }
    }));
    setRevokeModal(false);
    setResourceModal(false);
    setConsentModal(false);
    notify("Connection revoked. All connection actions are now disabled.");
  };

  const navItems = [
    { label: "Overview", href: "#overview", icon: Activity },
    { label: "Connection", href: "#connection", icon: Users },
    { label: "Obligations", href: "#obligations", icon: FileCheck2 },
    { label: "Consent artefact", href: "#consent", icon: ShieldCheck }
  ];

  const obligation = demo.obligation;
  const consentStatus = obligation.consentStatus;
  const canReviewConsent = obligation.submitted && !revoked;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={23} /></div>
          <div><strong>anumati<span>DPI</span></strong><small>CONSENT WORKSPACE</small></div>
          <button className="mobile-close icon-button" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map(({ label, href, icon: Icon }, index) => (
            <a key={label} className={index === 0 ? "nav-item nav-item-active" : "nav-item"} href={href} onClick={() => setMobileNavOpen(false)}>
              <Icon size={17} /><span>{label}</span>{index === 0 && <span className="nav-dot" />}
            </a>
          ))}
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-security">
          <div className="security-icon"><LockKeyhole size={17} /></div>
          <strong>Privacy by design</strong>
          <p>Consent controls access. Data stays in the owner's locker.</p>
        </div>
        <div className="sidebar-footer">
          <div className="avatar avatar-small">AN</div>
          <div><strong>Demo workspace</strong><small>Local mock session</small></div>
          <span className="online-dot" />
        </div>
      </aside>

      {mobileNavOpen && <button className="mobile-scrim" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation overlay" />}

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu icon-button" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div className="breadcrumb">Workspace <span>/</span> Connections <span>/</span> <b>Connection details</b></div>
          </div>
          <div className="topbar-right">
            <span className="environment-pill"><span /> MOCK ENVIRONMENT</span>
            <button className="help-button" onClick={() => notify("This is a frontend demonstration using local mock data.")}><CircleHelp size={17} /> Help</button>
            <div className="avatar">AN</div>
          </div>
        </header>

        <div className="page-wrap">
          <div className="page-heading">
            <div>
              <div className="eyebrow">CONNECTION MANAGEMENT</div>
              <h1>Connection workspace</h1>
              <p>Review obligations and manage consent between connected organisations.</p>
            </div>
            <div className="role-control-wrap">
              <span className="role-label">VIEW AS</span>
              <div className="role-switch" role="group" aria-label="Switch Host or Guest view">
                <button className={role === "Host" ? "role-option role-active" : "role-option"} onClick={() => setRole("Host")}>Host</button>
                <button className={role === "Guest" ? "role-option role-active" : "role-option"} onClick={() => setRole("Guest")}>Guest</button>
              </div>
            </div>
          </div>

          {revoked && (
            <div className="revoked-banner">
              <Ban size={18} />
              <div><strong>This connection has been revoked.</strong><span>Consent and resource actions are disabled for both organisations.</span></div>
            </div>
          )}

          <section className="connection-card" id="connection">
            <div className="connection-card-top">
              <div className="connection-title-wrap">
                <div className="connection-icon"><Users size={21} /></div>
                <div>
                  <div className="eyebrow">CONNECTION NAME</div>
                  <h2>{demo.connection.name}</h2>
                  <span className="connection-id">ID: {demo.connection.id}</span>
                </div>
              </div>
              <StatusBadge status={demo.connection.status} />
            </div>
            <div className="connection-divider" />
            <div className="connection-meta">
              <div className="party-block">
                <div className="party-avatar guest-avatar">KH</div>
                <div><small>GUEST ORGANISATION</small><strong>{demo.connection.guest}</strong><span>Initiating organisation</span></div>
              </div>
              <div className="direction-line">
                <span>Connection established</span><div><i /><ArrowRight size={17} /><i /></div>
              </div>
              <div className="party-block party-host">
                <div className="party-avatar host-avatar">LI</div>
                <div><small>HOST ORGANISATION</small><strong>{demo.connection.host}</strong><span>Endpoint owner</span></div>
              </div>
              <div className="connection-date"><small>CREATED ON</small><strong>{demo.connection.createdAt}</strong></div>
            </div>
            <div className="connection-card-bottom">
              <div className="role-context">
                <span className="context-dot" />
                You are viewing as <strong>{role}</strong> · {role === "Host" ? "LIC Insurance manages the shared resource." : "Kaveri Hospital reviews and responds to consent."}
              </div>
              <button className="button button-danger-outline" disabled={revoked} onClick={() => setRevokeModal(true)}><Ban size={15} /> Revoke connection</button>
            </div>
          </section>

          <section className="metrics-grid" aria-label="Connection summary">
            <div className="metric-card">
              <div className="metric-icon metric-blue"><FileText size={18} /></div>
              <div><span>Host obligations</span><strong>01</strong><small>Configured obligation</small></div>
            </div>
            <div className="metric-card">
              <div className="metric-icon metric-purple"><KeyRound size={18} /></div>
              <div><span>Resource selected</span><strong>{assignedResource ? "01" : "00"}</strong><small>{assignedResource ? "1 resource linked" : "Awaiting host selection"}</small></div>
            </div>
            <div className="metric-card">
              <div className="metric-icon metric-amber"><Clock3 size={18} /></div>
              <div><span>Consent status</span><strong className="metric-status">{consentStatus}</strong><small>{obligation.submitted ? "Submitted for guest review" : "Not yet submitted"}</small></div>
            </div>
          </section>

          <section className="content-card" id="obligations">
            <div className="section-heading">
              <div>
                <div className="eyebrow">DATA SHARING TERMS</div>
                <h2>Host obligations</h2>
                <p>Each obligation describes the purpose and type of data transaction.</p>
              </div>
              <span className="count-pill">1 obligation</span>
            </div>

            {role === "Host" ? (
              <div className="role-instruction"><FolderOpen size={17} /><span>Select a resource from the host locker for each obligation, then submit it for guest consent.</span></div>
            ) : (
              <div className="role-instruction guest-instruction"><ShieldCheck size={17} /><span>Review the consent artefact and record your decision on behalf of Kaveri Hospital.</span></div>
            )}

            <div className="table-scroll">
              <table className="obligations-table">
                <thead>
                  <tr>
                    <th>NO.</th><th>OBLIGATION</th><th>PURPOSE</th><th>DATA TRANSACTION</th>
                    <th>{role === "Host" ? "SELECTED RESOURCE" : "DATA ELEMENT"}</th><th>CONSENT ARTEFACT</th><th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="row-number">01</td>
                    <td><strong>{obligation.name}</strong><small>Host obligation</small></td>
                    <td>{obligation.purpose}</td>
                    <td><span className="transaction-tag">Share</span></td>
                    <td>
                      {role === "Host" ? (
                        <div className="resource-cell">
                          {assignedResource ? <strong className="resource-name">{assignedResource.name}</strong> : <span className="muted-text">Not selected</span>}
                          <button className="button button-secondary button-small" disabled={revoked} onClick={() => {
                            setSelectedResource(obligation.resourceId || "");
                            setPreviewResourceId("");
                            setResourceModal(true);
                          }}>{assignedResource ? "Change resource" : "Select resource"}</button>
                        </div>
                      ) : (
                        <div className="resource-cell">
                          <strong className="resource-name">{assignedResource?.name || "Awaiting host submission"}</strong>
                          <small className="muted-text">{assignedResource ? "Shared by LIC Insurance" : "No resource assigned yet"}</small>
                        </div>
                      )}
                    </td>
                    <td><button className="view-link" disabled={revoked || !obligation.submitted} onClick={() => setConsentModal(true)}><FileText size={14} /> View</button></td>
                    <td><StatusBadge status={consentStatus} /></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {role === "Host" && (
              <div className="table-footer">
                <div className="footer-note"><LockKeyhole size={14} /> Only a consent token is shared. The underlying data remains in the host locker.</div>
                <button className="button button-primary" disabled={revoked} onClick={submitResource}><Check size={16} /> Submit obligation</button>
              </div>
            )}

            <div className="guest-decision-panel">
              <div className="decision-copy">
                <strong>{role} consent decision</strong>
                <span>{!obligation.submitted ? "Submit a resource first. Consent review will then be available to both parties." : `As ${role}, choose whether to approve or reject this consent artefact.`}</span>
              </div>
              <div className="decision-actions">
                <button className={`decision-button approve ${draftDecision === "Approved" ? "decision-selected" : ""}`} disabled={!canReviewConsent} onClick={() => setDraftDecision("Approved")}><CheckCircle2 size={16} /> Approve</button>
                <button className={`decision-button reject ${draftDecision === "Rejected" ? "decision-selected" : ""}`} disabled={!canReviewConsent} onClick={() => setDraftDecision("Rejected")}><XCircle size={16} /> Reject</button>
                <button className="button button-primary" disabled={!canReviewConsent || !draftDecision} onClick={saveDecision}>Save decision</button>
              </div>
            </div>
          </section>

          <section className="bottom-grid" id="consent">
            <div className="info-card consent-info-card">
              <div className="info-card-heading"><div className="info-icon"><ShieldCheck size={18} /></div><div><h3>Consent artefact</h3><p>Permission record linked to the selected resource.</p></div></div>
              <div className="token-preview">
                <div><small>DATA ACCESS TOKEN</small><strong>{obligation.submitted ? "ANU-TKN-••••-••••-7D60" : "Not generated yet"}</strong></div>
                <KeyRound size={19} />
              </div>
              <div className="info-card-footer">
                <span><LockKeyhole size={13} /> Token only · No raw data</span>
                <button className="text-button" disabled={revoked || !obligation.submitted} onClick={() => setConsentModal(true)}>View artefact <ArrowUpRight size={14} /></button>
              </div>
            </div>

            <div className="info-card process-card">
              <div className="info-card-heading"><div className="info-icon process-icon"><Activity size={18} /></div><div><h3>Consent lifecycle</h3><p>Track the current stage of this connection.</p></div></div>
              <div className="lifecycle">
                <div className="lifecycle-step step-done"><span><Check size={13} /></span><div><strong>Connection established</strong><small>Both lockers are logically connected</small></div></div>
                <div className={`lifecycle-step ${obligation.submitted ? "step-done" : "step-current"}`}><span>{obligation.submitted ? <Check size={13} /> : "2"}</span><div><strong>Host submits obligation</strong><small>{obligation.submitted ? "Resource selected and submitted" : "Awaiting host submission"}</small></div></div>
                <div className={`lifecycle-step ${consentStatus === "Approved" || consentStatus === "Rejected" ? "step-done" : "step-current"}`}><span>{consentStatus === "Approved" || consentStatus === "Rejected" ? <Check size={13} /> : "3"}</span><div><strong>Guest decision</strong><small>{consentStatus === "Pending" ? "Awaiting approval or rejection" : `Decision saved: ${consentStatus}`}</small></div></div>
              </div>
            </div>
          </section>

          <footer className="page-footer">
            <span>© 2026 AnumatiDPI · Frontend demonstration</span>
            <span><LockKeyhole size={13} /> Mock data only · No real records exchanged</span>
          </footer>
        </div>
      </main>

      {resourceModal && (
        <Modal title="Select resource" subtitle="Choose the host-side resource that fulfils this obligation." onClose={() => setResourceModal(false)} wide>
          <div className="modal-context"><span className="context-label">OBLIGATION</span><strong>{obligation.name}</strong><span>{obligation.purpose}</span></div>
          <div className="resource-list">
            {resources.map((resource) => (
              <div key={resource.id} className={`resource-option ${selectedResource === resource.id ? "resource-option-selected" : ""}`}>
                <input id={`resource-${resource.id}`} type="radio" name="resource" value={resource.id} checked={selectedResource === resource.id} onChange={() => setSelectedResource(resource.id)} />
                <label htmlFor={`resource-${resource.id}`} className="resource-option-main">
                  <span className="resource-radio" />
                  <span className="resource-option-icon"><FileText size={18} /></span>
                  <span className="resource-option-copy"><strong>{resource.name}</strong><small>{resource.description}</small><em>{resource.category} · Updated {resource.updated}</em></span>
                </label>
                <button type="button" className="resource-view-button" onClick={() => setPreviewResourceId(resource.id)}>View</button>
                {selectedResource === resource.id && <BadgeCheck className="selected-check" size={19} />}
              </div>
            ))}
          </div>
          {previewResource && (
            <div className="resource-preview">
              <div className="resource-preview-heading"><FileText size={16} /><strong>{previewResource.name}</strong></div>
              <p>{previewResource.description}</p>
              <span>{previewResource.category} · Updated {previewResource.updated}</span>
              <small><LockKeyhole size={12} /> Metadata preview only. No resource contents are opened or transferred.</small>
            </div>
          )}
          <div className="modal-footer">
            <span className="modal-footnote"><LockKeyhole size={13} /> Selecting a resource does not transfer its contents.</span>
            <div><button className="button button-secondary" onClick={() => setResourceModal(false)}>Cancel</button><button className="button button-primary" onClick={submitResource}>Submit selection</button></div>
          </div>
        </Modal>
      )}

      {consentModal && (
        <Modal title="Consent artefact" subtitle="A machine-readable permission record represented here as a human-readable preview." onClose={() => setConsentModal(false)} wide>
          <div className="artefact-banner"><div className="artefact-shield"><ShieldCheck size={22} /></div><div><strong>Consent artefact generated</strong><span>This artefact describes permission; it does not contain the underlying patient record.</span></div><StatusBadge status={consentStatus} /></div>
          <div className="artefact-grid">
            <div className="artefact-field"><small>CONNECTION</small><strong>{demo.connection.name}</strong></div>
            <div className="artefact-field"><small>DATA OWNER / HOST</small><strong>{demo.connection.host}</strong></div>
            <div className="artefact-field"><small>RECEIVER / GUEST</small><strong>{demo.connection.guest}</strong></div>
            <div className="artefact-field"><small>DATA RESOURCE</small><strong>{assignedResource?.name || "Not assigned"}</strong></div>
            <div className="artefact-field"><small>PURPOSE</small><strong>{obligation.purpose}</strong></div>
            <div className="artefact-field"><small>TRANSACTION TYPE</small><strong>Share</strong></div>
            <div className="artefact-field"><small>PERMISSION DURATION</small><strong>{demo.connection.duration}</strong></div>
            <div className="artefact-field"><small>USAGE CONDITION</small><strong>{demo.connection.condition}</strong></div>
          </div>
          <div className="token-box">
            <div><small><KeyRound size={13} /> DATA ACCESS TOKEN</small><strong>{obligation.token}</strong><span>Opaque reference token · Mock value · Not a usable credential</span></div>
            <button className="button button-secondary button-small" onClick={() => {
              navigator.clipboard?.writeText(obligation.token).then(() => notify("Mock token copied.")).catch(() => notify("Clipboard access is unavailable in this browser."));
            }}>Copy token</button>
          </div>
          <div className="privacy-note"><LockKeyhole size={15} /><span><strong>Privacy boundary:</strong> The token represents a link to data held by the owner. No raw medical, insurance, or personal data is displayed or transferred in this demo.</span></div>
          <div className="modal-footer"><span className="modal-footnote">Artefact ID: ART-ANU-001</span><button className="button button-primary" onClick={() => setConsentModal(false)}>Done</button></div>
        </Modal>
      )}

      {revokeModal && (
        <Modal title="Revoke this connection?" subtitle="This action cannot be undone in the demo session." onClose={() => setRevokeModal(false)}>
          <div className="warning-panel"><Ban size={21} /><div><strong>Both organisations will lose access to connection actions.</strong><p>Resource submission, consent review, and artefact viewing will be disabled after revocation.</p></div></div>
          <div className="modal-footer revoke-footer"><button className="button button-secondary" onClick={() => setRevokeModal(false)}>Keep connection</button><button className="button button-danger" onClick={revokeConnection}>Yes, revoke connection</button></div>
        </Modal>
      )}

      {toast && <div className="toast" role="status"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  );
}

export default App;