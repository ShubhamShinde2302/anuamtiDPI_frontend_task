export const connectionSeed = {
  id: "CON-ANU-2026-001",
  name: "Felicitation between Kaveri and LIC Insurance",
  status: "Established",
  host: "LIC Insurance",
  guest: "Kaveri Hospital",
  createdAt: "09 Dec 2026",
  purpose: "Claiming Insurance for Patient Data",
  duration: "30 days from approval",
  condition: "Use only for the stated insurance claim purpose"
};

export const obligationSeed = {
  id: "OBL-001",
  name: "Insurance Claim Receipt",
  purpose: "Claiming Insurance for Patient Data",
  transactionType: "Share",
  resourceId: "",
  submitted: false,
  consentStatus: "Pending",
  decision: "Pending",
  token: "ANU-TKN-8F3A-91C2-7D60"
};

export const resources = [
  {
    id: "res-claim",
    name: "Insurance Claim Receipt",
    description: "Claim document prepared for the insurance request.",
    category: "Insurance document",
    updated: "09 Dec 2026"
  },
  {
    id: "res-xray",
    name: "Chest X-Ray Report",
    description: "Imaging report available in the host locker.",
    category: "Diagnostic report",
    updated: "08 Dec 2026"
  },
  {
    id: "res-cbc",
    name: "CBC Blood Test Report",
    description: "Complete blood count report available in the host locker.",
    category: "Laboratory report",
    updated: "08 Dec 2026"
  },
  {
    id: "res-treatment",
    name: "Treatment Summary",
    description: "Summary of treatment relevant to the claim.",
    category: "Clinical summary",
    updated: "07 Dec 2026"
  }
];

export const initialDemoState = {
  connection: connectionSeed,
  obligation: obligationSeed
};

export function loadDemoState() {
  try {
    const saved = localStorage.getItem("anumati-dpi-demo-state");
    if (!saved) return initialDemoState;
    const parsed = JSON.parse(saved);
    if (!parsed?.connection || !parsed?.obligation) return initialDemoState;
    return parsed;
  } catch {
    return initialDemoState;
  }
}