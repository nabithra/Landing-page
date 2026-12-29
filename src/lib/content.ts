export const promiseItems = [
  "Answers after the shutter comes down",
  "A conversation, not a “press 1” menu",
  "You stay the owner. Always.",
] as const;

export const painCards = [
  {
    number: "01",
    icon: "message" as const,
    title: "“Price please?” For the fiftieth time today.",
    body: "The same questions keep coming. Your fitting time keeps going.",
  },
  {
    number: "02",
    icon: "clock" as const,
    title: "They messaged at 10 pm. You saw it at 10 am.",
    body: "By morning, they may already have paid the shop that answered first.",
  },
  {
    number: "03",
    icon: "bag" as const,
    title: "“I’ll buy it tomorrow.” Then silence.",
    body: "Interested customers slip away when nobody is there to follow up.",
  },
] as const;

export const agentCards = [
  {
    eyebrow: "THE SHOP KEEPER",
    icon: "bag" as const,
    title: "Every “is this available?” gets an answer.",
    body: "Shares your collection, checks sizes, and explains prices. So a ready buyer does not become a missed sale while you are with someone else.",
    tag: "Sales & product enquiries",
  },
  {
    eyebrow: "THE CASHIER",
    icon: "card" as const,
    title: "From “I love it” to “I’ll take it.”",
    body: "Shares your payment link and follows up gently. The conversation keeps moving, without the awkward chasing.",
    tag: "Payments & follow-ups",
  },
  {
    eyebrow: "THE PICKUP BUDDY",
    icon: "bell" as const,
    title: "The sale is not the end of the care.",
    body: "Sends order updates, alteration reminders, and pickup messages. Your customer still feels looked after after they pay.",
    tag: "Updates & reminders",
  },
] as const;

export const demoPoints = [
  {
    number: "1",
    title: "Show the piece, don’t just describe it.",
    body: "Share product details from your own collection, in the chat they already opened.",
  },
  {
    number: "2",
    title: "Make the next step obvious.",
    body: "Guide a ready customer from enquiry to payment, without a menu or a delay.",
  },
  {
    number: "3",
    title: "Don’t let “I’ll come tomorrow” go cold.",
    body: "Follow up with a timely pickup reminder, so the sale actually walks back in.",
  },
] as const;

export const sampleCollection = [
  {
    src: "/samples/sample-silk-saree.webp",
    width: 800,
    height: 800,
    title: "Silk saree",
    alt: "Sample photo of a folded maroon silk saree with a gold border.",
  },
  {
    src: "/samples/sample-teal-blouse.webp",
    width: 800,
    height: 800,
    title: "Embroidered blouse",
    alt: "Sample photo of a teal blouse with gold embroidery.",
  },
  {
    src: "/samples/sample-kurti-set.webp",
    width: 720,
    height: 720,
    title: "Cotton kurti set",
    alt: "Sample photo of an ivory printed cotton kurti set.",
  },
] as const;

export const videoHighlights = [
  "New arrivals, shared in the chat",
  "Helpful answers to product questions",
  "A clear next step for your customer",
] as const;

export const setupSteps = [
  {
    number: "1",
    title: "Tell us how your shop actually talks",
    body: "Share your collection, the questions you hear every day, and the way you like to speak to customers.",
  },
  {
    number: "2",
    title: "See the replies before a customer does",
    body: "We walk through sample conversations and fine-tune the tone with you, including English, Tamil, or Tanglish.",
  },
  {
    number: "3",
    title: "Get the routine chats off your phone",
    body: "Your agent handles the repeat questions. You step in whenever the conversation needs the owner.",
  },
] as const;

export const beforeItems = [
  "Replying to the same questions again and again",
  "Enquiries waiting while you’re with a customer",
  "Remembering every follow-up on your own",
  "Your shop closes. The messages don’t.",
] as const;

export const afterItems = [
  "Routine questions handled by your assistant",
  "A helpful first reply, even when you’re busy",
  "Thoughtful payment and pickup reminders",
  "You take over for the moments that matter.",
] as const;

export const faqs = [
  {
    question: "Will it sound like a robot?",
    answer:
      "Your agent is shaped around your boutique’s tone, collection, and frequently asked questions. It uses friendly, natural language. The conversation on this page is an illustration, not a real customer chat.",
  },
  {
    question: "Can I still talk to my customers myself?",
    answer:
      "Yes. You stay in control and can take over whenever a conversation needs a personal touch. The agent supports your shop. It does not replace your relationship with your customers.",
  },
  {
    question: "Do I need a new WhatsApp number?",
    answer:
      "Pick a time that suits you and tell us about your current setup. We’ll explain the available connection options and whether your existing number can be used before you change anything.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "Your product photos, prices, size information, shop timings, and answers to common questions. We’ll walk through your requirements and confirm the setup steps with you.",
  },
  {
    question: "Does it support Tamil and Tanglish?",
    answer:
      "We can discuss English, Tamil, and Tanglish for your boutique. We’ll show you sample replies so you can check the tone and language before an agent speaks with your customers.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Pricing depends on your boutique’s requirements and messaging setup. Tell us about your shop on the call, and we’ll explain the scope and cost before you commit.",
  },
] as const;

export const questionMarquee = [
  "Price please?",
  "Is this available?",
  "Do you have size L?",
  "Can you send more photos?",
  "When can I pick it up?",
] as const;

export const lookbookShots = [
  {
    src: "/kit/saree.webp",
    width: 560,
    height: 560,
    alt: "Folded maroon silk saree with a gold border.",
  },
  {
    src: "/kit/blouse.webp",
    width: 560,
    height: 560,
    alt: "Teal embroidered blouse on a wooden hanger.",
  },
  {
    src: "/kit/hero-phone.webp",
    width: 420,
    height: 747,
    alt: "Phone showing boutique saree photos in a WhatsApp chat.",
  },
  {
    src: "/samples/sample-aari-blouse.webp",
    width: 720,
    height: 720,
    alt: "Close-up of gold aari embroidery on a magenta blouse.",
  },
  {
    src: "/kit/kurti.webp",
    width: 560,
    height: 560,
    alt: "Pink embroidered kurti set on a mannequin.",
  },
] as const;

export const offerItems = [
  "A live look at how a boutique agent talks on WhatsApp",
  "Sample replies shaped around a shop like yours",
  "A clear explanation of setup, number options, and cost",
  "An honest no if an agent should not handle that conversation",
] as const;
