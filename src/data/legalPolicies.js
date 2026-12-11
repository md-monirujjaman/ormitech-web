// Public legal copy for the marketing site. Statements about the product describe what the OrmiTech platform does today.
// Text in [[double brackets]] is a fact only the business owner can supply; LegalDocument renders it highlighted.
const updated = "11 December 2026";
const updatedISO = "2026-12-11";
const section = (id, heading, ...blocks) => ({ id, heading, blocks });
const p = text => ({ p: text });
const list = (...ul) => ({ ul });
const ul = list;
const ol = (...items) => ({ ol: items });
const link = (href, label) => ({ link: { href, label } });

export const privacyDocument = {
  slug: "/privacy",
  eyebrow: "Legal · Privacy",
  title: "Privacy Policy",
  description: "How OrmiTech handles information on its website and in its WhatsApp, Messenger, Instagram and website-chat platform, including AI replies, cookies and your choices.",
  updated,
  updatedISO,
  intro: "OrmiTech is a platform that lets businesses manage customer conversations from WhatsApp, Facebook Messenger, Instagram and website chat in one shared inbox, with optional AI-assisted replies and human handover. This policy explains what information we handle when you visit our website or use the platform, why, who it is shared with, and the choices you have.",
  sections: [
    section("who-we-are", "1. Who we are and how to contact us",
      p("OrmiTech (also known as OrmiTech IT) provides the platform and operates this website. [[Owner required: registered legal entity name]]"),
      p("Office: Khulna Sadar, Khulna 9100, Bangladesh. Privacy and data requests: support@ormitechit.com. General contact: the Contact page and contact@ormitechit.com."),
      link("/contact", "Go to the Contact page")
    ),
    section("roles", "2. Our role and your business's role",
      p("For visitors to this website and for the people who create OrmiTech accounts, OrmiTech decides how the information is used."),
      p("For messages and customer records that a business connects to OrmiTech or receives through it, the business decides what is collected and why, and OrmiTech processes that information on the business's behalf to run the service. If you are a customer who messaged a business that uses OrmiTech, that business is your first point of contact for questions about your messages."),
      p("A business is responsible for its own customer notices, consent and message content, and for following the rules of the channels it connects.")
    ),
    section("information", "3. Information we handle",
      { sub: "On this website" },
      ul("Page-view information, only if you allow analytics (see Cookies and similar technologies below).", "If you use the contact form: the name, email, optional company and phone number, subject and message you type.", "Blog images load from Cloudinary, which receives ordinary connection information such as your IP address when an image is requested."),
      { sub: "Account holders and team members" },
      ul("Name, sign-in email, workspace and business details, the team members you invite, settings, and records of actions taken in the workspace."),
      { sub: "From channels a business connects" },
      ul(
        "WhatsApp: the WhatsApp Business Account ID, phone number ID and display number, the messages exchanged (text, media, timestamps, delivery status), and the sender's phone number and profile name as WhatsApp provides them.",
        "Messenger and Instagram: the page or account identifiers, and the messages and sender identifiers those platforms deliver.",
        "Website chat: the messages a visitor types and details they choose to share, and, only if the visitor allowed analytics, the pages opened with the chat installed."
      ),
      { sub: "Information a business adds" },
      ul("Contacts, leads, orders and delivery details, products, knowledge documents, saved replies and files."),
      { sub: "Access tokens" },
      p("When a business connects a channel, the platform issues an access token. We store it encrypted and use it only to send and receive messages for that business's workspace.")
    ),
    section("whatsapp", "4. WhatsApp Business Platform, Cloud API and Embedded Signup",
      p("A business connects its own WhatsApp number from the Channels page in OrmiTech using Meta's Embedded Signup. A Meta window opens, the business signs in with Facebook, chooses or creates its WhatsApp Business Account and phone number, and approves access for OrmiTech. OrmiTech does not see the business's Facebook password."),
      p("After approval, OrmiTech registers the number, subscribes the account to OrmiTech's webhook, and receives incoming messages and delivery statuses through Meta's WhatsApp Business Platform (Cloud API). Replies are sent through the same API. Each WhatsApp number can be connected to only one OrmiTech workspace, and its messages are shown only to that workspace's team."),
      p("WhatsApp messaging is subject to Meta's rules, including message templates and the 24-hour customer-service window. A business can disconnect a channel at any time; see Retention and deletion below for what that does and does not remove."),
      link("/whatsapp", "How WhatsApp works with OrmiTech")
    ),
    section("ai", "5. AI processing",
      p("When a business turns on AI features, a customer's message, recent conversation context and the business's configured instructions, product and knowledge information may be sent to an AI model to draft or send a reply, identify intent or extract order details. These requests go through an AI gateway (OpenRouter) to the AI model provider selected for the service. Each provider processes a request under its own terms."),
      p("AI output can be inaccurate or inappropriate. Businesses configure and review their automations, can switch AI off, and can hand any conversation to a person at any time.")
    ),
    section("human-support", "6. Human handover and support",
      p("AI replies can be handed over to the business's own team, who read and answer conversations from the shared inbox. People who are invited to a workspace can see the conversations that the workspace's roles and settings allow."),
      p("OrmiTech staff may access workspace information when needed to provide support or to investigate a problem the account holder reports.")
    ),
    section("sharing", "7. Who we share information with",
      p("Information is visible to a workspace's authorized team members. We share it with service providers only as needed to run the service, including: Meta (WhatsApp, Messenger and Instagram); the AI gateway and model providers described above; Cloudflare (network protection, and file storage where enabled); our hosting and email-delivery providers; and, on this website only, Google Analytics (if you allow it) and Cloudinary."),
      p("We may also disclose information when the law requires it, to address abuse or security risks, or as part of a business transfer. We do not sell personal information. OrmiTech does not sell a business's products, process its customers' payments or deliver its orders; those remain the business's own relationships with its customers and providers.")
    ),
    section("cookies", "8. Cookies and similar technologies",
      p("When you first visit, we ask for your choice. You can change or withdraw it at any time with “Cookie Settings” in the website footer. Closing the banner is not consent. Nothing optional runs before you allow it, and if you choose Reject All it does not run."),
      { sub: "Strictly necessary (always on)" },
      ul(
        "ormitech_cookie_consent (browser storage): remembers your cookie choice, its version and the date it was made.",
        "A short-lived entry in your browser's session storage that remembers you closed a site announcement during the current visit.",
        "If you start a chat with us, the chat window keeps your conversation details in your browser so you can continue it."
      ),
      { sub: "Analytics (only if you allow it)" },
      ul(
        "Google Analytics 4 (Google): measures page views. It sets first-party cookies named _ga and _ga_ followed by an identifier, and Google receives your IP address and browser details.",
        "The OrmiTech chat window's visitor statistics: which pages are opened and for how long, using a random identifier stored in your browser (ormitech_vid_…). If you allow analytics while the page is open, this begins from your next page load."
      ),
      { sub: "Marketing" },
      p("We do not use marketing or advertising cookies."),
      { sub: "Maps" },
      p("The Contact page shows our office on Google Maps only after you select “Load Google Map”. Loading it connects your browser to Google, which may set its own cookies under Google's policies."),
      p("If you withdraw analytics consent we remove the analytics cookies and identifiers named above that this website can reach and reload the page without the analytics scripts. Your browser settings can also block or clear cookies.")
    ),
    section("retention", "9. Retention and deletion",
      p("We keep workspace information while the workspace is active. We do not currently publish fixed retention periods for messages, logs or backups."),
      p("Disconnecting a channel deletes the access token stored for it and stops OrmiTech from sending through it; conversations that already arrived stay in the inbox. Closing (“deleting”) a workspace locks it and signs everyone out, but it does not erase the workspace's data: the data is kept and an administrator can restore it. Removing the data itself is done on request, as described on the Data Deletion page. We do not currently provide an automatic erasure tool, and no deletion happens automatically when someone removes the OrmiTech app inside Meta."),
      p("Copies held by Meta, Google or other providers, and messages already delivered to people, are not removed by deleting information from OrmiTech."),
      link("/data-deletion", "Read the Data Deletion Instructions")
    ),
    section("security", "10. Security",
      p("What we can verify today: channel access tokens are stored encrypted; webhook messages from Meta are checked with a cryptographic signature before they are accepted; each workspace's data is separated from other workspaces, and access within a workspace depends on the user's role."),
      p("No online service can promise perfect security. To report a suspected security problem or unauthorized access, email support@ormitechit.com.")
    ),
    section("transfers", "11. International processing",
      p("OrmiTech is based in Bangladesh. Meta, Google, Cloudflare, the AI providers and our other providers may process information in other countries under their own terms.")
    ),
    section("rights", "12. Your choices and rights",
      p("Depending on where you live and applicable law, you may ask to access, correct or delete your information, object to or restrict processing, or withdraw consent. Email support@ormitechit.com. We may need to verify who you are before acting, and some rights have legal exceptions. If your information is in a business's workspace, that business may need to act on your request, and we will tell you if so."),
      p("You can change your cookie choice at any time with Cookie Settings in the footer.")
    ),
    section("children", "13. Children",
      p("OrmiTech is a business service and is not directed to children. If you believe a child's information was submitted to a business that uses OrmiTech, contact that business, or email us.")
    ),
    section("changes", "14. Changes to this policy",
      p("We update the date above when this policy changes. If a change materially affects how information is handled, we will notify account holders in the service or by email. If a change alters the cookies we use, we will ask for your cookie choice again.")
    )
  ]
};

export const termsDocument = {
  slug: "/terms",
  eyebrow: "Legal · Terms",
  title: "Terms & Conditions",
  description: "The terms for accessing OrmiTech's AI-assisted customer communication, messaging and business automation software.",
  updated,
  updatedISO,
  intro: "These Terms & Conditions govern access to the OrmiTech website and software services. If you use OrmiTech for a business, you confirm that you can accept these terms on its behalf.",
  sections: [
    section("acceptance", "1. Acceptance and definitions",
      p("By creating an account, connecting a channel or using the service, you agree to these terms and the Privacy Policy. “OrmiTech,” “we” and “us” mean OrmiTech (also known as OrmiTech IT), the provider of the OrmiTech service. [[Owner required: registered legal entity name]] “You” means the individual or business using it. “Client” means a business workspace customer. “End user” means a client’s customer who communicates with that client through a connected channel."),
      p("If you do not agree, do not use the service. If you accept for an organization, you represent that you have authority to bind it.")
    ),
    section("service", "2. The OrmiTech service",
      p("OrmiTech is a SaaS software platform for customer communication and business automation. Depending on the features available to your account, it can bring website chat, Facebook Messenger, Instagram and WhatsApp Business conversations into a shared workspace, support AI-assisted or automated replies, and help organize leads, customer information, orders and workflows."),
      p("Features and integrations may vary by plan, account, location and third-party availability. OrmiTech provides the software and automation layer; it is not the client's product seller, marketplace, payment processor, courier, delivery company or fulfillment provider.")
    ),
    section("eligibility", "3. Eligibility and accounts",
      p("You must be able to enter a binding agreement under the laws that apply to you and use the service for business purposes. Provide accurate account information, keep it current and maintain the security of your sign-in details. You are responsible for activity under your account. Report suspected unauthorized access to support@ormitechit.com."),
      p("You are responsible for assigning suitable access to your team and removing access when it is no longer needed. Do not share credentials or access a workspace without authorization.")
    ),
    section("client-responsibilities", "4. Client responsibilities",
      p("The client controls its business relationship with its customers and is responsible for its own products and services, pricing, claims, customer communications, orders, payment collection, taxes, fulfillment, shipping, courier relationships and delivery contracts."),
      p("The client is also responsible for the content and instructions it provides, customer consent and notices, its use of customer data, the configuration and review of automations, and compliance with laws and third-party platform rules that apply to its business. OrmiTech does not take on those responsibilities by processing a message or facilitating a workflow.")
    ),
    section("acceptable-use", "5. Acceptable use",
      p("Use OrmiTech only for lawful business purposes and in accordance with these terms and the rules of connected services. You must not use the service to send unlawful or unsolicited messages, deceive or harass people, infringe another party's rights, compromise accounts or systems, bypass security controls, disrupt other users, or access information you are not authorized to use."),
      p("You must not reverse engineer or misuse the service except to the extent a restriction is prohibited by law. We may investigate suspected misuse and take proportionate action to protect users, the service or third parties.")
    ),
    section("ai", "6. AI services and automated output",
      p("AI-generated or automated content may be inaccurate, incomplete, outdated or inappropriate for a particular person or situation. OrmiTech does not guarantee that AI output will be accurate, complete, current or suitable. Review outputs where accuracy matters, give the system appropriate business instructions, and provide a human handoff where needed."),
      p("The client remains responsible for its business decisions, customer commitments and messages sent through its workspace, including messages generated or sent automatically. The client must test and monitor workflows and promptly adjust or disable automation that does not meet its requirements.")
    ),
    section("orders-delivery", "7. Orders, payments and delivery workflows",
      p("OrmiTech may help a client collect order details in a conversation, record those details or automate a workflow involving a payment or delivery provider. Those capabilities are tools for the client's operations. The client remains responsible for the goods or services, order acceptance, prices, payment account, collection of funds, taxes, fulfillment and customer service."),
      p("If the software connects to a courier or delivery provider, it only facilitates the configured information exchange. The client maintains its relationship with that provider and is responsible for delivery arrangements, charges and performance. OrmiTech does not become a payment merchant, courier or fulfillment provider by enabling the workflow.")
    ),
    section("plans", "8. Plans, fees and billing",
      p("The website shows plan descriptions and prices. Those descriptions alone do not create a paid subscription; where you buy a plan, the price and payment terms presented to you when you subscribe apply."),
      p("WhatsApp messages are charged by Meta under Meta's pricing. Unless OrmiTech tells you otherwise in writing, a business pays Meta directly for its WhatsApp Business Platform usage.")
    ),
    section("third-parties", "9. Third-party services and integrations",
      p("Where you connect a third-party service, you are responsible for maintaining the required third-party accounts and permissions and for complying with that service's rules. Third parties may change APIs, permissions, policies, limits or features; restrict or suspend accounts; experience outages; or discontinue a service. These events can affect connected OrmiTech features. The third party's terms also apply to your use of its service. OrmiTech will make reasonable efforts to address service issues within its control."),
      p("WhatsApp: using WhatsApp through OrmiTech requires a WhatsApp Business Account and compliance with Meta's WhatsApp Business terms and policies, including customer opt-in, message templates and the 24-hour customer-service window. Meta may restrict or disable a WhatsApp account independently of OrmiTech. See how WhatsApp works with OrmiTech."),
      link("/whatsapp", "How WhatsApp works with OrmiTech")
    ),
    section("content-ip", "10. Client content and intellectual property",
      p("As between OrmiTech and the client, the client retains its rights in content and data it or its customers submit to the service. The client gives OrmiTech permission to host, process, transmit and display that content as reasonably needed to provide, secure and support the service, including routing messages and running features the client enables."),
      p("OrmiTech and its licensors retain rights in the software, service, documentation, names and marks. OrmiTech grants the client a limited, non-exclusive, non-transferable right to use the service for its business while access is authorized. If you send feedback, OrmiTech may use it to improve the service without restriction or payment, provided it does not identify you publicly without permission.")
    ),
    section("availability", "11. Availability, maintenance and changes",
      p("OrmiTech works to operate the service but does not promise uninterrupted availability or a specific response time unless a separate written service commitment says otherwise. Maintenance, technical issues, security events and third-party changes may affect availability."),
      p("We may update or change features as the service develops. We will use reasonable efforts to communicate material changes that significantly affect how a client uses the service.")
    ),
    section("security", "12. Security",
      p("Channel access tokens are stored encrypted, webhook messages from Meta are checked with a cryptographic signature, and workspace data is separated by workspace and role. No method of transmission or storage can be guaranteed completely secure. You are responsible for protecting your credentials and managing your workspace's access. Report suspected unauthorized access to support@ormitechit.com.")
    ),
    section("suspension", "13. Suspension and termination",
      p("You can disconnect channels at any time, and the workspace owner can close the workspace under Settings, Workspaces. Closing a workspace locks it and signs everyone out; it does not erase its data, which is handled under the Data Deletion Instructions."),
      p("OrmiTech may suspend or restrict access where reasonably necessary to address a breach of these terms, a security or service risk, a legal requirement, or a restriction imposed by a connected platform. Where reasonably practicable, we will tell you why. Before service access ends, export any information you need."),
      link("/data-deletion", "Read the Data Deletion Instructions")
    ),
    section("disclaimers", "14. Disclaimers",
      p("To the extent permitted by applicable law, the service is provided on an “as available” basis, without a promise that it will be uninterrupted, error-free or meet every business requirement. Nothing in these terms excludes a warranty or right that cannot lawfully be excluded.")
    ),
    section("law-disputes", "15. Governing law and disputes",
      p("[[Owner required: governing law and the courts or process for disputes]]")
    ),
    section("changes", "16. Changes to these terms",
      p("We may revise these terms as the service changes. We will update the date above and use reasonable efforts to notify clients of material changes. Continued use after a revised version takes effect may constitute acceptance where permitted by applicable law.")
    ),
    section("severability", "17. General terms",
      p("If a provision is unenforceable, the remaining provisions continue to apply to the extent permitted by law. These terms and any written order governing the service form the agreement about the service, subject to any mandatory rights that apply. A failure to enforce a provision is not a waiver of it. Neither party may transfer these terms except as part of a permitted business transfer or with the other party's consent.")
    ),
    section("contact", "18. Contact",
      p("Questions about these terms: support@ormitechit.com, or the Contact page. Office: Khulna Sadar, Khulna 9100, Bangladesh. [[Owner required: registered legal entity name]]"),
      link("/contact", "Go to the Contact page")
    )
  ]
};

export const dataDeletionDocument = {
  slug: "/data-deletion",
  eyebrow: "Legal · Privacy",
  title: "Data Deletion Instructions",
  description: "How to disconnect a channel, close a workspace and ask OrmiTech to delete your data, and what each step does and does not remove.",
  updated,
  updatedISO,
  intro: "A business controls the customer records in its OrmiTech workspace, and OrmiTech processes them on its behalf. This page explains what you can do yourself, how to ask us to delete data, and what each option does and does not remove.",
  sections: [
    section("self-service", "1. What you can do yourself (workspace owners and admins)",
      ol(
        "Disconnect or remove a channel: open Channels, choose the channel, then Disconnect or Remove. The access token stored for that channel is deleted and OrmiTech stops sending through it. Conversations that already arrived stay in the inbox.",
        "Delete individual items: messages, products, files, saved replies, knowledge items and similar records can be deleted from the dashboard.",
        "Close the workspace (owner only): open Settings, then Workspaces, then Delete workspace, and confirm with the workspace name and your password. Everyone is signed out and the workspace can no longer be opened."
      ),
      { note: "Closing a workspace locks it; it does not erase its data. The data is kept and an administrator can restore it. To have the data itself removed, send a deletion request (section 3)." }
    ),
    section("meta-access", "2. Ending OrmiTech's access in Meta",
      p("Disconnecting a channel in OrmiTech deletes the stored token and stops OrmiTech sending messages. OrmiTech does not currently remove its subscription to your WhatsApp Business Account's webhooks at Meta when you disconnect. To end OrmiTech's access completely at Meta's side, also remove the OrmiTech app from the connected apps or business integrations in your Meta business settings."),
      p("OrmiTech does not currently provide an automatic data-deletion callback to Meta. Removing the app in Meta does not by itself delete information held by OrmiTech; use the request below.")
    ),
    section("request", "3. Ask OrmiTech to delete your data",
      p("Email support@ormitechit.com with the subject “Data deletion request” and include:"),
      ul(
        "Your name and the sign-in email of the account, or the phone number or social account you used to message a business (for WhatsApp, include the country code).",
        "The business or workspace name, if you know it.",
        "What you want deleted: a whole workspace, or specific conversations or contact details."
      ),
      p("Do not send passwords or one-time codes."),
      p("We may ask you to confirm that you control the account or number before we act. Workspace requests must come from the workspace owner's sign-in email. We will reply by email, tell you what we are able to delete and how, and tell you if the business that controls the records must act."),
      p("Deleting your data from OrmiTech's systems is carried out by our team on request; it is not an instant, automatic action. [[Owner required: completion timeline and how backups are handled]]")
    ),
    section("customers", "4. If you are a customer who messaged a business",
      p("Contact the business first. It controls your conversation and decides how it is handled. You can also email us at support@ormitechit.com with the business name and the number or account you used; we will tell you whether we can act directly or whether the business must.")
    ),
    section("remaining", "5. What may remain",
      ul(
        "Copies held by Meta (WhatsApp, Messenger, Instagram), Google or other providers. Use their own privacy controls for those copies.",
        "Messages that were already delivered to people.",
        "Information we must keep to meet a legal duty, for security or abuse prevention, or to show that a request was handled."
      )
    ),
    section("contact", "6. Contact",
      p("Data deletion and privacy requests: support@ormitechit.com. Office: Khulna Sadar, Khulna 9100, Bangladesh."),
      link("/privacy", "Read the Privacy Policy")
    )
  ]
};

export const whatsappDocument = {
  slug: "/whatsapp",
  eyebrow: "Integrations · WhatsApp",
  title: "WhatsApp with OrmiTech",
  description: "How a business connects its WhatsApp number to OrmiTech through the WhatsApp Business Platform (Cloud API) and Embedded Signup, what data is processed, and how AI replies and human handover work.",
  updated,
  updatedISO,
  intro: "OrmiTech connects a business's WhatsApp Business number to a shared team inbox. Customers message the business on WhatsApp; the business's team and, if the business turns it on, an AI assistant answer from OrmiTech. This page explains how that works and what happens to the data.",
  sections: [
    section("what-it-is", "1. What the integration does",
      p("OrmiTech uses Meta's WhatsApp Business Platform (Cloud API) to receive a business's WhatsApp messages and to send its replies. Messages appear in the business's OrmiTech inbox next to its Messenger, Instagram and website-chat conversations, where the team can answer, assign and track them, and where leads and orders can be recorded.")
    ),
    section("connect", "2. How a business connects (Embedded Signup)",
      ol(
        "In OrmiTech, open Channels and choose WhatsApp.",
        "A Meta window (Embedded Signup) opens. The business signs in with Facebook, chooses or creates its WhatsApp Business Account and phone number, and approves access for OrmiTech. OrmiTech does not see the business's Facebook password.",
        "OrmiTech checks that the chosen number belongs to that WhatsApp Business Account, registers the number, and subscribes the account to OrmiTech's webhook.",
        "Incoming messages and delivery statuses start arriving in the business's inbox."
      ),
      p("Each WhatsApp number can be connected to only one OrmiTech workspace, and its messages are visible only to that workspace's team.")
    ),
    section("data", "3. Data processed",
      ul(
        "The WhatsApp Business Account ID, phone number ID and display number.",
        "Messages sent and received: text, media, timestamps and delivery status, together with the sender's phone number and profile name as WhatsApp provides them.",
        "The access token issued when the business connects, stored encrypted and used only to send and receive that business's messages.",
        "Contact, lead and order details the business or its customers add in conversations."
      ),
      p("OrmiTech processes this on the business's behalf. The business decides what it collects from its customers; see the Privacy Policy for roles, providers and rights."),
      link("/privacy", "Read the Privacy Policy")
    ),
    section("ai-human", "4. AI replies and human handover",
      p("If the business turns on AI, the customer's message, recent conversation context and the business's own instructions, products and knowledge may be sent through an AI gateway (OpenRouter) to an AI model, which drafts or sends a reply. AI can be wrong, so businesses configure and review it, and can switch it off."),
      p("A conversation can be handed to a person on the business's team at any time. The team then reads and replies from the shared inbox. OrmiTech staff may access a workspace only when needed to provide support or investigate a reported problem.")
    ),
    section("rules", "5. WhatsApp rules that apply",
      p("WhatsApp messaging is subject to Meta's WhatsApp Business terms and policies, including customer opt-in, message templates and the 24-hour customer-service window. Meta charges for WhatsApp Business Platform messages under its own pricing, and Meta can restrict or disable a WhatsApp account independently of OrmiTech. Businesses are responsible for their own customer consent and message content.")
    ),
    section("control", "6. Disconnecting and deleting",
      p("A business can disconnect WhatsApp at any time in Channels. That deletes the stored access token and stops OrmiTech from sending through the number; existing conversations stay in the inbox. To end OrmiTech's access completely at Meta's side, also remove the OrmiTech app from your Meta business integrations. To have stored data deleted, follow the Data Deletion Instructions."),
      link("/data-deletion", "Read the Data Deletion Instructions")
    ),
    section("contact", "7. Questions",
      p("support@ormitechit.com or the Contact page. Office: Khulna Sadar, Khulna 9100, Bangladesh."),
      link("/contact", "Go to the Contact page")
    )
  ]
};
