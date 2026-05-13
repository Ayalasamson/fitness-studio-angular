# Fitness Studio Management

Angular-based management system for a fitness studio, built with modern UI, responsive layout and role-based access.

## Overview

This application supports two roles:
- **Teacher**: accesses lesson gallery and lesson details
- **Secretary**: manages enrollee registrations with an advanced data grid

The project includes:
- Role-based login and guarded routes
- Reactive forms for login and enrollee creation
- `ag-grid` for enrollee table rendering and filtering
- Angular Material components for professional UI
- Responsive layout for desktop and mobile screens

## Key Features

### Authentication
- Login form with username/password
- User lookup from `AuthService`
- Role detection for Teacher or Secretary
- Guarded navigation to prevent unauthorized access

### Lessons (Teacher)
- Lesson gallery display
- Lesson card component for reusable presentation
- Started lessons highlighted visually
- "Full group" label when enrollee count exceeds 10

### Registrations (Secretary)
- `ag-grid` table with filtering and sorting
- Payment status highlighting for unpaid records
- Dialog-based enrollee details view
- Add new enrollee dialog with reactive validation
- Responsive registration interface

## Project Structure

```
src/app/
├── components/
│   ├── login/                     # Login page
│   ├── lessons-list/              # Lessons gallery page
│   ├── lesson-item/               # Single lesson card component
│   └── registrations/             # Enrollee management pages and dialogs
├── directives/
│   └── empty-field-highlight.directive.ts   # Visual indication for invalid inputs
├── guards/
│   └── auth.guard.ts              # Route guards for authentication and roles
├── models/
│   └── models.ts                  # Data interfaces
├── services/
│   ├── auth.service.ts            # In-memory auth and role logic
│   └── data.service.ts            # In-memory lesson and enrollee data
└── app.module.ts                  # Root module and routing configuration
```

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the application:
   ```bash
   npm start
   ```

3. Open the browser at:
   ```text
   http://localhost:4200
   ```

## Default Users

Teachers:
- `teacher1 / pass123`
- `teacher2 / pass123`
- `teacher3 / teach789`
- `teacher4 / yoga2026`

Secretaries:
- `secretary1 / pass123`
- `secretary2 / pass123`
- `secretary3 / reg1234`
- `secretary4 / desk2026`

## Design & UX Improvements

- Responsive layout for mobile and desktop
- Modern card-based lesson gallery
- Clean, minimal dialog design
- Sticky top toolbar with current user info
- Professional spacing, shadows and typography

## Future Enhancements

Suggested improvements for production readiness:
- Replace in-memory services with REST API backend
- Add unit and integration tests
- Add analytics dashboard and charts
- Improve accessibility and localization

## Notes

This repository is intended as a complete Angular summary project for a fitness studio management scenario. The application is ready for further expansion into real backend integration and feature polish.