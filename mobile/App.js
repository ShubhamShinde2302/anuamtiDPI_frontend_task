import React, { useState } from "react";
import {
  Alert, Modal, Pressable, SafeAreaView, ScrollView, StatusBar,
  StyleSheet, Text, View
} from "react-native";

const RESOURCE_OPTIONS = [
  { id: "claim", name: "Insurance Claim Receipt", type: "Insurance document" },
  { id: "xray", name: "Chest X-Ray Report", type: "Diagnostic report" },
  { id: "cbc", name: "CBC Blood Test Report", type: "Laboratory report" },
  { id: "treatment", name: "Treatment Summary", type: "Clinical summary" }
];

const COLORS = {
  navy: "#102b55", blue: "#2864d7", ink: "#203858",
  muted: "#7e8da2", line: "#e7edf4", bg: "#f4f7fb",
  green: "#18875b", red: "#c74747", amber: "#a46c0c"
};

function Pill({ label, tone = "blue" }) {
  const palette = {
    blue: { bg: "#edf4ff", fg: "#2864b9" },
    green: { bg: "#e8f7ef", fg: "#18875b" },
    amber: { bg: "#fff5df", fg: "#a46c0c" },
    red: { bg: "#fff0ef", fg: "#b43e3e" }
  }[tone];
  return <View style={[styles.pill, { backgroundColor: palette.bg }]}><Text style={{ color: palette.fg, fontSize: 11, fontWeight: "700" }}>{label}</Text></View>;
}

function ActionButton({ title, onPress, disabled, variant = "primary" }) {
  return (
    <Pressable disabled={disabled} onPress={onPress} style={({ pressed }) => [
      styles.button,
      variant === "secondary" && styles.buttonSecondary,
      variant === "danger" && styles.buttonDanger,
      disabled && styles.disabled,
      pressed && !disabled && { opacity: 0.82 }
    ]}>
      <Text style={[styles.buttonText, variant === "secondary" && styles.secondaryText]}>{title}</Text>
    </Pressable>
  );
}

export default function App() {
  const [role, setRole] = useState("Guest");
  const [resource, setResource] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [decision, setDecision] = useState("Pending");
  const [draftDecision, setDraftDecision] = useState("");
  const [revoked, setRevoked] = useState(false);
  const [resourceModal, setResourceModal] = useState(false);
  const [tokenModal, setTokenModal] = useState(false);

  const disabled = revoked;
  const saveDecision = () => {
    if (!draftDecision) {
      Alert.alert("Choose a decision", "Select Approve or Reject before saving.");
      return;
    }
    setDecision(draftDecision);
    Alert.alert("Decision saved", `Consent status: ${draftDecision}`);
  };
  const submitResource = () => {
    if (!resource) {
      Alert.alert("Select a resource", "Choose one resource before submitting.");
      return;
    }
    setSubmitted(true);
    setDecision("Pending");
    setDraftDecision("");
    setResourceModal(false);
    Alert.alert("Submitted", "The obligation is ready for guest consent review.");
  };
  const confirmRevoke = () => {
    Alert.alert(
      "Revoke connection?",
      "All resource and consent actions will be disabled.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Revoke", style: "destructive", onPress: () => setRevoked(true) }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.navy} />
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}><Text style={styles.brandMarkText}>A</Text></View>
          <View><Text style={styles.brand}>anumati<Text style={{ color: "#9fc0ff" }}>DPI</Text></Text><Text style={styles.brandSub}>CONSENT WORKSPACE</Text></View>
        </View>
        <Pill label={revoked ? "Revoked" : "Established"} tone={revoked ? "red" : "green"} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>MOBILE CONNECTION VIEW</Text>
        <Text style={styles.title}>Connection details</Text>
        <Text style={styles.subtitle}>Felicitation between Kaveri and LIC Insurance</Text>

        <View style={styles.roleCard}>
          <Text style={styles.cardLabel}>VIEW AS</Text>
          <View style={styles.roleSwitch}>
            {["Host", "Guest"].map((item) => (
              <Pressable key={item} onPress={() => setRole(item)} style={[styles.roleButton, role === item && styles.roleButtonActive]}>
                <Text style={[styles.roleText, role === item && styles.roleTextActive]}>{item}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {revoked && <View style={styles.revokedBox}><Text style={styles.revokedTitle}>Connection revoked</Text><Text style={styles.revokedText}>All connection actions are disabled.</Text></View>}

        <View style={styles.card}>
          <Text style={styles.cardLabel}>CONNECTED ORGANISATIONS</Text>
          <View style={styles.partyRow}>
            <View style={styles.partyBadge}><Text style={styles.partyBadgeText}>KH</Text></View>
            <View style={{ flex: 1 }}><Text style={styles.partyRole}>GUEST</Text><Text style={styles.partyName}>Kaveri Hospital</Text></View>
          </View>
          <View style={styles.connector}><Text style={styles.connectorText}>↓  Connection established  ↓</Text></View>
          <View style={styles.partyRow}>
            <View style={[styles.partyBadge, { backgroundColor: "#f3efff" }]}><Text style={[styles.partyBadgeText, { color: "#7455b6" }]}>LI</Text></View>
            <View style={{ flex: 1 }}><Text style={styles.partyRole}>HOST</Text><Text style={styles.partyName}>LIC Insurance</Text></View>
          </View>
          <View style={styles.divider} />
          <View style={styles.inlineBetween}><Text style={styles.muted}>Connection status</Text><Pill label={revoked ? "Revoked" : "Established"} tone={revoked ? "red" : "green"} /></View>
        </View>

        <View style={styles.card}>
          <View style={styles.inlineBetween}>
            <View><Text style={styles.cardTitle}>Host obligation</Text><Text style={styles.muted}>OBL-001 · 01 obligation</Text></View>
            <Pill label={decision} tone={decision === "Approved" ? "green" : decision === "Rejected" ? "red" : "amber"} />
          </View>
          <Text style={styles.obligationName}>Insurance Claim Receipt</Text>
          <Text style={styles.muted}>Purpose: Claiming Insurance for Patient Data</Text>
          <View style={styles.divider} />
          <Text style={styles.cardLabel}>SELECTED RESOURCE</Text>
          <Text style={styles.resourceName}>{resource ? RESOURCE_OPTIONS.find((item) => item.id === resource)?.name : "No resource selected"}</Text>
          {role === "Host" ? (
            <ActionButton title="Select resource" onPress={() => setResourceModal(true)} disabled={disabled} variant="secondary" />
          ) : (
            <Text style={styles.helper}>{submitted ? "Resource shared by LIC Insurance for consent review." : "Waiting for the host to submit a resource."}</Text>
          )}
          {role === "Host" && <View style={{ marginTop: 10 }}><ActionButton title="Submit obligation" onPress={submitResource} disabled={disabled} /></View>}
        </View>

        <View style={styles.card}>
          <View style={styles.inlineBetween}><Text style={styles.cardTitle}>Consent artefact</Text><Pill label={submitted ? decision : "Not submitted"} tone={decision === "Approved" ? "green" : decision === "Rejected" ? "red" : "amber"} /></View>
          <Text style={styles.muted}>Permission metadata and token reference. No raw data is displayed.</Text>
          <View style={styles.tokenCard}><Text style={styles.cardLabel}>DATA ACCESS TOKEN</Text><Text style={styles.token}>ANU-TKN-••••-••••-7D60</Text></View>
          <ActionButton title="View consent artefact" onPress={() => setTokenModal(true)} disabled={disabled || !submitted} variant="secondary" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{role} consent decision</Text>
          <Text style={styles.muted}>Both connected parties can approve or reject the consent artefact.</Text>
          <View style={styles.decisionRow}>
            <Pressable disabled={disabled || !submitted} onPress={() => setDraftDecision("Approved")} style={[styles.decision, draftDecision === "Approved" && styles.decisionApprove]}><Text style={[styles.decisionText, { color: COLORS.green }]}>✓ Approve</Text></Pressable>
            <Pressable disabled={disabled || !submitted} onPress={() => setDraftDecision("Rejected")} style={[styles.decision, draftDecision === "Rejected" && styles.decisionReject]}><Text style={[styles.decisionText, { color: COLORS.red }]}>× Reject</Text></Pressable>
          </View>
          <ActionButton title="Save decision" onPress={saveDecision} disabled={disabled || !submitted || !draftDecision} />
        </View>

        <View style={styles.privacyCard}>
          <Text style={styles.privacyTitle}>🔒 Privacy by design</Text>
          <Text style={styles.privacyText}>The consent artefact carries permission terms and a token. Actual data remains inside the owner's locker; this demo does not exchange real records.</Text>
        </View>
        <ActionButton title="Revoke connection" onPress={confirmRevoke} disabled={disabled} variant="danger" />
        <Text style={styles.footer}>AnumatiDPI · React Native / Expo bonus screen · Mock data only</Text>
      </ScrollView>

      <Modal visible={resourceModal} transparent animationType="slide" onRequestClose={() => setResourceModal(false)}>
        <View style={styles.modalShade}><View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Select resource</Text><Text style={styles.muted}>Choose one resource from the host locker.</Text>
          {RESOURCE_OPTIONS.map((item) => (
            <Pressable key={item.id} onPress={() => setResource(item.id)} style={[styles.resourceChoice, resource === item.id && styles.resourceChoiceActive]}>
              <View style={[styles.radio, resource === item.id && styles.radioActive]} />
              <View style={{ flex: 1 }}><Text style={styles.resourceChoiceName}>{item.name}</Text><Text style={styles.muted}>{item.type}</Text></View>
            </Pressable>
          ))}
          <View style={styles.modalActions}><ActionButton title="Cancel" variant="secondary" onPress={() => setResourceModal(false)} /><ActionButton title="Submit" onPress={submitResource} /></View>
        </View></View>
      </Modal>

      <Modal visible={tokenModal} transparent animationType="fade" onRequestClose={() => setTokenModal(false)}>
        <View style={styles.modalShade}><View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Consent artefact</Text>
          <Text style={styles.cardLabel}>PURPOSE</Text><Text style={styles.modalValue}>Claiming Insurance for Patient Data</Text>
          <Text style={styles.cardLabel}>DATA OWNER / HOST</Text><Text style={styles.modalValue}>LIC Insurance</Text>
          <Text style={styles.cardLabel}>RECEIVER / GUEST</Text><Text style={styles.modalValue}>Kaveri Hospital</Text>
          <Text style={styles.cardLabel}>DURATION</Text><Text style={styles.modalValue}>30 days from approval</Text>
          <Text style={styles.cardLabel}>TOKEN</Text><Text style={styles.token}>ANU-TKN-8F3A-91C2-7D60</Text>
          <Text style={styles.helper}>This is a mock opaque token, not a usable credential. No raw data is included.</Text>
          <View style={styles.modalActions}><ActionButton title="Close" onPress={() => setTokenModal(false)} /></View>
        </View></View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.navy, paddingHorizontal: 18, paddingVertical: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandMark: { width: 34, height: 34, borderRadius: 10, backgroundColor: "#2e65c7", alignItems: "center", justifyContent: "center" },
  brandMarkText: { color: "white", fontWeight: "800", fontSize: 18 },
  brand: { color: "white", fontWeight: "800", fontSize: 18, letterSpacing: -0.5 },
  brandSub: { color: "#a8bad4", fontSize: 7, letterSpacing: 1.2, marginTop: 2 },
  content: { padding: 16, paddingBottom: 34 },
  eyebrow: { color: "#6f83a0", fontSize: 9, letterSpacing: 1.3, fontWeight: "800", marginTop: 7 },
  title: { color: COLORS.ink, fontSize: 24, fontWeight: "800", marginTop: 5 },
  subtitle: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginTop: 5, marginBottom: 16 },
  roleCard: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  cardLabel: { color: "#8a99ad", fontSize: 8, letterSpacing: 1, fontWeight: "800", marginBottom: 7 },
  roleSwitch: { flexDirection: "row", backgroundColor: "#e8eef7", padding: 3, borderRadius: 8 },
  roleButton: { paddingVertical: 7, paddingHorizontal: 15, borderRadius: 6 },
  roleButtonActive: { backgroundColor: "white" },
  roleText: { color: "#71819a", fontWeight: "700", fontSize: 10 },
  roleTextActive: { color: "#1f57b0" },
  revokedBox: { backgroundColor: "#fff0ef", borderWidth: 1, borderColor: "#f4d3d0", padding: 12, borderRadius: 10, marginBottom: 12 },
  revokedTitle: { color: "#a83d3d", fontWeight: "800", fontSize: 12 },
  revokedText: { color: "#a46e69", fontSize: 10, marginTop: 4 },
  card: { backgroundColor: "white", borderWidth: 1, borderColor: COLORS.line, borderRadius: 13, padding: 15, marginBottom: 12 },
  partyRow: { flexDirection: "row", alignItems: "center", gap: 11, marginTop: 9 },
  partyBadge: { width: 38, height: 38, borderRadius: 11, backgroundColor: "#edf4ff", alignItems: "center", justifyContent: "center" },
  partyBadgeText: { color: "#3970c5", fontWeight: "800", fontSize: 11 },
  partyRole: { color: "#8a99ad", fontSize: 8, letterSpacing: 1, fontWeight: "800" },
  partyName: { color: COLORS.ink, fontWeight: "700", fontSize: 12, marginTop: 3 },
  connector: { paddingVertical: 8, paddingLeft: 49 },
  connectorText: { color: "#6f89b0", fontSize: 9, fontWeight: "600" },
  divider: { height: 1, backgroundColor: COLORS.line, marginVertical: 13 },
  inlineBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  muted: { color: COLORS.muted, fontSize: 10, lineHeight: 15 },
  pill: { borderRadius: 20, paddingHorizontal: 9, paddingVertical: 6 },
  cardTitle: { color: COLORS.ink, fontWeight: "800", fontSize: 14 },
  obligationName: { color: "#2c4567", fontWeight: "700", fontSize: 12, marginTop: 15, marginBottom: 4 },
  resourceName: { color: "#355d96", fontWeight: "700", fontSize: 11, marginBottom: 10 },
  helper: { color: "#8c9aad", fontSize: 9, lineHeight: 15, marginVertical: 7 },
  button: { backgroundColor: COLORS.blue, minHeight: 40, paddingHorizontal: 14, borderRadius: 8, alignItems: "center", justifyContent: "center", marginTop: 9 },
  buttonSecondary: { backgroundColor: "white", borderWidth: 1, borderColor: "#dce4ef" },
  buttonDanger: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#efcfcc" },
  buttonText: { color: "white", fontSize: 11, fontWeight: "800" },
  secondaryText: { color: "#536984" },
  disabled: { opacity: 0.4 },
  tokenCard: { backgroundColor: "#f6f8fc", borderWidth: 1, borderColor: "#e6ebf3", borderRadius: 9, padding: 12, marginVertical: 13 },
  token: { color: "#31588e", fontWeight: "800", fontSize: 12, letterSpacing: 0.4, marginBottom: 9 },
  decisionRow: { flexDirection: "row", gap: 9, marginVertical: 12 },
  decision: { flex: 1, borderWidth: 1, borderColor: "#dce4ef", borderRadius: 8, paddingVertical: 11, alignItems: "center" },
  decisionApprove: { backgroundColor: "#e8f7ef", borderColor: "#81c9a2" },
  decisionReject: { backgroundColor: "#fff0ef", borderColor: "#e5a6a2" },
  decisionText: { fontSize: 11, fontWeight: "800" },
  privacyCard: { padding: 14, backgroundColor: "#f0f5ff", borderRadius: 10, marginBottom: 12 },
  privacyTitle: { color: "#345b91", fontWeight: "800", fontSize: 11, marginBottom: 5 },
  privacyText: { color: "#6f83a0", fontSize: 9, lineHeight: 15 },
  footer: { color: "#9aa6b5", fontSize: 8, textAlign: "center", marginTop: 18 },
  modalShade: { flex: 1, backgroundColor: "#0d1f38a8", justifyContent: "flex-end", padding: 10 },
  modalCard: { backgroundColor: "white", borderRadius: 15, padding: 18, maxHeight: "90%" },
  modalTitle: { color: COLORS.ink, fontWeight: "800", fontSize: 18, marginBottom: 6 },
  resourceChoice: { flexDirection: "row", alignItems: "center", gap: 10, borderWidth: 1, borderColor: COLORS.line, borderRadius: 9, padding: 11, marginTop: 9 },
  resourceChoiceActive: { borderColor: "#6f9ce5", backgroundColor: "#f3f7ff" },
  radio: { width: 15, height: 15, borderRadius: 8, borderWidth: 1.5, borderColor: "#b6c2d2" },
  radioActive: { borderWidth: 5, borderColor: COLORS.blue },
  resourceChoiceName: { color: "#314a6b", fontWeight: "700", fontSize: 10, marginBottom: 3 },
  modalActions: { flexDirection: "row", justifyContent: "flex-end", gap: 9, marginTop: 12 },
  modalValue: { color: "#344b6a", fontSize: 11, marginBottom: 12, lineHeight: 16 }
});