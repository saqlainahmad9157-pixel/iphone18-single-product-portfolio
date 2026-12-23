# iPhone 18 Pro & Pro Max — Luxury Product Showcase

## A. Project Overview

**iPhone 18 Pro & Pro Max — Luxury Product Showcase** is a premium, single-page frontend website presenting the iPhone 18 Pro and iPhone 18 Pro Max. The project uses a consistent luxury visual style to organize product information, finish and storage selections, animated demonstrations, a product gallery, technical specifications, and a direct model comparison.

The website is an independent educational showcase. Product visuals and interactive demonstrations are illustrative; they are not official Apple renders or live device controls.

## B. Project Objectives

The project was created to demonstrate how interactive web design can present a smartphone as a visually engaging digital product presentation. Its objectives are to:

- Present the iPhone 18 Pro and iPhone 18 Pro Max in a clear, polished interface.
- Explore interactive model, finish, storage, camera, display, battery, and gallery selections.
- Apply modern responsive layouts and motion design to a university-level frontend project.
- Present technical information in a structured and accessible single-page format.
- Demonstrate the use of React, Vite, reusable components, SVG assets, and CSS animations.

## C. Main Features

- **Model selection:** Switch between iPhone 18 Pro and iPhone 18 Pro Max.
- **Finishes and storage:** Explore the Black, Silver, Glacier, and Burgundy finishes and 256GB, 512GB, 1TB, and 2TB storage configurations.
- **Interactive product visualizations:** View model-specific, illustrative front, rear, and side imagery with finish selection.
- **Camera Experience:** Review the camera feature presentation and selectable visual demonstrations.
- **A20 Pro Performance:** Present the A20 Pro performance section.
- **Display Experience:** Compare the displayed iPhone 18 Pro and iPhone 18 Pro Max screen sizes and resolution information.
- **Dynamic Island demonstrations:** View animated interface demonstrations presented within the website.
- **Apple Intelligence visual demonstrations:** View illustrative Apple Intelligence interface concepts.
- **Battery and Charging:** Display model-specific battery information and charging presentations.
- **Design and Durability:** Present the project’s design, materials, and durability section.
- **Product Gallery:** Browse product views and finishes through an interactive gallery.
- **Technical Specifications:** View organized specifications for hardware, display, camera, battery, and connectivity.
- **Pro vs Pro Max Comparison:** Compare the two models in a structured table.
- **Responsive navigation and animations:** Use responsive navigation, motion effects, reveal transitions, and reduced-motion support.

## D. Technologies Used

The dependencies and core technologies defined by the project are:

- **React 19** — component-based user interface development.
- **React DOM 19** — rendering the React application.
- **Vite 8** — development server and production build tooling.
- **JavaScript** — application logic and interactions.
- **CSS** — layouts, visual styling, responsive behavior, and animations.
- **Framer Motion 15** — interface transitions and motion effects.
- **Lucide React 1** — interface icons.
- **HTML** — browser page structure and metadata.
- **Node.js and npm** — local dependency management and project scripts.

## E. Project Structure

```text
iphone18-single-product-portfolio/
├── README.md
├── .gitignore
└── frontend/
    ├── public/
    │   ├── favicon.svg
    │   ├── og-cover.svg
    │   ├── robots.txt
    │   └── products/          # Illustrative SVG product views
    ├── scripts/
    │   └── generate-phone-assets.js
    ├── src/
    │   ├── components/
    │   │   └── PhoneStage.jsx
    │   ├── App.jsx            # Application structure and interactions
    │   ├── main.jsx           # React entry point
    │   └── styles.css
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

The generated SVG files in `frontend/public/products/` are project artwork and should not be interpreted as official Apple product renders.

## F. Installation Instructions

Node.js and npm must be installed. From the project root:

```powershell
cd frontend
npm install
npm run dev
```

Vite will print a local URL, normally `http://localhost:5173`.

To make the development server accessible to a phone or another device on the same network:

```powershell
npm run dev -- --host 0.0.0.0
```

## G. Production Build

From the `frontend` directory, create the production build with:

```powershell
npm run build
```

The generated production files are stored in `frontend/dist/`. This directory can be deployed to a static web hosting service.

To preview a completed build locally:

```powershell
npm run preview
```

## H. Testing

No automated test suite or test script is currently included in `package.json`. Test status should therefore not be represented as fully automated test coverage.

- A production build was performed with `npm run build` and completed successfully.
- No browser, unit, accessibility, or end-to-end test results are currently documented.
- Manual testing can include responsive layout checks, model and finish controls, gallery interactions, navigation behavior, and reduced-motion behavior when completed by the project team.

## I. Product Information and References

The project distinguishes between official product information and website demonstrations:

- **Official information:** Product specifications and feature descriptions cited in the interface should be verified against Apple’s official iPhone 18 Pro and iPhone 18 Pro Max resources.
- **Illustrative information:** Product SVG artwork, Dynamic Island demonstrations, Apple Intelligence interface concepts, camera previews, and interactive transitions are independently created visual demonstrations.
- **Estimates:** Battery playback and charging figures in the interface are estimates under Apple-stated test conditions. Actual results vary according to usage and configuration.

Reference links:

- [Apple iPhone 18 Pro](https://www.apple.com/iphone-18-pro/)
- [Apple iPhone 18 Pro Technical Specifications](https://www.apple.com/iphone-18-pro/specs/)

Apple links are provided for general reference and official product information. This project does not imply an official Apple partnership or affiliation.

## J. Project Limitations

This project is a frontend product showcase only. It does not include a backend, database, authentication system, Apple account integration, shopping cart, checkout, payment processing, order management, or real-time inventory.

Model selection, finish selection, storage selection, gallery controls, and feature demonstrations operate within the static frontend application. They do not place orders or configure or control physical iPhone devices.

## K. Academic Project Information

**University Name:** `[Enter University Name]`

**Department:** `[Enter Department Name]`

**Course / Degree:** `[Enter Course or Degree Name]`

**Supervisor Name:** `[Enter Supervisor Name]`

**Submission Date:** `[Enter Submission Date]`

**Team Members:**

- `[Team Member Name — Role or Student ID]`
- `[Team Member Name — Role or Student ID]`
- `[Team Member Name — Role or Student ID]`
