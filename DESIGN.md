# Harshad Prasad · Portfolio design and content notes

## Design study

The supplied DINQ profile has a single public page. I inspected the initial view, the full lower feed, the share overlay and both of its tabs. The profile uses a left identity column and an offset two-column card gallery. It has no menu bar, hamburger, site-wide hero, or large footer. Project media and external services open outside the profile. The service's login, profile creation and talent search products sit outside the portfolio.

### Desktop measurements

| Area | Observation at a 1,363 × 936 browser viewport |
| --- | --- |
| Page | A very light, warm background, approximately #FBFAF8. The centred content spans about 1,254 px with 64 px of space above it. |
| Profile | A 400 px sticky column, with an 8 px inner inset and a 64 px gap before the cards. A 180 px circular, centre-cropped square portrait and a small Share control sit on the same top line. |
| Identity | A 32 px semibold name, a small gold badge, then five 15 px rows of muted line icons and details, spaced 26 px apart. The time changes with the profile's local time zone. |
| Interests | Four tags wrap naturally across two rows. Yellow, pink, lime and blue backgrounds, 8 px rounding, 14 px type, about 32 px height and 10 px gaps. |
| Introduction | Two short blocks of 16 px text at 24 px leading and a muted attribution. A compact floating action group is anchored near the lower left, separate from the biography. |
| Card grid | Two 380 px columns with 30 px gutters, white surfaces, soft shadows, roughly 24 px corners and 20 px padding. Full tiles are square. A half tile is 175 px tall. |
| Type | The reference uses Geist Sans, with dark bold 16 px panel headings, 16 px charcoal body text, 14 px secondary text and small calendar labels. |
| Media | Two leading projects. The first preview is approximately 340 × 216 and the second 340 × 240. Both loop silently, fill the area below the text, have 8 px corners and open larger. |
| Social panels | The contribution panel has a 40 px GitHub mark, right-aligned handle, green cells, grey text inset and full-width outlined action. The network has a pale 25 px grid, six circular nodes, pastel labels, fine connectors and a central gold-ringed portrait. |
| Further down | Two stacks continue independently. A social post panel and a LinkedIn milestone plot sit on the left. A compact unavailable tile, text panel and a segmented three-part graphic occupy the right. The page ends in open space. |
| Interaction | Scrolling keeps the identity in view. Small controls use subtle hover feedback. The share overlay is about 654 px wide with a dark translucent backdrop, rounded white surface, segmented Card and QR Code tabs, a pastel preview and four distribution controls. |

### Responsive interpretation

Only the desktop reference was available for direct measurement. Smaller widths are adaptations. A narrower desktop retains the two-card row and adjusts the side spacing. Tablet layouts put the summary before the grid. Phones have one column with the projects first after the summary. The dock stays clear of content, diagrams remain legible, and the share controls reflow. Long text can make cards taller.

## Mapping to Harshad's résumé

The two-page résumé supplies the career facts, projects, skills, education, certification issuers, languages and contact destinations. Harshad chose his public GitHub avatar, original animated diagrams and LinkedIn contact. The GitHub calendar is a dated snapshot of visible daily contribution counts, independent of the résumé.

* A student-year badge replaces the service verification mark. The time zone is Asia/Kolkata. The public contact is LinkedIn. No employment history, college name for the current course, internship or private email was inferred.
* Plant Disease Detection and FareSentry fill the media slots. The previews explain the workflows and do not represent product screenshots, model results or current fares. The other projects are available through the projects card.
* The network connects six skills, with additional résumé details available on selection. A milestone graphic, hackathons, credential issuers and education take the places of unrelated social accounts, the unavailable widget and platform analytics. No endorsement, engagement count, ranking, proficiency score or award is implied.
* The original platform actions give way to professional links and a downloadable one-page version of the supplied résumé. The public copy omits grades and certificate identifiers. The original PDF remains unchanged.
* No photo, project recording, text, code or account belonging to the reference profile was carried over. Inter is the bundled fallback where Geist is unavailable. The interface uses hand-authored SVG drawings and standard service marks.


## Verification

* At the comparison desktop size, the first card row starts at 64 px. Cards measured approximately 381 × 380 px. The next row starts at 474 px, matching the reference. The two preview heights are 216 and 240 px. At the bottom of the gallery the portrait still starts at 64 px.
* The card layout was checked in Chromium using viewports of 320, 360, 375, 390, 425, 600, 760, 768, 820, 1024, 1280, 1440 and 1920 px. The page had no horizontal overflow. The calendar scrolls sideways within its own tile. Phone and tablet checks used simulated viewport widths. Real-device Safari and Firefox were outside this test.
* Both featured links opened their standalone SVGs. All five other project slides, the detailed project list, skill panel, education, events, milestones, keyboard dismissal, share tabs and copy action were exercised. Both the PDF and SVG downloads completed. A separate QR reader decoded the saved code to the public GitHub profile.
* All 65 markup references, local resources, SVG files, JavaScript syntax, résumé copy and the removal of reference-owner details passed local checks. The social destinations were checked against the supplied links. No third-party sign-in, message, or social post was made. External providers may require sign-in.
* This is a standalone personal website. The network displays skills, the milestone chart shows dated events, and the original platform's unavailable tile is used for hackathon participation. The design does not include the reference service’s account management or internal analytics.
