/* =========================================================================
   ChatGPT ads: the OpenAI Measurement Pixel.
   https://developers.openai.com/ads/measurement-pixel

   This file is loaded synchronously near the top of every page's <head>,
   which is where OpenAI asks for the snippet. Once loaded, the SDK takes the
   `oppref` click ID off a ChatGPT ad's landing URL and keeps it in a
   first-party __oppref cookie (30 days), so a lead sent from a later page is
   still credited to the ad. The lead itself is reported by
   SeennLeads.reportConversion() further down.

   OPENAI_PIXEL_ID comes from Ads Manager -> Conversions -> Data Source.
   Add ?oaiq_debug=1 to any page URL to log the Pixel's activity in the
   browser console; ordinary visitors never get debug logging.
   ========================================================================= */
(function () {
    var OPENAI_PIXEL_ID = 'Xe92xhf6SHebGah2EKoQdk';

    (function (w, d, s, u) {
        if (w.oaiq) return;
        var q = function () {
            q.q.push(arguments);
        };
        q.q = [];
        w.oaiq = q;
        var js = d.createElement(s);
        js.async = true;
        js.src = u;
        var f = d.getElementsByTagName(s)[0];
        f.parentNode.insertBefore(js, f);
    })(window, document, 'script', 'https://bzrcdn.openai.com/sdk/oaiq.min.js');

    var config = { pixelId: OPENAI_PIXEL_ID };
    if (/[?&]oaiq_debug=1(&|$)/.test(window.location.search)) config.debug = true;
    window.oaiq('init', config);
})();

// Tailwind is compiled ahead of time into /css/tailwind.css; its theme (colors, fonts,
// radius) lives in tools/tailwind/tailwind.config.js. Rebuild there after changing classes.

// Language translations
const translations = {
    en: {
        // Navigation
        features: "Features",
        products: "Products",
        pricing: "Pricing",
        aboutUs: "About",
        blog: "Blog",
        contact: "Contact",
        login: "Log in",
        getStarted: "Get Started",
        requestDemoBtn: "Request a Demo",
        jessProduct: "Jess - AI Accounts Receivable Agent",
        jessProductDesc: "Recover overdue payments on autopilot",

        // Hero section
        heroTitle: "Stop Chasing Payments. Your AI Accounts Receivable Agent Collects Automatically.",
        heroSubtitle: "Seenn deploys AI agents that call overdue clients, send WhatsApp reminders, and follow up by email \u2014 all on autopilot, all under your brand. Save 10+ hours a week on AR \u2014 no extra staff needed.",
        startTrial: "Start Your Free Trial",
        seeDemo: "See a Demo",

        // Jess section
        sayHelloJess: "Meet Jess",
        jessSubtitle: "More than reminders: Jess calls and messages, sends payment links, handles disputes, and records every outcome back to your system \u2014 so you don't have to.",
        phoneReminders: "Phone reminders:",
        phoneDesc: "Natural voice calls that follow your rules.",
        whatsappSms: "WhatsApp:",
        whatsappDesc: "A payment link for the exact balance \u2014 clients pay in one tap.",
        emailFollowups: "Email follow-ups:",
        emailDesc: "Personalized, on-brand, and logged to your system.",
        disputesTitle: "Handles disputes:",
        disputesDesc: "She replies, resolves what she can, and escalates the rest to you.",
        outcomesTitle: "Records outcomes:",
        outcomesDesc: "She logs every promise, dispute, and result to your system \u2014 nothing slips.",
        // Channels showcase
        channels: "Channels",
        chanPhone: "Phone call",
        chanWhatsapp: "WhatsApp",
        chanEmail: "Email",
        chanPhoneSub: "Natural-voice calls that follow your rules",
        chanWaSub: "Payment links, and she answers replies",
        chanMailSub: "On-brand follow-up, logged to your system",
        heroChanLabel: "Jess collects on",
        chanTitle: "How does Seenn reach clients who owe you money?",
        chanAnswer: "Seenn's AI agent, Jess, reaches every overdue client on the channels they actually answer: a natural-voice phone call, official WhatsApp Business, and email \u2014 answering replies, closing the loop when the money lands, and deciding herself when to make contact again.",
        chanFloatLabel: "Outcome",
        chanPhoneH: "A real phone call \u2014 the channel that moves stuck invoices",
        chanPhone1: "She calls in a natural voice, under your brand and your rules \u2014 and handles the answers instead of leaving a voicemail.",
        chanPhone2: "On the call she can send a payment link for the exact balance, so it is settled on the spot.",
        chanPhone3: "She closes the loop herself: re-sends the invoice, matches the payment when it lands, and marks it settled.",
        chanPhone4: "When the call ends she sets the next move \u2014 when to follow up, and on which channel.",
        chanPhone5: "When a call genuinely needs a person, she transfers it to you \u2014 but she is built to close it herself.",
        chanCallLabel: "Outbound call",
        chanCallStatus: "INV500000954 \u00b7 $4,830.00",
        chanCallJess: "Jess",
        chanCallClient: "Bayside Foods",
        chanCallSaid1: "Hi, this is Jess calling from Northwind Supplies about invoice INV500000954 \u2014 $4,830.00, fourteen days past due.",
        chanCallSaid2: "I don't think we ever received that one.",
        chanCallSaid3: "No problem \u2014 I'm sending it to you on WhatsApp right now with a payment link. Can you settle it this week?",
        chanCallSaid4: "Thursday works. Send it over.",
        chanCallOut2: "Promise to pay \u00b7 12 Aug",
        chanPhoneCap: "She calls, handles the objection, and books the promise to pay \u2014 then writes the outcome back against the invoice.",
        chanWaH: "WhatsApp: where overdue clients actually reply",
        chanWa1: "Every message names the invoice and the exact balance, and she can send a payment link that settles it in one tap.",
        chanWa2: "When a client writes back she answers, and can re-send the invoice or the receipt herself.",
        chanWa3: "She closes the loop in the thread: matches the payment and confirms the invoice is settled.",
        chanWa4: "Official WhatsApp Business API \u2014 an approved Meta Tech Provider, so it comes from a verified business number.",
        chanWaLink: "How WhatsApp payment reminders work \u2192",
        chanWaOnline: "online",
        chanToday: "Today",
        waBadge: "Official WhatsApp Business",
        chanWaM1: "Hi Harborline Logistics \u2014 Jess here from Northwind Supplies.",
        chanWaM2: "Invoice INV500000967 \u00b7 $6,240.00 \u00b7 due 12 July 2026",
        chanWaM3: "It's still showing as open on our side. You can settle it here:",
        chanWaM4: "Which months does this cover?",
        chanWaM5: "May and July 2026. I've re-sent the invoice so you can check it against your books.",
        chanWaM6: "Paid this morning by transfer.",
        chanWaM7: "Thank you \u2014 I've matched the transfer to INV500000967 and closed it. Receipt attached.",
        chanWaInput: "Type a message",
        chanFloatWa: "Paid \u00b7 INV500000967 closed",
        chanWaCap: "One thread, start to finish: the reminder, the client's question, the invoice, the payment and the receipt \u2014 all handled by Jess.",
        chanMailH: "Email: the follow-up that never forgets",
        chanMail1: "Personalised follow-ups under your brand, on the schedule and tone you set.",
        chanMail2: "She can attach what the client asked for \u2014 the invoice or a receipt \u2014 and add a payment link.",
        chanMail3: "She reads the reply, answers it, and closes the loop against the invoice.",
        chanMail4: "Every send, reply and outcome is logged \u2014 and she picks when the next one goes out.",
        chanMailSubject: "Invoice INV500000972 \u2014 14 days overdue",
        chanMailLabel: "Overdue",
        chanMailTo: "to accounts@meridianinteriors.com",
        chanMailP1: "Hi Dana \u2014 invoice INV500000972 for $2,150.00 was due on 12 July and is still showing as open on our side.",
        chanMailP2: "I've attached the invoice. If it has already been paid, just reply here and I'll match it against our records.",
        chanMailBtn: "Pay invoice",
        chanMailReplyName: "Dana Levi \u00b7 Meridian Interiors",
        chanMailReplyText: "Paid this morning by transfer \u2014 can you send a receipt?",
        chanMailAnswered: "Jess replied and attached the receipt \u00b7 11:41",
        chanMailReply: "Reply",
        chanMailForward: "Forward",
        chanMailCap: "Sent under your own brand \u2014 and Jess reads the reply that comes back.",
        chanNote: "Illustrated with example companies and invoice numbers. Seenn never publishes a real customer's name, number or payment link \u2014 every message goes out from your own business number and brand.",

        // How it works
        howItWorksTitle: "How It Works",
        howItWorksSubtitle: "Four steps. Lightning-fast setup. Zero learning curve.",
        step0Title: "Connect in Minutes",
        step0Desc: "Upload an Excel export from QuickBooks, Xero, NetSuite, Sage or any other system and Jess can start the same day. SAP Business One connects directly, and enterprise teams can get a custom integration or API. Get a dedicated phone number or use your own, with WhatsApp Business integration. No complex setup required.",
        step1Title: "Set Your Payment Rules",
        step1Desc: "Define your payment terms, grace periods, and escalation policies. Clean and organize your client data directly in Seenn \u2014 easier and faster than your ERP. All your work is saved.",
        step2Title: "Jess Reaches Out Across 3 Channels",
        step2Desc: "When invoices go overdue, Jess contacts your clients via phone, WhatsApp, and email. She follows up persistently but professionally \u2014 so you never have to pick up the phone yourself.",
        step3Title: "Watch Payments Roll In",
        step3Desc: "40% more recoveries. 40% better cash flow. Zero uncomfortable conversations. That\u2019s the Seenn effect.",
        stepPayTitle: "One-Tap Payment Links Close the Loop",
        stepPayDesc: "Every reminder carries a secure payment link loaded with the client's exact outstanding balance \u2014 one tap settles what they owe in full and closes the loop from overdue to paid.",
        buildWorkforce: "Ready for cash collection on autopilot?",
        talkToUs: "Talk to Us",

        // Agents section
        agentsSubtitle: "AI-Powered Revenue Recovery",
        agentsTitle: "AI agents that recover payments and capture leads around the clock",
        agentsDesc: "Jess handles accounts receivable on autopilot, from the first reminder to the recorded payment.",
        specializedExperts: "Two AI agents built for revenue growth",

        // Meet your team
        ourAgents: "Our Agents",
        meetTeamTitle: "Your AI AR Team Member",
        meetTeamDesc: "Not a chatbot. A full-stack AI agent that plugs into your accounting system, learns your preferences, and professionally manages every overdue account \u2014 start to finish.",
        feature1: "Automated voice calls to overdue accounts",
        feature2: "Omnichannel outreach: phone, WhatsApp, email",
        feature3: "Fully customizable escalation rules",
        feature4: "Professional tone that preserves client relationships",


        // Social proof
        trustedBy: "Trusted by businesses across the US and Israel",
        stat1Number: "40%",
        stat1Label: "More Payments Recovered",
        stat2Number: "40%",
        stat2Label: "Better Cash Flow",
        stat3Number: "10+",
        stat3Label: "Hours Saved Per Week",
        stat4Number: "24/7",
        stat4Label: "No Extra Headcount Needed",
        feedEyebrow: "Meet your AI collector",
        feedTitle: "Your AI coworker that collects your cash automatically and improves your cashflow",
        feedSubtitle: "It devours your overdue invoices and works the whole collection process on its own \u2014 calling, sending WhatsApp reminders, and attaching a one-tap payment link to every message so clients can settle on the spot. Recover up to 40% more revenue, live in days.",
        feedCallout: "\ud83d\udd17 Every reminder carries a secure payment link loaded with the client's exact outstanding balance \u2014 one tap settles what they owe in full and closes the loop from overdue to paid.",
        intgEyebrow: "Integrations",
        intgTitle: "Connect to your existing finance stack in days, not months",
        intgSubtitle: "Seenn plugs straight into the tools you already run \u2014 no rip-and-replace, no manual exports.",
        intgHashavshevet: "Hashavshevet",
        intgRivhit: "Rivhit",
        intgMore: "Upload an export from any of these, or from any other system, and Jess starts the same day. SAP Business One connects directly, and enterprise teams can get a custom integration or API.",
        intgUseWithLabel: "Use Seenn with",
        intgLink: "See all integrations \u2192",
        metaPartner: "Approved Meta Tech Provider",
        dataPrivacy: "No Data Shared with Third Parties",

        // Pricing
        pricingTitle: "Pricing Tailored to Your Business",
        pricingSubtitle: "Every business collects differently. Tell us about your receivables volume and we'll build a plan around it — priced to match how you work.",
        contactForPricing: "Contact Us for Pricing",
        trialPlan: "Trial",
        trialDesc: "Start for free",
        trialFeature1: "2 clients",
        trialFeature2: "6 outbound calls",
        trialFeature3: "Your own phone number",
        trialFeature4: "All features to try",
        starterPlan: "Starter",
        starterDesc: "For small businesses",
        starterFeature1: "100 active contacts",
        starterFeature2: "600 voice minutes",
        starterFeature3: "500 WhatsApp messages",
        starterFeature4: "1 seat, 1 agent",
        starterFeature5: "1 phone number",
        growthPlan: "Growth",
        growthDesc: "For growing businesses",
        growthFeature1: "400 active contacts",
        growthFeature2: "2,400 voice minutes",
        growthFeature3: "2,000 WhatsApp messages",
        growthFeature4: "3 seats, 1 agent",
        growthFeature5: "2 phone numbers",
        mostPopular: "Most Popular",
        enterprisePlan: "Enterprise",
        enterpriseDesc: "For large organizations",
        enterpriseFeature1: "1,200 active contacts",
        enterpriseFeature2: "8,640 voice minutes",
        enterpriseFeature3: "9,600 WhatsApp messages",
        enterpriseFeature4: "10 seats, 1 agent",
        enterpriseFeature5: "5 phone numbers",
        choosePlan: "Select Plan",
        contactSales: "Contact Sales",
        whatsIncluded: "What's included",
        everythingInStarter: "Everything in Starter, plus:",
        everythingInGrowth: "Everything in Growth, plus:",

        // Demo modal
        bookDemo: "Book a Demo",
        demoDescription: "Fill out the form below and we\u2019ll reach out to schedule your personalized walkthrough.",
        fullName: "Full Name *",
        email: "Email *",
        company: "Company *",
        phoneNumber: "Phone Number",
        accountingSystem: "Accounting system / ERP",
        accountingSystemPlaceholder: "e.g. QuickBooks, Xero, NetSuite, SAP, or Excel",
        preferredDateTime: "Preferred Date & Time",
        dateTimePlaceholder: "e.g., Tuesday, 2pm (your time)",
        additionalNotes: "Additional Notes",
        requestDemo: "Request Demo",
        sending: "Sending...",
        demoSuccess: "🎉 Thank you! Your demo request has been received. We'll contact you shortly!",
        demoError: "❌ Something went wrong. Please try again or email us at hello@seenn.ai",

        // Contact page
        home: "Home",
        contactPageTitle: "Get in Touch",
        contactPageSubtitle: "Questions about Seenn? Our team typically responds within 2 hours during business days.",
        firstName: "First Name *",
        lastName: "Last Name *",
        subject: "Subject *",
        message: "Message *",
        sendMessage: "Send Message",
        orEmailUs: "Or email us directly at:",
        successMessage: "\u2705 Thank you! Your message has been sent successfully. We\u2019ll get back to you soon!",
        errorMessage: "\u274C Something went wrong. Please try again or email us directly at hello@seenn.ai",

        // Privacy Policy page
        privacyPolicyTitle: "Privacy Policy",
        lastUpdated: "Last Updated: April 2026",
        ppIntroTitle: "1. Introduction",
        ppIntroText: "Seenn Inc (\"we,\" \"our,\" or \"us\") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI-powered payment recovery services.",
        ppCollectTitle: "2. Information We Collect",
        ppCollectText: "We collect information that you provide directly to us, including:",
        ppCollectItem1: "Business contact information (name, email, phone number)",
        ppCollectItem2: "Customer data necessary for payment recovery services",
        ppCollectItem3: "Payment and billing information",
        ppCollectItem4: "Communication records and interactions with our AI agents",
        ppCollectItem5: "Usage data and analytics from our platform",
        ppUseTitle: "3. How We Use Your Information",
        ppUseText: "We use the information we collect to:",
        ppUseItem1: "Provide and maintain our AI payment recovery services",
        ppUseItem2: "Process transactions and send payment reminders",
        ppUseItem3: "Communicate with you about our services",
        ppUseItem4: "Improve and optimize our AI agents and platform",
        ppUseItem5: "Comply with legal obligations and protect our rights",
        ppShareTitle: "4. Data Sharing and Disclosure",
        ppShareText: "We do not sell your personal information. We may share your information with:",
        ppShareItem1: "Service providers who assist in our operations",
        ppShareItem2: "Professional advisors and auditors",
        ppShareItem3: "Law enforcement when required by law",
        ppShareItem4: "Business partners with your consent",
        ppSecurityTitle: "5. Data Security",
        ppSecurityText: "We implement appropriate technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.",
        ppRightsTitle: "6. Your Rights",
        ppRightsText: "You have the right to:",
        ppRightsItem1: "Access and receive a copy of your personal data",
        ppRightsItem2: "Request correction of inaccurate data",
        ppRightsItem3: "Request deletion of your data",
        ppRightsItem4: "Object to or restrict certain processing",
        ppRightsItem5: "Withdraw consent where applicable",
        ppRetentionTitle: "7. Data Retention",
        ppRetentionText: "We retain your information for as long as necessary to provide our services and comply with legal obligations. Customer data is typically retained for the duration of your service agreement plus applicable legal retention periods.",
        ppContactTitle: "8. Contact Us",
        ppContactText: "If you have questions about this Privacy Policy, please contact us at:",
        ppContactEmail: "Email:",
        ppContactCompany: "Company:",

        // Terms of Service page
        termsTitle: "Terms of Service",
        tosAgreementTitle: "1. Agreement to Terms",
        tosAgreementText: "By accessing or using Seenn's AI-powered payment recovery services (\"Services\"), you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our Services.",
        tosDescTitle: "2. Description of Services",
        tosDescText: "Seenn provides AI-powered payment recovery services, including but not limited to:",
        tosDescItem1: "Automated phone reminders for accounts receivable",
        tosDescItem2: "WhatsApp and SMS payment notifications",
        tosDescItem3: "Email follow-up communications",
        tosDescItem4: "Integration with accounting and payment systems",
        tosRespTitle: "3. User Responsibilities",
        tosRespText: "You agree to:",
        tosRespItem1: "Provide accurate and complete information",
        tosRespItem2: "Maintain the security of your account credentials",
        tosRespItem3: "Comply with all applicable laws and regulations",
        tosRespItem4: "Use the Services only for lawful purposes",
        tosRespItem5: "Ensure you have proper authorization to collect payments from your customers",
        tosPaymentTitle: "4. Payment and Billing",
        tosPaymentText: "You agree to pay all fees associated with your use of the Services. Fees are subject to change with notice. Failure to pay may result in suspension or termination of Services.",
        tosIpTitle: "5. Intellectual Property",
        tosIpText: "All rights, title, and interest in and to the Services, including our AI technology, are and will remain the exclusive property of Seenn Inc. You may not copy, modify, or reverse engineer any part of our Services.",
        tosDataTitle: "6. Data Usage and Privacy",
        tosDataText: "We process customer data according to your instructions and our Privacy Policy. You are responsible for ensuring you have the legal right to share customer data with us for accounts receivable purposes.",
        tosLiabilityTitle: "7. Limitation of Liability",
        tosLiabilityText: "To the maximum extent permitted by law, Seenn Inc shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the Services.",
        tosTerminationTitle: "8. Termination",
        tosTerminationText: "We may terminate or suspend your access to our Services immediately, without prior notice, for any breach of these Terms. Upon termination, your right to use the Services will immediately cease.",
        tosChangesTitle: "9. Changes to Terms",
        tosChangesText: "We reserve the right to modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page. Your continued use of the Services after such modifications constitutes acceptance of the updated Terms.",
        tosContactTitle: "10. Contact Information",
        tosContactText: "For questions about these Terms of Service, please contact us at:",

        // Footer
        footerTagline: "AI-powered accounts receivable. Get paid faster, preserve relationships.",
        product: "Products",
        collectionsAgent: "Jess - AI AR Agent",
        company: "Company",
        legal: "Legal",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        copyright: "\u00A9 2026 Seenn Inc. All rights reserved."
    },
    he: {
        // Navigation
        features: "\u05EA\u05DB\u05D5\u05E0\u05D5\u05EA",
        products: "\u05DE\u05D5\u05E6\u05E8\u05D9\u05DD",
        pricing: "\u05EA\u05DE\u05D7\u05D5\u05E8",
        aboutUs: "\u05D0\u05D5\u05D3\u05D5\u05EA",
        blog: "\u05D1\u05DC\u05D5\u05D2",
        contact: "\u05E6\u05D5\u05E8 \u05E7\u05E9\u05E8",
        login: "\u05D4\u05EA\u05D7\u05D1\u05E8\u05D5\u05EA",
        getStarted: "\u05D4\u05EA\u05D7\u05D9\u05DC\u05D5 \u05E2\u05DB\u05E9\u05D9\u05D5",
        requestDemoBtn: "\u05D1\u05E7\u05E9\u05D5 \u05D4\u05D3\u05D2\u05DE\u05D4",
        jessProduct: "שירה - \u05E1\u05D5\u05DB\u05E0\u05EA \u05D2\u05D1\u05D9\u05D9\u05D4 \u05D1\u05D1\u05D9\u05E0\u05D4 \u05DE\u05DC\u05D0\u05DB\u05D5\u05EA\u05D9\u05EA",
        jessProductDesc: "\u05D2\u05D1\u05D9\u05D9\u05EA \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05D1\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8 \u05DE\u05DC\u05D0",

        // Hero section
        heroTitle: "\u05EA\u05E4\u05E1\u05D9\u05E7\u05D5 \u05DC\u05E8\u05D3\u05D5\u05E3 \u05D0\u05D7\u05E8\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u2014 \u05EA\u05D5\u05DB\u05E0\u05EA \u05D2\u05D1\u05D9\u05D9\u05D4 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05E2\u05DD \u05E1\u05D5\u05DB\u05DF AI",
        heroSubtitle: "Seenn \u05DE\u05E4\u05E2\u05D9\u05DC \u05E1\u05D5\u05DB\u05E0\u05D9 AI \u05E9\u05DE\u05EA\u05E7\u05E9\u05E8\u05D9\u05DD \u05DC\u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u05E9\u05D7\u05D9\u05D9\u05D1\u05D9\u05DD, \u05E9\u05D5\u05DC\u05D7\u05D9\u05DD \u05EA\u05D6\u05DB\u05D5\u05E8\u05D5\u05EA \u05D1-WhatsApp, \u05D5\u05E2\u05D5\u05E7\u05D1\u05D9\u05DD \u05D1\u05D0\u05D9\u05DE\u05D9\u05D9\u05DC. \u05D7\u05E1\u05DB\u05D5 10+ \u05E9\u05E2\u05D5\u05EA \u05D1\u05E9\u05D1\u05D5\u05E2 \u05E2\u05DC \u05D2\u05D1\u05D9\u05D9\u05D4 \u2014 \u05D1\u05DC\u05D9 \u05DC\u05D2\u05D9\u05D9\u05E1 \u05E2\u05D5\u05D1\u05D3 \u05E0\u05D5\u05E1\u05E3.",
        startTrial: "\u05D4\u05EA\u05D7\u05D9\u05DC\u05D5 \u05EA\u05E7\u05D5\u05E4\u05EA \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05D7\u05D9\u05E0\u05DD",
        seeDemo: "\u05E6\u05E4\u05D5 \u05D1\u05D4\u05D3\u05D2\u05DE\u05D4",

        // Shira section
        sayHelloJess: "\u05D4\u05DB\u05D9\u05E8\u05D5 \u05D0\u05EA שירה",
        jessSubtitle: "\u05D9\u05D5\u05EA\u05E8 \u05DE\u05EA\u05D6\u05DB\u05D5\u05E8\u05D5\u05EA: שירה \u05DE\u05EA\u05E7\u05E9\u05E8\u05EA \u05D5\u05E9\u05D5\u05DC\u05D7\u05EA \u05D4\u05D5\u05D3\u05E2\u05D5\u05EA, \u05E9\u05D5\u05DC\u05D7\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD, \u05DE\u05D8\u05E4\u05DC\u05EA \u05D1\u05DE\u05D7\u05DC\u05D5\u05E7\u05D5\u05EA, \u05D5\u05DE\u05EA\u05E2\u05D3\u05EA \u05DB\u05DC \u05EA\u05D5\u05E6\u05D0\u05D4 \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05E9\u05DC\u05DB\u05DD \u2014 \u05DB\u05DA \u05E9\u05D0\u05EA\u05DD \u05DC\u05D0 \u05E6\u05E8\u05D9\u05DB\u05D9\u05DD.",
        phoneReminders: "\u05EA\u05D6\u05DB\u05D5\u05E8\u05D5\u05EA \u05D8\u05DC\u05E4\u05D5\u05E0\u05D9\u05D5\u05EA:",
        phoneDesc: "\u05E9\u05D9\u05D7\u05D5\u05EA \u05E7\u05D5\u05DC\u05D9\u05D5\u05EA \u05D8\u05D1\u05E2\u05D9\u05D5\u05EA \u05E9\u05E4\u05D5\u05E2\u05DC\u05D5\u05EA \u05DC\u05E4\u05D9 \u05D4\u05DB\u05DC\u05DC\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD.",
        whatsappSms: "WhatsApp:",
        whatsappDesc: "\u05E7\u05D9\u05E9\u05D5\u05E8 \u05EA\u05E9\u05DC\u05D5\u05DD \u05DC\u05E1\u05DB\u05D5\u05DD \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7 \u2014 \u05D4\u05DC\u05E7\u05D5\u05D7 \u05DE\u05E9\u05DC\u05DD \u05D1\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05D7\u05EA.",
        emailFollowups: "\u05DE\u05E2\u05E7\u05D1\u05D9\u05DD \u05D1\u05D0\u05D9\u05DE\u05D9\u05D9\u05DC:",
        emailDesc: "\u05D0\u05D9\u05E9\u05D9\u05D9\u05DD, \u05DE\u05E9\u05E7\u05E4\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05D5\u05EA\u05D2 \u05E9\u05DC\u05DB\u05DD, \u05D5\u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA.",
        disputesTitle: "\u05D8\u05D9\u05E4\u05D5\u05DC \u05D1\u05DE\u05D7\u05DC\u05D5\u05E7\u05D5\u05EA:",
        disputesDesc: "\u05D4\u05D9\u05D0 \u05DE\u05D2\u05D9\u05D1\u05D4, \u05E4\u05D5\u05EA\u05E8\u05EA \u05DE\u05D4 \u05E9\u05D0\u05E4\u05E9\u05E8, \u05D5\u05DE\u05E2\u05D1\u05D9\u05E8\u05D4 \u05D0\u05DC\u05D9\u05DB\u05DD \u05D0\u05EA \u05D4\u05E9\u05D0\u05E8.",
        outcomesTitle: "\u05EA\u05D9\u05E2\u05D5\u05D3 \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA:",
        outcomesDesc: "\u05D4\u05D9\u05D0 \u05DE\u05EA\u05E2\u05D3\u05EA \u05DB\u05DC \u05D4\u05D1\u05D8\u05D7\u05D4, \u05DE\u05D7\u05DC\u05D5\u05E7\u05EA \u05D5\u05EA\u05D5\u05E6\u05D0\u05D4 \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05E9\u05DC\u05DB\u05DD \u2014 \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E0\u05D5\u05E4\u05DC.",
        // Channels showcase
        channels: "\u05e2\u05e8\u05d5\u05e6\u05d9\u05dd",
        chanPhone: "\u05e9\u05d9\u05d7\u05ea \u05d8\u05dc\u05e4\u05d5\u05df",
        chanWhatsapp: "\u05d5\u05d5\u05d0\u05d8\u05e1\u05d0\u05e4",
        chanEmail: "\u05d0\u05d9\u05de\u05d9\u05d9\u05dc",
        chanPhoneSub: "\u05e9\u05d9\u05d7\u05d5\u05ea \u05d1\u05e7\u05d5\u05dc \u05d8\u05d1\u05e2\u05d9 \u05dc\u05e4\u05d9 \u05d4\u05db\u05dc\u05dc\u05d9\u05dd \u05e9\u05dc\u05db\u05dd",
        chanWaSub: "\u05e7\u05d9\u05e9\u05d5\u05e8\u05d9 \u05ea\u05e9\u05dc\u05d5\u05dd, \u05d5\u05d4\u05d9\u05d0 \u05e2\u05d5\u05e0\u05d4 \u05d2\u05dd \u05dc\u05ea\u05e9\u05d5\u05d1\u05d5\u05ea",
        chanMailSub: "\u05de\u05e2\u05e7\u05d1 \u05de\u05d4\u05de\u05d5\u05ea\u05d2 \u05e9\u05dc\u05db\u05dd, \u05de\u05ea\u05d5\u05e2\u05d3 \u05d1\u05de\u05e2\u05e8\u05db\u05ea",
        heroChanLabel: "שירה \u05d2\u05d5\u05d1\u05d4 \u05d3\u05e8\u05da",
        chanTitle: "\u05d0\u05d9\u05da Seenn \u05de\u05d2\u05d9\u05e2\u05d4 \u05dc\u05dc\u05e7\u05d5\u05d7\u05d5\u05ea \u05e9\u05d7\u05d9\u05d9\u05d1\u05d9\u05dd \u05dc\u05db\u05dd \u05db\u05e1\u05e3?",
        chanAnswer: "שירה, \u05e1\u05d5\u05db\u05e0\u05ea \u05d4-AI \u05e9\u05dc Seenn, \u05de\u05d2\u05d9\u05e2\u05d4 \u05dc\u05db\u05dc \u05dc\u05e7\u05d5\u05d7 \u05e9\u05d7\u05d9\u05d9\u05d1 \u05d1\u05e2\u05e8\u05d5\u05e6\u05d9\u05dd \u05e9\u05d4\u05d5\u05d0 \u05d1\u05d0\u05de\u05ea \u05e2\u05d5\u05e0\u05d4 \u05d1\u05d4\u05dd: \u05e9\u05d9\u05d7\u05ea \u05d8\u05dc\u05e4\u05d5\u05df \u05d1\u05e7\u05d5\u05dc \u05d8\u05d1\u05e2\u05d9, \u05d5\u05d5\u05d0\u05d8\u05e1\u05d0\u05e4 \u05d1\u05d9\u05d6\u05e0\u05e1 \u05e8\u05e9\u05de\u05d9 \u05d5\u05d0\u05d9\u05de\u05d9\u05d9\u05dc \u2014 \u05e2\u05d5\u05e0\u05d4 \u05dc\u05ea\u05e9\u05d5\u05d1\u05d5\u05ea, \u05e1\u05d5\u05d2\u05e8\u05ea \u05d0\u05ea \u05d4\u05de\u05e2\u05d2\u05dc \u05db\u05e9\u05d4\u05db\u05e1\u05e3 \u05e0\u05db\u05e0\u05e1, \u05d5\u05e7\u05d5\u05d1\u05e2\u05ea \u05d1\u05e2\u05e6\u05de\u05d4 \u05de\u05ea\u05d9 \u05dc\u05e4\u05e0\u05d5\u05ea \u05e9\u05d5\u05d1.",
        chanFloatLabel: "\u05ea\u05d5\u05e6\u05d0\u05d4",
        chanPhoneH: "\u05e9\u05d9\u05d7\u05ea \u05d8\u05dc\u05e4\u05d5\u05df \u05d0\u05de\u05d9\u05ea\u05d9\u05ea \u2014 \u05d4\u05e2\u05e8\u05d5\u05e5 \u05e9\u05de\u05d6\u05d9\u05d6 \u05d7\u05d5\u05d1\u05d5\u05ea \u05ea\u05e7\u05d5\u05e2\u05d9\u05dd",
        chanPhone1: "\u05d4\u05d9\u05d0 \u05de\u05ea\u05e7\u05e9\u05e8\u05ea \u05d1\u05e7\u05d5\u05dc \u05d8\u05d1\u05e2\u05d9, \u05d1\u05e9\u05dd \u05d4\u05de\u05d5\u05ea\u05d2 \u05e9\u05dc\u05db\u05dd \u05d5\u05dc\u05e4\u05d9 \u05d4\u05db\u05dc\u05dc\u05d9\u05dd \u05e9\u05dc\u05db\u05dd \u2014 \u05d5\u05de\u05d8\u05e4\u05dc\u05ea \u05d1\u05ea\u05e9\u05d5\u05d1\u05d5\u05ea \u05d1\u05de\u05e7\u05d5\u05dd \u05dc\u05d4\u05e9\u05d0\u05d9\u05e8 \u05d4\u05d5\u05d3\u05e2\u05d4 \u05d1\u05ea\u05d0 \u05d4\u05e7\u05d5\u05dc\u05d9.",
        chanPhone2: "\u05ea\u05d5\u05da \u05db\u05d3\u05d9 \u05d4\u05e9\u05d9\u05d7\u05d4 \u05d4\u05d9\u05d0 \u05d9\u05db\u05d5\u05dc\u05d4 \u05dc\u05e9\u05dc\u05d5\u05d7 \u05e7\u05d9\u05e9\u05d5\u05e8 \u05ea\u05e9\u05dc\u05d5\u05dd \u05dc\u05e1\u05db\u05d5\u05dd \u05d4\u05de\u05d3\u05d5\u05d9\u05e7, \u05db\u05da \u05e9\u05d0\u05e4\u05e9\u05e8 \u05dc\u05e1\u05d2\u05d5\u05e8 \u05d0\u05ea \u05d6\u05d4 \u05e2\u05dc \u05d4\u05de\u05e7\u05d5\u05dd.",
        chanPhone3: "\u05d4\u05d9\u05d0 \u05e1\u05d5\u05d2\u05e8\u05ea \u05d0\u05ea \u05d4\u05de\u05e2\u05d2\u05dc \u05d1\u05e2\u05e6\u05de\u05d4: \u05e9\u05d5\u05dc\u05d7\u05ea \u05e9\u05d5\u05d1 \u05d0\u05ea \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea, \u05de\u05e6\u05dc\u05d9\u05d1\u05d4 \u05d0\u05ea \u05d4\u05ea\u05e9\u05dc\u05d5\u05dd \u05d5\u05de\u05e1\u05de\u05e0\u05ea \u05e9\u05d4\u05d7\u05d5\u05d1 \u05e0\u05e1\u05d2\u05e8.",
        chanPhone4: "\u05db\u05e9\u05d4\u05e9\u05d9\u05d7\u05d4 \u05e0\u05d2\u05de\u05e8\u05ea \u05d4\u05d9\u05d0 \u05e7\u05d5\u05d1\u05e2\u05ea \u05d0\u05ea \u05d4\u05e6\u05e2\u05d3 \u05d4\u05d1\u05d0 \u2014 \u05de\u05ea\u05d9 \u05dc\u05d7\u05d6\u05d5\u05e8 \u05d5\u05d1\u05d0\u05d9\u05d6\u05d4 \u05e2\u05e8\u05d5\u05e5.",
        chanPhone5: "\u05db\u05e9\u05d4\u05e9\u05d9\u05d7\u05d4 \u05d1\u05d0\u05de\u05ea \u05d3\u05d5\u05e8\u05e9\u05ea \u05d0\u05d3\u05dd, \u05d4\u05d9\u05d0 \u05de\u05e2\u05d1\u05d9\u05e8\u05d4 \u05d0\u05d5\u05ea\u05d4 \u05d0\u05dc\u05d9\u05db\u05dd \u2014 \u05d0\u05d1\u05dc \u05d4\u05d9\u05d0 \u05d1\u05e0\u05d5\u05d9\u05d4 \u05dc\u05e1\u05d2\u05d5\u05e8 \u05d4\u05db\u05d5\u05dc \u05d1\u05e2\u05e6\u05de\u05d4.",
        chanCallLabel: "\u05e9\u05d9\u05d7\u05d4 \u05d9\u05d5\u05e6\u05d0\u05ea",
        chanCallStatus: "INV500000954 \u00b7 4,830 \u20aa",
        chanCallJess: "שירה",
        chanCallClient: "\u05d0\u05dc\u05d5\u05e0\u05d9 \u05e9\u05d9\u05e0\u05d5\u05e2",
        chanCallSaid1: "\u05e9\u05dc\u05d5\u05dd, \u05de\u05d3\u05d1\u05e8\u05ea שירה \u05de\u05de\u05d2\u05d3 \u05d0\u05e1\u05e4\u05e7\u05d4 \u05d8\u05db\u05e0\u05d9\u05ea \u05d1\u05e0\u05d5\u05d2\u05e2 \u05dc\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea INV500000954 \u2014 4,830 \u20aa, \u05d1\u05d0\u05d9\u05d7\u05d5\u05e8 \u05e9\u05dc \u05e9\u05d1\u05d5\u05e2\u05d9\u05d9\u05dd.",
        chanCallSaid2: "\u05d0\u05e0\u05d9 \u05dc\u05d0 \u05d7\u05d5\u05e9\u05d1 \u05e9\u05e7\u05d9\u05d1\u05dc\u05e0\u05d5 \u05d0\u05ea \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea \u05d4\u05d6\u05d0\u05ea.",
        chanCallSaid3: "\u05d0\u05d9\u05df \u05d1\u05e2\u05d9\u05d4 \u2014 \u05d0\u05e0\u05d9 \u05e9\u05d5\u05dc\u05d7\u05ea \u05dc\u05db\u05dd \u05d0\u05d5\u05ea\u05d4 \u05e2\u05db\u05e9\u05d9\u05d5 \u05d1\u05d5\u05d5\u05d0\u05d8\u05e1\u05d0\u05e4 \u05e2\u05dd \u05e7\u05d9\u05e9\u05d5\u05e8 \u05dc\u05ea\u05e9\u05dc\u05d5\u05dd. \u05d0\u05e4\u05e9\u05e8 \u05dc\u05e1\u05d2\u05d5\u05e8 \u05d0\u05ea \u05d6\u05d4 \u05d4\u05e9\u05d1\u05d5\u05e2?",
        chanCallSaid4: "\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9 \u05de\u05ea\u05d0\u05d9\u05dd. \u05ea\u05e9\u05dc\u05d7\u05d9.",
        chanCallOut2: "\u05d4\u05ea\u05d7\u05d9\u05d9\u05d1\u05d5\u05ea \u05dc\u05ea\u05e9\u05dc\u05d5\u05dd \u00b7 12.8",
        chanPhoneCap: "\u05d4\u05d9\u05d0 \u05de\u05ea\u05e7\u05e9\u05e8\u05ea, \u05de\u05d8\u05e4\u05dc\u05ea \u05d1\u05d4\u05ea\u05e0\u05d2\u05d3\u05d5\u05ea, \u05e1\u05d5\u05d2\u05e8\u05ea \u05d4\u05ea\u05d7\u05d9\u05d9\u05d1\u05d5\u05ea \u05dc\u05ea\u05e9\u05dc\u05d5\u05dd \u2014 \u05d5\u05d0\u05d6 \u05e8\u05d5\u05e9\u05de\u05ea \u05d0\u05ea \u05d4\u05ea\u05d5\u05e6\u05d0\u05d4 \u05d1\u05d7\u05d6\u05e8\u05d4 \u05de\u05d5\u05dc \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea.",
        chanWaH: "\u05d5\u05d5\u05d0\u05d8\u05e1\u05d0\u05e4: \u05e9\u05dd \u05dc\u05e7\u05d5\u05d7\u05d5\u05ea \u05e9\u05d7\u05d9\u05d9\u05d1\u05d9\u05dd \u05d1\u05d0\u05de\u05ea \u05e2\u05d5\u05e0\u05d9\u05dd",
        chanWa1: "\u05db\u05dc \u05d4\u05d5\u05d3\u05e2\u05d4 \u05de\u05e6\u05d9\u05d9\u05e0\u05ea \u05d0\u05ea \u05de\u05e1\u05e4\u05e8 \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea \u05d5\u05d0\u05ea \u05e1\u05db\u05d5\u05dd \u05d4\u05d7\u05d5\u05d1 \u05d4\u05de\u05d3\u05d5\u05d9\u05e7, \u05d5\u05d4\u05d9\u05d0 \u05d9\u05db\u05d5\u05dc\u05d4 \u05dc\u05e9\u05dc\u05d5\u05d7 \u05e7\u05d9\u05e9\u05d5\u05e8 \u05ea\u05e9\u05dc\u05d5\u05dd \u05e9\u05e1\u05d5\u05d2\u05e8 \u05d0\u05ea \u05d6\u05d4 \u05d1\u05dc\u05d7\u05d9\u05e6\u05d4 \u05d0\u05d7\u05ea.",
        chanWa2: "\u05db\u05e9\u05d4\u05dc\u05e7\u05d5\u05d7 \u05db\u05d5\u05ea\u05d1 \u05d1\u05d7\u05d6\u05e8\u05d4 \u05d4\u05d9\u05d0 \u05e2\u05d5\u05e0\u05d4, \u05d5\u05d9\u05db\u05d5\u05dc\u05d4 \u05dc\u05e9\u05dc\u05d5\u05d7 \u05e9\u05d5\u05d1 \u05d1\u05e2\u05e6\u05de\u05d4 \u05d0\u05ea \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea \u05d0\u05d5 \u05d0\u05ea \u05d4\u05e7\u05d1\u05dc\u05d4.",
        chanWa3: "\u05d4\u05d9\u05d0 \u05e1\u05d5\u05d2\u05e8\u05ea \u05d0\u05ea \u05d4\u05de\u05e2\u05d2\u05dc \u05d1\u05ea\u05d5\u05da \u05d4\u05e9\u05d9\u05d7\u05d4: \u05de\u05e6\u05dc\u05d9\u05d1\u05d4 \u05d0\u05ea \u05d4\u05ea\u05e9\u05dc\u05d5\u05dd \u05d5\u05de\u05d0\u05e9\u05e8\u05ea \u05e9\u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea \u05e0\u05e1\u05d2\u05e8\u05d4.",
        chanWa4: "WhatsApp Business API \u05e8\u05e9\u05de\u05d9 \u2014 \u05e1\u05e4\u05e7 \u05d8\u05db\u05e0\u05d5\u05dc\u05d5\u05d2\u05d9 \u05de\u05d0\u05d5\u05e9\u05e8 \u05e9\u05dc Meta, \u05db\u05da \u05e9\u05d4\u05d4\u05d5\u05d3\u05e2\u05d5\u05ea \u05d9\u05d5\u05e6\u05d0\u05d5\u05ea \u05de\u05de\u05e1\u05e4\u05e8 \u05e2\u05e1\u05e7\u05d9 \u05de\u05d0\u05d5\u05de\u05ea.",
        chanWaLink: "\u05d0\u05d9\u05da \u05e2\u05d5\u05d1\u05d3\u05d5\u05ea \u05ea\u05d6\u05db\u05d5\u05e8\u05d5\u05ea \u05ea\u05e9\u05dc\u05d5\u05dd \u05d1\u05d5\u05d5\u05d0\u05d8\u05e1\u05d0\u05e4 \u2190",
        chanWaOnline: "\u05de\u05d7\u05d5\u05d1\u05e8",
        chanToday: "\u05d4\u05d9\u05d5\u05dd",
        waBadge: "\u05d5\u05d5\u05d0\u05d8\u05e1\u05d0\u05e4 \u05d1\u05d9\u05d6\u05e0\u05e1 \u05e8\u05e9\u05de\u05d9",
        chanWaM1: "\u05e9\u05dc\u05d5\u05dd \u05db\u05e8\u05de\u05dc \u05dc\u05d5\u05d2\u05d9\u05e1\u05d8\u05d9\u05e7\u05d4 \u2014 \u05db\u05d0\u05df שירה \u05de\u05de\u05d2\u05d3 \u05d0\u05e1\u05e4\u05e7\u05d4 \u05d8\u05db\u05e0\u05d9\u05ea.",
        chanWaM2: "\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea INV500000967 \u00b7 6,240 \u20aa \u00b7 \u05dc\u05ea\u05e9\u05dc\u05d5\u05dd \u05e2\u05d3 12.7.2026",
        chanWaM3: "\u05d4\u05d7\u05d5\u05d1 \u05e2\u05d3\u05d9\u05d9\u05df \u05e4\u05ea\u05d5\u05d7 \u05d0\u05e6\u05dc\u05e0\u05d5. \u05d0\u05e4\u05e9\u05e8 \u05dc\u05e9\u05dc\u05dd \u05db\u05d0\u05df:",
        chanWaM4: "\u05e2\u05dc \u05d0\u05d9\u05dc\u05d5 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05d6\u05d4?",
        chanWaM5: "\u05de\u05d0\u05d9 \u05d5\u05d9\u05d5\u05dc\u05d9 2026. \u05e9\u05dc\u05d7\u05ea\u05d9 \u05dc\u05db\u05dd \u05e9\u05d5\u05d1 \u05d0\u05ea \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea \u05db\u05d3\u05d9 \u05e9\u05ea\u05d5\u05db\u05dc\u05d5 \u05dc\u05d4\u05e6\u05dc\u05d9\u05d1 \u05de\u05d5\u05dc \u05d4\u05e1\u05e4\u05e8\u05d9\u05dd \u05e9\u05dc\u05db\u05dd.",
        chanWaM6: "\u05e9\u05d5\u05dc\u05dd \u05d4\u05d1\u05d5\u05e7\u05e8 \u05d1\u05d4\u05e2\u05d1\u05e8\u05d4 \u05d1\u05e0\u05e7\u05d0\u05d9\u05ea.",
        chanWaM7: "\u05ea\u05d5\u05d3\u05d4 \u2014 \u05d4\u05e6\u05dc\u05d1\u05ea\u05d9 \u05d0\u05ea \u05d4\u05d4\u05e2\u05d1\u05e8\u05d4 \u05de\u05d5\u05dc INV500000967 \u05d5\u05e1\u05d2\u05e8\u05ea\u05d9 \u05d0\u05d5\u05ea\u05d4. \u05d4\u05e7\u05d1\u05dc\u05d4 \u05de\u05e6\u05d5\u05e8\u05e4\u05ea.",
        chanWaInput: "\u05d4\u05e7\u05dc\u05d3 \u05ea\u05d2\u05d5\u05d1\u05d4\u2026",
        chanFloatWa: "\u05e9\u05d5\u05dc\u05dd \u00b7 INV500000967 \u05e0\u05e1\u05d2\u05e8\u05d4",
        chanWaCap: "\u05e9\u05d9\u05d7\u05d4 \u05d0\u05d7\u05ea \u05de\u05ea\u05d7\u05d9\u05dc\u05ea\u05d4 \u05d5\u05e2\u05d3 \u05e1\u05d5\u05e4\u05d4: \u05d4\u05ea\u05d6\u05db\u05d5\u05e8\u05ea, \u05e9\u05d0\u05dc\u05ea \u05d4\u05dc\u05e7\u05d5\u05d7, \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea, \u05d4\u05ea\u05e9\u05dc\u05d5\u05dd \u05d5\u05d4\u05e7\u05d1\u05dc\u05d4 \u2014 \u05d4\u05db\u05d5\u05dc \u05d8\u05d5\u05e4\u05dc \u05e2\u05dc \u05d9\u05d3\u05d9 שירה.",
        chanMailH: "\u05d0\u05d9\u05de\u05d9\u05d9\u05dc: \u05d4\u05de\u05e2\u05e7\u05d1 \u05e9\u05dc\u05d0 \u05e9\u05d5\u05db\u05d7",
        chanMail1: "\u05de\u05e2\u05e7\u05d1\u05d9\u05dd \u05d0\u05d9\u05e9\u05d9\u05d9\u05dd \u05d1\u05e9\u05dd \u05d4\u05de\u05d5\u05ea\u05d2 \u05e9\u05dc\u05db\u05dd, \u05d1\u05ea\u05d6\u05de\u05d5\u05df \u05d5\u05d1\u05d8\u05d5\u05df \u05e9\u05d0\u05ea\u05dd \u05e7\u05d5\u05d1\u05e2\u05d9\u05dd.",
        chanMail2: "\u05d4\u05d9\u05d0 \u05d9\u05db\u05d5\u05dc\u05d4 \u05dc\u05e6\u05e8\u05e3 \u05d0\u05ea \u05de\u05d4 \u05e9\u05d4\u05dc\u05e7\u05d5\u05d7 \u05d1\u05d9\u05e7\u05e9 \u2014 \u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea \u05d0\u05d5 \u05e7\u05d1\u05dc\u05d4 \u2014 \u05d5\u05dc\u05d4\u05d5\u05e1\u05d9\u05e3 \u05e7\u05d9\u05e9\u05d5\u05e8 \u05ea\u05e9\u05dc\u05d5\u05dd.",
        chanMail3: "\u05d4\u05d9\u05d0 \u05e7\u05d5\u05e8\u05d0\u05ea \u05d0\u05ea \u05d4\u05ea\u05e9\u05d5\u05d1\u05d4, \u05e2\u05d5\u05e0\u05d4 \u05dc\u05d4, \u05d5\u05e1\u05d5\u05d2\u05e8\u05ea \u05d0\u05ea \u05d4\u05de\u05e2\u05d2\u05dc \u05de\u05d5\u05dc \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea.",
        chanMail4: "\u05db\u05dc \u05e9\u05dc\u05d9\u05d7\u05d4, \u05ea\u05e9\u05d5\u05d1\u05d4 \u05d5\u05ea\u05d5\u05e6\u05d0\u05d4 \u05de\u05ea\u05d5\u05e2\u05d3\u05d5\u05ea \u2014 \u05d5\u05d4\u05d9\u05d0 \u05e7\u05d5\u05d1\u05e2\u05ea \u05de\u05ea\u05d9 \u05d9\u05d5\u05e6\u05d0 \u05d4\u05de\u05e2\u05e7\u05d1 \u05d4\u05d1\u05d0.",
        chanMailSubject: "\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea INV500000972 \u2014 \u05d1\u05d0\u05d9\u05d7\u05d5\u05e8 \u05e9\u05dc 14 \u05d9\u05d5\u05dd",
        chanMailLabel: "\u05d1\u05d0\u05d9\u05d7\u05d5\u05e8",
        chanMailTo: "to accounts@meridian-interiors.co.il",
        chanMailP1: "\u05e9\u05dc\u05d5\u05dd \u05d3\u05e0\u05d4 \u2014 \u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea INV500000972 \u05e2\u05dc \u05e1\u05da 2,150 \u20aa \u05d4\u05d9\u05d9\u05ea\u05d4 \u05d0\u05de\u05d5\u05e8\u05d4 \u05dc\u05d4\u05d9\u05e4\u05e8\u05e2 \u05d1-12 \u05d1\u05d9\u05d5\u05dc\u05d9 \u05d5\u05e2\u05d3\u05d9\u05d9\u05df \u05e4\u05ea\u05d5\u05d7\u05d4 \u05d0\u05e6\u05dc\u05e0\u05d5.",
        chanMailP2: "\u05e6\u05d9\u05e8\u05e4\u05ea\u05d9 \u05d0\u05ea \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea. \u05d0\u05dd \u05d4\u05ea\u05e9\u05dc\u05d5\u05dd \u05db\u05d1\u05e8 \u05d1\u05d5\u05e6\u05e2, \u05e4\u05e9\u05d5\u05d8 \u05d4\u05e9\u05d9\u05d1\u05d5 \u05db\u05d0\u05df \u05d5\u05d0\u05e6\u05dc\u05d9\u05d1 \u05d0\u05ea \u05d6\u05d4 \u05de\u05d5\u05dc \u05d4\u05e8\u05d9\u05e9\u05d5\u05de\u05d9\u05dd \u05e9\u05dc\u05e0\u05d5.",
        chanMailBtn: "\u05dc\u05ea\u05e9\u05dc\u05d5\u05dd \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea",
        chanMailReplyName: "\u05d3\u05e0\u05d4 \u05dc\u05d5\u05d9 \u00b7 \u05de\u05e8\u05d9\u05d3\u05d9\u05d0\u05df \u05e2\u05d9\u05e6\u05d5\u05d1 \u05e4\u05e0\u05d9\u05dd",
        chanMailReplyText: "\u05e9\u05d5\u05dc\u05dd \u05d4\u05d1\u05d5\u05e7\u05e8 \u05d1\u05d4\u05e2\u05d1\u05e8\u05d4 \u2014 \u05d0\u05e4\u05e9\u05e8 \u05dc\u05e7\u05d1\u05dc \u05e7\u05d1\u05dc\u05d4?",
        chanMailAnswered: "שירה \u05d4\u05e9\u05d9\u05d1\u05d4 \u05d5\u05e6\u05d9\u05e8\u05e4\u05d4 \u05d0\u05ea \u05d4\u05e7\u05d1\u05dc\u05d4 \u00b7 11:41",
        chanMailReply: "\u05d4\u05e9\u05d1",
        chanMailForward: "\u05d4\u05e2\u05d1\u05e8",
        chanMailCap: "\u05e0\u05e9\u05dc\u05d7 \u05d1\u05e9\u05dd \u05d4\u05de\u05d5\u05ea\u05d2 \u05e9\u05dc\u05db\u05dd \u2014 \u05d5שירה \u05e7\u05d5\u05e8\u05d0\u05ea \u05d2\u05dd \u05d0\u05ea \u05d4\u05ea\u05e9\u05d5\u05d1\u05d4 \u05e9\u05d7\u05d5\u05d6\u05e8\u05ea.",
        chanNote: "\u05d4\u05d4\u05de\u05d7\u05e9\u05d4 \u05de\u05d1\u05d5\u05e1\u05e1\u05ea \u05e2\u05dc \u05d7\u05d1\u05e8\u05d5\u05ea \u05d5\u05de\u05e1\u05e4\u05e8\u05d9 \u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea \u05dc\u05d3\u05d5\u05d2\u05de\u05d4. Seenn \u05dc\u05d0 \u05de\u05e4\u05e8\u05e1\u05de\u05ea \u05e9\u05dd, \u05de\u05e1\u05e4\u05e8 \u05d0\u05d5 \u05e7\u05d9\u05e9\u05d5\u05e8 \u05ea\u05e9\u05dc\u05d5\u05dd \u05e9\u05dc \u05dc\u05e7\u05d5\u05d7 \u05d0\u05de\u05d9\u05ea\u05d9 \u2014 \u05db\u05dc \u05d4\u05d5\u05d3\u05e2\u05d4 \u05d9\u05d5\u05e6\u05d0\u05ea \u05de\u05d4\u05de\u05e1\u05e4\u05e8 \u05d4\u05e2\u05e1\u05e7\u05d9 \u05d5\u05de\u05d4\u05de\u05d5\u05ea\u05d2 \u05e9\u05dc\u05db\u05dd.",

        // How it works
        howItWorksTitle: "\u05D0\u05D9\u05DA \u05D6\u05D4 \u05E2\u05D5\u05D1\u05D3",
        howItWorksSubtitle: "\u05D0\u05E8\u05D1\u05E2\u05D4 \u05E6\u05E2\u05D3\u05D9\u05DD. \u05D4\u05E7\u05DE\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4. \u05D0\u05E4\u05E1 \u05E2\u05E7\u05D5\u05DE\u05EA \u05DC\u05DE\u05D9\u05D3\u05D4.",
        step0Title: "\u05D4\u05EA\u05D7\u05D1\u05E8\u05D5 \u05EA\u05D5\u05DA \u05D3\u05E7\u05D5\u05EA",
        step0Desc: "חברו ישירות את פריוריטי, SAP, חשבשבת או iCount/ריווחית, או העלו קובץ אקסל מכל תוכנת ERP או הנהלת חשבונות. קבלו מספר טלפון ייעודי או השתמשו במספר שלכם, עם אינטגרציית WhatsApp Business. בלי הגדרה מסובכת.",
        step1Title: "\u05D4\u05D2\u05D3\u05D9\u05E8\u05D5 \u05D0\u05EA \u05D4\u05DB\u05DC\u05DC\u05D9\u05DD",
        step1Desc: "\u05D4\u05D2\u05D3\u05D9\u05E8\u05D5 \u05EA\u05E0\u05D0\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD, \u05EA\u05E7\u05D5\u05E4\u05D5\u05EA \u05D7\u05E1\u05D3 \u05D5\u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05D4\u05E1\u05DC\u05DE\u05D4. \u05E0\u05E7\u05D5 \u05D5\u05E1\u05D3\u05E8\u05D5 \u05D0\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05D1-Seenn \u2014 \u05E7\u05DC \u05D5\u05DE\u05D4\u05D9\u05E8 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D4-ERP. \u05DB\u05DC \u05D4\u05E2\u05D1\u05D5\u05D3\u05D4 \u05E0\u05E9\u05DE\u05E8\u05EA.",
        step2Title: "שירה \u05E4\u05D5\u05E0\u05D4 \u05D1-3 \u05E2\u05E8\u05D5\u05E6\u05D9\u05DD",
        step2Desc: "\u05DB\u05E9\u05D7\u05E9\u05D1\u05D5\u05E0\u05D9\u05EA \u05E2\u05D5\u05D1\u05E8\u05EA \u05D0\u05EA \u05DE\u05D5\u05E2\u05D3 \u05D4\u05EA\u05E9\u05DC\u05D5\u05DD, שירה \u05E4\u05D5\u05E0\u05D4 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05DC\u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u05D1\u05D8\u05DC\u05E4\u05D5\u05DF, WhatsApp \u05D5\u05D0\u05D9\u05DE\u05D9\u05D9\u05DC \u2014 \u05E9\u05DC\u05D5\u05E9\u05EA \u05D4\u05E2\u05E8\u05D5\u05E6\u05D9\u05DD \u05D1\u05D9\u05D7\u05D3. \u05D4\u05D9\u05D0 \u05E2\u05D5\u05E7\u05D1\u05EA \u05D1\u05E2\u05E7\u05D1\u05D9\u05D5\u05EA \u05D0\u05D1\u05DC \u05DE\u05E7\u05E6\u05D5\u05E2\u05D9\u05EA, \u05DB\u05DA \u05E9\u05D0\u05EA\u05DD \u05D0\u05E3 \u05E4\u05E2\u05DD \u05DC\u05D0 \u05EA\u05E6\u05D8\u05E8\u05DB\u05D5 \u05DC\u05D4\u05E8\u05D9\u05DD \u05D8\u05DC\u05E4\u05D5\u05DF \u05D0\u05D5 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05EA\u05D6\u05DB\u05D5\u05E8\u05EA \u05D1\u05E2\u05E6\u05DE\u05DB\u05DD.",
        step3Title: "\u05E8\u05D0\u05D5 \u05D0\u05D9\u05DA \u05D4\u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05E0\u05DB\u05E0\u05E1\u05D9\u05DD",
        step3Desc: "40% \u05D9\u05D5\u05EA\u05E8 \u05D2\u05D1\u05D9\u05D9\u05D4. 40% \u05E9\u05D9\u05E4\u05D5\u05E8 \u05D1\u05EA\u05D6\u05E8\u05D9\u05DD. \u05D0\u05E4\u05E1 \u05E9\u05D9\u05D7\u05D5\u05EA \u05DE\u05D1\u05D9\u05DB\u05D5\u05EA. \u05D6\u05D4 \u05D4\u05D0\u05E4\u05E7\u05D8 \u05E9\u05DC Seenn.",
        stepPayTitle: "\u05E7\u05D9\u05E9\u05D5\u05E8\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD \u05D1\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05D7\u05EA \u05E1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D0\u05EA \u05DE\u05E2\u05D2\u05DC \u05D4\u05EA\u05E9\u05DC\u05D5\u05DD",
        stepPayDesc: "\u05DB\u05DC \u05EA\u05D6\u05DB\u05D5\u05E8\u05EA \u05DB\u05D5\u05DC\u05DC\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8 \u05EA\u05E9\u05DC\u05D5\u05DD \u05DE\u05D0\u05D5\u05D1\u05D8\u05D7 \u05E2\u05DD \u05D4\u05E1\u05DB\u05D5\u05DD \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7 \u05E9\u05DC \u05D4\u05D9\u05EA\u05E8\u05D4 \u05DC\u05EA\u05E9\u05DC\u05D5\u05DD \u2014 \u05D4\u05DC\u05E7\u05D5\u05D7 \u05DE\u05E1\u05DC\u05E7 \u05D0\u05EA \u05DE\u05DC\u05D5\u05D0 \u05D4\u05D7\u05D5\u05D1 \u05D1\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05D7\u05EA, \u05D5\u05DB\u05DC \u05D7\u05E9\u05D1\u05D5\u05E0\u05D9\u05EA \u05D1\u05D0\u05D9\u05D7\u05D5\u05E8 \u05E0\u05E1\u05D2\u05E8\u05EA \u05DB\u05DE\u05E9\u05D5\u05DC\u05DE\u05EA.",
        buildWorkforce: "\u05DE\u05D5\u05DB\u05E0\u05D9\u05DD \u05DC\u05D2\u05D1\u05D9\u05D9\u05D4 \u05E2\u05DC \u05D8\u05D9\u05D9\u05E1 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9?",
        talkToUs: "\u05D3\u05D1\u05E8\u05D5 \u05D0\u05D9\u05EA\u05E0\u05D5",


        // Agents section
        agentsSubtitle: "\u05D2\u05D1\u05D9\u05D9\u05EA \u05D4\u05DB\u05E0\u05E1\u05D5\u05EA \u05DE\u05D5\u05E0\u05E2\u05EA \u05D1-AI",
        agentsTitle: "\u05E1\u05D5\u05DB\u05E0\u05D9 AI \u05E9\u05D2\u05D5\u05D1\u05D9\u05DD \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05D5\u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05DC\u05D9\u05D3\u05D9\u05DD \u05DE\u05E1\u05D1\u05D9\u05D1 \u05DC\u05E9\u05E2\u05D5\u05DF",
        agentsDesc: "שירה מטפלת בגבייה באופן אוטומטי, מהתזכורת הראשונה ועד שהתשלום נרשם.",
        specializedExperts: "\u05E9\u05E0\u05D9 \u05E1\u05D5\u05DB\u05E0\u05D9 AI \u05E9\u05E0\u05D1\u05E0\u05D5 \u05DC\u05D4\u05D2\u05D3\u05DC\u05EA \u05D4\u05DB\u05E0\u05E1\u05D5\u05EA",

        // Meet your team
        ourAgents: "\u05D4\u05E1\u05D5\u05DB\u05E0\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5",
        meetTeamTitle: "\u05D7\u05D1\u05E8\u05EA \u05E6\u05D5\u05D5\u05EA \u05D4\u05D2\u05D1\u05D9\u05D9\u05D4 \u05E9\u05DC\u05DB\u05DD",
        meetTeamDesc: "\u05DC\u05D0 \u05E6'\u05D0\u05D8\u05D1\u05D5\u05D8. \u05E1\u05D5\u05DB\u05E0\u05EA AI \u05DE\u05EA\u05E7\u05D3\u05DE\u05EA \u05E9\u05DE\u05EA\u05D7\u05D1\u05E8\u05EA \u05DC\u05DE\u05E2\u05E8\u05DB\u05EA \u05D4\u05E0\u05D4\u05D7\u05E9\u05D1 \u05E9\u05DC\u05DB\u05DD, \u05DC\u05D5\u05DE\u05D3\u05EA \u05D0\u05EA \u05D4\u05D4\u05E2\u05D3\u05E4\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD, \u05D5\u05DE\u05E0\u05D4\u05DC\u05EA \u05DB\u05DC \u05D7\u05E9\u05D1\u05D5\u05DF \u05D1\u05E4\u05D9\u05D2\u05D5\u05E8 \u2014 \u05DE\u05D4\u05D4\u05EA\u05D7\u05DC\u05D4 \u05D5\u05E2\u05D3 \u05D4\u05E1\u05D5\u05E3.",
        feature1: "\u05E9\u05D9\u05D7\u05D5\u05EA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05D5\u05EA \u05DC\u05D7\u05E9\u05D1\u05D5\u05E0\u05D5\u05EA \u05D1\u05E4\u05D9\u05D2\u05D5\u05E8",
        feature2: "\u05D9\u05E6\u05D9\u05E8\u05EA \u05E7\u05E9\u05E8 \u05D1\u05DB\u05DC \u05D4\u05E2\u05E8\u05D5\u05E6\u05D9\u05DD: \u05D8\u05DC\u05E4\u05D5\u05DF, WhatsApp, \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC",
        feature3: "\u05DB\u05DC\u05DC\u05D9 \u05D4\u05E1\u05DC\u05DE\u05D4 \u05DE\u05D5\u05EA\u05D0\u05DE\u05D9\u05DD \u05D0\u05D9\u05E9\u05D9\u05EA \u05DC\u05D7\u05DC\u05D5\u05D8\u05D9\u05DF",
        feature4: "\u05D8\u05D5\u05DF \u05DE\u05E7\u05E6\u05D5\u05E2\u05D9 \u05E9\u05E9\u05D5\u05DE\u05E8 \u05E2\u05DC \u05D9\u05D7\u05E1\u05D9 \u05D4\u05DC\u05E7\u05D5\u05D7\u05D5\u05EA",

        // Social proof
        trustedBy: "\u05E2\u05E1\u05E7\u05D9\u05DD \u05D1\u05D0\u05E8\u05D4\u05F4\u05D1 \u05D5\u05D1\u05D9\u05E9\u05E8\u05D0\u05DC \u05E1\u05D5\u05DE\u05DB\u05D9\u05DD \u05E2\u05DC\u05D9\u05E0\u05D5",
        stat1Number: "40%",
        stat1Label: "\u05D9\u05D5\u05EA\u05E8 \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05E9\u05E0\u05D2\u05D1\u05D5",
        stat2Number: "40%",
        stat2Label: "\u05E9\u05D9\u05E4\u05D5\u05E8 \u05D1\u05EA\u05D6\u05E8\u05D9\u05DD \u05D4\u05DE\u05D6\u05D5\u05DE\u05E0\u05D9\u05DD",
        stat3Number: "10+",
        stat3Label: "\u05E9\u05E2\u05D5\u05EA \u05E0\u05D7\u05E1\u05DB\u05D5\u05EA \u05D1\u05E9\u05D1\u05D5\u05E2",
        stat4Number: "24/7",
        stat4Label: "\u05D1\u05DC\u05D9 \u05E6\u05D5\u05E8\u05DA \u05D1\u05E2\u05D5\u05D1\u05D3 \u05E0\u05D5\u05E1\u05E3",
        feedEyebrow: "\u05d4\u05db\u05d9\u05e8\u05d5 \u05d0\u05ea \u05e1\u05d5\u05db\u05df \u05d4\u05d2\u05d1\u05d9\u05d9\u05d4 \u05e9\u05dc\u05db\u05dd",
        feedTitle: "\u05d7\u05d1\u05e8 \u05d4\u05e6\u05d5\u05d5\u05ea \u05d4-AI \u05e9\u05d2\u05d5\u05d1\u05d4 \u05dc\u05db\u05dd \u05d0\u05ea \u05d4\u05db\u05e1\u05e3 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05d5\u05de\u05e9\u05e4\u05e8 \u05d0\u05ea \u05ea\u05d6\u05e8\u05d9\u05dd \u05d4\u05de\u05d6\u05d5\u05de\u05e0\u05d9\u05dd \u05e9\u05dc\u05db\u05dd",
        feedSubtitle: "\u05d4\u05d5\u05d0 \u05d6\u05d5\u05dc\u05dc \u05d0\u05ea \u05d4\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05d5\u05ea \u05d1\u05d0\u05d9\u05d7\u05d5\u05e8 \u05e9\u05dc\u05db\u05dd \u05d5\u05de\u05e0\u05d4\u05dc \u05d0\u05ea \u05db\u05dc \u05ea\u05d4\u05dc\u05d9\u05da \u05d4\u05d2\u05d1\u05d9\u05d9\u05d4 \u05dc\u05d1\u05d3 \u2014 \u05de\u05ea\u05e7\u05e9\u05e8, \u05e9\u05d5\u05dc\u05d7 \u05ea\u05d6\u05db\u05d5\u05e8\u05d5\u05ea \u05d1-WhatsApp, \u05d5\u05de\u05e6\u05e8\u05e3 \u05dc\u05db\u05dc \u05d4\u05d5\u05d3\u05e2\u05d4 \u05e7\u05d9\u05e9\u05d5\u05e8 \u05ea\u05e9\u05dc\u05d5\u05dd \u05d1\u05dc\u05d7\u05d9\u05e6\u05d4 \u05d0\u05d7\u05ea \u05db\u05d3\u05d9 \u05e9\u05d4\u05dc\u05e7\u05d5\u05d7\u05d5\u05ea \u05d9\u05e9\u05dc\u05de\u05d5 \u05d1\u05de\u05e7\u05d5\u05dd. \u05d2\u05d1\u05d5 \u05e2\u05d3 40% \u05d9\u05d5\u05ea\u05e8 \u05d4\u05db\u05e0\u05e1\u05d5\u05ea, \u05e2\u05dd \u05e2\u05dc\u05d9\u05d9\u05d4 \u05dc\u05d0\u05d5\u05d5\u05d9\u05e8 \u05ea\u05d5\u05da \u05d9\u05de\u05d9\u05dd.",
        feedCallout: "\ud83d\udd17 \u05db\u05dc \u05ea\u05d6\u05db\u05d5\u05e8\u05ea \u05db\u05d5\u05dc\u05dc\u05ea \u05e7\u05d9\u05e9\u05d5\u05e8 \u05ea\u05e9\u05dc\u05d5\u05dd \u05de\u05d0\u05d5\u05d1\u05d8\u05d7 \u05e2\u05dd \u05d4\u05e1\u05db\u05d5\u05dd \u05d4\u05de\u05d3\u05d5\u05d9\u05e7 \u05e9\u05dc \u05d4\u05d9\u05ea\u05e8\u05d4 \u05dc\u05ea\u05e9\u05dc\u05d5\u05dd \u2014 \u05d4\u05dc\u05e7\u05d5\u05d7 \u05de\u05e1\u05dc\u05e7 \u05d0\u05ea \u05de\u05dc\u05d5\u05d0 \u05d4\u05d7\u05d5\u05d1 \u05d1\u05dc\u05d7\u05d9\u05e6\u05d4 \u05d0\u05d7\u05ea, \u05d5\u05db\u05dc \u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea \u05d1\u05d0\u05d9\u05d7\u05d5\u05e8 \u05e0\u05e1\u05d2\u05e8\u05ea \u05db\u05de\u05e9\u05d5\u05dc\u05de\u05ea.",
        intgEyebrow: "\u05d0\u05d9\u05e0\u05d8\u05d2\u05e8\u05e6\u05d9\u05d5\u05ea",
        intgTitle: "\u05d4\u05ea\u05d7\u05d1\u05e8\u05d5 \u05dc\u05de\u05e2\u05e8\u05db\u05ea \u05d4\u05e4\u05d9\u05e0\u05e0\u05e1\u05d9\u05ea \u05d4\u05e7\u05d9\u05d9\u05de\u05ea \u05e9\u05dc\u05db\u05dd \u05ea\u05d5\u05da \u05d9\u05de\u05d9\u05dd, \u05dc\u05d0 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd",
        intgSubtitle: "Seenn \u05de\u05ea\u05d7\u05d1\u05e8 \u05d9\u05e9\u05d9\u05e8\u05d5\u05ea \u05dc\u05de\u05e2\u05e8\u05db\u05d5\u05ea \u05e9\u05db\u05d1\u05e8 \u05e2\u05d5\u05d1\u05d3\u05d9\u05dd \u05d0\u05d9\u05ea\u05df \u2014 \u05d1\u05dc\u05d9 \u05d4\u05d7\u05dc\u05e4\u05ea \u05de\u05e2\u05e8\u05db\u05ea \u05d5\u05d1\u05dc\u05d9 \u05d9\u05d9\u05e6\u05d5\u05d0 \u05d9\u05d3\u05e0\u05d9.",
        intgHashavshevet: "\u05d7\u05e9\u05d1\u05e9\u05d1\u05ea",
        intgRivhit: "\u05e8\u05d5\u05d5\u05d7\u05d9\u05ea",
        intgMore: "מתחברת גם ל-Oracle, Microsoft Dynamics, Morning (חשבונית ירוקה) ומערכות נוספות לפי בקשה, או העלו קובץ אקסל מכל מערכת. אינטגרציות מותאמות ו-API לארגונים.",
        intgLink: "לכל האינטגרציות \u2190",
        metaPartner: "\u05E1\u05E4\u05E7 \u05D8\u05DB\u05E0\u05D5\u05DC\u05D5\u05D2\u05D9\u05D4 \u05DE\u05D0\u05D5\u05E9\u05E8 \u05E9\u05DC Meta",
        dataPrivacy: "\u05D0\u05E0\u05D7\u05E0\u05D5 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E4\u05D9\u05DD \u05DE\u05D9\u05D3\u05E2 \u05E2\u05DD \u05E6\u05D3\u05D3\u05D9\u05DD \u05E9\u05DC\u05D9\u05E9\u05D9\u05D9\u05DD",

        // Pricing
        pricingTitle: "\u05EA\u05DE\u05D7\u05D5\u05E8 \u05E9\u05DE\u05D5\u05EA\u05D0\u05DD \u05DC\u05E2\u05E1\u05E7 \u05E9\u05DC\u05DB\u05DD",
        pricingSubtitle: "\u05DB\u05DC \u05E2\u05E1\u05E7 \u05D2\u05D5\u05D1\u05D4 \u05D0\u05D7\u05E8\u05EA. \u05E1\u05E4\u05E8\u05D5 \u05DC\u05E0\u05D5 \u05E2\u05DC \u05D4\u05D9\u05E7\u05E3 \u05D4\u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD \u05D5\u05E0\u05E8\u05DB\u05D9\u05D1 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E1\u05D1\u05D9\u05D1\u05D5 \u2014 \u05D1\u05DE\u05D7\u05D9\u05E8 \u05E9\u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05D0\u05D5\u05E4\u05DF \u05E9\u05D1\u05D5 \u05D0\u05EA\u05DD \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD.",
        contactForPricing: "\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05DC\u05E7\u05D1\u05DC\u05EA \u05D4\u05E6\u05E2\u05EA \u05DE\u05D7\u05D9\u05E8",
        trialPlan: "\u05E0\u05D9\u05E1\u05D9\u05D5\u05DF",
        trialDesc: "\u05D4\u05EA\u05D7\u05D9\u05DC\u05D5 \u05D1\u05D7\u05D9\u05E0\u05DD",
        trialFeature1: "2 \u05DC\u05E7\u05D5\u05D7\u05D5\u05EA",
        trialFeature2: "6 \u05E9\u05D9\u05D7\u05D5\u05EA \u05D9\u05D5\u05E6\u05D0\u05D5\u05EA",
        trialFeature3: "\u05DE\u05E1\u05E4\u05E8 \u05D8\u05DC\u05E4\u05D5\u05DF \u05E9\u05DC\u05DB\u05DD",
        trialFeature4: "\u05DB\u05DC \u05D4\u05EA\u05DB\u05D5\u05E0\u05D5\u05EA \u05DC\u05E0\u05D9\u05E1\u05D9\u05D5\u05DF",
        starterPlan: "\u05E1\u05D8\u05D0\u05E8\u05D8\u05E8",
        starterDesc: "\u05DC\u05E2\u05E1\u05E7\u05D9\u05DD \u05E7\u05D8\u05E0\u05D9\u05DD",
        starterFeature1: "100 \u05D0\u05E0\u05E9\u05D9 \u05E7\u05E9\u05E8 \u05E4\u05E2\u05D9\u05DC\u05D9\u05DD",
        starterFeature2: "600 \u05D3\u05E7\u05D5\u05EA \u05E9\u05D9\u05D7\u05D4",
        starterFeature3: "500 \u05D4\u05D5\u05D3\u05E2\u05D5\u05EA WhatsApp",
        starterFeature4: "\u05DE\u05D5\u05E9\u05D1 1, \u05E1\u05D5\u05DB\u05DF 1",
        starterFeature5: "\u05DE\u05E1\u05E4\u05E8 \u05D8\u05DC\u05E4\u05D5\u05DF 1",
        growthPlan: "\u05D2\u05E8\u05D5\u05EA\u05F3",
        growthDesc: "\u05DC\u05E2\u05E1\u05E7\u05D9\u05DD \u05E6\u05D5\u05DE\u05D7\u05D9\u05DD",
        growthFeature1: "400 \u05D0\u05E0\u05E9\u05D9 \u05E7\u05E9\u05E8 \u05E4\u05E2\u05D9\u05DC\u05D9\u05DD",
        growthFeature2: "2,400 \u05D3\u05E7\u05D5\u05EA \u05E9\u05D9\u05D7\u05D4",
        growthFeature3: "2,000 \u05D4\u05D5\u05D3\u05E2\u05D5\u05EA WhatsApp",
        growthFeature4: "3 \u05DE\u05D5\u05E9\u05D1\u05D9\u05DD, \u05E1\u05D5\u05DB\u05DF 1",
        growthFeature5: "2 \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D8\u05DC\u05E4\u05D5\u05DF",
        mostPopular: "\u05D4\u05DB\u05D9 \u05E4\u05D5\u05E4\u05D5\u05DC\u05E8\u05D9",
        enterprisePlan: "\u05D0\u05E0\u05D8\u05E8\u05E4\u05E8\u05D9\u05D9\u05D6",
        enterpriseDesc: "\u05DC\u05D0\u05E8\u05D2\u05D5\u05E0\u05D9\u05DD \u05D2\u05D3\u05D5\u05DC\u05D9\u05DD",
        enterpriseFeature1: "1,200 \u05D0\u05E0\u05E9\u05D9 \u05E7\u05E9\u05E8 \u05E4\u05E2\u05D9\u05DC\u05D9\u05DD",
        enterpriseFeature2: "8,640 \u05D3\u05E7\u05D5\u05EA \u05E9\u05D9\u05D7\u05D4",
        enterpriseFeature3: "9,600 \u05D4\u05D5\u05D3\u05E2\u05D5\u05EA WhatsApp",
        enterpriseFeature4: "10 \u05DE\u05D5\u05E9\u05D1\u05D9\u05DD, \u05E1\u05D5\u05DB\u05DF 1",
        enterpriseFeature5: "5 \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D8\u05DC\u05E4\u05D5\u05DF",
        choosePlan: "\u05D1\u05D7\u05E8\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA",
        contactSales: "\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05E2\u05DD \u05DE\u05DB\u05D9\u05E8\u05D5\u05EA",
        whatsIncluded: "\u05DE\u05D4 \u05DB\u05DC\u05D5\u05DC",
        everythingInStarter: "\u05D4\u05DB\u05DC \u05DE\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E1\u05D8\u05D0\u05E8\u05D8\u05E8, \u05D1\u05E0\u05D5\u05E1\u05E3:",
        everythingInGrowth: "\u05D4\u05DB\u05DC \u05DE\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D2\u05E8\u05D5\u05EA\u05F3, \u05D1\u05E0\u05D5\u05E1\u05E3:",

        // Demo modal
        bookDemo: "\u05E7\u05D1\u05E2\u05D5 \u05D4\u05D3\u05D2\u05DE\u05D4",
        demoDescription: "\u05DE\u05DC\u05D0\u05D5 \u05D0\u05EA \u05D4\u05D8\u05D5\u05E4\u05E1 \u05D5\u05E0\u05D9\u05E6\u05D5\u05E8 \u05D0\u05D9\u05EA\u05DB\u05DD \u05E7\u05E9\u05E8 \u05DC\u05EA\u05D9\u05D0\u05D5\u05DD \u05D4\u05D3\u05D2\u05DE\u05D4 \u05D0\u05D9\u05E9\u05D9\u05EA.",
        fullName: "\u05E9\u05DD \u05DE\u05DC\u05D0 *",
        email: "\u05D0\u05D9\u05DE\u05D9\u05D9\u05DC *",
        company: "\u05D7\u05D1\u05E8\u05D4 *",
        phoneNumber: "\u05DE\u05E1\u05E4\u05E8 \u05D8\u05DC\u05E4\u05D5\u05DF",
        accountingSystem: "מערכת הנהלת חשבונות / ERP",
        accountingSystemPlaceholder: "לדוגמה: חשבשבת, פריוריטי, SAP, Oracle או אקסל",
        preferredDateTime: "\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05E9\u05E2\u05D4 \u05DE\u05D5\u05E2\u05D3\u05E4\u05D9\u05DD",
        dateTimePlaceholder: "\u05DC\u05DE\u05E9\u05DC: \u05D9\u05D5\u05DD \u05E9\u05DC\u05D9\u05E9\u05D9, 14:00",
        additionalNotes: "\u05D4\u05E2\u05E8\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA",
        requestDemo: "\u05E7\u05D1\u05E2\u05D5 \u05D4\u05D3\u05D2\u05DE\u05D4",
        sending: "\u05E9\u05D5\u05DC\u05D7...",
        demoSuccess: "\uD83C\uDF89 \u05EA\u05D5\u05D3\u05D4! \u05D1\u05E7\u05E9\u05EA \u05D4\u05D4\u05D3\u05D2\u05DE\u05D4 \u05E9\u05DC\u05DB\u05DD \u05D4\u05EA\u05E7\u05D1\u05DC\u05D4. \u05E0\u05D9\u05E6\u05D5\u05E8 \u05D0\u05D9\u05EA\u05DB\u05DD \u05E7\u05E9\u05E8 \u05D1\u05D4\u05E7\u05D3\u05DD!",
        demoError: "\u274C \u05DE\u05E9\u05D4\u05D5 \u05D4\u05E9\u05EA\u05D1\u05E9. \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D0\u05D5 \u05E9\u05DC\u05D7\u05D5 \u05DC\u05E0\u05D5 \u05DE\u05D9\u05D9\u05DC \u05DC-hello@seenn.ai",

        // Contact page
        home: "\u05D3\u05E3 \u05D4\u05D1\u05D9\u05EA",
        contactPageTitle: "\u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8",
        contactPageSubtitle: "\u05E9\u05D0\u05DC\u05D5\u05EA \u05DC\u05D2\u05D1\u05D9 Seenn? \u05D4\u05E6\u05D5\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5 \u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05DE\u05D2\u05D9\u05D1 \u05EA\u05D5\u05DA \u05E9\u05E2\u05EA\u05D9\u05D9\u05DD \u05D1\u05D9\u05DE\u05D9 \u05E2\u05E1\u05E7\u05D9\u05DD.",
        firstName: "\u05E9\u05DD \u05E4\u05E8\u05D8\u05D9 *",
        lastName: "\u05E9\u05DD \u05DE\u05E9\u05E4\u05D7\u05D4 *",
        subject: "\u05E0\u05D5\u05E9\u05D0 *",
        message: "\u05D4\u05D5\u05D3\u05E2\u05D4 *",
        sendMessage: "\u05E9\u05DC\u05D9\u05D7\u05EA \u05D4\u05D5\u05D3\u05E2\u05D4",
        orEmailUs: "\u05D0\u05D5 \u05E4\u05E0\u05D5 \u05D0\u05DC\u05D9\u05E0\u05D5 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05D1\u05DE\u05D9\u05D9\u05DC:",
        successMessage: "\u2705 \u05EA\u05D5\u05D3\u05D4! \u05D4\u05D4\u05D5\u05D3\u05E2\u05D4 \u05E0\u05E9\u05DC\u05D7\u05D4 \u05D1\u05D4\u05E6\u05DC\u05D7\u05D4. \u05E0\u05D7\u05D6\u05D5\u05E8 \u05D0\u05DC\u05D9\u05DB\u05DD \u05D1\u05E7\u05E8\u05D5\u05D1!",
        errorMessage: "\u274C \u05DE\u05E9\u05D4\u05D5 \u05D4\u05E9\u05EA\u05D1\u05E9. \u05D0\u05E0\u05D0 \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D0\u05D5 \u05E4\u05E0\u05D5 \u05D0\u05DC\u05D9\u05E0\u05D5 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05D1\u05DE\u05D9\u05D9\u05DC hello@seenn.ai",

        // Privacy Policy page
        privacyPolicyTitle: "\u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05E4\u05E8\u05D8\u05D9\u05D5\u05EA",
        lastUpdated: "\u05E2\u05D3\u05DB\u05D5\u05DF \u05D0\u05D7\u05E8\u05D5\u05DF: \u05D0\u05E4\u05E8\u05D9\u05DC 2026",
        ppIntroTitle: "1. \u05DE\u05D1\u05D5\u05D0",
        ppIntroText: "\u05D7\u05D1\u05E8\u05EA Seenn Inc (\"\u05D0\u05E0\u05D7\u05E0\u05D5\", \"\u05E9\u05DC\u05E0\u05D5\" \u05D0\u05D5 \"\u05D0\u05D5\u05EA\u05E0\u05D5\") \u05DE\u05D7\u05D5\u05D9\u05D1\u05EA \u05DC\u05D4\u05D2\u05DF \u05E2\u05DC \u05D4\u05E4\u05E8\u05D8\u05D9\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD. \u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05E4\u05E8\u05D8\u05D9\u05D5\u05EA \u05D6\u05D5 \u05DE\u05E1\u05D1\u05D9\u05E8\u05D4 \u05DB\u05D9\u05E6\u05D3 \u05D0\u05E0\u05D5 \u05D0\u05D5\u05E1\u05E4\u05D9\u05DD, \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD, \u05D7\u05D5\u05E9\u05E4\u05D9\u05DD \u05D5\u05DE\u05D2\u05E0\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05D9\u05D3\u05E2 \u05E9\u05DC\u05DB\u05DD \u05D1\u05E2\u05EA \u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9 \u05D2\u05D1\u05D9\u05D9\u05EA \u05D4\u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05D4\u05DE\u05D1\u05D5\u05E1\u05E1\u05D9\u05DD \u05E2\u05DC AI.",
        ppCollectTitle: "2. \u05DE\u05D9\u05D3\u05E2 \u05E9\u05D0\u05E0\u05D5 \u05D0\u05D5\u05E1\u05E4\u05D9\u05DD",
        ppCollectText: "\u05D0\u05E0\u05D5 \u05D0\u05D5\u05E1\u05E4\u05D9\u05DD \u05DE\u05D9\u05D3\u05E2 \u05E9\u05D0\u05EA\u05DD \u05DE\u05E1\u05E4\u05E7\u05D9\u05DD \u05DC\u05E0\u05D5 \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA, \u05DB\u05D5\u05DC\u05DC:",
        ppCollectItem1: "\u05E4\u05E8\u05D8\u05D9 \u05E7\u05E9\u05E8 \u05E2\u05E1\u05E7\u05D9\u05D9\u05DD (\u05E9\u05DD, \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC, \u05DE\u05E1\u05E4\u05E8 \u05D8\u05DC\u05E4\u05D5\u05DF)",
        ppCollectItem2: "\u05E0\u05EA\u05D5\u05E0\u05D9 \u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u05D4\u05E0\u05D3\u05E8\u05E9\u05D9\u05DD \u05DC\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9 \u05D2\u05D1\u05D9\u05D9\u05EA \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD",
        ppCollectItem3: "\u05DE\u05D9\u05D3\u05E2 \u05EA\u05E9\u05DC\u05D5\u05DD \u05D5\u05D7\u05D9\u05D5\u05D1",
        ppCollectItem4: "\u05E8\u05D9\u05E9\u05D5\u05DE\u05D9 \u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D5\u05D0\u05D9\u05E0\u05D8\u05E8\u05D0\u05E7\u05E6\u05D9\u05D5\u05EA \u05E2\u05DD \u05E1\u05D5\u05DB\u05E0\u05D9 \u05D4-AI \u05E9\u05DC\u05E0\u05D5",
        ppCollectItem5: "\u05E0\u05EA\u05D5\u05E0\u05D9 \u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05E0\u05D9\u05EA\u05D5\u05D7\u05D9\u05DD \u05DE\u05D4\u05E4\u05DC\u05D8\u05E4\u05D5\u05E8\u05DE\u05D4 \u05E9\u05DC\u05E0\u05D5",
        ppUseTitle: "3. \u05DB\u05D9\u05E6\u05D3 \u05D0\u05E0\u05D5 \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05DE\u05D9\u05D3\u05E2 \u05E9\u05DC\u05DB\u05DD",
        ppUseText: "\u05D0\u05E0\u05D5 \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05DE\u05D9\u05D3\u05E2 \u05E9\u05D0\u05E0\u05D5 \u05D0\u05D5\u05E1\u05E4\u05D9\u05DD \u05DB\u05D3\u05D9:",
        ppUseItem1: "\u05DC\u05E1\u05E4\u05E7 \u05D5\u05DC\u05EA\u05D7\u05D6\u05E7 \u05D0\u05EA \u05E9\u05D9\u05E8\u05D5\u05EA\u05D9 \u05D2\u05D1\u05D9\u05D9\u05EA \u05D4\u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5",
        ppUseItem2: "\u05DC\u05E2\u05D1\u05D3 \u05E2\u05E1\u05E7\u05D0\u05D5\u05EA \u05D5\u05DC\u05E9\u05DC\u05D5\u05D7 \u05EA\u05D6\u05DB\u05D5\u05E8\u05D5\u05EA \u05EA\u05E9\u05DC\u05D5\u05DD",
        ppUseItem3: "\u05DC\u05EA\u05E7\u05E9\u05E8 \u05D0\u05D9\u05EA\u05DB\u05DD \u05DC\u05D2\u05D1\u05D9 \u05D4\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5",
        ppUseItem4: "\u05DC\u05E9\u05E4\u05E8 \u05D5\u05DC\u05DE\u05D8\u05D1 \u05D0\u05EA \u05E1\u05D5\u05DB\u05E0\u05D9 \u05D4-AI \u05D5\u05D4\u05E4\u05DC\u05D8\u05E4\u05D5\u05E8\u05DE\u05D4 \u05E9\u05DC\u05E0\u05D5",
        ppUseItem5: "\u05DC\u05E2\u05DE\u05D5\u05D3 \u05D1\u05D7\u05D5\u05D1\u05D5\u05EA \u05DE\u05E9\u05E4\u05D8\u05D9\u05D5\u05EA \u05D5\u05DC\u05D4\u05D2\u05DF \u05E2\u05DC \u05D6\u05DB\u05D5\u05D9\u05D5\u05EA\u05D9\u05E0\u05D5",
        ppShareTitle: "4. \u05E9\u05D9\u05EA\u05D5\u05E3 \u05D5\u05D7\u05E9\u05D9\u05E4\u05EA \u05DE\u05D9\u05D3\u05E2",
        ppShareText: "\u05D0\u05E0\u05D5 \u05DC\u05D0 \u05DE\u05D5\u05DB\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05D9\u05D3\u05E2 \u05D4\u05D0\u05D9\u05E9\u05D9 \u05E9\u05DC\u05DB\u05DD. \u05D0\u05E0\u05D5 \u05E2\u05E9\u05D5\u05D9\u05D9\u05DD \u05DC\u05E9\u05EA\u05E3 \u05D0\u05EA \u05D4\u05DE\u05D9\u05D3\u05E2 \u05E9\u05DC\u05DB\u05DD \u05E2\u05DD:",
        ppShareItem1: "\u05E1\u05E4\u05E7\u05D9 \u05E9\u05D9\u05E8\u05D5\u05EA \u05D4\u05DE\u05E1\u05D9\u05D9\u05E2\u05D9\u05DD \u05D1\u05E4\u05E2\u05D9\u05DC\u05D5\u05EA\u05E0\u05D5",
        ppShareItem2: "\u05D9\u05D5\u05E2\u05E6\u05D9\u05DD \u05DE\u05E7\u05E6\u05D5\u05E2\u05D9\u05D9\u05DD \u05D5\u05E8\u05D5\u05D0\u05D9 \u05D7\u05E9\u05D1\u05D5\u05DF",
        ppShareItem3: "\u05E8\u05E9\u05D5\u05D9\u05D5\u05EA \u05D0\u05DB\u05D9\u05E4\u05EA \u05D4\u05D7\u05D5\u05E7 \u05DB\u05D0\u05E9\u05E8 \u05E0\u05D3\u05E8\u05E9 \u05E2\u05DC \u05E4\u05D9 \u05D7\u05D5\u05E7",
        ppShareItem4: "\u05E9\u05D5\u05EA\u05E4\u05D9\u05DD \u05E2\u05E1\u05E7\u05D9\u05D9\u05DD \u05D1\u05D4\u05E1\u05DB\u05DE\u05EA\u05DB\u05DD",
        ppSecurityTitle: "5. \u05D0\u05D1\u05D8\u05D7\u05EA \u05DE\u05D9\u05D3\u05E2",
        ppSecurityText: "\u05D0\u05E0\u05D5 \u05DE\u05D9\u05D9\u05E9\u05DE\u05D9\u05DD \u05D0\u05DE\u05E6\u05E2\u05D9\u05DD \u05D8\u05DB\u05E0\u05D9\u05D9\u05DD \u05D5\u05D0\u05E8\u05D2\u05D5\u05E0\u05D9\u05D9\u05DD \u05DE\u05EA\u05D0\u05D9\u05DE\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05D2\u05DF \u05E2\u05DC \u05D4\u05DE\u05D9\u05D3\u05E2 \u05E9\u05DC\u05DB\u05DD \u05DE\u05E4\u05E0\u05D9 \u05D2\u05D9\u05E9\u05D4, \u05E9\u05D9\u05E0\u05D5\u05D9, \u05D7\u05E9\u05D9\u05E4\u05D4 \u05D0\u05D5 \u05D4\u05E9\u05DE\u05D3\u05D4 \u05DC\u05D0 \u05DE\u05D5\u05E8\u05E9\u05D9\u05DD. \u05E2\u05DD \u05D6\u05D0\u05EA, \u05D0\u05E3 \u05E9\u05D9\u05D8\u05EA \u05D4\u05E2\u05D1\u05E8\u05D4 \u05D3\u05E8\u05DA \u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E0\u05D8 \u05D0\u05D9\u05E0\u05D4 \u05DE\u05D0\u05D5\u05D1\u05D8\u05D7\u05EA \u05D1-100%.",
        ppRightsTitle: "6. \u05D4\u05D6\u05DB\u05D5\u05D9\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD",
        ppRightsText: "\u05D9\u05E9 \u05DC\u05DB\u05DD \u05D0\u05EA \u05D4\u05D6\u05DB\u05D5\u05EA:",
        ppRightsItem1: "\u05DC\u05D2\u05E9\u05EA \u05D5\u05DC\u05E7\u05D1\u05DC \u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D4\u05D0\u05D9\u05E9\u05D9\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD",
        ppRightsItem2: "\u05DC\u05D1\u05E7\u05E9 \u05EA\u05D9\u05E7\u05D5\u05DF \u05E9\u05DC \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05DC\u05D0 \u05DE\u05D3\u05D5\u05D9\u05E7\u05D9\u05DD",
        ppRightsItem3: "\u05DC\u05D1\u05E7\u05E9 \u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E9\u05DC\u05DB\u05DD",
        ppRightsItem4: "\u05DC\u05D4\u05EA\u05E0\u05D2\u05D3 \u05D0\u05D5 \u05DC\u05D4\u05D2\u05D1\u05D9\u05DC \u05E2\u05D9\u05D1\u05D5\u05D3 \u05DE\u05E1\u05D5\u05D9\u05DD",
        ppRightsItem5: "\u05DC\u05DE\u05E9\u05D5\u05DA \u05D4\u05E1\u05DB\u05DE\u05D4 \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05E8\u05DC\u05D5\u05D5\u05E0\u05D8\u05D9",
        ppRetentionTitle: "7. \u05E9\u05DE\u05D9\u05E8\u05EA \u05DE\u05D9\u05D3\u05E2",
        ppRetentionText: "\u05D0\u05E0\u05D5 \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05D9\u05D3\u05E2 \u05E9\u05DC\u05DB\u05DD \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D6\u05D4 \u05E0\u05D7\u05D5\u05E5 \u05DB\u05D3\u05D9 \u05DC\u05E1\u05E4\u05E7 \u05D0\u05EA \u05D4\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05D5\u05DC\u05E2\u05DE\u05D5\u05D3 \u05D1\u05D7\u05D5\u05D1\u05D5\u05EA \u05DE\u05E9\u05E4\u05D8\u05D9\u05D5\u05EA. \u05E0\u05EA\u05D5\u05E0\u05D9 \u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u05E0\u05E9\u05DE\u05E8\u05D9\u05DD \u05D1\u05D3\u05E8\u05DA \u05DB\u05DC\u05DC \u05DC\u05DE\u05E9\u05DA \u05EA\u05E7\u05D5\u05E4\u05EA \u05D4\u05E1\u05DB\u05DD \u05D4\u05E9\u05D9\u05E8\u05D5\u05EA \u05D1\u05EA\u05D5\u05E1\u05E4\u05EA \u05EA\u05E7\u05D5\u05E4\u05D5\u05EA \u05E9\u05DE\u05D9\u05E8\u05D4 \u05DE\u05E9\u05E4\u05D8\u05D9\u05D5\u05EA.",
        ppContactTitle: "8. \u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8",
        ppContactText: "\u05D0\u05DD \u05D9\u05E9 \u05DC\u05DB\u05DD \u05E9\u05D0\u05DC\u05D5\u05EA \u05DC\u05D2\u05D1\u05D9 \u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05E4\u05E8\u05D8\u05D9\u05D5\u05EA \u05D6\u05D5, \u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05D1\u05DB\u05EA\u05D5\u05D1\u05EA:",
        ppContactEmail: "\u05D0\u05D9\u05DE\u05D9\u05D9\u05DC:",
        ppContactCompany: "\u05D7\u05D1\u05E8\u05D4:",

        // Terms of Service page
        termsTitle: "\u05EA\u05E0\u05D0\u05D9 \u05E9\u05D9\u05DE\u05D5\u05E9",
        tosAgreementTitle: "1. \u05D4\u05E1\u05DB\u05DE\u05D4 \u05DC\u05EA\u05E0\u05D0\u05D9\u05DD",
        tosAgreementText: "\u05D1\u05D2\u05D9\u05E9\u05D4 \u05DC\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9 \u05D2\u05D1\u05D9\u05D9\u05EA \u05D4\u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05D4\u05DE\u05D1\u05D5\u05E1\u05E1\u05D9\u05DD \u05E2\u05DC AI \u05E9\u05DC Seenn (\"\u05D4\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD\") \u05D0\u05D5 \u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05D4\u05DD, \u05D0\u05EA\u05DD \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD \u05DC\u05D4\u05D9\u05D5\u05EA \u05DE\u05D7\u05D5\u05D9\u05D1\u05D9\u05DD \u05DC\u05EA\u05E0\u05D0\u05D9 \u05E9\u05D9\u05DE\u05D5\u05E9 \u05D0\u05DC\u05D4. \u05D0\u05DD \u05D0\u05D9\u05E0\u05DB\u05DD \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD \u05DC\u05D7\u05DC\u05E7 \u05DB\u05DC\u05E9\u05D4\u05D5 \u05DE\u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05D4\u05DC\u05DC\u05D5, \u05D0\u05D9\u05E0\u05DB\u05DD \u05E8\u05E9\u05D0\u05D9\u05DD \u05DC\u05D2\u05E9\u05EA \u05DC\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5.",
        tosDescTitle: "2. \u05EA\u05D9\u05D0\u05D5\u05E8 \u05D4\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD",
        tosDescText: "Seenn \u05DE\u05E1\u05E4\u05E7\u05EA \u05E9\u05D9\u05E8\u05D5\u05EA\u05D9 \u05D2\u05D1\u05D9\u05D9\u05EA \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05DE\u05D1\u05D5\u05E1\u05E1\u05D9 AI, \u05DB\u05D5\u05DC\u05DC \u05D1\u05D9\u05DF \u05D4\u05D9\u05EA\u05E8:",
        tosDescItem1: "\u05EA\u05D6\u05DB\u05D5\u05E8\u05D5\u05EA \u05D8\u05DC\u05E4\u05D5\u05E0\u05D9\u05D5\u05EA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05D5\u05EA \u05DC\u05D2\u05D1\u05D9\u05D9\u05EA \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD",
        tosDescItem2: "\u05D4\u05D5\u05D3\u05E2\u05D5\u05EA \u05EA\u05E9\u05DC\u05D5\u05DD \u05D1-WhatsApp \u05D5-SMS",
        tosDescItem3: "\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05DE\u05E2\u05E7\u05D1 \u05D1\u05D0\u05D9\u05DE\u05D9\u05D9\u05DC",
        tosDescItem4: "\u05D0\u05D9\u05E0\u05D8\u05D2\u05E8\u05E6\u05D9\u05D4 \u05E2\u05DD \u05DE\u05E2\u05E8\u05DB\u05D5\u05EA \u05D7\u05E9\u05D1\u05D5\u05E0\u05D0\u05D5\u05EA \u05D5\u05EA\u05E9\u05DC\u05D5\u05DD",
        tosRespTitle: "3. \u05D0\u05D7\u05E8\u05D9\u05D5\u05EA \u05D4\u05DE\u05E9\u05EA\u05DE\u05E9",
        tosRespText: "\u05D0\u05EA\u05DD \u05DE\u05EA\u05D7\u05D9\u05D9\u05D1\u05D9\u05DD:",
        tosRespItem1: "\u05DC\u05E1\u05E4\u05E7 \u05DE\u05D9\u05D3\u05E2 \u05DE\u05D3\u05D5\u05D9\u05E7 \u05D5\u05DE\u05DC\u05D0",
        tosRespItem2: "\u05DC\u05E9\u05DE\u05D5\u05E8 \u05E2\u05DC \u05D0\u05D1\u05D8\u05D7\u05EA \u05D0\u05D9\u05E9\u05D5\u05E8\u05D9 \u05D4\u05D7\u05E9\u05D1\u05D5\u05DF \u05E9\u05DC\u05DB\u05DD",
        tosRespItem3: "\u05DC\u05E6\u05D9\u05D9\u05EA \u05DC\u05DB\u05DC \u05D4\u05D7\u05D5\u05E7\u05D9\u05DD \u05D5\u05D4\u05EA\u05E7\u05E0\u05D5\u05EA \u05D4\u05D7\u05DC\u05D9\u05DD",
        tosRespItem4: "\u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05DC\u05DE\u05D8\u05E8\u05D5\u05EA \u05D7\u05D5\u05E7\u05D9\u05D5\u05EA \u05D1\u05DC\u05D1\u05D3",
        tosRespItem5: "\u05DC\u05D5\u05D5\u05D3\u05D0 \u05E9\u05D9\u05E9 \u05DC\u05DB\u05DD \u05D4\u05E8\u05E9\u05D0\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05D2\u05D1\u05D5\u05EA \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05DE\u05D4\u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD",
        tosPaymentTitle: "4. \u05EA\u05E9\u05DC\u05D5\u05DD \u05D5\u05D7\u05D9\u05D5\u05D1",
        tosPaymentText: "\u05D0\u05EA\u05DD \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD \u05DC\u05E9\u05DC\u05DD \u05D0\u05EA \u05DB\u05DC \u05D4\u05E2\u05DE\u05DC\u05D5\u05EA \u05D4\u05E7\u05E9\u05D5\u05E8\u05D5\u05EA \u05DC\u05E9\u05D9\u05DE\u05D5\u05E9 \u05E9\u05DC\u05DB\u05DD \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD. \u05D4\u05E2\u05DE\u05DC\u05D5\u05EA \u05DB\u05E4\u05D5\u05E4\u05D5\u05EA \u05DC\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D1\u05D4\u05D5\u05D3\u05E2\u05D4 \u05DE\u05D5\u05E7\u05D3\u05DE\u05EA. \u05D0\u05D9 \u05EA\u05E9\u05DC\u05D5\u05DD \u05E2\u05DC\u05D5\u05DC \u05DC\u05D4\u05D1\u05D9\u05D0 \u05DC\u05D4\u05E9\u05E2\u05D9\u05D4 \u05D0\u05D5 \u05D4\u05E4\u05E1\u05E7\u05EA \u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD.",
        tosIpTitle: "5. \u05E7\u05E0\u05D9\u05D9\u05DF \u05E8\u05D5\u05D7\u05E0\u05D9",
        tosIpText: "\u05DB\u05DC \u05D4\u05D6\u05DB\u05D5\u05D9\u05D5\u05EA, \u05D4\u05D1\u05E2\u05DC\u05D5\u05EA \u05D5\u05D4\u05D0\u05D9\u05E0\u05D8\u05E8\u05E1 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05D5\u05D1\u05D4\u05DD, \u05DB\u05D5\u05DC\u05DC \u05D8\u05DB\u05E0\u05D5\u05DC\u05D5\u05D2\u05D9\u05D9\u05EA \u05D4-AI \u05E9\u05DC\u05E0\u05D5, \u05D4\u05DD \u05D5\u05D9\u05D9\u05E9\u05D0\u05E8\u05D5 \u05D4\u05E7\u05E0\u05D9\u05D9\u05DF \u05D4\u05D1\u05DC\u05E2\u05D3\u05D9 \u05E9\u05DC Seenn Inc. \u05D0\u05D9\u05E0\u05DB\u05DD \u05E8\u05E9\u05D0\u05D9\u05DD \u05DC\u05D4\u05E2\u05EA\u05D9\u05E7, \u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05D5 \u05DC\u05D1\u05E6\u05E2 \u05D4\u05E0\u05D3\u05E1\u05D4 \u05DC\u05D0\u05D7\u05D5\u05E8 \u05E9\u05DC \u05DB\u05DC \u05D7\u05DC\u05E7 \u05DE\u05D4\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5.",
        tosDataTitle: "6. \u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05DE\u05D9\u05D3\u05E2 \u05D5\u05E4\u05E8\u05D8\u05D9\u05D5\u05EA",
        tosDataText: "\u05D0\u05E0\u05D5 \u05DE\u05E2\u05D1\u05D3\u05D9\u05DD \u05E0\u05EA\u05D5\u05E0\u05D9 \u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u05D1\u05D4\u05EA\u05D0\u05DD \u05DC\u05D4\u05E0\u05D7\u05D9\u05D5\u05EA \u05E9\u05DC\u05DB\u05DD \u05D5\u05DC\u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05D5\u05EA \u05E9\u05DC\u05E0\u05D5. \u05D0\u05EA\u05DD \u05D0\u05D7\u05E8\u05D0\u05D9\u05DD \u05DC\u05D5\u05D5\u05D3\u05D0 \u05E9\u05D9\u05E9 \u05DC\u05DB\u05DD \u05D0\u05EA \u05D4\u05D6\u05DB\u05D5\u05EA \u05D4\u05D7\u05D5\u05E7\u05D9\u05EA \u05DC\u05E9\u05EA\u05E3 \u05E0\u05EA\u05D5\u05E0\u05D9 \u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u05D0\u05D9\u05EA\u05E0\u05D5 \u05DC\u05DE\u05D8\u05E8\u05D5\u05EA \u05D2\u05D1\u05D9\u05D9\u05EA \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD.",
        tosLiabilityTitle: "7. \u05D4\u05D2\u05D1\u05DC\u05EA \u05D0\u05D7\u05E8\u05D9\u05D5\u05EA",
        tosLiabilityText: "\u05D1\u05DE\u05D9\u05D3\u05D4 \u05D4\u05DE\u05E7\u05E1\u05D9\u05DE\u05DC\u05D9\u05EA \u05D4\u05DE\u05D5\u05EA\u05E8\u05EA \u05D1\u05D7\u05D5\u05E7, Seenn Inc \u05DC\u05D0 \u05EA\u05D4\u05D9\u05D4 \u05D0\u05D7\u05E8\u05D0\u05D9\u05EA \u05DC\u05DB\u05DC \u05E0\u05D6\u05E7 \u05E2\u05E7\u05D9\u05E3, \u05DE\u05E7\u05E8\u05D9, \u05DE\u05D9\u05D5\u05D7\u05D3, \u05EA\u05D5\u05E6\u05D0\u05EA\u05D9 \u05D0\u05D5 \u05E2\u05D5\u05E0\u05E9\u05D9 \u05D4\u05E0\u05D5\u05D1\u05E2 \u05DE\u05D4\u05E9\u05D9\u05DE\u05D5\u05E9 \u05E9\u05DC\u05DB\u05DD \u05D0\u05D5 \u05D7\u05D5\u05E1\u05E8 \u05D4\u05D9\u05DB\u05D5\u05DC\u05EA \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD.",
        tosTerminationTitle: "8. \u05E1\u05D9\u05D5\u05DD",
        tosTerminationText: "\u05D0\u05E0\u05D5 \u05E2\u05E9\u05D5\u05D9\u05D9\u05DD \u05DC\u05D4\u05E4\u05E1\u05D9\u05E7 \u05D0\u05D5 \u05DC\u05D4\u05E9\u05E2\u05D5\u05EA \u05D0\u05EA \u05D4\u05D2\u05D9\u05E9\u05D4 \u05E9\u05DC\u05DB\u05DD \u05DC\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05E9\u05DC\u05E0\u05D5 \u05D1\u05D0\u05D5\u05E4\u05DF \u05DE\u05D9\u05D9\u05D3\u05D9, \u05DC\u05DC\u05D0 \u05D4\u05D5\u05D3\u05E2\u05D4 \u05DE\u05D5\u05E7\u05D3\u05DE\u05EA, \u05D1\u05D2\u05D9\u05DF \u05DB\u05DC \u05D4\u05E4\u05E8\u05D4 \u05E9\u05DC \u05EA\u05E0\u05D0\u05D9\u05DD \u05D0\u05DC\u05D4. \u05E2\u05DD \u05D4\u05E1\u05D9\u05D5\u05DD, \u05D6\u05DB\u05D5\u05EA\u05DB\u05DD \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05EA\u05D9\u05E4\u05E1\u05E7 \u05D1\u05D0\u05D5\u05E4\u05DF \u05DE\u05D9\u05D9\u05D3\u05D9.",
        tosChangesTitle: "9. \u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05D1\u05EA\u05E0\u05D0\u05D9\u05DD",
        tosChangesText: "\u05D0\u05E0\u05D5 \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05DC\u05E2\u05E6\u05DE\u05E0\u05D5 \u05D0\u05EA \u05D4\u05D6\u05DB\u05D5\u05EA \u05DC\u05E9\u05E0\u05D5\u05EA \u05EA\u05E0\u05D0\u05D9\u05DD \u05D0\u05DC\u05D4 \u05D1\u05DB\u05DC \u05E2\u05EA. \u05E0\u05D5\u05D3\u05D9\u05E2 \u05DC\u05DB\u05DD \u05E2\u05DC \u05DB\u05DC \u05E9\u05D9\u05E0\u05D5\u05D9 \u05E2\u05DC \u05D9\u05D3\u05D9 \u05E4\u05E8\u05E1\u05D5\u05DD \u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05D4\u05D7\u05D3\u05E9\u05D9\u05DD \u05D1\u05D3\u05E3 \u05D6\u05D4. \u05D4\u05DE\u05E9\u05DA \u05D4\u05E9\u05D9\u05DE\u05D5\u05E9 \u05E9\u05DC\u05DB\u05DD \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD \u05DC\u05D0\u05D7\u05E8 \u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05DB\u05D0\u05DC\u05D4 \u05DE\u05D4\u05D5\u05D5\u05D4 \u05E7\u05D1\u05DC\u05EA \u05D4\u05EA\u05E0\u05D0\u05D9\u05DD \u05D4\u05DE\u05E2\u05D5\u05D3\u05DB\u05E0\u05D9\u05DD.",
        tosContactTitle: "10. \u05E4\u05E8\u05D8\u05D9 \u05E7\u05E9\u05E8",
        tosContactText: "\u05DC\u05E9\u05D0\u05DC\u05D5\u05EA \u05DC\u05D2\u05D1\u05D9 \u05EA\u05E0\u05D0\u05D9 \u05E9\u05D9\u05DE\u05D5\u05E9 \u05D0\u05DC\u05D4, \u05E6\u05E8\u05D5 \u05E7\u05E9\u05E8 \u05D1\u05DB\u05EA\u05D5\u05D1\u05EA:",

        // Footer
        footerTagline: "\u05D2\u05D1\u05D9\u05D9\u05D4 \u05D7\u05DB\u05DE\u05D4 \u05E2\u05DD AI. \u05E7\u05D1\u05DC\u05D5 \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05DE\u05D4\u05E8 \u05D9\u05D5\u05EA\u05E8, \u05E9\u05DE\u05E8\u05D5 \u05E2\u05DC \u05D9\u05D7\u05E1\u05D9\u05DD.",
        product: "\u05DE\u05D5\u05E6\u05E8\u05D9\u05DD",
        collectionsAgent: "שירה - \u05E1\u05D5\u05DB\u05E0\u05EA \u05D2\u05D1\u05D9\u05D9\u05D4 AI",
        company: "\u05D7\u05D1\u05E8\u05D4",
        legal: "\u05DE\u05E9\u05E4\u05D8\u05D9",
        privacy: "\u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05E4\u05E8\u05D8\u05D9\u05D5\u05EA",
        terms: "\u05EA\u05E0\u05D0\u05D9 \u05E9\u05D9\u05DE\u05D5\u05E9",
        copyright: "\u00A9 2026 Seenn Inc. \u05DB\u05DC \u05D4\u05D6\u05DB\u05D5\u05D9\u05D5\u05EA \u05E9\u05DE\u05D5\u05E8\u05D5\u05EA."
    }
};

// Language switching functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check for saved language preference, default to 'en' if none exists
    let currentLang = localStorage.getItem('preferredLanguage') || 'en';
    window.currentLanguage = currentLang; // Initialize global language variable
    const langToggle = document.getElementById('langToggle');
    const langToggleMobile = document.getElementById('langToggleMobile');
    const html = document.documentElement;

    // Apply saved language preference on page load
    if (currentLang === 'he') {
        updateLanguage('he');
    }

    if (langToggle) {
        langToggle.addEventListener('click', function() {
            currentLang = currentLang === 'en' ? 'he' : 'en';
            localStorage.setItem('preferredLanguage', currentLang); // Save preference
            updateLanguage(currentLang);
        });
    }

    if (langToggleMobile) {
        langToggleMobile.addEventListener('click', function() {
            currentLang = currentLang === 'en' ? 'he' : 'en';
            localStorage.setItem('preferredLanguage', currentLang); // Save preference
            updateLanguage(currentLang);
        });
    }

    function updateLanguage(lang) {
        // Update direction and language attribute
        if (lang === 'he') {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'he');
            if (langToggle) langToggle.textContent = 'English';
            if (langToggleMobile) langToggleMobile.textContent = 'English';
        } else {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', 'en');
            if (langToggle) langToggle.textContent = 'עברית';
            if (langToggleMobile) langToggleMobile.textContent = 'עברית';
        }

        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });

        // Store current language for form submission
        window.currentLanguage = lang;
    }

});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');

    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
    } else {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    }
}

// Demo Modal Functions
function openDemoModal(product) {
    document.getElementById('demoModal').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    // Optional: preselect the product the visitor came from, e.g. openDemoModal('parts').
    // Keys are the data-key values on the #demoProduct options.
    var select = document.getElementById('demoProduct');
    if (select && typeof product === 'string') {
        var option = select.querySelector('option[data-key="' + product + '"]');
        if (option) select.value = option.value;
    }
}

function closeDemoModal() {
    document.getElementById('demoModal').style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Clicking the dark backdrop around the card closes the modal, but only when
// the press also started on the backdrop. Selecting text in a field and
// letting go outside the card fires the click on the backdrop as well, which
// used to close the modal and throw away the half-filled form. (mousedown
// also fires for a tap on touch screens, just before its click.)
var demoBackdropPressed = false;

function demoBackdropMouseDown(event) {
    demoBackdropPressed = event.target === event.currentTarget;
}

function demoBackdropClick(event) {
    var close = demoBackdropPressed && event.target === event.currentTarget;
    demoBackdropPressed = false;
    if (close) closeDemoModal();
}

/* =========================================================================
   Lead forms: submission bookkeeping + the Google Ads and ChatGPT ads
   conversions.

   Every lead form on the site (the demo modal below, plus the contact forms
   in contact.html and he/contact.html) funnels through here so that one
   successfully created lead reports exactly one "Submit lead form"
   conversion to Google Ads and exactly one lead_created event to ChatGPT ads
   (the OpenAI Measurement Pixel loaded at the top of this file).

   begin() hands back a token and refuses a second token while a request for
   the same form is still on the wire, so a double click — or an Enter press
   that slips past the disabled button — cannot open a second submission.
   reportConversion() burns its token, so a success path that somehow runs
   twice still only fires once. end() releases the form when the request
   settles, which lets a genuine second lead be reported later.

   The Google Ads destination (AW-18397476304) rides on the existing gtag.js
   instance already loaded in every page head; this file must never load a
   second Google tag. GA4's generate_lead event is emitted separately at each
   call site and is deliberately left untouched.
   ========================================================================= */
window.SeennLeads = (function () {
    var SEND_TO = 'AW-18397476304/ifXfCJvI-OMcENDrzMRE';
    var inFlight = {};

    function begin(formName) {
        if (inFlight[formName]) return null;
        inFlight[formName] = true;
        return {
            form: formName,
            // One per lead. ChatGPT ads keeps the first event it receives with
            // a given event_id and drops repeats; a server-side copy of the
            // same lead would reuse this id to be deduplicated against it.
            id: formName + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10),
            reported: false,
        };
    }

    function end(token) {
        if (token) inFlight[token.form] = false;
    }

    /* ---- Hashed identifiers for ChatGPT ads matching ----------------------
       OpenAI matches a lead to an ad by the oppref click ID and, when that is
       missing or not enough, by SHA-256 hashes of the lead's email, phone and
       name ("Send user data" in the Measurement Pixel docs). The Pixel's own
       automatic matching reads the form fields only when it sends its batch,
       about a second after lead_created, and the forms are cleared before
       then. So the values are taken from the submitted form data here, hashed
       in the browser, and handed to the Pixel with oaiq('init', { user })
       just before lead_created. Raw values never leave the page. */

    function sha256Hex(value) {
        return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)).then(function (buffer) {
            return Array.from(new Uint8Array(buffer), function (b) {
                return b.toString(16).padStart(2, '0');
            }).join('');
        });
    }

    // OpenAI: digits only, with the country calling code, no leading + or
    // zeros. Israeli local numbers (050-1234567, 03-1234567) get 972 in
    // place of their leading 0. Anything else that isn't 8-15 digits is dropped.
    function normalizePhone(raw) {
        var digits = String(raw || '').replace(/[\s().\-]/g, '');
        if (/^\+/.test(digits)) digits = digits.slice(1);
        else if (/^00/.test(digits)) digits = digits.slice(2);
        else if (/^0[2-9]\d{7,8}$/.test(digits)) digits = '972' + digits.slice(1);
        digits = digits.replace(/^0+/, '');
        return /^\d{8,15}$/.test(digits) ? digits : '';
    }

    // OpenAI: lowercase, no whitespace or ASCII punctuation; Hebrew and other
    // non-ASCII letters are kept as typed.
    function normalizeName(raw) {
        return String(raw || '').toLowerCase().replace(/[\s!-\/:-@\[-`{-~]/g, '');
    }

    function hashedUser(fields) {
        var first = fields.firstName;
        var last = fields.lastName;
        if (first === undefined && last === undefined && fields.name) {
            // The demo form has a single full-name field.
            var parts = String(fields.name).trim().split(/\s+/);
            first = parts.shift();
            last = parts.join(' ');
        }
        var wanted = {
            email_sha256: String(fields.email || '').trim().toLowerCase(),
            phone_number_sha256: normalizePhone(fields.phone),
            first_name_sha256: normalizeName(first),
            last_name_sha256: normalizeName(last),
        };
        var user = {};
        return Promise.all(Object.keys(wanted).filter(function (key) {
            return wanted[key] !== '';
        }).map(function (key) {
            return sha256Hex(wanted[key]).then(function (hash) {
                user[key] = hash;
            });
        })).then(function () {
            return user;
        });
    }

    // lead_created is OpenAI's standard event for "a user submits a lead form
    // or requests contact". It does not depend on the Google tag, and it is
    // never allowed to throw into a form's success path. With the submitted
    // fields it goes out a few milliseconds later, once they are hashed.
    function reportChatGptLead(token, fields) {
        if (typeof window.oaiq !== 'function') return;

        function send(user) {
            if (user && Object.keys(user).length > 0) {
                try {
                    window.oaiq('init', { user: user });
                } catch (e) {
                    // Matching data is a bonus; the lead itself still goes out.
                }
            }
            try {
                window.oaiq('measure', 'lead_created', { type: 'customer_action' }, { event_id: token.id });
            } catch (e) {
                // Measurement must never cost the visitor their thank-you message.
            }
        }

        var canHash = !!(fields && window.crypto && window.crypto.subtle && typeof TextEncoder === 'function');
        if (!canHash) {
            send(null);
            return;
        }
        try {
            hashedUser(fields).then(send, function () {
                send(null);
            });
        } catch (e) {
            send(null);
        }
    }

    // Fires only on a confirmed successful submission. `fields` is the
    // submitted form data as a plain object (name/firstName/lastName, email,
    // phone); it is used only to build the hashed identifiers above. Returns
    // whether the Google Ads conversion actually went out, which the tests
    // assert on.
    function reportConversion(token, fields) {
        if (!token || token.reported) return false;
        token.reported = true;
        reportChatGptLead(token, fields);
        if (typeof window.gtag !== 'function') return false;
        window.gtag('event', 'conversion', {
            send_to: SEND_TO,
            value: 1.0,
            currency: 'ILS',
        });
        return true;
    }

    return { SEND_TO: SEND_TO, begin: begin, end: end, reportConversion: reportConversion };
})();

/* =========================================================================
   Lead source: where each lead came from, written into the lead email.

   Web3Forms emails only what is in the form, so on its own a lead arrives
   with no hint of whether it came from a ChatGPT ad, a Google search or a
   bookmark. On every page load this notes how the visit arrived, but only
   when it arrived from outside the site (a tagged link, or another site's
   referrer). Clicks between our own pages and plain direct visits leave the
   last outside arrival in place, for up to 30 days. Each lead form adds
   fields() to its submission just before sending.

   "ChatGPT ad click" is a yes when the visitor landed from a ChatGPT ad in
   the last 30 days: either this code saw ChatGPT's `oppref` click ID (or our
   utm_source=chatgpt&utm_medium=cpc tracking parameters) on a landing URL,
   or the OpenAI Pixel's own __oppref cookie is present. The click ID's value
   is never put in the email.

   Everything is wrapped so that a blocked or full localStorage can never
   cost the visitor their submission.
   ========================================================================= */
window.SeennLeadSource = (function (window) {
    var STORE_KEY = 'seenn_lead_source';
    var MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
    var TAGS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'oppref'];

    function bareHost(url) {
        try {
            return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
        } catch (e) {
            return '';
        }
    }

    function isChatGptAdTag(source, medium) {
        return /chatgpt/i.test(source) && /^(cpc|paid)$/i.test(medium);
    }

    function fresh(at, now) {
        return typeof at === 'number' && now - at >= 0 && now - at < MAX_AGE_MS;
    }

    function load(now) {
        var saved = {};
        try {
            saved = JSON.parse(window.localStorage.getItem(STORE_KEY)) || {};
        } catch (e) {
            saved = {};
        }
        return {
            visit: saved.visit && fresh(saved.visit.at, now) ? saved.visit : null,
            adClickAt: fresh(saved.adClickAt, now) ? saved.adClickAt : null,
        };
    }

    function save(state) {
        try {
            window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
        } catch (e) {
            // Private mode or blocked storage: this page still knows its own arrival.
        }
    }

    // How this page load arrived, or null for a click within the site or a
    // direct visit (typed address, bookmark, or a link that sent no referrer).
    function arrival(now) {
        var loc = window.location;
        var params = new URLSearchParams(loc.search || '');
        var tagged = TAGS.some(function (tag) { return params.has(tag); });
        var referrer = (window.document && window.document.referrer) || '';
        var fromHost = bareHost(referrer);
        var fromOutside = fromHost !== '' && fromHost !== bareHost(loc.href);
        if (!tagged && !fromOutside) return null;

        var source = params.get('utm_source') || '';
        var medium = params.get('utm_medium') || '';
        var adClick = !!params.get('oppref') || isChatGptAdTag(source, medium);
        params.delete('oppref');
        var query = params.toString();

        return {
            at: now,
            landing: (loc.pathname + (query ? '?' + query : '')).slice(0, 300),
            referrer: referrer.replace(/^https?:\/\//, '').slice(0, 200),
            source: source.slice(0, 100),
            medium: medium.slice(0, 100),
            gclid: params.has('gclid'),
            adClick: adClick,
        };
    }

    var state = load(Date.now());
    try {
        var visit = arrival(Date.now());
        if (visit) {
            state.visit = visit;
            if (visit.adClick) state.adClickAt = visit.at;
            save(state);
        }
    } catch (e) {
        // Never let bookkeeping break the page.
    }

    function when(at) {
        var date = new Date(at);
        try {
            return date.toLocaleString('en-GB', {
                timeZone: 'Asia/Jerusalem',
                day: 'numeric', month: 'short', year: 'numeric',
                hour: '2-digit', minute: '2-digit',
            }) + ' Israel time';
        } catch (e) {
            return date.toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
        }
    }

    function pixelSawAdClick() {
        try {
            return /(?:^|;\s*)__oppref=[^;]/.test(window.document.cookie || '');
        } catch (e) {
            return false;
        }
    }

    function describe(visit) {
        if (!visit) return 'Direct visit or unknown';
        if (visit.adClick) return 'ChatGPT ad';
        if (visit.gclid) return 'Google ad';
        if (visit.source) return visit.source + (visit.medium ? ' / ' + visit.medium : '');
        var host = bareHost('https://' + visit.referrer);
        return host ? 'From ' + host : 'Tagged link, source not named';
    }

    // The visitor's own time zone and their clock when they sent the form, so
    // an overseas lead (7-10 hours from Israel) is called back in their hours.
    // "Preferred Date & Time" is typed free-form and rarely names a zone.
    function visitorTime(now) {
        try {
            var zone = new window.Intl.DateTimeFormat().resolvedOptions().timeZone;
            if (!zone) return '(unknown)';
            var clock = new window.Intl.DateTimeFormat('en-GB', {
                timeZone: zone, weekday: 'short', hour: '2-digit', minute: '2-digit',
            }).format(new Date(now));
            return zone + ' (' + clock + ' there when sent)';
        } catch (e) {
            return '(unknown)';
        }
    }

    // Field name -> value, as they should read in the lead email.
    function fields() {
        var visit = state.visit;
        var adClick = 'No';
        if (state.adClickAt) adClick = 'Yes, ' + when(state.adClickAt);
        else if (pixelSawAdClick()) adClick = 'Yes';

        return {
            'Lead source': describe(visit),
            'ChatGPT ad click': adClick,
            'Landing page': visit ? visit.landing + ' (' + when(visit.at) + ')' : '(not recorded)',
            'Referring site': (visit && visit.referrer) || '(none)',
            'Form page': (window.location && window.location.pathname) || '',
            'Visitor time zone': visitorTime(Date.now()),
        };
    }

    // Adds the fields to a lead form's FormData just before it is sent.
    function addTo(formData) {
        try {
            var values = fields();
            Object.keys(values).forEach(function (name) {
                formData.set(name, values[name]);
            });
        } catch (e) {
            // The lead matters more than knowing where it came from.
        }
    }

    return { fields: fields, addTo: addTo };
})(window);

// Handle Demo Form Submission
async function handleDemoSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const submitBtn = document.getElementById('demoSubmitBtn');
    const messageDiv = document.getElementById('demoFormMessage');
    const currentLang = window.currentLanguage || 'en';

    // One submission per form at a time; the token also carries the
    // one-shot guard for the Google Ads conversion below.
    const lead = window.SeennLeads.begin('demo');
    if (!lead) return;

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = translations[currentLang].sending;
    messageDiv.style.display = 'none';

    try {
        const formData = new FormData(form);
        // Where the visitor came from, so the lead email says so.
        if (window.SeennLeadSource) window.SeennLeadSource.addTo(formData);
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            // Track the lead conversion in GA4
            if (typeof gtag === 'function') {
                gtag('event', 'generate_lead', {
                    form: 'demo',
                    language: (document.documentElement.lang || 'en')
                });
            }
            // ...and the same confirmed lead as a Google Ads conversion and a
            // ChatGPT ads lead. The submitted values go along for matching,
            // since form.reset() below empties the fields straight away.
            window.SeennLeads.reportConversion(lead, Object.fromEntries(formData));
            // Success message (localized, English fallback)
            messageDiv.textContent = (translations[currentLang] && translations[currentLang].demoSuccess) || '🎉 Thank you! Your demo request has been received. We\'ll contact you shortly!';
            messageDiv.style.backgroundColor = '#d4edda';
            messageDiv.style.color = '#155724';
            messageDiv.style.border = '1px solid #c3e6cb';
            messageDiv.style.display = 'block';

            // Reset form
            form.reset();

            // Close modal after 3 seconds
            setTimeout(() => {
                closeDemoModal();
                messageDiv.style.display = 'none';
            }, 3000);
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        // Error message (localized, English fallback)
        messageDiv.textContent = (translations[currentLang] && translations[currentLang].demoError) || '❌ Something went wrong. Please try again or email us at hello@seenn.ai';
        messageDiv.style.backgroundColor = '#f8d7da';
        messageDiv.style.color = '#721c24';
        messageDiv.style.border = '1px solid #f5c6cb';
        messageDiv.style.display = 'block';
    } finally {
        // Restore button state
        submitBtn.disabled = false;
        submitBtn.textContent = translations[currentLang].requestDemo;
        window.SeennLeads.end(lead);
    }
}

// Keep the full-width "eating overdue invoices" video autoplaying and looping forever
(function () {
    document.querySelectorAll('.feed-video').forEach(function (v) {
        v.muted = true;
        v.loop = true;
        var play = function () { var p = v.play(); if (p && typeof p.catch === 'function') p.catch(function () {}); };
        v.addEventListener('loadeddata', play);
        v.addEventListener('ended', function () { v.currentTime = 0; play(); });
        play();
    });
})();

// Floating WhatsApp contact button (rendered on every page)
(function () {
    function addWhatsApp() {
        if (document.getElementById('waFloat')) return;
        var isHe = (document.documentElement.lang || 'en').indexOf('he') === 0;
        var a = document.createElement('a');
        a.id = 'waFloat';
        a.href = 'https://wa.me/972559311784';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', isHe ? 'צרו קשר בוואטסאפ' : 'Chat with us on WhatsApp');
        a.style.cssText = 'position:fixed;bottom:20px;right:20px;width:56px;height:56px;border-radius:50%;background:#25D366;box-shadow:0 6px 18px rgba(0,0,0,0.28);display:flex;align-items:center;justify-content:center;z-index:998;transition:transform .15s ease;';
        a.addEventListener('mouseenter', function () { a.style.transform = 'scale(1.08)'; });
        a.addEventListener('mouseleave', function () { a.style.transform = 'scale(1)'; });
        a.innerHTML = '<svg width="32" height="32" viewBox="0 0 32 32" fill="#fff" xmlns="http://www.w3.org/2000/svg"><path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.712 6.4L3.2 28.8l6.56-1.716a12.74 12.74 0 0 0 6.244 1.62h.005c7.06 0 12.8-5.74 12.8-12.8a12.72 12.72 0 0 0-3.752-9.056A12.72 12.72 0 0 0 16.004 3.2zm0 23.36a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-4.028 1.056 1.074-3.928-.252-.404a10.56 10.56 0 0 1-1.62-5.63c0-5.86 4.77-10.63 10.632-10.63a10.56 10.56 0 0 1 7.516 3.116 10.56 10.56 0 0 1 3.114 7.52c0 5.86-4.77 10.63-10.63 10.63zm5.83-7.96c-.32-.16-1.89-.932-2.182-1.038-.292-.106-.504-.16-.716.16-.212.32-.82 1.038-1.006 1.25-.186.212-.37.24-.69.08-.32-.16-1.35-.498-2.57-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.186.212-.32.32-.532.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.98-2.364-.258-.62-.52-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.4-.292.32-1.114 1.09-1.114 2.656 0 1.566 1.14 3.08 1.3 3.292.16.212 2.246 3.43 5.442 4.81.76.328 1.354.524 1.816.67.764.242 1.46.208 2.01.126.612-.092 1.89-.772 2.156-1.518.266-.746.266-1.386.186-1.518-.08-.132-.292-.212-.612-.372z"/></svg>';
        (document.body || document.documentElement).appendChild(a);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addWhatsApp);
    } else {
        addWhatsApp();
    }
})();


/* =========================================================================
   Channel showcase (#channels): tabs, plus playback of the conversation.

   initChannelTabs() is called by an inline <script> placed straight after the
   section, so the panels are already collapsed before the browser has a
   chance to paint them — no flash, no layout shift. The links in the Channels
   nav menu share the same data-channel vocabulary and simply pick a panel on
   their way to the anchor.

   Playback is additive: every message is fully visible without the .is-live
   class, so a visitor whose JS never runs still reads the whole thread. The
   class only ever adds motion, and the CSS behind it is inside a
   prefers-reduced-motion: no-preference query.
   ========================================================================= */
function initChannelTabs() {
    var section = document.getElementById('channels');
    if (!section || section.getAttribute('data-tabs-ready') === '1') return;
    section.setAttribute('data-tabs-ready', '1');

    var tabs = Array.prototype.slice.call(section.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var onScreen = false;
    var timer = null;

    /* The call screen is the one thing here that has to keep moving after the
       entrance animation, otherwise a frozen duration gives the mock away. */
    function runTimer(panel) {
        if (timer) { clearInterval(timer); timer = null; }
        var readout = panel && panel.querySelector('[data-call-timer]');
        if (!readout || still) return;

        var parts = (readout.textContent || '0:00').split(':');
        var seconds = (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);

        timer = setInterval(function () {
            seconds += 1;
            var m = Math.floor(seconds / 60), s = seconds % 60;
            readout.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
        }, 1000);
    }

    /* Restarting means removing the class and letting a frame pass, otherwise
       the browser never sees a change and the animation does not re-run. */
    function play(panel) {
        if (!panel) return;
        panel.classList.remove('is-live');
        if (still) { runTimer(panel); return; }
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                panel.classList.add('is-live');
                runTimer(panel);
            });
        });
    }

    function visiblePanel() {
        return section.querySelector('[role="tabpanel"]:not([hidden])');
    }

    function select(channel, moveFocus) {
        tabs.forEach(function (tab) {
            var on = tab.getAttribute('data-channel') === channel;
            tab.setAttribute('aria-selected', on ? 'true' : 'false');
            tab.tabIndex = on ? 0 : -1;
            var panel = document.getElementById(tab.getAttribute('aria-controls'));
            if (panel) panel.hidden = !on;
            if (on && moveFocus) tab.focus();
        });
        if (onScreen) play(visiblePanel());
    }

    tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
            select(tab.getAttribute('data-channel'), false);
        });

        // Arrow keys move between tabs, and they follow the reading direction
        // so the Hebrew page behaves the way an RTL reader expects.
        tab.addEventListener('keydown', function (event) {
            var rtl = document.documentElement.getAttribute('dir') === 'rtl';
            var next = null;
            if (event.key === 'ArrowRight') next = rtl ? index - 1 : index + 1;
            else if (event.key === 'ArrowLeft') next = rtl ? index + 1 : index - 1;
            else if (event.key === 'Home') next = 0;
            else if (event.key === 'End') next = tabs.length - 1;
            if (next === null) return;
            event.preventDefault();
            next = (next + tabs.length) % tabs.length;
            select(tabs[next].getAttribute('data-channel'), true);
        });
    });

    // The nav menu links are ordinary anchors to #channels; the click handler
    // only decides which panel they land on.
    var links = document.querySelectorAll('[data-channel]:not([role="tab"])');
    Array.prototype.forEach.call(links, function (link) {
        link.addEventListener('click', function () {
            select(link.getAttribute('data-channel'), false);
        });
    });

    var selected = tabs.filter(function (tab) {
        return tab.getAttribute('aria-selected') === 'true';
    })[0] || tabs[0];
    select(selected.getAttribute('data-channel'), false);

    // Hold the thread until the section is actually looked at, so the whole
    // conversation is not already over by the time a visitor scrolls to it.
    if (!('IntersectionObserver' in window)) {
        onScreen = true;
        play(visiblePanel());
        return;
    }

    new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                if (!onScreen) { onScreen = true; play(visiblePanel()); }
            } else {
                onScreen = false;
                if (timer) { clearInterval(timer); timer = null; }
            }
        });
    }, { threshold: 0.28 }).observe(section);
}
