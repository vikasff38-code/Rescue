# RESCUE

Hackathon prototype for patient-managed emergency medical information and a clinician-facing Emergency Brief.

## Run locally

1. Install Node.js 20 or newer.
2. From this folder run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints (normally `http://localhost:5173`).
4. For a production build, run `npm run build`; preview it with `npm run preview`.

Dependencies are React, Vite, Lucide icons, and `qrcode.react`.

## Demo walkthrough

1. On the home page select **Try demo** to open Ravi Kumar's profile.
2. Navigate **Medical records** and **Emergency QR** from the left menu. The QR contains only `RC-582941`.
3. Edit the profile, save it, refresh, and return through **Patient login** to see the saved changes.
4. Select **Clinician access**, acknowledge the clearly labeled demo gate, enter `RC-582941`, and retrieve the Emergency Brief.
5. Select **View source** on a medical fact. Sample facts are synthetic, patient-entered, and unverified; no source document is fabricated.
6. Open **Access history** to see the lookup event. A second fictional demo patient is `RC-746203` (Maya Patel).

Creating a new profile requires a name and phone number; medical fields are optional. New profiles receive an opaque randomized Emergency ID. Profiles can be edited or deleted in the patient dashboard. Settings supports JSON backup export/import.

## Storage and prototype boundaries

Patient profiles and clinician access history persist in this browser's `localStorage`. They remain after refresh and browser restarts, but are local to this browser/device and do not synchronize. This is not encrypted or production-grade healthcare storage. Use fictional data only. The demo gate is a demonstration acknowledgement, not authentication. Camera QR scanning depends on browser `BarcodeDetector` and camera support; manual ID entry is always available.

The document upload control accepts PDF and image files for local selection, but no OCR or AI extraction is implemented. The selected file is not uploaded or persisted with the record; the UI explicitly indicates that it needs manual review. There is no real clinician verification, shared backend, identity service, or production access control. The app organizes information and does not diagnose or recommend treatment.

## Production next steps

Replace browser-local storage and the demo gate with a reviewed secure backend, identity and role-based access controls, encrypted storage and transport, consent and revocation, audit retention, validated document ingestion, operational monitoring, accessibility review, and jurisdiction-specific clinical/privacy/security review. Define data ownership, breach response, uptime, and record retention before using real patient information.
