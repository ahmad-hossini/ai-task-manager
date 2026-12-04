# VYRWEX Luxury Auto Gallery — Greenfield Project Brief

## 1. Project mission

Build a complete, polished, responsive luxury-car dealership website from an otherwise empty repository.

This is a **car showroom / dealership website** (نمایشگاه اتومبیل), not an airport. The product should feel like a premium international automotive brand: elegant, confident, fast, accessible, and trustworthy.

The repository currently contains only this project brief. Treat it as the product requirements document and build the application from zero. Do not assume that an existing application, framework, component library, or backend exists.

## 2. Core experience

Create a luxury showroom website where visitors can:

- Discover the dealership and its six featured vehicles.
- Browse vehicle cards with a high-quality image, make, model, short description, and clearly presented key specifications.
- Search vehicles by make or model.
- Filter the inventory by vehicle type or fuel/powertrain where practical.
- Open a dedicated vehicle details view or page.
- Submit an enquiry about a vehicle using a usable contact form.
- Navigate comfortably on mobile, tablet, and desktop.

The interface must be a real working application, not a static screenshot or a collection of decorative controls.

## 3. Featured inventory — exactly six vehicles

Seed the showroom with these six premium vehicles:

1. **Bugatti Tourbillon** — hypercar; emphasize craftsmanship and extreme performance.
2. **Rolls-Royce Phantom** — ultra-luxury sedan; emphasize comfort, bespoke craftsmanship, and refinement.
3. **Lamborghini Revuelto** — hybrid V12 supercar; emphasize dramatic design and performance.
4. **Ferrari 12Cilindri** — grand-touring sports car; emphasize its naturally aspirated V12 character.
5. **McLaren W1** — hybrid supercar; emphasize lightweight engineering and track-focused performance.
6. **Tesla Cybertruck Cyberbeast** — high-performance electric pickup; this is the Tesla entry and should be identified as the top-priced Tesla production/order configuration available at the time this brief was written (December 2026). Do not describe the Roadster as a currently deliverable production car.

Use accurate, conservative vehicle descriptions. Do not invent official specifications, availability, warranties, or prices. If exact specifications are not verified, label values as illustrative sample data or omit them. Prices should be displayed as **“Contact for price”** unless a verified, current source and currency are available. Do not imply that the dealership is an authorized dealer for any manufacturer.

## 4. Visual direction

- Premium, modern automotive editorial aesthetic.
- Dark charcoal / near-black foundation with restrained metallic or warm neutral accents.
- Large vehicle photography, clean typography, generous spacing, and strong visual hierarchy.
- High-quality responsive vehicle cards and a memorable hero section.
- Subtle motion only where it improves the experience; respect reduced-motion preferences.
- Avoid clutter, excessive gradients, glowing effects, generic dashboard styling, and fake testimonials.
- Use image assets only when their licensing/source is appropriate. If reliable images are unavailable, use graceful placeholders rather than broken image links.

## 5. Required pages / sections

At minimum, implement:

- **Home:** brand header/navigation, hero, featured inventory, short dealership introduction, and contact call-to-action.
- **Inventory:** all six vehicles, working search, and practical filters.
- **Vehicle details:** clear overview, key features/specifications, and an enquiry action for the selected vehicle.
- **Contact / enquiry:** validated form with name, email, selected vehicle, and message.

A single-page application with functional sections or a multi-page application is acceptable. Choose the simplest maintainable architecture that meets the requirements.

## 6. Functional requirements

- All navigation links and visible buttons must work.
- Search and filters must update the displayed inventory correctly.
- Vehicle detail views must show the correct selected vehicle.
- Form fields must have labels, sensible validation, and accessible error feedback.
- Since no backend is provided, implement a safe demonstrable submission flow (for example, client-side confirmation) and clearly document that enquiries are not actually sent to a dealership. Do not pretend to send email or persist data remotely.
- Provide useful empty states when no inventory matches a search/filter.
- Handle missing vehicle images gracefully.
- Do not expose secrets or add unnecessary external services.

## 7. Engineering expectations

- First inspect this brief and the repository state; then choose and document the stack.
- Build the project from zero with a clear, maintainable structure.
- Keep vehicle inventory data separate from presentation components.
- Use reusable components and meaningful names.
- Add appropriate accessibility support: semantic HTML, keyboard navigation, visible focus states, form labels, and adequate contrast.
- Add responsive layouts for small phones through desktop widths.
- Avoid unnecessary dependencies and overengineering.
- Do not add authentication, payment processing, a database, or an admin panel unless a genuine requirement is identified and explained.

## 8. Testing and verification

Create and run appropriate automated checks for the chosen stack. At minimum verify:

- The application builds successfully.
- The six expected vehicles are present.
- Search and filtering work.
- The selected vehicle details are correct.
- Invalid form data is rejected and valid form data receives a confirmation.
- The main pages/sections render without runtime errors.
- Responsive and accessibility-sensitive behavior is checked where the available test tooling supports it.

Do not claim a test passed unless it was actually executed. Report commands run, results, warnings, and any checks that could not be performed.

## 9. Definition of done

The task is complete only when:

1. A new visitor can understand the showroom immediately.
2. All six specified vehicles appear with distinct, appropriate content.
3. Search, filters, vehicle details, navigation, and enquiry flow work.
4. The design is polished and usable on mobile and desktop.
5. Automated tests and production build pass, or any failure is clearly reported.
6. A README explains setup, development, build, test commands, architecture, and the enquiry form's demo-only limitation.
7. The final report lists created/modified files, implementation decisions, tests and outcomes, and known limitations.

## 10. Repository and Git safety

- This is a greenfield test project. Preserve this brief.
- Work on a new dedicated feature branch created from the repository's current default branch.
- Do not modify or push application work directly to `main`.
- Do not delete branches or rewrite Git history.
- Do not deploy or publish the application.
- Do not add credentials, API keys, or private customer information.
- Finish with a clear summary and a proposed pull request; do not merge it.

## 11. Product decision

Prioritize a complete, working, visually coherent first release over extra features. If a requirement is ambiguous, make the smallest sensible decision, record it, and continue. Do not stop after producing a plan or mockup: implement, test, and report the working application.
