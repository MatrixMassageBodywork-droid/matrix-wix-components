/* MATRIX MyWellness review. Native enrollment and permission bindings are separate. */
(() => {
'use strict';
const DEFAULT_CONTENT = {"schemaVersion": 1, "revision": "mywellness-review-1-2026-12-09", "assets": {"logo": "https://static.wixstatic.com/media/e4cc43_c35a32fb07bc4445bb822ed185350e25~mv2.jpg/v1/fit/w_660,h_660/matrix-logo.webp", "water": "https://static.wixstatic.com/media/11062b_2413040bb0e142369d76f3878b966792~mv2.jpeg/v1/fit/w_1280,h_1280,q_60/brand-water.webp", "font": "https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@a1cf5155e8f0fad0eaa1e288364e6e7f60f7ea9e/pages/massage/deep-tissue/assets/matrix-m2-font-0-2e46554fc8.woff"}, "copy": {"heroEyebrow": "VIRTUAL CARE · LOCAL WELLNESS · ONE MATRIX EXPERIENCE", "heroTitle": "The MATRIX MyWellness Portal", "heroLead": "Everyday care. Personal wellness. A place to bring it all together.", "heroIntro": "Explore your options with MATRIX, then choose the membership that fits your life.", "heroPrimaryLabel": "Explore Your Care", "heroPrimaryHref": "#everyday-care", "heroSecondaryLabel": "Choose Your Membership", "heroSecondaryHref": "#memberships", "heroMemberLabel": "Already a member? My Wellness", "heroMemberHref": "https://www.matrixmassage.net/my-wellness", "logoAlt": "Matrix Massage & Bodywork", "pauseLabel": "Pause", "heroPauseLabel": "Pause animation", "trustOne": "Virtual care pathways", "trustTwo": "Local wellness in Salem, WI", "trustThree": "One MATRIX membership", "learnMoreLabel": "Explore this option", "allOptionsLabel": "View every care option", "allOptionsHref": "#all-options", "careNote": "Explore care with our licensed telehealth medical team. Your selected clinical plan determines the services included.", "wellnessNote": "Start with your goals. Our partnered medical providers guide eligibility and clinical treatment.", "howEyebrow": "A SIMPLE WAY TO BEGIN", "howTitle": "Your next step, made simple.", "howOneTitle": "Explore your options", "howOneBody": "Browse care, wellness programs and local MATRIX benefits in one place.", "howTwoTitle": "Choose your MATRIX plan", "howTwoBody": "Create your account, complete your agreement and make your first membership payment.", "howThreeTitle": "Open My Wellness", "howThreeBody": "Access your member benefits, local booking guidance and private medical next steps.", "membershipsEyebrow": "FIND YOUR FIT", "membershipsTitle": "More ways to care for the whole you.", "membershipsIntro": "Choose ongoing local care or annual portal access. Every option brings you into the MATRIX MyWellness experience.", "commonBenefitTitle": "Included with every option", "commonBenefitBody": "Private wellness portal access · 20% member supplement savings through the MATRIX Dispensary · Access to specialty lab testing", "commitmentLabel": "Choose your commitment", "monthlySuffix": "/ month", "annualSuffix": "/ year", "entryFeeLabel": "First-year entry fee", "dueTodayLabel": "First MATRIX payment", "renewalLine": "Standard annual portal renewal: $99. Earn a future renewal waiver through qualifying local referrals.", "clinicalBilling": "Your MATRIX enrollment covers your local spa services and wellness onboarding; clinical evaluations and prescriptions are billed separately by our partnered medical providers during medical intake.", "commitmentTerms": "Monthly dues continue after the initial commitment. Early cancellation during a 12-, 6- or 3-month commitment requires repayment of the first-year fee reduction: $99, $50 or $25, respectively.", "annualBadge": "NO MONTHLY SPA DUES", "annualTerms": "$99 paid upfront for 12 months. One circuit visit per annual term; no monthly spa credits. The initial annual fee is never waived.", "directoryEyebrow": "THE FULL PICTURE", "directoryTitle": "All your MyWellness options.", "directoryIntro": "Learn a little more about each pathway, then choose how you would like to begin.", "detailCtaLabel": "Explore MATRIX memberships", "detailCtaHref": "#memberships", "detailBackLabel": "Back to all MyWellness options", "detailBackHref": "https://www.matrixmassage.net/mywellness", "serviceLocalEyebrow": "YOUR MATRIX CONNECTION", "serviceNextTitle": "Start with a MATRIX membership.", "serviceNextBody": "Complete your MATRIX enrollment to open your private My Wellness experience. Your partnered medical providers handle clinical intake and treatment decisions.", "faqEyebrow": "BEFORE YOU BEGIN", "faqTitle": "A few helpful answers.", "closeEyebrow": "YOUR CARE. YOUR GOALS. YOUR MATRIX.", "closeTitle": "Build a routine that feels like yours.", "closeBody": "Browse your options, choose your membership and take your next step with MATRIX.", "closeCtaLabel": "Choose Your Membership", "closeCtaHref": "#memberships", "contactLabel": "Questions? Text MATRIX", "contactHref": "sms:+12629399325", "previewLabel": "Design preview — enrollment is not connected", "previewHomeLabel": "MyWellness Home", "previewServiceLabel": "Preview a service page", "previewFooter": "MATRIX Massage & Bodywork · MATRIX Wellness & Biotech · Salem, Wisconsin", "seoTitle": "MATRIX MyWellness | Virtual Care & Wellness in Salem, WI", "seoDescription": "Explore primary care, dermatology, mental health, hormones, weight wellness and local MATRIX memberships. Discover the MyWellness experience in Salem, WI."}, "sections": [{"id": "everyday-care", "type": "carousel", "order": 10, "visible": true, "eyebrow": "EVERYDAY & VIRTUAL CARE", "title": "Care for life as it happens.", "intro": "From everyday questions to more focused support, start with the care you are looking for."}, {"id": "wellness-care", "type": "carousel", "order": 20, "visible": true, "eyebrow": "HORMONES, METABOLIC & WELLNESS CARE", "title": "Make room for your next chapter.", "intro": "Explore personal wellness pathways that begin with your goals and a conversation with a medical provider."}, {"id": "how-it-works", "type": "how", "order": 30, "visible": true, "eyebrow": "", "title": "", "intro": ""}, {"id": "memberships", "type": "memberships", "order": 40, "visible": true, "eyebrow": "", "title": "", "intro": ""}, {"id": "all-options", "type": "directory", "order": 50, "visible": true, "eyebrow": "", "title": "", "intro": ""}, {"id": "faq", "type": "faq", "order": 60, "visible": true, "eyebrow": "", "title": "", "intro": ""}, {"id": "close", "type": "close", "order": 70, "visible": true, "eyebrow": "", "title": "", "intro": ""}], "services": [{"id": "primary-care", "group": "care", "order": 10, "visible": true, "title": "Primary Care", "eyebrow": "EVERYDAY HEALTH", "summary": "A familiar place to start with everyday health questions and ongoing care.", "detailTitle": "Primary Care with MATRIX", "detailBody": "Explore ongoing virtual primary care through our licensed telehealth medical team. Discuss your health questions and the next steps that fit your needs. Available services and visit terms depend on the clinical plan you choose.", "localTitle": "Care that connects with your routine", "localBody": "Pair virtual care access with local wellness benefits and a routine you can return to at MATRIX.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "cross", "slug": "/primary-care", "seoTitle": "Primary Care | MATRIX MyWellness", "seoDescription": "A familiar place to start with everyday health questions and ongoing care."}, {"id": "urgent-care", "group": "care", "order": 20, "visible": true, "title": "Urgent Care", "eyebrow": "WHEN SOMETHING COMES UP", "summary": "Explore convenient virtual care for common, non-emergency concerns.", "detailTitle": "Urgent Care with MATRIX", "detailBody": "When a non-emergency concern comes up, explore virtual urgent care through our licensed telehealth medical team. The clinician determines whether your concern is appropriate for a virtual visit or needs in-person care.", "localTitle": "Care that connects with your routine", "localBody": "Your MATRIX membership brings the pathway into your private portal so your options are easy to find.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "pulse", "slug": "/urgent-care", "seoTitle": "Urgent Care | MATRIX MyWellness", "seoDescription": "Explore convenient virtual care for common, non-emergency concerns."}, {"id": "dermatology", "group": "care", "order": 30, "visible": true, "title": "Dermatology", "eyebrow": "SKIN HEALTH, CONNECTED", "summary": "Connect your skin questions with virtual clinical guidance and local esthetic care.", "detailTitle": "Dermatology with MATRIX", "detailBody": "Explore virtual dermatology with our partnered medical providers. Share your skin concerns privately and discuss clinical guidance and prescription options when appropriate. An eligible, separately selected Care membership offers unlimited virtual dermatology.", "localTitle": "Care that connects with your routine", "localBody": "The Skin, Cellular & Dermatology Collective combines a monthly Custom Facial with two local Biotech Boosters. Clinical care is selected separately after MATRIX enrollment.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "skin", "slug": "/dermatology", "seoTitle": "Dermatology | MATRIX MyWellness", "seoDescription": "Connect your skin questions with virtual clinical guidance and local esthetic care."}, {"id": "mental-health", "group": "care", "order": 40, "visible": true, "title": "Mental Health", "eyebrow": "SPACE FOR YOUR WELLBEING", "summary": "Explore behavioral health support and appointments with partnered clinicians.", "detailTitle": "Mental Health with MATRIX", "detailBody": "Explore behavioral health services through our partnered medical providers. Selected clinical memberships offer counseling support, with psychiatry and psychology appointments subject to the provider’s plan and visit terms.", "localTitle": "Care that connects with your routine", "localBody": "Your private My Wellness experience keeps the medical next steps together with your local wellness benefits.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "mind", "slug": "/mental-health", "seoTitle": "Mental Health | MATRIX MyWellness", "seoDescription": "Explore behavioral health support and appointments with partnered clinicians."}, {"id": "counseling", "group": "care", "order": 50, "visible": true, "title": "Counseling", "eyebrow": "TIME TO TALK", "summary": "A private place to talk through stress, relationships and everyday challenges.", "detailTitle": "Counseling with MATRIX", "detailBody": "Explore counseling support through our partnered medical providers. Counseling access is part of selected clinical care memberships; your provider’s plan terms explain what is included.", "localTitle": "Care that connects with your routine", "localBody": "Find the clinical pathway inside My Wellness after paid MATRIX enrollment, alongside your local wellness resources.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "talk", "slug": "/counseling", "seoTitle": "Counseling | MATRIX MyWellness", "seoDescription": "A private place to talk through stress, relationships and everyday challenges."}, {"id": "mens-hormones", "group": "wellness", "order": 10, "visible": true, "title": "Men’s Hormones", "eyebrow": "A PERSONAL CONVERSATION", "summary": "Discuss hormone-related questions, symptoms and possible next steps with a medical provider.", "detailTitle": "Men’s Hormones with MATRIX", "detailBody": "Explore a clinician-led conversation about men’s hormone health. Our partnered medical providers review your concerns and determine whether testing or treatment is appropriate.", "localTitle": "Care that connects with your routine", "localBody": "Choose a MATRIX membership for local wellness sessions, dispensary benefits and private access to your medical next steps.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "balance", "slug": "/mens-hormones", "seoTitle": "Men’s Hormones | MATRIX MyWellness", "seoDescription": "Discuss hormone-related questions, symptoms and possible next steps with a medical provider."}, {"id": "womens-hormones", "group": "wellness", "order": 20, "visible": true, "title": "Women’s Hormones", "eyebrow": "CARE THROUGH CHANGE", "summary": "Explore support for hormone questions and changing wellness needs.", "detailTitle": "Women’s Hormones with MATRIX", "detailBody": "Bring your hormone-related questions to our partnered medical providers. Clinical evaluation, any recommended testing and treatment options are guided by your provider and individual needs.", "localTitle": "Care that connects with your routine", "localBody": "Make room for regular local care while keeping your medical pathway and wellness resources in one private experience.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "balance", "slug": "/womens-hormones", "seoTitle": "Women’s Hormones | MATRIX MyWellness", "seoDescription": "Explore support for hormone questions and changing wellness needs."}, {"id": "weight-loss", "group": "wellness", "order": 30, "visible": true, "title": "Weight Loss", "eyebrow": "METABOLIC WELLNESS", "summary": "Explore medical weight-management options alongside a steady local wellness routine.", "detailTitle": "Weight Loss with MATRIX", "detailBody": "Explore weight-management pathways, including GLP-1 options when clinically appropriate, through our partnered medical providers. Your provider determines eligibility and any treatment plan.", "localTitle": "Care that connects with your routine", "localBody": "The Metabolic, Lymph & Nervous System Reset Membership includes four monthly Hands-Free Biotech Circuits, plus dispensary benefits and specialty-lab access.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "leaf", "slug": "/weight-loss", "seoTitle": "Weight Loss | MATRIX MyWellness", "seoDescription": "Explore medical weight-management options alongside a steady local wellness routine."}, {"id": "wellness-peptides", "group": "wellness", "order": 40, "visible": true, "title": "Wellness Peptides", "eyebrow": "EXPLORE YOUR OPTIONS", "summary": "Learn about available pathways and discuss whether a clinical option fits your goals.", "detailTitle": "Wellness Peptides with MATRIX", "detailBody": "Explore available wellness peptide pathways through our partnered medical providers. The medical team reviews your goals, explains the available options and determines whether any treatment is appropriate.", "localTitle": "Care that connects with your routine", "localBody": "Your MATRIX plan provides the local wellness benefits and private portal access; clinical evaluation and any prescriptions are handled separately.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "molecule", "slug": "/wellness-peptides", "seoTitle": "Wellness Peptides | MATRIX MyWellness", "seoDescription": "Learn about available pathways and discuss whether a clinical option fits your goals."}, {"id": "hair-loss", "group": "wellness", "order": 50, "visible": true, "title": "Hair & Scalp Health", "eyebrow": "ROOTED IN YOUR ROUTINE", "summary": "Explore hair concerns with medical guidance and thoughtful local scalp care.", "detailTitle": "Hair & Scalp Health with MATRIX", "detailBody": "Discuss hair-loss concerns and available clinical options with our partnered medical providers. Your clinician guides evaluation and any appropriate treatment.", "localTitle": "Care that connects with your routine", "localBody": "The Scalp, Hair & Nervous System Ritual Membership includes a monthly Signature Japanese Head Spa with in-house scalp infusions and two Biotech sessions.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "hair", "slug": "/hair-loss", "seoTitle": "Hair & Scalp Health | MATRIX MyWellness", "seoDescription": "Explore hair concerns with medical guidance and thoughtful local scalp care."}, {"id": "mens-health", "group": "more", "order": 10, "visible": true, "title": "Men’s Health", "eyebrow": "PERSONAL WELLNESS", "summary": "Explore men’s health questions and available medical pathways.", "detailTitle": "Men’s Health with MATRIX", "detailBody": "Explore men’s health pathways through our partnered medical providers. Discuss your goals, concerns and available options privately with a clinician.", "localTitle": "Care that connects with your routine", "localBody": "Your MATRIX membership makes medical pathways easy to find alongside your local care and dispensary benefits.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "cross", "slug": "/mens-health", "seoTitle": "Men’s Health | MATRIX MyWellness", "seoDescription": "Explore men’s health questions and available medical pathways."}, {"id": "womens-health", "group": "more", "order": 20, "visible": true, "title": "Women’s Health", "eyebrow": "PERSONAL WELLNESS", "summary": "Explore women’s health support and care that fits your needs.", "detailTitle": "Women’s Health with MATRIX", "detailBody": "Explore women’s health pathways through our partnered medical providers. Your clinician guides the conversation, evaluation and any appropriate treatment.", "localTitle": "Care that connects with your routine", "localBody": "Connect your medical next steps with local MATRIX wellness benefits and a routine that works for you.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "cross", "slug": "/womens-health", "seoTitle": "Women’s Health | MATRIX MyWellness", "seoDescription": "Explore women’s health support and care that fits your needs."}, {"id": "dna-testing", "group": "more", "order": 30, "visible": true, "title": "DNA Testing", "eyebrow": "EXPLORE PERSONAL INSIGHTS", "summary": "Learn about available testing options and what each test is designed to tell you.", "detailTitle": "DNA Testing with MATRIX", "detailBody": "Explore the DNA testing options available through your private wellness experience. Review the purpose, limitations and terms of the test before deciding whether it fits your needs.", "localTitle": "Care that connects with your routine", "localBody": "Find available testing resources alongside your MATRIX dispensary and specialty-lab access.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "dna", "slug": "/dna-testing", "seoTitle": "DNA Testing | MATRIX MyWellness", "seoDescription": "Learn about available testing options and what each test is designed to tell you."}, {"id": "veterinary-care", "group": "more", "order": 40, "visible": true, "title": "Veterinary Care", "eyebrow": "CARE FOR YOUR COMPANION", "summary": "Explore virtual veterinary guidance through the available care pathway.", "detailTitle": "Veterinary Care with MATRIX", "detailBody": "Explore the available virtual veterinary care pathway for your companion animal. Review the provider’s services and terms to see what can be addressed virtually.", "localTitle": "Care that connects with your routine", "localBody": "This additional pathway is listed in your My Wellness options so you can find it when you need it.", "ctaLabel": "Explore MATRIX memberships", "ctaHref": "#memberships", "imageUrl": "", "imageAlt": "", "icon": "pet", "slug": "/veterinary-care", "seoTitle": "Veterinary Care | MATRIX MyWellness", "seoDescription": "Explore virtual veterinary guidance through the available care pathway."}], "memberships": [{"id": "metabolic", "order": 10, "visible": true, "title": "Metabolic Reset", "fullName": "Metabolic, Lymph & Nervous System Reset Membership", "eyebrow": "RECOVERY & ROUTINE", "price": 99, "period": "monthly", "summary": "Four moments each month to move, unwind and reset.", "benefits": ["4 monthly Hands-Free Biotech Circuits", "Lymphatic vibration plus your choice of red light, infrared sauna or Woojer", "Private portal, supplement savings and specialty-lab access"], "ctaLabel": "Enroll Now", "checkoutUrls": {"12": "", "6": "", "3": "", "monthly": ""}}, {"id": "skin", "order": 20, "visible": true, "title": "Skin Collective", "fullName": "Skin, Cellular & Dermatology Collective Membership", "eyebrow": "SKIN & CELLULAR CARE", "price": 149, "period": "monthly", "summary": "Attentive skin care, with time for the rest of you.", "benefits": ["1 monthly Custom 60-minute Facial", "2 monthly Biotech Boosters: red light, lymphatic vibration or Woojer", "Private portal, supplement savings and specialty-lab access"], "ctaLabel": "Enroll Now", "checkoutUrls": {"12": "", "6": "", "3": "", "monthly": ""}}, {"id": "scalp", "order": 30, "visible": true, "title": "Scalp Ritual", "fullName": "Scalp, Hair & Nervous System Ritual Membership", "eyebrow": "SCALP & SENSORY CARE", "price": 179, "period": "monthly", "summary": "A head-to-toe pause that starts at the scalp.", "benefits": ["1 monthly 60-minute Signature Japanese Head Spa", "2 monthly Biotech sessions combining red light, Woojer and lymphatic vibration", "Private portal, supplement savings and specialty-lab access"], "ctaLabel": "Enroll Now", "checkoutUrls": {"12": "", "6": "", "3": "", "monthly": ""}}, {"id": "annual", "order": 40, "visible": true, "title": "Annual Wellness Portal Pass", "fullName": "Standalone Annual Wellness Portal Pass", "eyebrow": "ACCESS WITHOUT MONTHLY SPA DUES", "price": 99, "period": "annual", "summary": "Your MyWellness experience, with one local circuit visit each year.", "benefits": ["Private portal access for 12 months", "1 complimentary Hands-Free Biotech Circuit per annual term", "Supplement savings and specialty-lab access"], "ctaLabel": "Choose the Annual Pass", "checkoutUrls": {"annual": ""}}], "commitments": [{"id": "12", "label": "12-month commitment", "fee": 0, "recapture": 99}, {"id": "6", "label": "6-month commitment", "fee": 49, "recapture": 50}, {"id": "3", "label": "3-month commitment", "fee": 74, "recapture": 25}, {"id": "monthly", "label": "Month-to-month", "fee": 99, "recapture": 0}], "faqs": [{"id": "faq-1", "order": 10, "visible": true, "question": "When do I get access to My Wellness?", "answer": "After you choose a paid MATRIX membership or the Annual Wellness Portal Pass, create or sign into your account, complete your agreement and make your first payment. Creating an account alone does not unlock the private experience."}, {"id": "faq-2", "order": 20, "visible": true, "question": "Does my MATRIX plan include medical visits or prescriptions?", "answer": "Your MATRIX plan covers the stated local wellness benefits and portal access. Clinical memberships, evaluations and prescriptions are selected and billed separately through our partnered medical providers."}, {"id": "faq-3", "order": 30, "visible": true, "question": "Can I choose portal access without a monthly spa membership?", "answer": "Yes. The Annual Wellness Portal Pass is $99 upfront for 12 months. It includes one Hands-Free Biotech Circuit visit per annual term, member supplement savings and specialty-lab access, with no monthly spa credits or monthly dues."}, {"id": "faq-4", "order": 40, "visible": true, "question": "How does the annual referral benefit work?", "answer": "Earn your next $99 annual portal renewal by referring one new MATRIX Wellness Member who completes a paid recurring enrollment, or two new local clients who each complete at least $100 in paid spa or biotech visits during your membership year. Monthly dues continue. Medical, prescription, supplement and lab purchases do not qualify."}, {"id": "faq-5", "order": 50, "visible": true, "question": "Are lab tests included in the supplement savings?", "answer": "The 20% member savings apply to eligible supplements. Specialty-lab access is included as a benefit, but lab tests and services are charged separately and are not included in the supplement discount."}], "checkoutEnabled": false};
const STYLE = "@font-face{font-family:MatrixWellnessSerif;src:url('https://cdn.jsdelivr.net/gh/MatrixMassageBodywork-droid/matrix-wix-components@a1cf5155e8f0fad0eaa1e288364e6e7f60f7ea9e/pages/massage/deep-tissue/assets/matrix-m2-font-0-2e46554fc8.woff') format('woff');font-display:swap}\nmatrix-mywellness-page{display:block;width:100%;height:auto;min-width:0;min-height:0!important}\n.matrix-mywellness{--mw-cream:#f8f4ec;--mw-ink:#192d2c;--mw-teal:#006f73;--mw-deep:#073d40;--mw-line:#cfd9d3;--mw-muted:#50615c;width:100%;min-width:0;container-type:inline-size;background:var(--mw-cream);color:var(--mw-ink);font:15px/1.65 Arial,Helvetica,sans-serif;isolation:isolate;overflow:clip}\n.matrix-mywellness *{box-sizing:border-box}.matrix-mywellness [hidden]{display:none!important}.matrix-mywellness img{display:block;max-width:100%}.matrix-mywellness button,.matrix-mywellness a{-webkit-tap-highlight-color:transparent}.matrix-mywellness button,.matrix-mywellness select{font:inherit;cursor:pointer}.matrix-mywellness a{color:inherit;text-underline-offset:4px}.matrix-mywellness a:focus-visible,.matrix-mywellness button:focus-visible,.matrix-mywellness select:focus-visible,.matrix-mywellness summary:focus-visible,.matrix-mywellness [tabindex]:focus-visible{outline:3px solid #00a6ad;outline-offset:5px}.matrix-mywellness p{margin:0 0 16px}.matrix-mywellness h1,.matrix-mywellness h2,.matrix-mywellness h3{font-family:MatrixWellnessSerif,Georgia,serif;font-weight:400;letter-spacing:-.025em;margin:0;line-height:1.08}.matrix-mywellness h1{font-size:clamp(32px,3.4cqi,44px);max-width:820px;margin:0 auto 16px;text-wrap:balance}.matrix-mywellness h2{font-size:clamp(34px,3.3cqi,45px);margin-bottom:15px;text-wrap:balance}.matrix-mywellness h3{font-size:30px;margin:0 0 12px}.matrix-mywellness .mw-inner{width:100%;max-width:1240px;padding:0 48px;margin:0 auto}.matrix-mywellness .mw-section{padding:64px 0}.matrix-mywellness .mw-eyebrow{font-size:10px;line-height:1.5;font-weight:700;letter-spacing:1.7px;margin:0 0 14px}.matrix-mywellness .mw-text-link{display:inline-flex;align-items:center;justify-content:space-between;gap:16px;font-size:13px;font-weight:700;min-height:36px;text-decoration:none}.matrix-mywellness .mw-text-link:hover{text-decoration:underline}.matrix-mywellness .mw-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.matrix-mywellness .mw-button{display:inline-flex;align-items:center;justify-content:center;gap:20px;min-height:48px;padding:13px 24px;border:1px solid var(--mw-deep);background:var(--mw-deep);color:#fff;font-size:13px;line-height:1.4;font-weight:700;text-decoration:none;transition:background .2s,color .2s}.matrix-mywellness .mw-button:hover{background:#075b5c}.matrix-mywellness .mw-button.mw-light{background:var(--mw-cream);color:var(--mw-deep);border-color:var(--mw-cream)}.matrix-mywellness .mw-button.mw-light:hover{background:#d4e8e2;border-color:#d4e8e2}.matrix-mywellness .mw-button.mw-outline{background:transparent;border-color:#dbe8e2;color:#fff}.matrix-mywellness .mw-button.mw-outline:hover{background:#ffffff18}.matrix-mywellness .mw-button:disabled{cursor:default;opacity:.58}.matrix-mywellness .mw-sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n.matrix-mywellness .mw-hero{position:relative;isolation:isolate;color:#fff;background:var(--mw-deep);min-height:630px;display:grid;align-items:center;overflow:hidden}.matrix-mywellness .mw-water,.matrix-mywellness .mw-hero-shade{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.matrix-mywellness .mw-water{z-index:0;object-fit:cover;object-position:center;opacity:.58;mix-blend-mode:screen;animation:mw-water-drift 18s ease-in-out infinite alternate both;animation-play-state:paused;transform-origin:center}.matrix-mywellness .mw-hero-shade{z-index:1;background:linear-gradient(90deg,rgba(2,31,34,.48),rgba(2,43,45,.6) 50%,rgba(2,31,34,.48))}.matrix-mywellness .mw-hero-inner{position:relative;z-index:2;max-width:1050px;margin:0 auto;padding:34px 32px 60px;text-align:center}.matrix-mywellness .mw-logo{width:440px;height:220px;max-width:100%;object-fit:cover;object-position:center;background:#fff;border:5px solid #000;margin:0 auto 20px}.matrix-mywellness .mw-hero .mw-eyebrow{font-size:9px;letter-spacing:2px;margin-bottom:12px}.matrix-mywellness .mw-lead{font-size:15px;color:#f2f6f1;margin:0 auto 8px;max-width:680px}.matrix-mywellness .mw-hero-intro{font-size:13px;margin:0 0 23px;color:#dcece6}.matrix-mywellness .mw-hero .mw-actions{justify-content:center}.matrix-mywellness .mw-member-link{display:inline-block;font-size:11px;margin-top:18px;color:#e7f3ee}.matrix-mywellness .mw-motion-toggle{border:0;background:transparent;text-decoration:underline;text-underline-offset:4px;font-size:11px;min-height:44px;padding:8px 10px;color:inherit}.matrix-mywellness .mw-hero-toggle{position:absolute;bottom:10px;right:22px;z-index:3;color:#fff;background:#073d4055;border:1px solid #ffffff45;text-decoration:none;min-height:34px;font-size:10px;padding:6px 12px}.matrix-mywellness .mw-trust{display:flex;align-items:center;justify-content:center;gap:42px;min-height:44px;background:#e7eee7;color:#254c49;font-size:10px;letter-spacing:.5px;padding:10px 20px}.matrix-mywellness .mw-trust span+span::before{content:'\u00b7';margin-right:42px;color:#76968d}\n.matrix-mywellness .mw-section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:30px;margin-bottom:30px}.matrix-mywellness .mw-section-heading h2{margin-bottom:12px}.matrix-mywellness .mw-section-heading>div:first-child>p:not(.mw-eyebrow){max-width:690px;font-size:14px;color:var(--mw-muted);margin:0}.matrix-mywellness .mw-controls{display:flex;gap:8px;align-items:center;flex-shrink:0}.matrix-mywellness .mw-arrow{width:44px;height:44px;display:grid;place-items:center;border:1px solid #afc7bf;background:transparent;color:var(--mw-deep);font-size:22px}.matrix-mywellness .mw-arrow:hover{background:#e1ece5}.matrix-mywellness .mw-rail{display:flex;gap:24px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-behavior:smooth;overscroll-behavior-inline:contain;scrollbar-width:thin;scrollbar-color:#91b3a8 transparent;padding:1px 1px 15px}.matrix-mywellness .mw-card{flex:0 0 calc((100% - 60px)/3.15);min-width:0;border:1px solid #d5dfd6;background:#fffcf7;scroll-snap-align:start;display:flex;flex-direction:column}.matrix-mywellness .mw-card-art{display:flex;position:relative;aspect-ratio:1.5;overflow:hidden;align-items:center;justify-content:center;background:#dce7df;color:#1b6665;text-decoration:none}.matrix-mywellness .mw-card-art::before{content:'';position:absolute;inset:0;background-image:linear-gradient(110deg,#c2d8cebb,#f2efe0ad),var(--mw-water-url);background-size:cover;opacity:.66}.matrix-mywellness .mw-art-wellness{background:#e9e4d6;color:#385c51}.matrix-mywellness .mw-art-wellness::before{background-image:linear-gradient(100deg,#e3ddcbbb,#ecf1e4cc),var(--mw-water-url)}.matrix-mywellness .mw-card-art svg{position:relative;width:74px;height:74px;transition:transform .45s}.matrix-mywellness .mw-card-art:hover svg{transform:scale(1.045)}.matrix-mywellness .mw-art-number{position:absolute;left:20px;top:14px;font:13px/1.4 Arial,Helvetica,sans-serif;letter-spacing:2px;opacity:.6}.matrix-mywellness .mw-art-caption{position:absolute;left:20px;bottom:17px;font-size:8px;font-weight:700;letter-spacing:1.8px;max-width:80%}.matrix-mywellness .mw-card-art img{position:absolute;z-index:1;inset:0;width:100%;height:100%;object-fit:cover}.matrix-mywellness .mw-card-copy{padding:24px 22px 20px;flex:1;display:flex;flex-direction:column}.matrix-mywellness .mw-card-copy .mw-eyebrow{font-size:8px;letter-spacing:1.1px;margin-bottom:11px}.matrix-mywellness .mw-card-copy>p:not(.mw-eyebrow){font-size:13px;line-height:1.65;color:var(--mw-muted);margin:0 0 19px}.matrix-mywellness .mw-card-links{margin-top:auto;padding-top:14px;border-top:1px solid #d7dfd8}.matrix-mywellness .mw-card-links a{width:100%;font-size:12px}.matrix-mywellness .mw-rail-foot{display:flex;align-items:center;justify-content:space-between;gap:30px;border-bottom:1px solid var(--mw-line);padding:10px 0 19px}.matrix-mywellness .mw-rail-foot p{font-size:11px;color:var(--mw-muted);max-width:660px;margin:0}.matrix-mywellness .mw-rail-foot a{font-size:11px;white-space:nowrap}.matrix-mywellness .mw-wellness-section{padding-top:18px}\n.matrix-mywellness .mw-how{background:#e9eee5;padding:50px 0}.matrix-mywellness .mw-how>div>h2{margin-bottom:28px}.matrix-mywellness .mw-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px}.matrix-mywellness .mw-steps article{padding-top:14px;border-top:1px solid #bdcec2}.matrix-mywellness .mw-step-number{display:block;font:16px/1.4 MatrixWellnessSerif,Georgia,serif;color:#547b6c;margin-bottom:18px}.matrix-mywellness .mw-steps h3{font-size:27px;margin-bottom:11px}.matrix-mywellness .mw-steps p{font-size:13px;color:#41594f;margin:0;max-width:320px}\n.matrix-mywellness .mw-member-benefits{display:flex;align-items:center;gap:25px;border-top:1px solid var(--mw-line);border-bottom:1px solid var(--mw-line);padding:17px 0;margin-bottom:28px;font-size:11px}.matrix-mywellness .mw-member-benefits strong{white-space:nowrap;color:var(--mw-teal)}.matrix-mywellness .mw-member-benefits p{margin:0;color:var(--mw-muted)}.matrix-mywellness .mw-plan-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.matrix-mywellness .mw-plan{background:#fffcf7;border:1px solid #d5dfd6;padding:30px 25px 26px;display:flex;flex-direction:column;min-width:0}.matrix-mywellness .mw-plan .mw-eyebrow{font-size:8px;letter-spacing:1.4px;margin-bottom:13px}.matrix-mywellness .mw-plan h3{font-size:33px}.matrix-mywellness .mw-plan-full-name{font-size:10px;line-height:1.5;color:var(--mw-muted);min-height:30px;margin-bottom:20px}.matrix-mywellness .mw-plan-price{display:flex;align-items:baseline;gap:9px;margin-bottom:17px}.matrix-mywellness .mw-plan-price strong{font:47px/1 MatrixWellnessSerif,Georgia,serif;font-weight:400;color:var(--mw-deep)}.matrix-mywellness .mw-plan-price span{font-size:11px;color:var(--mw-muted)}.matrix-mywellness .mw-plan-summary{font-size:13px;min-height:43px}.matrix-mywellness .mw-plan ul{list-style:none;padding:0;margin:17px 0 23px;font-size:12px;line-height:1.65}.matrix-mywellness .mw-plan li{position:relative;padding-left:16px;margin-bottom:10px}.matrix-mywellness .mw-plan li::before{content:'\u00b7';position:absolute;left:0;color:var(--mw-teal);font-size:21px;line-height:.8;top:3px}.matrix-mywellness .mw-plan-choice{margin-top:auto}.matrix-mywellness .mw-plan-choice label{display:block;font-size:10px;font-weight:700;margin-bottom:7px}.matrix-mywellness .mw-plan-choice select{width:100%;min-height:44px;padding:10px;border:1px solid #b9ccc2;background:#fffdf8;color:var(--mw-ink);font-size:12px}.matrix-mywellness .mw-plan-math{font-size:10px;margin:16px 0 18px}.matrix-mywellness .mw-plan-math p{display:flex;justify-content:space-between;gap:12px;margin:0 0 7px}.matrix-mywellness .mw-plan-math p:last-child{font-size:12px;border-top:1px solid var(--mw-line);padding-top:10px;margin-top:10px}.matrix-mywellness .mw-plan-choice .mw-button{width:100%;font-size:12px}.matrix-mywellness .mw-plan-annual{margin-top:22px;background:#e9eee5;display:grid;grid-template-columns:1.4fr 1fr;gap:24px 50px;align-items:center;padding:29px 32px}.matrix-mywellness .mw-plan-annual .mw-plan-full-name{display:none}.matrix-mywellness .mw-plan-annual .mw-plan-price strong{font-size:42px}.matrix-mywellness .mw-plan-annual .mw-plan-price{margin:16px 0 13px}.matrix-mywellness .mw-plan-annual .mw-plan-summary{min-height:0;margin:0}.matrix-mywellness .mw-plan-annual ul{margin:17px 0 0}.matrix-mywellness .mw-plan-annual .mw-plan-choice{margin:0}.matrix-mywellness .mw-annual-terms{font-size:12px;color:#41594f;max-width:390px;margin-bottom:20px}.matrix-mywellness .mw-billing{font-size:11px;line-height:1.65;color:#3c574d;padding-top:22px;margin:0 0 14px}.matrix-mywellness .mw-terms{font-size:10px;line-height:1.65;color:var(--mw-muted);margin:0 0 7px;max-width:1020px}\n.matrix-mywellness .mw-directory{padding-top:0}.matrix-mywellness .mw-directory-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 36px;align-items:start}.matrix-mywellness .mw-service-detail,.matrix-mywellness .mw-faq details{border-top:1px solid var(--mw-line);scroll-margin-top:100px}.matrix-mywellness .mw-service-detail summary,.matrix-mywellness .mw-faq summary{position:relative;cursor:pointer;list-style:none;padding:20px 30px 20px 0;font-size:14px;font-weight:700;line-height:1.5}.matrix-mywellness summary::-webkit-details-marker{display:none}.matrix-mywellness .mw-service-detail summary::after,.matrix-mywellness .mw-faq summary::after{content:'+';position:absolute;right:4px;top:14px;font-size:25px;font-weight:400;color:var(--mw-teal)}.matrix-mywellness details[open]>summary::after{content:'\u2212'}.matrix-mywellness .mw-service-detail>div{padding:0 20px 24px 0;font-size:13px;color:#41594f;line-height:1.8}.matrix-mywellness .mw-service-detail h3{font-size:23px;color:var(--mw-ink);margin-top:20px}.matrix-mywellness .mw-service-detail .mw-text-link{font-size:11px;color:var(--mw-teal)}.matrix-mywellness .mw-faq{background:#edf0e7;padding:48px 0}.matrix-mywellness .mw-faq h2{margin-bottom:27px}.matrix-mywellness .mw-faq-list{max-width:900px}.matrix-mywellness .mw-faq summary{font-size:12px;padding:18px 30px 18px 0}.matrix-mywellness .mw-faq details>div{font-size:12px;line-height:1.8;padding:0 30px 18px 0;color:#41594f}.matrix-mywellness .mw-faq details>div>p{margin:0}.matrix-mywellness .mw-close{background:var(--mw-deep);color:#fff;padding:46px 0}.matrix-mywellness .mw-close-inner{display:flex;align-items:center;justify-content:space-between;gap:38px}.matrix-mywellness .mw-close h2{font-size:37px;margin:0 0 14px;max-width:600px}.matrix-mywellness .mw-close p:not(.mw-eyebrow){font-size:12px;color:#deebe4;max-width:600px;margin:0}.matrix-mywellness .mw-close .mw-eyebrow{font-size:9px;margin-bottom:12px}.matrix-mywellness .mw-close-actions{display:flex;flex-direction:column;gap:9px;align-items:center;flex-shrink:0}.matrix-mywellness .mw-close-actions .mw-text-link{font-size:11px}.matrix-mywellness .mw-service-grid{display:grid;grid-template-columns:1.1fr 1fr;gap:60px}.matrix-mywellness .mw-service-grid>div{min-width:0}.matrix-mywellness .mw-service-grid p:not(.mw-eyebrow){line-height:1.85}.matrix-mywellness .mw-service-local{background:#e9eee5;padding:34px}.matrix-mywellness .mw-service-local h2{font-size:33px}.matrix-mywellness .mw-service-next{padding-top:0}.matrix-mywellness .mw-service-next>div>p{max-width:780px}\n@keyframes mw-water-drift{0%{transform:translate(-1.8%,-1.2%) scale(1.08)}50%{transform:translate(1.2%,-.5%) scale(1.1)}100%{transform:translate(-.3%,1.5%) scale(1.09)}}\n@container(max-width:1000px){.matrix-mywellness .mw-inner{padding:0 30px}.matrix-mywellness .mw-card{flex-basis:calc((100% - 36px)/2.2)}.matrix-mywellness .mw-card h3{font-size:29px}.matrix-mywellness .mw-plan{padding:25px 20px}.matrix-mywellness .mw-plan h3{font-size:29px}.matrix-mywellness .mw-member-benefits{align-items:flex-start;gap:16px}.matrix-mywellness .mw-trust{gap:22px}.matrix-mywellness .mw-trust span+span::before{margin-right:22px}}\n@container(max-width:800px){.matrix-mywellness .mw-plan-grid{grid-template-columns:1fr}.matrix-mywellness .mw-plan:not(.mw-plan-annual){display:grid;grid-template-columns:1fr .9fr;gap:30px}.matrix-mywellness .mw-plan-choice{align-self:center}.matrix-mywellness .mw-plan-full-name{min-height:0}.matrix-mywellness .mw-plan-summary{min-height:0}.matrix-mywellness .mw-plan-main ul{margin-bottom:0}.matrix-mywellness .mw-steps{gap:25px}.matrix-mywellness .mw-steps h3{font-size:25px}.matrix-mywellness .mw-service-grid{gap:30px}}\n@container(max-width:680px){.matrix-mywellness .mw-inner{padding:0 24px}.matrix-mywellness .mw-section{padding:44px 0}.matrix-mywellness .mw-hero{min-height:610px}.matrix-mywellness .mw-hero-inner{padding:30px 24px 62px}.matrix-mywellness .mw-logo{width:360px;height:auto;aspect-ratio:2/1;border-width:4px;margin-bottom:23px}.matrix-mywellness h1{font-size:33px}.matrix-mywellness .mw-hero .mw-eyebrow{font-size:8px;letter-spacing:1.1px}.matrix-mywellness .mw-lead{font-size:13px;max-width:370px;margin:0 auto 13px}.matrix-mywellness .mw-hero-intro{font-size:11px;max-width:370px;margin:0 auto 23px}.matrix-mywellness .mw-trust{flex-wrap:wrap;gap:0 18px;padding:11px 20px;line-height:1.8;font-size:9px}.matrix-mywellness .mw-trust span+span::before{display:none}.matrix-mywellness .mw-section-heading{align-items:flex-start;gap:18px;flex-direction:column;margin-bottom:22px}.matrix-mywellness h2{font-size:36px}.matrix-mywellness .mw-section-heading>div:first-child>p:not(.mw-eyebrow){font-size:13px}.matrix-mywellness .mw-section-heading .mw-controls{align-self:flex-end;margin-top:-7px}.matrix-mywellness .mw-controls{gap:7px}.matrix-mywellness .mw-rail{gap:18px}.matrix-mywellness .mw-card{flex-basis:84%;max-width:360px}.matrix-mywellness .mw-card-art{aspect-ratio:1.5}.matrix-mywellness .mw-card-copy{padding:22px 21px 19px}.matrix-mywellness .mw-card h3{font-size:31px}.matrix-mywellness .mw-rail-foot{flex-direction:column;align-items:flex-start;gap:8px;padding-bottom:14px}.matrix-mywellness .mw-rail-foot p{font-size:10px}.matrix-mywellness .mw-wellness-section{padding-top:0}.matrix-mywellness .mw-steps{grid-template-columns:1fr;gap:25px}.matrix-mywellness .mw-steps article{display:grid;grid-template-columns:36px 1fr;gap:0 15px;padding-top:20px}.matrix-mywellness .mw-step-number{grid-row:1/3;font-size:20px;margin:0}.matrix-mywellness .mw-steps h3{font-size:29px}.matrix-mywellness .mw-steps p{max-width:none}.matrix-mywellness .mw-member-benefits{flex-direction:column;gap:5px;font-size:10px}.matrix-mywellness .mw-plan:not(.mw-plan-annual){display:flex;gap:0}.matrix-mywellness .mw-plan-grid{gap:20px}.matrix-mywellness .mw-plan{padding:28px}.matrix-mywellness .mw-plan h3{font-size:35px}.matrix-mywellness .mw-plan-full-name{font-size:10px}.matrix-mywellness .mw-plan-choice{width:100%;margin-top:22px}.matrix-mywellness .mw-plan-annual{display:block;padding:28px}.matrix-mywellness .mw-plan-annual .mw-plan-choice{margin-top:24px}.matrix-mywellness .mw-plan-annual h3{font-size:33px}.matrix-mywellness .mw-directory{padding-top:0}.matrix-mywellness .mw-directory-grid{grid-template-columns:1fr}.matrix-mywellness .mw-service-detail summary{font-size:13px}.matrix-mywellness .mw-service-detail>div{font-size:12px}.matrix-mywellness .mw-faq h2{font-size:34px}.matrix-mywellness .mw-close{padding:35px 0}.matrix-mywellness .mw-close-inner{flex-direction:column;align-items:flex-start;gap:25px}.matrix-mywellness .mw-close h2{font-size:35px}.matrix-mywellness .mw-close-actions{align-items:flex-start}.matrix-mywellness .mw-service-grid{grid-template-columns:1fr;gap:26px}.matrix-mywellness .mw-service-grid p:not(.mw-eyebrow){font-size:14px}.matrix-mywellness .mw-service-local{padding:26px}.matrix-mywellness .mw-service-next{padding-top:0}}\n@container(max-width:380px){.matrix-mywellness .mw-inner{padding:0 20px}.matrix-mywellness .mw-hero-inner{padding-left:20px;padding-right:20px}.matrix-mywellness .mw-logo{width:280px}.matrix-mywellness h1{font-size:29px}.matrix-mywellness .mw-hero .mw-actions{gap:10px}.matrix-mywellness .mw-button{padding:12px 18px;min-height:46px;font-size:12px;gap:14px}.matrix-mywellness .mw-card{flex-basis:90%}.matrix-mywellness .mw-card h3{font-size:28px}.matrix-mywellness .mw-plan{padding:24px}}\n@media(prefers-reduced-motion:reduce){.matrix-mywellness .mw-water{animation:none!important;transform:none}.matrix-mywellness .mw-card-art svg,.matrix-mywellness .mw-button{transition:none!important}.matrix-mywellness .mw-rail{scroll-behavior:auto!important}}\n";
/* Public marketing renderer. All editable copy comes from the validated content record. */
const MatrixWellnessTemplates = (() => {
  'use strict';
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = (v) => '$' + Number(v).toLocaleString('en-US', {maximumFractionDigits:2});
  const safeUrl = (value, asset = false) => {
    if (!value) return '';
    const s = String(value).trim();
    if (/[\s\"'<>\\()]/.test(s)) return ''; 
    if (!asset && /^#[a-zA-Z][\w-]*$/.test(s)) return s;
    if (!asset && /^\/(?!\/)[\w\-./#?=&%]*$/.test(s)) return s;
    if (!asset && /^sms:\+?[0-9]{7,15}$/.test(s)) return s;
    try {
      const u = new URL(s);
      if (u.protocol !== 'https:' || u.username || u.password || u.port) return '';
      if (!asset && u.hostname === 'www.matrixmassage.net') return u.href;
      if (asset && u.hostname === 'static.wixstatic.com' && u.pathname.startsWith('/media/')) return u.href;
      if (asset && u.hostname === 'cdn.jsdelivr.net' && /^\/gh\/MatrixMassageBodywork-droid\/matrix-wix-components@[a-f0-9]{40}\//.test(u.pathname)) return u.href;
    } catch (_) {}
    return '';
  };
  function rich(c, field, value) {
    const text=String(value==null?'':value), matches=[];
    (c.inlineLinks||[]).filter(rule=>rule.field===field).forEach(rule=>{
      const start=text.indexOf(rule.exactWords);
      let href=safeUrl(rule.href);
      if(c._renderPageKey&&c._renderPageKey!=='hub'&&href.startsWith('#')&&[...c.sections,...c.services].some(row=>'#'+row.id===href))href=hubHref(c,href);
      if(start>=0&&href)matches.push({start,end:start+rule.exactWords.length,href});
    });
    matches.sort((a,b)=>a.start-b.start||b.end-a.end);
    let cursor=0,result='';
    matches.forEach(m=>{if(m.start<cursor)return;result+=esc(text.slice(cursor,m.start))+'<a class="mw-inline-link" href="'+esc(m.href)+'">'+esc(text.slice(m.start,m.end))+'</a>';cursor=m.end;});
    return result+esc(text.slice(cursor));
  }
  const list = (rows) => rows.filter(r => r.visible !== false).sort((a,b) => a.order-b.order);
  function validateContent(value) {
    const c = typeof value === 'string' ? JSON.parse(value) : value;
    if (!c || c.schemaVersion !== 1 || typeof c.revision !== 'string') throw new Error('Unsupported public content revision.');
    if (JSON.stringify(c).length > 250000) throw new Error('Public content is too large.');
    if (!c.assets || !c.copy || typeof c.copy !== 'object') throw new Error('Missing public page content.');
    ['logo','water','font'].forEach(k => { if (!safeUrl(c.assets[k],true)) throw new Error('Invalid '+k+' asset.'); });
    Object.values(c.copy).forEach(v => { if (typeof v !== 'string' || v.length > 12000) throw new Error('Invalid copy field.'); });
    ['heroTitle','heroLead','membershipsTitle','directoryTitle','faqTitle','seoTitle','seoDescription'].forEach(k => { if (!c.copy[k]) throw new Error('Missing '+k); });
    ['sections','services','memberships','commitments','faqs'].forEach(k => { if (!Array.isArray(c[k]) || c[k].length > 100) throw new Error('Invalid '+k); });
    const ids = new Set();
    c.services.forEach(s => {
      if (!s || !/^[a-z][a-z0-9-]{0,60}$/.test(s.id) || ids.has(s.id)) throw new Error('Invalid service identity.');
      ids.add(s.id);
      if (!['care','wellness','more'].includes(s.group) || !s.title || !s.summary || !s.detailBody) throw new Error('Incomplete service.');
      if (s.imageUrl && !safeUrl(s.imageUrl,true)) throw new Error('Invalid service image.');
      if (s.ctaHref && !safeUrl(s.ctaHref)) throw new Error('Invalid service destination.');
    });
    c.memberships.forEach(p => {
      if (!/^[a-z][a-z0-9-]*$/.test(p.id) || !Number.isFinite(p.price) || p.price < 0 || !['monthly','annual'].includes(p.period) || !Array.isArray(p.benefits)) throw new Error('Invalid membership.');
      Object.values(p.checkoutUrls || {}).forEach(url => { if (url && !safeUrl(url)) throw new Error('Invalid checkout destination.'); });
    });
    c.commitments.forEach(t => { if (!/^(12|6|3|monthly)$/.test(t.id) || !Number.isFinite(t.fee) || t.fee < 0) throw new Error('Invalid commitment.'); });
    if(c.inlineLinks!==undefined){if(!Array.isArray(c.inlineLinks)||c.inlineLinks.length>200)throw new Error('Invalid inline links.');c.inlineLinks.forEach(l=>{if(!l||typeof l.field!=='string'||l.field.length>180||typeof l.exactWords!=='string'||!l.exactWords||l.exactWords.length>180||!safeUrl(l.href))throw new Error('Invalid inline link.');});}
    return c;
  }
  const paths = {
    cross:'M32 17v30M17 32h30',
    pulse:'M8 33h13l6-14 10 29 7-15h12',
    skin:'M20 17c-5 9-7 19-2 28 6 9 21 9 27 0 5-9 3-19-2-28M25 29h1M39 29h1M26 41c4 3 8 3 12 0',
    mind:'M25 14c-9 0-14 7-12 14-7 7-2 18 7 18 0 7 8 10 12 4V17c0-5-5-7-7-3M39 14c9 0 14 7 12 14 7 7 2 18-7 18 0 7-8 10-12 4M21 27c5-2 9 2 11 6M19 39c7-4 10-2 13 3M43 27c-5-2-9 2-11 6M45 39c-7-4-10-2-13 3',
    talk:'M12 15h40v29H30L18 54V44h-6V15M21 25h22M21 33h15',
    balance:'M32 11v43M17 21h30M12 38l9-17 9 17H12M34 38l9-17 9 17H34M23 54h18',
    leaf:'M49 12C22 11 8 25 17 43s29 5 32-31M18 44l21-22M25 37l-1-13M31 31l13 1',
    molecule:'M19 18l24 2 10 22-21 12-21-16 8-20M19 18l13 36M43 20L11 38',
    hair:'M19 52c-10-14-8-35 9-39 15-5 29 7 22 24-3 8-2 13 2 18M22 47c-6-12-6-25 6-28 10-3 17 5 13 16-4 10-4 16 0 21M31 25c-8 5-7 20-1 30',
    dna:'M17 10c0 22 30 22 30 44M47 10c0 22-30 22-30 44M20 17h24M25 26h14M25 38h14M20 47h24',
    pet:'M25 36c-5 6-13 11-9 17 3 5 10 2 16 2s13 3 16-2c4-6-4-11-9-17-5-6-10-6-14 0M14 19c-6-1-7 12-1 13s7-12 1-13M25 11c-6 0-6 14 0 14s6-14 0-14M39 11c-6 0-6 14 0 14s6-14 0-14M50 19c-6 1-5 14 1 13s5-14-1-13'
  };
  function icon(name) { return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="'+(paths[name]||paths.cross)+'" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>'; }
  function link(label,href,cls='mw-button') {const url=safeUrl(href); return url ? '<a class="'+cls+'" href="'+esc(url)+'">'+esc(label)+' <span aria-hidden="true">→</span></a>' : '';}
  function hubHref(c, href) {
    const target=safeUrl(href);
    if(!target||!target.startsWith('#'))return target;
    const base=safeUrl(c.copy.detailBackHref);
    if(!base)return '';
    try{return safeUrl(new URL(target,base).href);}catch(_){return '';}
  }
  function hiddenService(c) {
    const x=c.copy;
    return '<section class="mw-hero" aria-labelledby="mw-title"><img class="mw-water" src="'+esc(c.assets.water)+'" alt="" aria-hidden="true" width="1280" height="1280"><div class="mw-hero-shade" aria-hidden="true"></div><div class="mw-hero-inner"><img class="mw-logo" src="'+esc(c.assets.logo)+'" alt="'+esc(x.logoAlt)+'" width="440" height="220"><p class="mw-eyebrow">'+esc(x.directoryEyebrow)+'</p><h1 id="mw-title">'+rich(c,'copy.directoryTitle',x.directoryTitle)+'</h1><p class="mw-lead">'+rich(c,'copy.directoryIntro',x.directoryIntro)+'</p><div class="mw-actions">'+link(x.detailBackLabel,x.detailBackHref,'mw-button mw-light')+'</div></div></section>';
  }
  function hero(c, service) {
    const x=c.copy, title=service?service.title:x.heroTitle;
    return '<section class="mw-hero" aria-labelledby="mw-title"><img class="mw-water" src="'+esc(c.assets.water)+'" alt="" aria-hidden="true" width="1280" height="1280"><div class="mw-hero-shade" aria-hidden="true"></div><div class="mw-hero-inner"><img class="mw-logo" src="'+esc(c.assets.logo)+'" alt="'+esc(x.logoAlt)+'" width="440" height="220" fetchpriority="high"><p class="mw-eyebrow">'+esc(service?service.eyebrow:x.heroEyebrow)+'</p><h1 id="mw-title">'+rich(c,service?'services.'+service.id+'.title':'copy.heroTitle',title)+'</h1><p class="mw-lead">'+rich(c,service?'services.'+service.id+'.summary':'copy.heroLead',service?service.summary:x.heroLead)+'</p>'+(service?'':'<p class="mw-hero-intro">'+rich(c,'copy.heroIntro',x.heroIntro)+'</p>')+'<div class="mw-actions">'+link(service?service.ctaLabel:x.heroPrimaryLabel,service?hubHref(c,service.ctaHref):x.heroPrimaryHref,'mw-button mw-light')+link(service?x.detailBackLabel:x.heroSecondaryLabel,service?x.detailBackHref:x.heroSecondaryHref,'mw-button mw-outline')+'</div>'+(service?'':'<a class="mw-member-link" href="'+esc(safeUrl(x.heroMemberHref))+'">'+esc(x.heroMemberLabel)+'</a>')+'</div><button class="mw-motion-toggle mw-hero-toggle" data-hero-toggle data-pause-label="'+esc(x.heroPauseLabel)+'" type="button">'+esc(x.heroPauseLabel)+'</button></section>';
  }
  function card(c,s,index) {
    const art=s.imageUrl?'<img src="'+esc(safeUrl(s.imageUrl,true))+'" alt="'+esc(s.imageAlt)+'" loading="lazy" width="720" height="510">':'<span class="mw-art-number">'+String(index+1).padStart(2,'0')+'</span>'+icon(s.icon)+'<span class="mw-art-caption">'+esc(s.eyebrow)+'</span>';
    return '<article class="mw-card" data-card aria-label="'+esc(s.title)+'"><a class="mw-card-art mw-art-'+esc(s.group)+'" href="#'+s.id+'" aria-hidden="true" tabindex="-1">'+art+'</a><div class="mw-card-copy"><p class="mw-eyebrow">'+esc(s.eyebrow)+'</p><h3>'+rich(c,'services.'+s.id+'.title',s.title)+'</h3><p>'+rich(c,'services.'+s.id+'.summary',s.summary)+'</p><div class="mw-card-links">'+link(c.copy.learnMoreLabel,'#'+s.id,'mw-text-link')+'</div></div></article>';
  }
  function carousel(c,section) {
    const group=section.id==='everyday-care'?'care':'wellness',rows=list(c.services).filter(s=>s.group===group);
    return '<section id="'+esc(section.id)+'" class="mw-section mw-carousel-section '+(group==='wellness'?'mw-wellness-section':'')+'" data-carousel aria-labelledby="'+section.id+'-title"><div class="mw-inner"><div class="mw-section-heading"><div><p class="mw-eyebrow">'+esc(section.eyebrow)+'</p><h2 id="'+section.id+'-title">'+rich(c,'sections.'+section.id+'.title',section.title)+'</h2><p>'+rich(c,'sections.'+section.id+'.intro',section.intro)+'</p></div><div class="mw-controls"><button type="button" class="mw-motion-toggle" data-motion-toggle data-pause-label="'+esc(c.copy.pauseLabel)+'">'+esc(c.copy.pauseLabel)+'</button><button type="button" class="mw-arrow" data-prev aria-label="Previous '+esc(group)+' options">←</button><button type="button" class="mw-arrow" data-next aria-label="Next '+esc(group)+' options">→</button></div></div><div class="mw-rail" data-rail role="region" aria-roledescription="carousel" aria-label="'+esc(section.eyebrow)+'" tabindex="0">'+rows.map((s,i)=>card(c,s,i)).join('')+'</div><div class="mw-rail-foot"><p>'+esc(group==='care'?c.copy.careNote:c.copy.wellnessNote)+'</p>'+link(c.copy.allOptionsLabel,c.copy.allOptionsHref,'mw-text-link')+'</div></div></section>';
  }
  function how(c) {const x=c.copy; return '<section class="mw-section mw-how"><div class="mw-inner"><p class="mw-eyebrow">'+esc(x.howEyebrow)+'</p><h2>'+rich(c,'copy.howTitle',x.howTitle)+'</h2><div class="mw-steps">'+['One','Two','Three'].map((key,i)=>'<article><span class="mw-step-number">0'+(i+1)+'</span><h3>'+rich(c,'copy.how'+key+'Title',x['how'+key+'Title'])+'</h3><p>'+rich(c,'copy.how'+key+'Body',x['how'+key+'Body'])+'</p></article>').join('')+'</div></div></section>';}
  function plan(c,p) {
    const x=c.copy,annual=p.period==='annual',first=c.commitments[0];
    return '<article class="mw-plan '+(annual?'mw-plan-annual':'')+'" data-plan-card="'+esc(p.id)+'"><div class="mw-plan-main"><p class="mw-eyebrow">'+esc(p.eyebrow)+'</p><h3>'+esc(p.title)+'</h3><p class="mw-plan-full-name">'+esc(p.fullName)+'</p><p class="mw-plan-price"><strong>'+money(p.price)+'</strong><span>'+esc(annual?x.annualSuffix:x.monthlySuffix)+'</span></p><p class="mw-plan-summary">'+rich(c,'memberships.'+p.id+'.summary',p.summary)+'</p><ul>'+p.benefits.map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul></div><div class="mw-plan-choice">'+(annual?'<p class="mw-annual-terms">'+rich(c,'copy.annualTerms',x.annualTerms)+'</p>':'<label for="mw-term-'+esc(p.id)+'">'+esc(x.commitmentLabel)+'</label><select id="mw-term-'+esc(p.id)+'" data-commitment>'+c.commitments.map(t=>'<option value="'+esc(t.id)+'">'+esc(t.label)+'</option>').join('')+'</select><div class="mw-plan-math" aria-live="polite"><p><span>'+esc(x.entryFeeLabel)+'</span><strong data-entry-fee>'+money(first.fee)+'</strong></p><p><span>'+esc(x.dueTodayLabel)+'</span><strong data-due-today>'+money(p.price+first.fee)+'</strong></p></div>')+'<button class="mw-button" type="button" data-enroll '+(!c.checkoutEnabled?'disabled aria-disabled="true"':'')+'>'+esc(p.ctaLabel)+' <span aria-hidden="true">→</span></button></div></article>';
  }
  function membershipSection(c) {const x=c.copy,rows=list(c.memberships);return '<section class="mw-section mw-memberships" id="memberships" aria-labelledby="mw-memberships-title"><div class="mw-inner"><div class="mw-section-heading"><div><p class="mw-eyebrow">'+esc(x.membershipsEyebrow)+'</p><h2 id="mw-memberships-title">'+rich(c,'copy.membershipsTitle',x.membershipsTitle)+'</h2><p>'+rich(c,'copy.membershipsIntro',x.membershipsIntro)+'</p></div></div><div class="mw-member-benefits"><strong>'+rich(c,'copy.commonBenefitTitle',x.commonBenefitTitle)+'</strong><p>'+rich(c,'copy.commonBenefitBody',x.commonBenefitBody)+'</p></div><div class="mw-plan-grid">'+rows.filter(p=>p.period==='monthly').map(p=>plan(c,p)).join('')+'</div>'+rows.filter(p=>p.period==='annual').map(p=>plan(c,p)).join('')+'<p class="mw-billing">'+rich(c,'copy.clinicalBilling',x.clinicalBilling)+'</p><p class="mw-terms">'+rich(c,'copy.renewalLine',x.renewalLine)+'</p><p class="mw-terms">'+rich(c,'copy.commitmentTerms',x.commitmentTerms)+'</p></div></section>';}
  function directory(c) {const x=c.copy;return '<section class="mw-section mw-directory" id="all-options" aria-labelledby="mw-directory-title"><div class="mw-inner"><div class="mw-section-heading"><div><p class="mw-eyebrow">'+esc(x.directoryEyebrow)+'</p><h2 id="mw-directory-title">'+rich(c,'copy.directoryTitle',x.directoryTitle)+'</h2><p>'+rich(c,'copy.directoryIntro',x.directoryIntro)+'</p></div></div><div class="mw-directory-grid">'+list(c.services).map(s=>'<details id="'+s.id+'" class="mw-service-detail" data-service-detail><summary>'+esc(s.title)+'</summary><div><p>'+rich(c,'services.'+s.id+'.detailBody',s.detailBody)+'</p><h3>'+esc(s.localTitle)+'</h3><p>'+rich(c,'services.'+s.id+'.localBody',s.localBody)+'</p>'+link(s.ctaLabel,s.ctaHref,'mw-text-link')+'</div></details>').join('')+'</div></div></section>';}
  function faq(c) {return '<section class="mw-section mw-faq"><div class="mw-inner"><p class="mw-eyebrow">'+esc(c.copy.faqEyebrow)+'</p><h2>'+rich(c,'copy.faqTitle',c.copy.faqTitle)+'</h2><div class="mw-faq-list">'+list(c.faqs).map(f=>'<details data-faq id="'+esc(f.id)+'"><summary>'+rich(c,'faqs.'+f.id+'.question',f.question)+'</summary><div><p>'+rich(c,'faqs.'+f.id+'.answer',f.answer)+'</p></div></details>').join('')+'</div></div></section>';}
  function close(c) {const x=c.copy;return '<section class="mw-close"><div class="mw-inner mw-close-inner"><div><p class="mw-eyebrow">'+esc(x.closeEyebrow)+'</p><h2>'+rich(c,'copy.closeTitle',x.closeTitle)+'</h2><p>'+rich(c,'copy.closeBody',x.closeBody)+'</p></div><div class="mw-close-actions">'+link(x.closeCtaLabel,x.closeCtaHref,'mw-button mw-light')+link(x.contactLabel,x.contactHref,'mw-text-link')+'</div></div></section>';}
  function render(c,pageKey='hub') {
    c={...validateContent(c),_renderPageKey:pageKey};
    const s=pageKey==='hub'?null:c.services.find(s=>s.id===pageKey);
    if (pageKey!=='hub'&&!s) throw new Error('Unknown public page.');
    const hidden=Boolean(s&&s.visible===false);
    let body=hidden?hiddenService(c):hero(c,s);
    if(hidden){}
    else if(!s) body+='<div class="mw-trust"><span>'+esc(c.copy.trustOne)+'</span><span>'+esc(c.copy.trustTwo)+'</span><span>'+esc(c.copy.trustThree)+'</span></div>'+list(c.sections).map(section=>({carousel:()=>carousel(c,section),how:()=>how(c),memberships:()=>membershipSection(c),directory:()=>directory(c),faq:()=>faq(c),close:()=>close(c)}[section.type]||(()=>''))()).join('');
    else body+='<section class="mw-section mw-service-page"><div class="mw-inner mw-service-grid"><div><p class="mw-eyebrow">'+esc(s.eyebrow)+'</p><h2>'+esc(s.detailTitle)+'</h2><p>'+rich(c,'services.'+s.id+'.detailBody',s.detailBody)+'</p></div><div class="mw-service-local"><p class="mw-eyebrow">'+esc(c.copy.serviceLocalEyebrow)+'</p><h2>'+esc(s.localTitle)+'</h2><p>'+rich(c,'services.'+s.id+'.localBody',s.localBody)+'</p></div></div></section><section class="mw-section mw-service-next"><div class="mw-inner"><h2>'+rich(c,'copy.serviceNextTitle',c.copy.serviceNextTitle)+'</h2><p>'+rich(c,'copy.serviceNextBody',c.copy.serviceNextBody)+'</p>'+link(s.ctaLabel,hubHref(c,s.ctaHref))+'<p class="mw-billing">'+rich(c,'copy.clinicalBilling',c.copy.clinicalBilling)+'</p></div></section>';
    return '<div class="matrix-mywellness" style="--mw-water-url:url(&quot;'+esc(c.assets.water)+'&quot;)" data-page-key="'+esc(pageKey)+'" data-content-revision="'+esc(c.revision)+'">'+body+'</div>';
  }
  function bindPlans(root,c) {
    const cleanups=[];
    root.querySelectorAll('[data-plan-card]').forEach(card=>{
      const p=c.memberships.find(x=>x.id===card.dataset.planCard),sel=card.querySelector('[data-commitment]'),button=card.querySelector('[data-enroll]');
      if(!p||!button)return;
      const getTerm=()=>p.period==='annual'?'annual':sel.value;
      function update(){const t=c.commitments.find(t=>t.id===getTerm());if(t){card.querySelector('[data-entry-fee]').textContent=money(t.fee);card.querySelector('[data-due-today]').textContent=money(p.price+t.fee);}const url=safeUrl((p.checkoutUrls||{})[getTerm()]);button.disabled=!(c.checkoutEnabled&&url);button.setAttribute('aria-disabled',String(button.disabled));}
      function enroll(){const url=safeUrl((p.checkoutUrls||{})[getTerm()]);if(c.checkoutEnabled&&url)root.ownerDocument.defaultView.location.assign(url);}
      if(sel){sel.addEventListener('change',update);cleanups.push(()=>sel.removeEventListener('change',update));}
      button.addEventListener('click',enroll);cleanups.push(()=>button.removeEventListener('click',enroll));update();
    });
    return()=>cleanups.forEach(fn=>fn());
  }
  return {render,validateContent,bindPlans,safeUrl};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=MatrixWellnessTemplates;

/* MATRIX MyWellness public-page interactions. No network, checkout or account state. */
function initMatrixWellness(root) {
  'use strict';
  if (!root || typeof root.querySelector !== 'function' || !root.ownerDocument) {
    throw new TypeError('A MyWellness page root is required.');
  }
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  if (!win) throw new TypeError('The MyWellness page must belong to a browser document.');
  if (typeof root.__matrixWellnessCleanup === 'function') root.__matrixWellnessCleanup();

  const q = (selector) => root.querySelector(selector);
  const all = (selector) => Array.from(root.querySelectorAll(selector));
  const layoutRoot = typeof root.getBoundingClientRect === 'function' ? root : root.host;
  const cleanups = [];
  const timers = new Set();
  const motions = [];
  const carousels = [];
  const watchers = new Map();
  const reduced = win.matchMedia ? win.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  let destroyed = false;

  function listen(node, type, handler, options) {
    if (!node || !node.addEventListener) return;
    node.addEventListener(type, handler, options);
    cleanups.push(() => node.removeEventListener(type, handler, options));
  }
  function later(handler, delay) {
    const timer = win.setTimeout(() => {
      timers.delete(timer);
      if (!destroyed) handler();
    }, delay);
    timers.add(timer);
    return timer;
  }
  function cancel(timer) {
    if (timer == null) return;
    win.clearTimeout(timer);
    timers.delete(timer);
  }
  function visible(node) {
    if (!node || !node.getBoundingClientRect) return false;
    const box = node.getBoundingClientRect();
    return box.width > 0 && box.height > 0 && box.bottom > 0 && box.right > 0 &&
      box.top < win.innerHeight && box.left < win.innerWidth;
  }
  const intersection = win.IntersectionObserver ? new win.IntersectionObserver((entries) => {
    if (destroyed) return;
    entries.forEach((entry) => {
      const update = watchers.get(entry.target);
      if (update) update(entry.isIntersecting && entry.intersectionRatio > 0);
    });
  }, { threshold: [0, 0.01] }) : null;
  if (intersection) cleanups.push(() => intersection.disconnect());

  function motion(region, toggle, label, available, start, stop, pauseOnHover) {
    const state = {
      paused: Boolean(reduced.matches) || !toggle,
      visible: visible(region),
      hovered: false,
      running: false
    };
    let pointerIntent = null;
    function sync() {
      const canAnimate = Boolean(available());
      const running = !destroyed && canAnimate && !state.paused && state.visible &&
        !state.hovered && !doc.hidden;
      if (running !== state.running) {
        state.running = running;
        if (running) start(); else stop();
      }
      if (toggle) {
        toggle.disabled = !canAnimate;
        toggle.textContent = state.paused ?
          'Play' + (label === 'background animation' ? ' animation' : '') :
          (toggle.getAttribute('data-pause-label') ||
            'Pause' + (label === 'background animation' ? ' animation' : ''));
        toggle.setAttribute('aria-label', (state.paused ? 'Play ' : 'Pause ') + label);
      }
      if (region) region.setAttribute('data-motion-state',
        state.paused ? 'paused' : state.running ? 'playing' : 'suspended');
    }
    const control = {
      state,
      sync,
      pause() {
        state.paused = true;
        stop();
        sync();
      }
    };
    motions.push(control);
    watchers.set(region, (isVisible) => { state.visible = isVisible; sync(); });
    if (intersection) intersection.observe(region);

    // Focus/manual pauses persist until an explicit Play action.
    listen(region, 'focusin', () => control.pause());
    if (pauseOnHover) {
      listen(region, 'pointerenter', (event) => {
        if (!event.pointerType || event.pointerType === 'mouse') {
          state.hovered = true;
          sync();
        }
      });
      listen(region, 'pointerleave', () => { state.hovered = false; sync(); });
    }
    // Remember intent before focusin pauses the region. A pointer Pause must not
    // turn into Play merely because the button received focus first.
    listen(toggle, 'pointerdown', () => { pointerIntent = !state.paused; });
    listen(toggle, 'pointerup', () => later(() => { pointerIntent = null; }, 0));
    listen(toggle, 'pointercancel', () => { pointerIntent = null; });
    listen(toggle, 'click', (event) => {
      state.paused = event.detail > 0 && pointerIntent !== null ? pointerIntent : !state.paused;
      pointerIntent = null;
      sync();
    });
    return control;
  }

  // The authored CSS owns the decorative water keyframes. This controller only
  // starts or pauses them; the reduced-motion CSS remains authoritative.
  const hero = q('.mw-hero');
  const water = hero && hero.querySelector('.mw-water');
  if (hero && water) {
    water.style.animationPlayState = 'paused';
    motion(hero, hero.querySelector('[data-hero-toggle]'), 'background animation',
      () => true,
      () => { water.style.animationPlayState = reduced.matches ? 'paused' : 'running'; },
      () => { water.style.animationPlayState = 'paused'; }, false);
  }

  // Every rail owns its timer, controls, scroll coordinates and pause state.
  all('[data-carousel]').forEach((region) => {
    const rail = region.querySelector('[data-rail]');
    if (!rail) return;
    const prev = region.querySelector('[data-prev]');
    const next = region.querySelector('[data-next]');
    const toggle = region.querySelector('[data-motion-toggle]');
    const label = rail.getAttribute('aria-label') || 'care options carousel';
    let timer = null;
    let control;

    function maximum() { return Math.max(0, rail.scrollWidth - rail.clientWidth); }
    function positions() {
      const box = rail.getBoundingClientRect();
      const max = maximum();
      const cards = Array.from(rail.querySelectorAll('[data-card]'));
      const points = cards.map((card) => Math.max(0, Math.min(max,
        card.getBoundingClientRect().left - box.left + rail.scrollLeft - (rail.clientLeft || 0))));
      return [...new Set([0, ...points, max])].sort((a, b) => a - b);
    }
    function scrollTo(left, animate) {
      const prior = rail.style.scrollBehavior;
      if (!animate) rail.style.scrollBehavior = 'auto';
      if (rail.scrollTo) rail.scrollTo({ left, behavior: animate ? 'smooth' : 'auto' });
      else rail.scrollLeft = left;
      rail.style.scrollBehavior = prior;
    }
    function advance(direction, manual) {
      if (manual) control.pause();
      if (maximum() < 2) return;
      const points = positions();
      const current = rail.scrollLeft;
      let target = direction > 0 ? points.find((point) => point > current + 3) :
        points.filter((point) => point < current - 3).pop();
      const wraps = target === undefined;
      if (wraps) target = direction > 0 ? 0 : maximum();
      scrollTo(target, !reduced.matches && !wraps);
    }
    function schedule() {
      cancel(timer);
      timer = null;
      if (!control.state.running) return;
      timer = later(() => {
        if (control.state.running) {
          advance(1, false);
          schedule();
        }
      }, 7000);
    }
    control = motion(region, toggle, label, () => maximum() > 2, schedule, () => {
      cancel(timer);
      timer = null;
      scrollTo(rail.scrollLeft, false);
    }, true);

    listen(prev, 'click', () => advance(-1, true));
    listen(next, 'click', () => advance(1, true));
    listen(rail, 'pointerdown', () => control.pause(), { passive: true });
    listen(rail, 'wheel', () => control.pause(), { passive: true });
    listen(rail, 'keydown', (event) => {
      if (event.target !== rail || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      control.pause();
      if (event.key === 'Home' || event.key === 'End') {
        scrollTo(event.key === 'Home' ? 0 : maximum(), false);
      } else advance(event.key === 'ArrowRight' ? 1 : -1, true);
    });
    carousels.push({
      rail,
      refresh() {
        const disabled = maximum() < 2;
        if (prev) prev.disabled = disabled;
        if (next) next.disabled = disabled;
        control.sync();
      }
    });
  });

  // Each service remains a normal details element without JavaScript. Fragment
  // links progressively enhance that native content with opening and focus.
  const serviceDetails = new Map(all('details[data-service-detail]')
    .filter((detail) => detail.id).map((detail) => [detail.id, detail]));
  function detailForHash(hash) {
    if (!hash || hash.charAt(0) !== '#') return null;
    try { return serviceDetails.get(decodeURIComponent(hash.slice(1))) || null; }
    catch (_) { return null; }
  }
  function revealDetail(hash, shouldScroll) {
    const detail = detailForHash(hash);
    if (!detail || destroyed) return false;
    detail.open = true;
    let parent = detail.parentElement;
    while (parent && parent !== root) {
      if (parent.tagName === 'DETAILS') parent.open = true;
      parent = parent.parentElement;
    }
    const summary = Array.from(detail.children).find((child) => child.tagName === 'SUMMARY');
    if (summary && summary.focus) summary.focus({ preventScroll: true });
    if (shouldScroll && detail.scrollIntoView) {
      detail.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'auto' : 'smooth' });
    }
    return true;
  }
  listen(root, 'click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const origin = event.target && event.target.nodeType === 1 ? event.target : event.target && event.target.parentElement;
    const anchor = origin && origin.closest ? origin.closest('a[href]') : null;
    if (!anchor || !root.contains(anchor) || anchor.hasAttribute('download') || anchor.target === '_blank') return;
    const hash = anchor.getAttribute('href');
    if (!detailForHash(hash)) return;
    event.preventDefault();
    if (win.location.hash !== hash) {
      try {
        // Preserve any native router state while adding a same-document history
        // entry. A hashchange listener also handles ordinary browser navigation.
        win.history.pushState(win.history.state, '', hash);
      } catch (_) { win.location.hash = hash; }
    }
    revealDetail(hash, true);
  });
  const revealCurrentHash = () => revealDetail(win.location.hash, true);
  listen(win, 'hashchange', revealCurrentHash);
  listen(win, 'popstate', revealCurrentHash);

  function refresh() {
    if (destroyed) return;
    carousels.forEach((carousel) => carousel.refresh());
    motions.forEach((control) => control.sync());
  }
  listen(doc, 'visibilitychange', () => motions.forEach((control) => control.sync()));
  const preferenceChanged = () => {
    if (reduced.matches) motions.forEach((control) => control.pause());
    else motions.forEach((control) => control.sync());
  };
  if (reduced.addEventListener) listen(reduced, 'change', preferenceChanged);
  else if (reduced.addListener) {
    reduced.addListener(preferenceChanged);
    cleanups.push(() => reduced.removeListener(preferenceChanged));
  }
  if (win.ResizeObserver) {
    const observer = new win.ResizeObserver(refresh);
    [layoutRoot, hero, ...carousels.map((carousel) => carousel.rail)]
      .filter(Boolean).forEach((node) => observer.observe(node));
    cleanups.push(() => observer.disconnect());
  } else listen(win, 'resize', refresh, { passive: true });
  if (!intersection) {
    const checkVisibility = () => {
      watchers.forEach((update, node) => update(visible(node)));
    };
    listen(win, 'scroll', checkVisibility, { passive: true });
    listen(win, 'resize', checkVisibility, { passive: true });
  }

  refresh();
  if (detailForHash(win.location.hash)) later(revealCurrentHash, 0);

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    motions.forEach((control) => control.pause());
    cleanups.splice(0).reverse().forEach((cleanup) => cleanup());
    timers.forEach((timer) => win.clearTimeout(timer));
    timers.clear();
    watchers.clear();
    serviceDetails.clear();
    if (root.__matrixWellnessCleanup === destroy) delete root.__matrixWellnessCleanup;
  }
  root.__matrixWellnessCleanup = destroy;
  return destroy;
}

/* Match the custom-element host to its own content, independent of a stretching Wix flex parent. */
function initMatrixWellnessSizing(host, root) {
  'use strict';
  if (!host || !root || !host.ownerDocument) return () => {};
  const doc = host.ownerDocument;
  const win = doc.defaultView;
  if (!win) return () => {};
  const requestFrame = win.requestAnimationFrame ? win.requestAnimationFrame.bind(win) : (fn) => win.setTimeout(fn, 0);
  const cancelFrame = win.cancelAnimationFrame ? win.cancelAnimationFrame.bind(win) : win.clearTimeout.bind(win);
  let disposed = false;
  let frame = null;
  let observer = null;
  const cleanups = [];
  function listen(node, type, handler, options) {
    if (!node || !node.addEventListener) return;
    node.addEventListener(type, handler, options);
    cleanups.push(() => node.removeEventListener(type, handler, options));
  }
  function measure() {
    if (disposed || !host.isConnected || !root.isConnected) return;
    // Computed layout height is not multiplied by the Editor's visual zoom.
    // Never measure host/parent height: their flex stretching caused the gap.
    const style = win.getComputedStyle(root);
    let height = parseFloat(style.height);
    if (Number.isFinite(height) && style.boxSizing !== 'border-box') {
      height += ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth']
        .reduce((sum, key) => sum + (parseFloat(style[key]) || 0), 0);
    }
    if (!Number.isFinite(height) || height <= 0) height = root.offsetHeight;
    // A hidden or transitioning host can measure zero; retain the last useful height.
    if (!Number.isFinite(height) || height <= 0) return;
    const value = (Math.ceil(height * 64) / 64) + 'px';
    if (host.style.height !== value) host.style.height = value;
  }
  function schedule() {
    if (disposed || frame !== null) return;
    frame = requestFrame(() => { frame = null; measure(); });
  }
  if (win.ResizeObserver) {
    observer = new win.ResizeObserver(schedule);
    // The inner flow box responds to width, text, images, fonts and disclosures.
    // Observing only it avoids a host-height write/observer feedback loop.
    observer.observe(root);
  }
  listen(win, 'resize', schedule, { passive: true });
  listen(root, 'load', schedule, true);
  listen(root, 'error', schedule, true);
  listen(root, 'toggle', schedule, true);
  if (doc.fonts) {
    listen(doc.fonts, 'loadingdone', schedule);
    listen(doc.fonts, 'loadingerror', schedule);
    if (doc.fonts.ready && typeof doc.fonts.ready.then === 'function') {
      doc.fonts.ready.then(schedule, schedule);
    }
  }
  measure();
  schedule();
  return () => {
    if (disposed) return;
    disposed = true;
    if (frame !== null) cancelFrame(frame);
    frame = null;
    if (observer) observer.disconnect();
    cleanups.forEach(fn => fn());
  };
}
if (typeof module !== 'undefined' && module.exports) module.exports = initMatrixWellnessSizing;

class MatrixMyWellnessPage extends HTMLElement {
 static get observedAttributes() { return ['content','page-key']; }
 connectedCallback() { this.renderPage(); }
 attributeChangedCallback() { if (this.isConnected) this.renderPage(); }
 disconnectedCallback() { this.stop(); }
 stop() { if(this._stopSizing)this._stopSizing();if(this._stopMotion)this._stopMotion();if(this._stopPlans)this._stopPlans();this._stopSizing=this._stopMotion=this._stopPlans=null; }
 renderPage() {
   let config,body,key=this.getAttribute('page-key')||'hub';
   try { config=MatrixWellnessTemplates.validateContent(this.getAttribute('content')||DEFAULT_CONTENT);body=MatrixWellnessTemplates.render(config,key); }
   catch(error) {this.dataset.contentStatus='rejected';this.dispatchEvent(new CustomEvent('matrix-content-error',{detail:{code:'INVALID_PUBLIC_CONTENT'}}));return;}
   const openIds=Array.from(this.querySelectorAll('details[open]')).map(el=>el.id);
   const choices=Array.from(this.querySelectorAll('[data-plan-card]')).map(el=>[el.dataset.planCard,el.querySelector('[data-commitment]')?.value]);
   this.stop();
   const css=STYLE.replace(DEFAULT_CONTENT.assets.font,config.assets.font);
   this.innerHTML='<style>'+css+'</style>'+body;
   this.style.display='block';
   openIds.forEach(id=>{const el=this.querySelector('#'+id);if(el&&el.tagName==='DETAILS')el.open=true;});
   choices.forEach(([id,value])=>{const el=this.querySelector('[data-plan-card="'+id+'"] [data-commitment]');if(el&&Array.from(el.options).some(o=>o.value===value))el.value=value;});
   this._stopMotion=initMatrixWellness(this);
   this._stopPlans=MatrixWellnessTemplates.bindPlans(this,config);
   this._stopSizing=initMatrixWellnessSizing(this,this.querySelector('.matrix-mywellness'));
   this.dataset.contentStatus=this.hasAttribute('content')?'loaded':'snapshot';
   this.dataset.contentRevision=config.revision;
   this.dispatchEvent(new CustomEvent('matrix-ready',{detail:{version:config.revision,pageKey:key}}));
 }
}
if(!customElements.get('matrix-mywellness-page'))customElements.define('matrix-mywellness-page',MatrixMyWellnessPage);
})();
