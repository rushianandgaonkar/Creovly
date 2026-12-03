export const pages = {
  about: {
    breadcrumb: 'About',
    heroChip: 'About Creovly',
    heading: 'Better tools. Fewer barriers.',
    subheading:
      'Creovly is an independent platform offering free online tools for YouTube creators, video editors and channel managers. From preparing thumbnails and checking video titles to planning content and estimating revenue, our tools simplify everyday publishing tasks. No subscriptions or mandatory accounts.',
    buttonTools: 'Explore tools',
    buttonStudio: 'Open Publish Studio',
    glanceLabel: 'At a glance',
    glanceTools: '{count} free creator tools',
    glancePrice: '$0 to use any tool',
    glanceAccount: 'No account required',
    sections: {
      missionTitle: 'Why Creovly exists',
      missionBody:
        'Creating videos involves more than recording and editing. Resizing images, formatting timestamps and preparing uploads can interrupt an otherwise productive workflow. Creovly brings practical tools together in one accessible workspace, helping creators spend less time switching between websites and more time working on their content.',
      audienceBody:
        'It is built for YouTube creators, video editors and channel managers, whether you are setting up a first channel or publishing every week.',
      principlesTitle: 'Our principles',
      principles: [
        {
          title: 'Accessible to everyone',
          body: 'Our creator tools are free to use without mandatory accounts or subscriptions.',
        },
        {
          title: 'Privacy by design',
          body: 'Image tools process your files in your browser instead of uploading them. When a feature needs an outside resource, such as the Thumbnail Downloader loading images from YouTube, or saves to browser storage, we say so.',
        },
        {
          title: 'Transparent results',
          body: 'Calculations and previews explain their assumptions and limitations where relevant.',
        },
        {
          title: 'Continuous improvement',
          body: 'We aim to keep tools useful, correct inaccurate information and respond to changing creator needs.',
        },
      ],
      developerTitle: 'Meet the developer',
      developerRole: 'Developer and maintainer',
      developerBio:
        '{name} is the developer and maintainer behind Creovly. The project focuses on building practical, accessible web tools that simplify everyday tasks for creators.',
      developerLinksLabel: '{name} online',
      portraitAlt: 'Portrait of {name}',
      newTab: '(opens in a new tab)',
      freeTitle: 'Why our tools are free',
      freeBody:
        'We believe essential creator utilities should be accessible at every stage of a creator’s journey. Creovly’s current tools are free to use without mandatory subscriptions. Where appropriate, processing happens in your browser, which keeps the experience simple and reduces what has to run on a server.',
      qualityTitle: 'How we approach quality',
      qualityBody:
        'Our aim is to provide clear inputs, useful results and understandable explanations. Where tools rely on platform specifications, we reference official YouTube documentation. Calculators describe their assumptions, and simulated previews explain where they may differ from YouTube’s actual interface.',
      qualityCorrections: 'Spotted a mistake or an outdated specification? Tell us and we will review and correct it.',
      qualityGuidesLink: 'Browse the creator guides',
      independenceTitle: 'Independent and creator-focused',
      independenceBody:
        'Creovly is independently developed and is not affiliated with, endorsed by or sponsored by YouTube or Google. YouTube is a trademark of Google LLC, and platform names belong to their respective owners.',
      attributionBody:
        'Sample creator portraits and demonstration thumbnails used in tool previews include media licensed under Creative Commons Attribution (CC BY) via Wikimedia Commons.',
      attributionWikimediaLabel: 'Wikimedia Commons',
      attributionLicenseLabel: 'CC BY 4.0 License',
      privacyLink: 'Privacy policy',
      termsLink: 'Terms of service',
      contactLink: 'Contact',
      feedbackTitle: 'Help shape Creovly',
      feedbackBody:
        'Have a suggestion for a new tool, found an issue or noticed outdated information? Use our contact page to let us know. Explore our creator tools and publishing workspace to find support for your next video.',
      feedbackButton: 'Send feedback',
    },
  },
  contact: {
    heroBadge: 'Creator Support',
    heroTag: 'Independent Engineering',
    heading: 'Contact Us',
    subheading:
      'Have questions, bug reports, or feature suggestions for Creovly? Write to us directly.',
    sidebar: {
      directTitle: 'Direct Contact',
      directBody: 'Prefer writing directly from your mail client? Email our creator inbox anytime:',
      featuresTitle: 'Feature Requests',
      featuresBody:
        'If a pre-publish step slows down your workflow, tell us. Your suggestions help decide what to improve or build next.',
    },
    form: {
      nameLabel: 'Your name',
      namePlaceholder: 'Alex Rivera',
      emailLabel: 'Email address',
      emailPlaceholder: 'alex@creator.com',
      channelLabel: 'YouTube channel name or URL (optional)',
      channelPlaceholder: 'youtube.com/@yourchannel',
      topicLabel: 'Topic',
      topics: {
        feedback: 'General Feedback',
        bug: 'Bug Report',
        feature: 'Feature Suggestion',
        partnership: 'Partnership / Press',
      },
      messageLabel: 'Your message',
      messagePlaceholder: 'Describe your feedback, bug report, or feature request in detail...',
      buttonSubmit: 'Email Client',
      buttonCopy: 'Copy message text',
      privacyNote:
        'Zero server storage: submitting opens your default email client with your pre-formatted message. No form data is saved to a database.',
      submittedHeading: 'Message Prepared',
      submittedBody:
        'Your email application should have opened. If it didn’t, you can copy your prepared message and email it directly to',
      launchEmailApp: 'Launch Email App',
      copiedNotification: '✓ Copied!',
    },
    errors: {
      nameRequired: 'Please enter your name.',
      emailValid: 'Please enter a valid email address so we can reach you.',
      messageMin: 'Please enter a message of at least 10 characters.',
    },
  },
  privacy: {
    heroBadge: 'Data Transparency',
    heroTag: 'Client-Side Privacy',
    heading: 'Privacy Policy',
    subheading:
      'Creovly operates on a strict client-side architecture. We do not store, view, or transmit your media files or video drafts.',
    lastUpdated: 'Last Updated: December 3, 2026',
    consentSettingsHeading: 'Cookie & Analytics Preferences',
    consentGrantedText: 'Analytics cookies are currently allowed.',
    consentDeniedText: 'Analytics cookies are currently disabled. No tracking cookies are stored.',
    buttonRevoke: 'Disable Analytics Cookies',
    buttonGrant: 'Enable Analytics Cookies',
    sections: {
      clientSideTitle: '1. Client-Side Processing Architecture',
      clientSideBody:
        'Unlike traditional creator SaaS platforms, all file processing tools on Creovly (including the YouTube Thumbnail Compressor, Thumbnail Resizer, Logo Background Remover, Shorts Safe Zone Checker, and Title Checker) execute entirely inside your local web browser session using modern Web APIs (HTML5 Canvas, File API, Web Workers, and local JavaScript threads).',
      clientSideItem1:
        'Your uploaded images, graphics, and thumbnail artwork are processed entirely in-memory and are never transmitted to any Creovly server, cloud storage, or external database.',
      clientSideItem2:
        'Calculated financial models, RPM estimates, and scenario figures remain solely in temporary browser memory.',
      clientSideItem3:
        'No media files, raw video assets, or photographic uploads are ever logged, cached, or retained on servers.',
      clientSideItem4: 'Exception: the YouTube Thumbnail Downloader loads the public thumbnail of the video you enter directly from YouTube’s image servers (i.ytimg.com), so YouTube receives that image request. No files from your device are sent.',
      dataCollectTitle: '2. Information We Do and Do Not Collect',
      noAccountHeading: 'No Account Required:',
      noAccountBody:
        'You do not need to register an account, authenticate via Google or YouTube OAuth, or provide personal payment credentials to use Creovly tools.',
      contactCommsHeading: 'Voluntary Contact Communications & Email Processing:',
      contactCommsBody:
        'When you use our Contact page, the form formats your inquiry into an email draft in your local email application addressed to support@creovly.com rather than automatically submitting data to a website database. Delivery is not completed until you explicitly press “Send” in your email client. When you send an email to us, your message, sender address, and any optional information (such as your channel handle) are routed through and retained by standard email infrastructure—both by your email provider and by Creovly’s email service provider (inbox servers)—strictly so our team can read and answer your communication. Creovly does not store contact submissions in browser localStorage or on web application servers, and we never sell, rent, or distribute contact details to third-party data brokers or marketing vendors.',
      storageTitle: '3. Local Browser Storage Inventory',
      storageDescription:
        'To provide a seamless creator experience without requiring cloud logins or user accounts, Creovly utilizes standard browser localStorage on your physical device. We strictly disclose all stored keys below:',
      storageKeys: {
        studioDraftKey: 'creovly-studio-draft-v1',
        studioDraftDesc:
          'Used in Publish Studio. Saves your project metadata (video title, description text, targets, and packaging settings) locally on your physical device only when you explicitly select “Save draft” (or press Ctrl+S / ⌘S). Publish Studio does not automatically save every edit as you type; saving is an intentional creator action. Binary image files are never stored in localStorage. You can reload your saved project with “Load saved draft” or delete it permanently using “Remove Saved Draft”.',
        checklistKey: 'creovly-checklist',
        checklistDesc:
          'Used in the Pre-Publish Checklist. Saves checked verification milestones so your workflow status is preserved across visits. You can reset this at any time using the “Reset Checklist” button.',
        themeKey: 'creovly-theme',
        themeDesc:
          'Stores your light or dark display preference (light or dark) to prevent screen flickering between page navigations.',
        analyticsConsentKey: 'creovly-consent',
        analyticsConsentDesc:
          'Stores your explicit analytics cookie choice (granted or denied) when responding to our consent banner.',
        channelFavoritesKey: 'creovly_channel_name_favorites',
        channelFavoritesDesc: 'Used in the Channel Name Generator. Saves the name ideas you bookmark as favorites so they are still there next time. Click the bookmark again to remove a name, or clear your browser storage to delete the list.',
      },
      analyticsTitle: '4. Analytics, Hosting, Cookies & Consent Management',
      analyticsBody:
        'Creovly is hosted on Cloudflare Pages, which processes standard HTTP request logs for security and delivery. Creovly uses Google Tag Manager (GTM) to deploy Google Analytics 4 (GA4) only after you grant consent via the cookie banner or the preferences below; GTM does not load before consent. GA4 uses pseudonymous identifiers and cookies to measure aggregate traffic metrics. Remembered display preferences (creovly-theme) and your consent choice (creovly-consent) are stored in browser localStorage rather than HTTP cookies.',
      optOutPrefix:
        'You can also prevent your data from being used by Google Analytics across all websites by installing the ',
      optOutLinkText: 'Google Analytics Opt-out Browser Add-on',
      optOutSuffix: '.',
      advertisingTitle: '5. Advertising & Third-Party Cookies',
      advertisingBody:
        'When advertising is active on Creovly, third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites. Google’s use of advertising cookies (including the DoubleClick / IDE cookie) enables it and its partners to serve ads to visitors based on their visit to Creovly and/or other sites on the Internet.',
      advertisingOptOutPrefix: 'You may opt out of personalized advertising by visiting ',
      advertisingOptOutGoogle: 'Google Ads Settings',
      advertisingOptOutMid: ' or by visiting ',
      advertisingOptOutAboutAds: 'aboutads.info',
      advertisingOptOutSuffix: '. For visitors in the EEA and UK, advertising and analytics cookies require your prior consent.',
      rightsTitle: '6. Data Retention & Your Privacy Rights (GDPR / CCPA)',
      rightsRetention:
        'Retention: Browser localStorage keys remain on your device until you clear them. Support emails sent to support@creovly.com are retained only as long as needed to resolve your inquiry. Consented Google Analytics 4 event data follows standard 14-month retention.',
      rightsList:
        'Your Rights: Depending on your location (including the EEA, UK, California, and other US states), you have the right to request access to, correction of, or deletion of personal data we hold (such as support correspondence), to withdraw consent at any time, and to opt out of personalized advertising. Creovly does not sell personal information.',
      platformTitle: '7. Independent Platform Status & Fair Use',
      platformBody:
        'Creovly is an independent software tool and is not affiliated with, endorsed by, sponsored by, or partner with YouTube, Google LLC, Alphabet Inc., or any of their subsidiaries. YouTube™ and the YouTube logo are registered trademarks of Google LLC.',
      contactTitle: '8. Privacy & Data Protection Inquiries',
      contactBodyPrefix:
        'For questions regarding this Privacy Policy or to exercise your data rights, please contact Madhuri Lonikar (Creovly Privacy Contact) at ',
      contactBodyMid: ' or use our ',
      contactFormLink: 'Contact Form',
    },
  },
  terms: {
    heroBadge: 'Legal Transparency',
    heroTag: 'User Rights & Terms',
    heading: 'Terms of Service',
    subheading: 'Transparent guidelines for utilizing Creovly’s in-browser creator workspace.',
    lastUpdated: 'Last Updated: October 31, 2026',
    sections: {
      purposeTitle: '1. Purpose and Nature of the Service',
      purposeBody:
        'Creovly provides browser-based utilities and pre-publish workspaces designed to help digital video creators prepare packaging assets (such as thumbnails, titles, Shorts framing guides, and financial scenario models). All tools operate locally within the user’s web browser without server-side media processing.',
      ipTitle: '2. Creator Ownership & Intellectual Property',
      ipOwnershipHeading: 'You own 100% of your content:',
      ipOwnershipBody:
        'Creovly claims no ownership, copyright, or intellectual property rights over any images, logos, titles, scripts, or data that you process through our tools.',
      ipProcessingBody:
        'Because file processing executes entirely on your device, Creovly never transmits, stores, or re-licenses your creative assets. You retain full ownership and responsibility for the media you export and upload to external publishing platforms.',
      disclaimerTitle: '3. Disclaimer Regarding Performance & Earnings',
      disclaimerBody:
        'Tools such as the Revenue Calculator, RPM Calculator, Watch Hours Calculator, and Title Analyzer are planning aids that calculate mathematical scenarios based on creator-entered assumptions.',
      disclaimerItem1:
        'Calculated earnings, click-through rates (CTR), or watch hour milestones are hypothetical models and not guarantees of real-world results.',
      disclaimerItem2:
        'Actual creator income is subject to platform algorithms, viewer demographics, seasonality, advertiser demand, and YouTube Partner Program compliance.',
      disclaimerItem3:
        'Creovly does not represent or provide professional financial, accounting, legal, or investment advice.',
      trademarksTitle: '4. Third-Party Trademarks & Independent Status',
      trademarksBody1:
        'Creovly is an independent software toolkit and is not affiliated with, sponsored by, authorized by, or endorsed by Google LLC or YouTube LLC.',
      trademarksBody2:
        'YouTube™ and YouTube Shorts™ are trademarks of Google LLC. Reference to platform features, specifications, and upload limits is for technical compatibility and educational purposes only.',
      liabilityTitle: '5. Limitation of Liability',
      liabilityBody:
        'Creovly is provided on an “AS IS” and “AS AVAILABLE” basis without warranties of any kind, whether express or implied. To the maximum extent permitted by law, Creovly shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use the software, loss of data, or decisions made based on tool outputs.',
      contactTitle: '6. Inquiries and Contact',
      contactBodyPrefix: 'For questions regarding these Terms of Service, please contact ',
      contactBodyMid: ' or visit our ',
      contactFormLink: 'Contact Form',
    },
  },
};
