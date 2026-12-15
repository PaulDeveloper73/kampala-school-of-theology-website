# Kampala School of Theology — Complete Website Project

A responsive, multi-page website built with:

- Semantic HTML5 (one HTML file per page)
- Tailwind CSS **v3.4** with a local production build
- Vanilla JavaScript (no React, Vue, jQuery or backend framework)
- Lucide icons (pinned CDN version)
- Google Fonts: DM Sans and Playfair Display

The visual direction uses deep teal, dark green, warm gold, white and cream. It is designed as a professional institutional website for Kampala School of Theology (KST).

## Pages included

| Page | File | Main content |
|---|---|---|
| Home | `index.html` | Institutional introduction, mission, programmes, administration and calls to action |
| About | `about.html` | Founding history, mission, vision, values and administration |
| Programmes | `programs.html` | Diploma and Certificate programme structure |
| Fees | `fees.html` | PCU / non-PCU fees, payment arrangement and bank particulars |
| Scholarships | `scholarships.html` | Eligibility and published scholarship contact |
| Apply | `apply.html` | Programme enquiry form that prepares an email |
| Contact | `contact.html` | Contact information, business hours, map search and enquiry form |
| Donate | `donate.html` | Donation purpose, student sponsorship and cheque mailing address |
| Student Handbook | `handbook.html` | Request the current handbook from the school |

All main navigation, footer and content calls-to-action link to actual pages or known external destinations. No fake news articles, fake faculty members, fake social accounts, fictitious payment gateways or invented handbook URLs have been added.

## 1. Run locally

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

This starts a Tailwind CSS watcher and a local development server. Open the local address printed by `live-server` (normally `http://127.0.0.1:5500`).

To create the minified production stylesheet:

```bash
npm run build
```

The compiled CSS is written to `assets/css/styles.css`. The pages currently include the pinned Tailwind CSS 3.4.17 Play CDN as a convenience for an immediate preview before dependencies are installed. After `npm install` and `npm run build`, remove the two Tailwind preview script tags (the inline `tailwind = { config: ... }` block and `https://cdn.tailwindcss.com/3.4.17`) from each HTML page. The locally compiled stylesheet will then provide the Tailwind utilities without the CDN.

You can also open the project with VS Code Live Server. Run `npm run build` first after changing Tailwind classes or `src/input.css`.

## 2. Project structure

```text
kst-website-final/
├── index.html
├── about.html
├── programs.html
├── fees.html
├── scholarships.html
├── apply.html
├── contact.html
├── donate.html
├── handbook.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── .htaccess
├── README.md
├── src/
│   └── input.css
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── main.js
    └── images/
        ├── kst-logo.svg
        ├── kst-favicon.svg
        ├── hero-campus-student.jpg
        ├── campus-building.jpg
        └── programme images...
```

## 3. Content transcribed from the supplied KST material

The following items were used as the source of truth for page copy:

- KST was founded in **1991** by the **Pentecostal Churches of Uganda**, with **Finnish Mission Uganda** and the **Pentecostal Churches Mission of Norway** as partners.
- Mission: “We exist to develop Biblically sound, practically relevant, Holy Spirit empowered servant leaders who will effectively impact their sphere of influence for Christ.”
- Vision: “Our vision is to have servant leaders doing the work of ministry.”
- Values: **Faithfulness, Integrity, Relevance and Excellence**.
- Principal: **Bishop Martin Wabwire**.
- Administrator / Librarian: **Ms. Nana**.
- Welfare: **Mrs. Elizabeth Wambuzi**.
- Diploma: **96 credit hours**, two years, four semesters, each semester **15–16 weeks**, minimum **40 courses**, at the main campus in Kampala.
- Certificate: **50 credit hours**, one year, two semesters, each semester **15–16 weeks**, minimum **20 courses**, at the main campus in Kampala.
- Published fees: **UGX 550,000** for PCU members and **UGX 750,000** for students from other denominations.
- Payment conditions: at least half of the fee is payable upon arrival for enrolment; if the balance is not paid within four weeks of the opening of the term, the source says the student will be sent back. Fees are deposited to the school bank account and a deposit-slip copy presented to the administration.
- Bank particulars in the source: **Standard Chartered Bank, Speke Rd Branch**; account name **Kampala School of Theology**; account number **01020-118157-00**.
- Scholarship: restricted to pastors currently serving at PCU churches; source contact **Steven Zziwa**, **stevezziwa@gmail.com**, **+256 788148037**.
- General contact: **+256 414 220921**, **+256 788148037**, **KSTbibleschool@pcu.org.ug**.
- Business hours: **Monday–Friday, 9 am–5 pm**; **Saturday–Sunday closed**.
- Location: **Mbuya Hill, Kampala**.
- Donation / student sponsorship copy: support may assist scholarships, technology, campus upkeep, community outreach and ministry, future growth and student sponsorship. Cheques may be mailed to **Kampala School of Theology, P.O. Box 9408, Kampala, Uganda (E. Africa)**.

## 4. Items intentionally not invented

Some information in the supplied source is incomplete or needs school confirmation. These have been handled conservatively:

1. **Fee period:** The source lists UGX 550,000 and UGX 750,000 but does not say whether this is per semester, year or programme. The website flags this for confirmation instead of guessing.
2. **Admission requirements / deadlines:** No entry requirements, intake dates or formal application procedure were supplied. The Apply page is an enquiry form, not a claim that online admission is available.
3. **Student handbook link:** The source refers to a “click here” handbook link but does not include the actual URL or document. The page lets visitors request the latest copy by email.
4. **Online donation checkout:** No payment gateway or official online giving URL was supplied. Donation links therefore open an email enquiry; no payment details are fabricated.
5. **FAQ answers:** The source lists questions but not answers for international fees, alternative payments, family discounts or refunds. The Fees page directs visitors to contact the school rather than inventing policy.
6. **Tax / legal status:** The source contains a “501(c)(3)” and tax-deductibility statement. This has not been published as a verified legal claim in the redesign because it should be checked by the school before public use.
7. **News and social accounts:** No verified posts, dates or social profile URLs were supplied, so these are not represented with invented links.

## 5. Images and brand assets

The JPG campus, student and programme images are **illustrative AI-generated concept images** from the initial website design exercise. They are not authenticated photographs of the KST campus, students or staff. Replace them with school-approved photographs before launch. The current SVG logo is also a proposed redesign mark, not proof of an official approved logo. Replace it with the official KST logo if the school provides one.

## 6. Forms

The Apply and Contact forms use browser validation and JavaScript to prepare an email using the visitor's configured email application (`mailto:`). They do **not** send data directly to a server, do not store submissions, and may not work where the visitor has no mail application configured.

For a live production website, connect forms to an approved service such as the school's WordPress form plugin, a secure PHP endpoint, or its CRM. Add spam protection, privacy notice and data-retention controls before collecting real applicant information.

## 7. Deployment to cPanel / Apache

1. Run `npm install` and `npm run build` locally.
2. Upload the contents of this folder to the website document root (usually `public_html`).
3. Ensure `index.html` is in the document root.
4. Keep the relative folder structure, especially `assets/`.
5. Enable HTTPS and configure backups, caching and image optimization.
6. Test all pages and forms on desktop, tablet and mobile after upload.

The site is static and can be hosted on ordinary Apache/cPanel hosting. Node.js is only required for development and compiling Tailwind CSS; it is not required on the live server.

## 8. Launch checklist for KST approval

- Approve the logo, colour system and final wording.
- Replace concept images with real, approved KST photography.
- Confirm the current fee amounts, fee period and bank account details before publication.
- Confirm the scholarship contact is still correct.
- Obtain the latest Student Handbook file and actual public URL.
- Confirm admission dates, entry requirements and the application process.
- Confirm whether online donations are available and provide the approved payment URL, if any.
- Review the source's legal / tax status statement before deciding whether it may be published.
- Connect forms to a monitored mailbox or a secure form service.
