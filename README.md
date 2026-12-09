# AnumatiDPI — React Frontend Task

A responsive React implementation of the AnumatiDPI connection and consent workflow, plus a React Native (Expo) mobile bonus screen.

## What is included

- **React web app** in the project root (Vite).
- **React Native / Expo bonus app** in `mobile/`.
- Mock data only. No backend, API, database, or real patient/insurance records are used.

## Functional scope

### Host and Guest views
Use the Host / Guest switch in the top-right area to test both perspectives without losing the current demo state.

### Host flow
1. Open the Host view.
2. Select **Select resource** for the Insurance Claim Receipt obligation.
3. Choose a resource from the modal.
4. Submit the obligation. Its consent status becomes **Pending**.
5. Open the consent artefact to inspect the permission terms and mock data token.

### Guest flow
1. Switch to Guest.
2. Open the consent artefact and review the purpose, resource, parties, duration, conditions, and token.
3. Choose **Approve** or **Reject**. Both Host and Guest roles can record a decision.
4. Press **Save decision**. The shared consent status is reflected in both views.

### Revocation
Use **Revoke connection**, then confirm. The connection status changes to **Revoked** and resource selection, submission, consent viewing, and decision actions are disabled. The revoked state is stored in browser local storage for this demo.

## Run the React web app

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Run the React Native bonus (Expo)

Requirements: Node.js 18+ and Expo Go on a phone, or an Android/iOS simulator.

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with Expo Go, or use the Expo terminal shortcuts for an emulator. The mobile screen includes Host/Guest switching, resource selection, submit, consent artefact preview, approval/rejection from either role, save, and revoke confirmation.

## Mock data and privacy boundary

The scenario is **Felicitation between Kaveri and LIC Insurance**:
- Host: LIC Insurance
- Guest: Kaveri Hospital
- Obligation: Insurance Claim Receipt
- Purpose: Claiming Insurance for Patient Data
- Transaction type: Share

The UI uses an opaque-looking mock token (`ANU-TKN-8F3A-91C2-7D60`) to demonstrate the consent-artifact reference. It is not a credential and cannot retrieve data. The app does not contain or transmit real records. The consent artefact describes permission metadata only.

## Short screen-recording checklist

Record the web app in a browser (for example, using Windows Snipping Tool screen recording or OBS):

1. Show the Connection workspace and the Established status.
2. Switch to Host, open Select resource, choose a resource, and submit.
3. Switch to Guest, open View consent artefact, and show the token/permission terms.
4. Select Approve, save, and show the Approved status.
5. Revoke the connection, confirm, and demonstrate that actions are disabled.
6. If submitting the React Native bonus recording, launch the Expo app and show its mobile connection screen and one or two interactions.

Do not record real patient data, credentials, or personal information.

## Suggested GitHub setup

Create an empty GitHub repository, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Build AnumatiDPI consent workflow in React and Expo"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

Replace the placeholder with the URL of your own repository.

## Notes

- State is shared between Host and Guest views in the web app and persisted locally in the browser.
- The mobile bonus is a separate Expo app with its own in-memory demo state.
- This is a frontend assignment implementation; production authentication, authorization, token issuance, API validation, and server-side revocation are intentionally outside the PDF's mock-data scope.
