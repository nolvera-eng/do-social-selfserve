// Copy at four lengths for every template, used by fixtures.html (index.html?fixture=short|typical|long|over).
// "long" is about the most each layout is meant to hold; "over" goes past it on purpose, to show the fit checks.
// The typical event headline once lost its last words in Cohosts (see LAYOUTS.event.cohosts), so it stays here.
// Products, companies and people here are made up.
window.FIXTURES = {
  short: {
    event: { eyebrow: "Workshop", headline: "Builders night", pills: "Dec 12\nSan Francisco" },
    model: { eyebrow: "New:", title: "Qwen 4", headline: "Qwen 4 is live on DigitalOcean.", label: "Use it in:", pills: "Serverless Inference" },
    partner: { headline: "Now live", label: "Try it in:", pills: "App Platform" },
    product: { eyebrow: "New", headline: "Logs, faster", body: "Search everything.", terminal: "doctl apps logs\nok" },
    customer: { eyebrow: "Customer", quote: "It just works.", person: "Ana Li\nCTO, Example", stat: "2×", statLabel: "faster", bars: "" },
    data: { eyebrow: "", headline: "Model D wins", note: "", bars: "* Model D | 92%\nModel A | 88%", axisFrom: "", axisLabel: "", source: "Source: sample data" },
    speakers: [{ label: "Speaker", name: "Ana Li", title: "Engineer" }, { label: "Host", name: "Sam Ortiz", title: "Product" }],
    cohostLabel: "With",
  },
  typical: {
    event: { eyebrow: "Inference summit · Open stage", headline: "Deploy open models on GPU Droplets", pills: "Friday, November 13\n11:40 a.m. to 12:00 p.m.\nFort Mason, San Francisco" },
    model: { eyebrow: "Now available:", title: "Claude Fable 5.2", headline: "Claude Fable 5.2 is now available on DigitalOcean Serverless Inference.", label: "Access the new model via:", pills: "Serverless Inference\nInference Router\nModel Synthesis\nEvaluations" },
    partner: { headline: "Now on\nDigitalOcean", label: "Available through:", pills: "Serverless Inference\nInference Router" },
    product: { eyebrow: "Public preview", headline: "Run agents next to your app", body: "Your code, data and models on one platform.", terminal: "doctl apps create --spec .do/app.yaml\nBuilding app… done\nLive at sample-app.ondigitalocean.app" },
    customer: { eyebrow: "Customer story", quote: "Moving inference to DigitalOcean let a small team ship features instead of managing GPUs.", person: "Alex Rivera\nHead of Engineering, Example Co.", stat: "42%", statLabel: "lower inference cost", bars: "Before the move | 1×\nOn DigitalOcean | 1.7×" },
    data: { eyebrow: "Benchmark", headline: "Model D answered the most requests correctly.", note: "Share of 500 sample requests answered correctly", bars: "* Model D | 92%\nModel A | 88%\nModel B | 81%\nModel C | 74%", axisFrom: "50%", axisLabel: "Accuracy · the axis starts at 50%", source: "Source: sample data · replace before posting" },
    speakers: [{ label: "Speaker", name: "Priya Raman", title: "Inference Engineer, DigitalOcean" }, { label: "Featured speaker", name: "Jordan Lee", title: "Head of AI Platform" }],
    cohostLabel: "Cohosted with",
  },
  long: {
    event: { eyebrow: "Developer summit · Hands-on workshop", headline: "Deploy open-source models on GPU Droplets in under ten minutes", pills: "Wednesday, November 11, 2026\n10:30 a.m. to 12:00 p.m. PT\nMoscone West, San Francisco\nFree with registration" },
    model: { eyebrow: "Now available on DigitalOcean:", title: "Llama 3.3 70B Instruct", headline: "Llama 3.3 70B Instruct is now available on DigitalOcean.\n\nRun it on Serverless Inference with the same API you already use for other open models.", label: "Access the new model via:", pills: "Serverless Inference\nInference Router\nModel Synthesis\nEvaluations\nBatch Inference" },
    partner: { headline: "Credits for AI startups", label: "Apply through Hatch:", pills: "GPU Droplets\nServerless Inference\nArchitecture support" },
    product: { eyebrow: "Generally available", headline: "Example Service is now available for every team", body: "Set it up once, scope it per app, and change it without a redeploy.", terminal: "doctl apps create --spec .do/app.yaml --wait\nValidating spec… ok\nBuilding 3 components… done\nDeploying to nyc… done\nLive at sample-app.ondigitalocean.app" },
    customer: { eyebrow: "Customer story", quote: "Moving production AI workloads is real work and it takes careful engineering, but the team supported us through every step of the move.", person: "Morgan Ellis\nFounder and CEO, Example Labs", stat: "3,000,000+", statLabel: "images generated every day after the move", bars: "Before the move | 1×\nFirst month | 1.4×\nOn DigitalOcean | 2×" },
    data: { eyebrow: "Benchmark + code", headline: "On 600 real tool calls, the small fine-tuned model held up best.", note: "Share of tool calls each guard model classified correctly", bars: "* Model D, fine-tuned | 0.97\nModel A, prompted | 0.95\nModel B | 0.91\nModel C | 0.85\nModel E, small | 0.66", axisFrom: "0.5", axisLabel: "AUROC · 0.50 is a coin flip", source: "Source: example-bench, 600 tool calls · data as of Nov 2026" },
    speakers: [{ label: "Instructor", name: "Alexandra Okafor", title: "Principal Solutions Architect, AI" }, { label: "Featured speaker", name: "Raj Subramanian", title: "VP of Product, Inference" }],
    cohostLabel: "Cohosted with our partners",
  },
  over: {
    event: { eyebrow: "KubeCon + CloudNativeCon North America · Hands-on workshop and happy hour", headline: "Join us at KubeCon + CloudNativeCon North America for a hands-on workshop: deploy open-source LLMs on GPU Droplets in under 10 minutes", pills: "Wednesday, November 11, 2026\n10:30 a.m. to 12:00 p.m. PT\nBooth 1234, Salt Palace Convention Center, Salt Lake City\nFree with registration\nLimited seats" },
    model: { eyebrow: "Now available on DigitalOcean Serverless Inference:", title: "Llama 3.3 70B Instruct Turbo Preview", headline: "Llama 3.3 70B Instruct Turbo is now available on DigitalOcean Serverless Inference, Inference Router and Batch Inference.\n\nRun reasoning workloads with no infrastructure to manage, pay-per-token pricing, and the same simple API you already use for other open models. Get started in minutes with the quickstart and the sample notebooks.", label: "Access the new model through any of these products:", pills: "Serverless Inference\nInference Router\nModel Synthesis\nEvaluations\nBatch Inference\nKnowledge Bases\nAgent Platform" },
    partner: { headline: "Credits and hands-on support for AI startups", label: "Apply through the Hatch startup program today:", pills: "Startup credits\nGPU Droplets\nServerless Inference\nArchitecture support\nPriority onboarding\nCo-marketing" },
    product: { eyebrow: "Generally available today for all teams on every plan", headline: "Example Service is now generally available for every single team, app and function you run in production", body: "Set it up once, scope it per app and environment, change it on a schedule without a redeploy, and audit every read from one place.", terminal: "doctl apps create --spec .do/app.yaml --wait --upsert --project-id 0b7c1a2e-5d3f-4e8a-9b6c-1f2e3d4c5b6a\nValidating spec… ok\nBuilding 3 components… done\nDeploying to nyc… done\nRunning health checks… done\nLive at sample-app.ondigitalocean.app\nTip: run doctl apps logs to follow the build" },
    customer: { eyebrow: "Customer story · AI infrastructure migration", quote: "Moving production AI workloads is real work and it takes careful engineering. We had a tight launch window, a brand-new GPU cluster to stand up, and a team of four. The support we got through every step of the move made the difference, and we shipped on time.", person: "Dr. Alexandra Montgomery-Okafor\nVice President of Platform Engineering and Infrastructure, Example Laboratories International", stat: "1,234,567,890×", statLabel: "more requests served per second after moving every production workload over in one quarter", bars: "Before | 1×\nWeek 1 | 1.2×\nWeek 2 | 1.4×\nWeek 4 | 1.6×\nMonth 2 | 1.8×\nOn DigitalOcean | 2×" },
    data: { eyebrow: "Benchmark + code · Agent reliability series, part 3 of 5", headline: "On six hundred real tool calls from a production coding agent, the small fine-tuned open model held up better than every prompted frontier model we tried", note: "Share of tool calls each guard model classified correctly on a held-out set of 600 calls, averaged across five random seeds and three prompt variants", bars: "Model D, fine-tuned on our own traces | 0.97\nModel A, prompted | 95%\nModel B | 0.91\nModel C | 0.85\nModel E, small | 0.66\nModel F | 0.61\nModel G | 0.58\nModel H | 0.42", axisFrom: "0.5", axisLabel: "", source: "Source: example-bench, 600 tool calls from a production coding agent, five seeds, three prompt variants · data as of November 2026 · see the repo for the harness" },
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
