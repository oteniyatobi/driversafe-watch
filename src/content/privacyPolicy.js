// Privacy policy content for driverwatch.tech/privacy.
//
// Plain JS on purpose: the React page (src/pages/Privacy.tsx) and the build
// script that writes a static copy (scripts/prerender-privacy.mjs) both read it,
// so the HTML Google's crawler sees and the page people see never drift apart.
//
// Text rules: plain language, no hyphens or dashes in visible text.
// Inline links: write [label](https://url). Email addresses are linked automatically.

export const PRIVACY_UPDATED = '10 December 2026';

export const PRIVACY_TITLE = 'Privacy policy';

export const PRIVACY_DESCRIPTION =
  'How DriverWatch, a product of Auracle Stacks in Kigali, Rwanda, collects, uses and protects personal information, including data from Google sign in.';

export const PRIVACY_INTRO = [
  'This policy explains what information DriverWatch collects, why we collect it, who we share it with, and the choices you have. It covers this website (driverwatch.tech), the DriverWatch app at app.driverwatch.tech and its Android version, and the fleet dashboard at app.driverwatch.tech/fleet.',
  'Our in cab device is still in development and is planned to ship in 2027. We will update this policy to cover it before it ships.',
];

export const PRIVACY_SECTIONS = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    blocks: [
      { type: 'p', text: 'DriverWatch is a product of Auracle Stacks, a company based in Kigali, Rwanda. Auracle Stacks decides how and why the personal information described here is used, and is responsible for it.' },
      { type: 'p', text: 'For any privacy question or request, email info@driverwatch.tech.' },
    ],
  },
  {
    id: 'what-we-collect',
    title: 'What we collect',
    blocks: [
      { type: 'h3', text: 'On this website' },
      { type: 'list', items: [
        'If you book a demo: your name, company, fleet size, email address and your message.',
        'If you join the waitlist: your email address.',
      ] },
      { type: 'p', text: 'This website does not ask you to create an account.' },

      { type: 'h3', text: 'Your account' },
      { type: 'list', items: [
        'If you sign up with email: your email address and a password. Passwords are handled by our sign in provider and we cannot read them.',
        'If you sign in with Google: your name, email address and profile picture from your Google Account. See the Google section below.',
        'If you sign in with a phone number: that phone number.',
      ] },

      { type: 'h3', text: 'Your driver profile' },
      { type: 'p', text: 'When you set up the app we ask for your name, your sex, the name and phone number of an emergency contact, and whether you agree to share your location. We also save your email address or phone number from your account.' },

      { type: 'h3', text: 'Camera and recordings' },
      { type: 'list', items: [
        'While monitoring is on, the app uses your device camera to look for signs of tiredness. This check runs on your own phone or computer. We do not receive camera frames to analyse them.',
        'The app also records video from the camera during a monitoring session, as a full session recording and as short incident clips. Each recording is saved on your device and uploaded to our video storage provider, so you can watch it later in the recordings section of the app.',
        'For each recording we store a reference number, the type of recording, the time it was made, your driver name and the address of the video file.',
      ] },

      { type: 'h3', text: 'Location and motion' },
      { type: 'list', items: [
        'While monitoring is on, and only if you allow it, the app reads your device location to show your speed, to look up the speed limit of the road, to find nearby emergency services, and to include your position in an emergency alert.',
        'The app reads the motion sensors of your device to notice a sudden impact that could be a crash.',
        'The app does not save a history of your location to your account.',
      ] },

      { type: 'h3', text: 'Fleet dashboard' },
      { type: 'list', items: [
        'For fleet managers: your name, email address, your company name, address and phone number, and the email address or phone number you choose for notifications.',
        'About drivers in a fleet: the details a fleet manager enters, such as name, email address, phone number, driving licence number and vehicle, and the records the dashboard shows for that fleet, such as trips, alerts, safety scores and vehicle locations.',
      ] },

      { type: 'h3', text: 'Stored on your device' },
      { type: 'p', text: 'The app keeps some information in your browser or phone storage: your sign in session, a copy of your profile so the app loads quickly, your light or dark theme choice, and copies of your recordings. Clearing the app data removes them from that device. We do not use advertising or tracking cookies.' },
    ],
  },
  {
    id: 'how-we-use-it',
    title: 'How we use it',
    blocks: [
      { type: 'list', items: [
        'To create your account, sign you in and keep it secure.',
        'To run fatigue detection, speed warnings and crash detection while you drive.',
        'To send emergency alerts to the contact you chose.',
        'To store your recordings so you can watch or delete them.',
        'To let fleet managers see the information about their own fleet.',
        'To answer demo requests and waitlist sign ups, and to reply when you write to us.',
        'To keep our services working, fix problems and meet legal duties.',
      ] },
      { type: 'p', text: 'We use your information because you asked for the service, because you gave consent (for example to camera and location access, which you can turn off in your device settings), or because the law requires it. We do not sell personal information and we do not use it for advertising.' },
    ],
  },
  {
    id: 'emergency-alerts',
    title: 'Emergency alerts',
    blocks: [
      { type: 'p', text: 'If the app decides you may be asleep or not responding, detects a possible crash, or sees that you are well over the speed limit, it can send a WhatsApp message to your emergency contact. The message includes your name, the time, the type of alert and a map link to your last known position. A speed alert also includes your speed and the speed limit.' },
      { type: 'p', text: 'For a possible crash, the app can also place an automated voice call to your emergency contact or to an emergency number we have set up. Messages and calls are sent through Twilio.' },
      { type: 'p', text: 'Please tell your emergency contact that you have added them, since they will receive these messages.' },
    ],
  },
  {
    id: 'google-user-data',
    title: 'Google user data',
    blocks: [
      { type: 'p', text: 'You can choose to sign in with Google. When you do, Google shares your name, email address and profile picture with us, based on the basic profile and email permissions you approve. We do not ask for access to your Gmail, contacts, calendar, Drive or any other Google data.' },
      { type: 'list', items: [
        'We use your email address to create your account, recognise you when you sign in, and contact you about your account.',
        'We use your name to fill in your driver name, which you can change.',
        'Your profile picture is kept with your sign in record by our sign in provider. We do not show it or use it for anything else.',
      ] },
      { type: 'p', text: 'We use Google user data only to sign you in and to create and run your account. We do not sell it, we do not use it for advertising, and we do not use it to train artificial intelligence models. We do not share it with anyone except the service providers listed in this policy that run sign in and hosting for us, when the law requires it, or when you ask us to.' },
      { type: 'p', text: 'DriverWatch\'s use and transfer of information received from Google APIs follows the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.' },
      { type: 'p', text: 'You can remove DriverWatch\'s access to your Google Account at any time in your [Google Account settings](https://myaccount.google.com/permissions). To delete the data we already hold, email info@driverwatch.tech.' },
    ],
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    blocks: [
      { type: 'p', text: 'We share personal information only with the service providers that help us run DriverWatch, and only what each one needs:' },
      { type: 'list', items: [
        'Supabase: sign in and our database (accounts, driver profiles, recording details and fleet data).',
        'Vercel: hosts the app and the server code that sends alerts and handles recordings.',
        'Cloudinary: stores recording videos.',
        'Twilio: sends WhatsApp alert messages and voice calls, and text messages for phone sign in.',
        'Google: Google sign in, and the form service that receives demo requests and waitlist sign ups from this website.',
        'GitHub Pages: hosts this website.',
        'OpenStreetMap services (Overpass, OpenStreetMap map tiles and OpenFreeMap): receive map positions from the app to look up speed limits and nearby emergency services and to draw maps.',
      ] },
      { type: 'p', text: 'Your emergency contact receives alerts as described above. If you drive for a company that uses the fleet dashboard, that company\'s managers can see the fleet information described above. They cannot see your driver app profile, your emergency contact or your recordings.' },
      { type: 'p', text: 'Our pages also load fonts and code from Google Fonts and public code libraries (jsDelivr, cdnjs and unpkg), and the product page plays a video hosted on Google Drive. These services receive your IP address and basic browser details when your browser loads them, as with any website.' },
      { type: 'p', text: 'We may disclose information if the law, a court or a public authority requires it, or to protect someone\'s life or safety.' },
    ],
  },
  {
    id: 'storage-and-retention',
    title: 'Where we store it and for how long',
    blocks: [
      { type: 'p', text: 'Some of our service providers store data on servers outside Rwanda. They handle it only to provide their service to us.' },
      { type: 'list', items: [
        'Account, profile and recordings: kept until you delete them or ask us to delete your account. You can delete recordings yourself in the app at any time.',
        'Fleet data: kept while the company uses the fleet dashboard, or until the company asks us to delete it.',
        'Demo requests, waitlist sign ups and emails: kept while we need them to reply to you and keep you updated, or until you ask us to remove them.',
      ] },
      { type: 'p', text: 'When you ask us to delete your account, we delete your account, profile and recordings, unless the law requires us to keep something.' },
    ],
  },
  {
    id: 'security',
    title: 'How we protect it',
    blocks: [
      { type: 'list', items: [
        'Data travels over encrypted HTTPS connections.',
        'Database access rules mean each account can only read its own profile and recordings.',
        'Secret server keys stay on our servers and are never sent to your browser.',
        'Fleet managers can only reach the data of their own company.',
      ] },
      { type: 'p', text: 'Recording videos are stored at long, hard to guess web addresses. Anyone who has the exact address of a recording could open it, so please do not share those addresses.' },
      { type: 'p', text: 'No system is perfectly secure. If we learn of a breach that affects your personal information, we will tell you and the relevant authority as the law requires.' },
    ],
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    blocks: [
      { type: 'p', text: 'Under Rwanda\'s Law No 058/2021 of 13/10/2021 relating to the protection of personal data and privacy, you have the right to:' },
      { type: 'list', items: [
        'ask what personal information we hold about you and get a copy;',
        'have wrong or incomplete information corrected;',
        'have your information deleted;',
        'object to or ask us to limit how we use it;',
        'withdraw your consent at any time, for example by turning off camera or location access.',
      ] },
      { type: 'p', text: 'You can change your driver profile and delete recordings yourself in the app. For anything else, including deleting your account, email info@driverwatch.tech from the address linked to your account. We may ask you to confirm who you are before we act on a request.' },
      { type: 'p', text: 'If you are not happy with how we handled your request, you can complain to the National Cyber Security Authority, which supervises personal data protection in Rwanda.' },
    ],
  },
  {
    id: 'children',
    title: 'Children',
    blocks: [
      { type: 'p', text: 'DriverWatch is made for drivers and businesses. It is not meant for anyone under 18, and we do not knowingly collect personal information from children. If you think a child has given us personal information, email info@driverwatch.tech and we will delete it.' },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    blocks: [
      { type: 'p', text: 'We will update this policy when our services or the law change. The date at the top shows when it last changed. If a change is significant, we will also tell account holders by email.' },
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    blocks: [
      { type: 'p', text: 'Auracle Stacks, operating DriverWatch. Kigali, Rwanda. Email: info@driverwatch.tech' },
    ],
  },
];

const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|([A-Za-z0-9._%+]+@[A-Za-z0-9.]+\.[A-Za-z]{2,})/g;

/**
 * Split a text string into plain and link segments.
 * Returns an array of { text } or { text, href }.
 */
export function splitLinks(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    if (m[1]) out.push({ text: m[1], href: m[2] });
    else out.push({ text: m[3], href: `mailto:${m[3]}` });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}
