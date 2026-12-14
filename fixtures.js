// Copy at four lengths for every template, used by fixtures.html (index.html?fixture=short|typical|long|over).
// "long" is about the most each layout is meant to hold; "over" goes past it on purpose, to show the fit checks.
// The typical event headline once lost its last words in Cohosts (see LAYOUTS.event.cohosts), so it stays here.
window.FIXTURES = {
  short: {
    event: { eyebrow: "Workshop", headline: "Builders night", pills: "Dec 12\nSan Francisco" },
    model: { eyebrow: "New:", title: "Qwen 4", headline: "Qwen 4 is live on DigitalOcean.", label: "Use it in:", pills: "Serverless Inference" },
    partner: { headline: "Now live", label: "Try it in:", pills: "App Platform" },
    speakers: [{ label: "Speaker", name: "Ana Li", title: "Engineer" }, { label: "Host", name: "Sam Ortiz", title: "Product" }],
    cohostLabel: "With",
  },
  typical: {
    event: { eyebrow: "Inference summit · Open stage", headline: "Deploy open models on GPU Droplets", pills: "Friday, November 13\n11:40 a.m. to 12:00 p.m.\nFort Mason, San Francisco" },
    model: { eyebrow: "Now available:", title: "Claude Fable 5.2", headline: "Claude Fable 5.2 is now available on DigitalOcean Serverless Inference.", label: "Access the new model via:", pills: "Serverless Inference\nInference Router\nModel Synthesis\nEvaluations" },
    partner: { headline: "Now on\nDigitalOcean", label: "Available through:", pills: "Serverless Inference\nInference Router" },
    speakers: [{ label: "Speaker", name: "Priya Raman", title: "Inference Engineer, DigitalOcean" }, { label: "Featured speaker", name: "Jordan Lee", title: "Head of AI Platform" }],
    cohostLabel: "Cohosted with",
  },
  long: {
    event: { eyebrow: "Developer summit · Hands-on workshop", headline: "Deploy open-source models on GPU Droplets in under ten minutes", pills: "Wednesday, November 11, 2026\n10:30 a.m. to 12:00 p.m. PT\nMoscone West, San Francisco\nFree with registration" },
    model: { eyebrow: "Now available on DigitalOcean:", title: "Llama 3.3 70B Instruct", headline: "Llama 3.3 70B Instruct is now available on DigitalOcean.\n\nRun it on Serverless Inference with the same API you already use for other open models.", label: "Access the new model via:", pills: "Serverless Inference\nInference Router\nModel Synthesis\nEvaluations\nBatch Inference" },
    partner: { headline: "Credits for AI startups", label: "Apply through Hatch:", pills: "GPU Droplets\nServerless Inference\nArchitecture support" },
    speakers: [{ label: "Instructor", name: "Alexandra Okafor", title: "Principal Solutions Architect, AI" }, { label: "Featured speaker", name: "Raj Subramanian", title: "VP of Product, Inference" }],
    cohostLabel: "Cohosted with our partners",
  },
  over: {
    event: { eyebrow: "KubeCon + CloudNativeCon North America · Hands-on workshop and happy hour", headline: "Join us at KubeCon + CloudNativeCon North America for a hands-on workshop: deploy open-source LLMs on GPU Droplets in under 10 minutes", pills: "Wednesday, November 11, 2026\n10:30 a.m. to 12:00 p.m. PT\nBooth 1234, Salt Palace Convention Center, Salt Lake City\nFree with registration\nLimited seats" },
    model: { eyebrow: "Now available on DigitalOcean Serverless Inference:", title: "Llama 3.3 70B Instruct Turbo Preview", headline: "Llama 3.3 70B Instruct Turbo is now available on DigitalOcean Serverless Inference, Inference Router and Batch Inference.\n\nRun reasoning workloads with no infrastructure to manage, pay-per-token pricing, and the same simple API you already use for other open models. Get started in minutes with the quickstart and the sample notebooks.", label: "Access the new model through any of these products:", pills: "Serverless Inference\nInference Router\nModel Synthesis\nEvaluations\nBatch Inference\nKnowledge Bases\nAgent Platform" },
    partner: { headline: "Credits and hands-on support for AI startups", label: "Apply through the Hatch startup program today:", pills: "Startup credits\nGPU Droplets\nServerless Inference\nArchitecture support\nPriority onboarding\nCo-marketing" },
    speakers: [{ label: "Featured speaker and instructor", name: "Dr. Alexandra Montgomery-Okafor", title: "Principal Solutions Architect, AI Infrastructure and Developer Experience" }, { label: "Featured speaker", name: "Rajagopalan Subramanian", title: "Chief Product and Technology Officer" }],
    cohostLabel: "Cohosted with our ecosystem partners and friends",
  },
  // One of each kind of problem, for showing the fit checks: index.html?fixture=demo#event/speakers.
  // The eyebrow runs off the post, the venue pill is too wide and reaches the margin, speaker 1's role runs into
  // speaker 2's photo, speaker 1's title needs a third line, and the headline is over 72 characters.
  // Shortening the eyebrow turns Download back on; shortening the rest clears every warning.
  demo: {
    event: { eyebrow: "Inference Summit 2026 · Hands-on workshop, demos and happy hour on the roof", headline: "Deploy open-source LLMs on GPU Droplets in under 10 minutes, then stay for drinks with the team", pills: "Wednesday, November 11\n6:00 to 9:00 p.m. PT\nThe Foundry, 140 Pier Street, San Francisco, CA 94107" },
    speakers: [{ label: "Workshop instructor and host", name: "Alexandra Montgomery-Okafor", title: "Principal Solutions Architect, AI Infrastructure" }, { label: "Featured speaker", name: "Raj Subramanian", title: "VP of Product" }],
  },
};
