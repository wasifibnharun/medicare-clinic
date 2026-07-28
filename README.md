# MediCare Clinic Dashboard

Single-page React + Vite dashboard for managing clinic doctors and appointments with local seed data, validation, logging, error boundaries, and responsive layout rules from the assignment brief.

## Setup

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Features

- Summary cards derived from React state.
- Doctor browsing with search, department chips, and selection.
- Controlled booking form with validation and one uncontrolled file input.
- Appointment list with status updates, delete action, and status filters.
- Error boundaries, fallback UI, and global error logging.

## Folder Structure

- `src/components/layout/` page shell and header.
- `src/components/ui/` shared primitives.
- `src/components/stats/` summary cards.
- `src/components/doctors/` doctor filters and cards.
- `src/components/appointments/` booking form and appointment table.
- `src/components/error/` boundary, fallback, and crash demo button.
- `src/data/` seed doctors and appointments.
- `src/utils/` formatting, validation, and logging helpers.

## React Concepts Used

| Req | File | Notes |
| --- | --- | --- |
| REQ-1 | `src/components/doctors/DoctorList.jsx:1-25`, `src/components/appointments/AppointmentList.jsx:1-60`, `src/components/stats/StatGrid.jsx:1-12` | Lists rendered with `.map()` and stable keys. |
| REQ-2 | `src/components/layout/Header.jsx:1-26`, `src/components/appointments/AppointmentForm.jsx:1-174`, `src/components/appointments/AppointmentList.jsx:1-60`, `src/components/appointments/AppointmentRow.jsx:1-41` | IIFE, logical conditions, ternary styling, and switch-based status tones. |
| REQ-3 | `src/App.jsx:1-96` | App owns `appointments` and `selectedDoctorId`. |
| REQ-4 | `src/App.jsx:1-96`, `src/components/doctors/DoctorPanel.jsx:1-31`, `src/components/appointments/AppointmentForm.jsx:1-174`, `src/components/appointments/AppointmentList.jsx:1-60` | Parent-to-child callbacks. |
| REQ-5 | `src/components/ui/Card.jsx:1-12` | Reusable card with `children`. |
| REQ-6 | `src/components/ui/FilterableList.jsx:1-7` | Render prop used by doctor and appointment lists. |
| REQ-7 | `src/components/appointments/AppointmentForm.jsx:1-174` | Controlled booking form. |
| REQ-8 | `src/components/appointments/AppointmentForm.jsx:1-174` | File input read with `useRef`. |
| REQ-9 | `src/components/doctors/DoctorPanel.jsx:1-31`, `src/components/doctors/DoctorList.jsx:1-25` | Prop drilling was reduced with composition and render props. |
| REQ-10 | `src/components/appointments/AppointmentForm.jsx:1-174`, `src/components/appointments/AppointmentList.jsx:1-60`, `src/components/doctors/DoctorCard.jsx:1-34` | Submit, status-change, delete, and select handlers. |
| REQ-11 | `src/components/error/ErrorBoundary.jsx:1-31`, `src/components/error/FallbackUI.jsx:1-17` | Error boundary and fallback UI. |
| REQ-12 | `src/main.jsx:1-25`, `src/utils/logger.js:1-20` | Global `error` and `unhandledrejection` handlers. |

## Prop Drilling

The app initially passes clinic state through the doctor section to the doctor cards, but the final structure reduces the pain point by using composition and a render-prop list wrapper. That keeps the selection state in `App` while avoiding a deep tangle of list-rendering logic in the middle components.

## Error Handling

The outer boundary wraps the whole app, and a second boundary protects the appointments area. That means a failure in one panel does not blank the entire page. `main.jsx` also registers global handlers for runtime errors and unhandled promise rejections because error boundaries do not catch event-handler errors, async errors, or errors thrown outside React rendering.

## Live Site

Visit here to see a live version of the app: https://ostad-django-m26-assignment.vercel.app