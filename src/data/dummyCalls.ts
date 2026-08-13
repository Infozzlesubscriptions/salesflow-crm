import type { CallRecord } from "@/types/call";

const salespeople = [
  "Alex Rivera",
  "Jordan Chen",
  "Morgan Blake",
  "Taylor Brooks",
  "Casey Patel",
  "Riley Nguyen",
  "Sam Torres",
  "Drew Mitchell",
];

const companies = [
  "Nimbus Cloud",
  "Apex Ventures",
  "Bloom Health",
  "Cartwright Logistics",
  "Driftwave Analytics",
  "Everest Payments",
  "Finch Security",
  "Grove HR",
  "Helix Robotics",
  "Inkwell Media",
  "Juno Energy",
  "Kinetic Labs",
  "Lumen Insurance",
  "Mosaic Retail",
  "Northpoint Education",
];

const clients = [
  { name: "Sarah Jenkins", country: "US", region: "North America", emailDomain: "nimbuscloud.com" },
  { name: "David Okafor", country: "UK", region: "EMEA", emailDomain: "apexventures.co.uk" },
  { name: "Priya Menon", country: "IN", region: "APAC", emailDomain: "bloomhealth.in" },
  { name: "Liam Hartley", country: "US", region: "North America", emailDomain: "cartwrightlogistics.com" },
  { name: "Emma Larsson", country: "SE", region: "EMEA", emailDomain: "driftwave.se" },
  { name: "Noah Zimmerman", country: "DE", region: "EMEA", emailDomain: "everestpay.de" },
  { name: "Olivia Santos", country: "BR", region: "LATAM", emailDomain: "finchsec.com.br" },
  { name: "Ethan Walsh", country: "US", region: "North America", emailDomain: "grovehr.io" },
  { name: "Ava Moreau", country: "FR", region: "EMEA", emailDomain: "helixrobotics.fr" },
  { name: "Lucas Brennan", country: "IE", region: "EMEA", emailDomain: "inkwellmedia.ie" },
  { name: "Mia Kowalski", country: "PL", region: "EMEA", emailDomain: "junoenergy.pl" },
  { name: "Ben Carter", country: "US", region: "North America", emailDomain: "kineticlabs.com" },
  { name: "Sophia Yamamoto", country: "JP", region: "APAC", emailDomain: "lumenins.jp" },
  { name: "Daniel Reeves", country: "CA", region: "North America", emailDomain: "mosaicretail.ca" },
  { name: "Isabella Romano", country: "IT", region: "EMEA", emailDomain: "northpointedu.it" },
];

const countryDialCode: Record<string, string> = {
  US: "+1",
  UK: "+44",
  IN: "+91",
  SE: "+46",
  DE: "+49",
  BR: "+55",
  FR: "+33",
  IE: "+353",
  PL: "+48",
  JP: "+81",
  CA: "+1",
  IT: "+39",
};

const deals = [
  "Enterprise SaaS Expansion",
  "Q3 Platform Migration",
  "Compliance Suite Pilot",
  "Multi-Year Support Contract",
  "Analytics Premium Add-on",
  "Team Collaboration Rollout",
  "API Integration Package",
  "Security Audit Bundle",
  "Global Deployment License",
  "Startup Growth Plan",
];

const callNoteTemplates = [
  "Discussed implementation timeline. Client requested case study from similar region.",
  "Follow up required with pricing for a phased rollout.",
  "Decision-maker not on call; need to loop in CFO before next meeting.",
  "Pilot terms agreed in principle. Send mutual action plan.",
  "Pricing objection surfaced. Prepare ROI one-pager.",
  "Legal review pending. Schedule check-in mid-week.",
  "Customer experiencing low adoption. Book training session.",
  "Competitor mentioned; share battlecard and reference call.",
  "Budget pushed to next quarter. Offer a low-risk paid pilot.",
  "Demo went well. Confirm attendees for next technical deep-dive.",
];

const transcripts = [
  `Rep: Hi Sarah, thanks for taking the time today.
Sarah: Sure, what do you have for us?
Rep: I wanted to walk through how our analytics suite is helping similar teams cut reporting time by half.
Sarah: That sounds interesting. We currently spend a lot of time manually stitching reports.
Rep: Exactly. We can automate that and give you real-time dashboards.
Sarah: What's the implementation timeline?
Rep: Most customers are live within two weeks.
Sarah: Okay, can we schedule a demo for next Tuesday?
Rep: Absolutely, I'll send an invite right after this call.`,
  `Rep: Hey David, following up on the proposal we sent over.
David: I looked at it. Pricing is higher than I expected.
Rep: I understand. Can you share what budget range you're working with?
David: We're targeting under $40k for the year.
Rep: We can look at a phased rollout to hit that number and still deliver core value.
David: That could work. Send me the revised options.
Rep: Will do by end of day.`,
  `Rep: Good morning Priya, this is Alex from Grove HR.
Priya: Hi Alex, I only have a few minutes.
Rep: No problem. I wanted to check if the onboarding module we discussed last week made sense for your team.
Priya: It did, but I'm not sure if we can prioritize it this quarter.
Rep: Totally fair. What would need to change for it to become a priority?
Priya: Probably a clearer ROI case for our CFO.
Rep: I'll put together a one-page ROI brief and send it over.`,
  `Rep: Liam, thanks for joining the demo today.
Liam: Yeah, the platform looks solid.
Rep: Great. Based on your workflow, I'd recommend the Professional tier.
Liam: What happens if we outgrow it?
Rep: You can upgrade mid-cycle with no penalties.
Liam: Good to know. Can I get a trial account?
Rep: Of course. I'll provision one this afternoon.`,
  `Rep: Hi Emma, just reaching out to see how the pilot is going.
Emma: Honestly, it's been slower than expected to get team adoption.
Rep: I see. Have you had a chance to run the training session we provided?
Emma: Not yet. Scheduling has been tough.
Rep: I can join your next team standup and do a 10-minute walkthrough.
Emma: That would be helpful.`,
  `Rep: Noah, I wanted to share the revised contract.
Noah: I got it. The terms look better.
Rep: Glad to hear it. Are you comfortable moving forward this week?
Noah: I need one more sign-off from legal.
Rep: When do you expect that?
Noah: By Friday.
Rep: Perfect. I'll check in Thursday afternoon to make sure we're on track.`,
  `Rep: Olivia, do you have a few minutes to discuss the implementation plan?
Olivia: Sure, but I have a hard stop in ten minutes.
Rep: Understood. The key question is around data migration. Do you want us to handle it or will your team lead?
Olivia: Your team should lead. We don't have bandwidth.
Rep: Got it. I'll note that and include it in the SOW.
Olivia: Thanks. Let's reconnect tomorrow.`,
  `Rep: Ethan, I saw you downloaded our security whitepaper.
Ethan: Yes, we're evaluating vendors right now.
Rep: What are the top capabilities you're looking for?
Ethan: SSO, audit logs, and compliance certifications.
Rep: All three are core strengths for us. Can I walk you through our security center?
Ethan: Next week would be better.
Rep: I'll send you some time slots.`,
  `Rep: Ava, thanks for taking my call.
Ava: Sure, what's up?
Rep: I wanted to get your feedback on the proposal we submitted.
Ava: We're leaning toward a competitor. Their price is lower.
Rep: I appreciate the transparency. Beyond price, what else are you comparing?
Ava: Support responsiveness and ease of setup.
Rep: Those are two areas where we outperform. Can I share a reference from a similar company?
Ava: That would help.`,
  `Rep: Lucas, following up on our conversation from last month.
Lucas: I'm still interested, but budget got pushed to next quarter.
Rep: Understood. Would it make sense to start a small paid pilot now so you're ready to roll out in Q1?
Lucas: Possibly. What would that look like?
Rep: I'll send a pilot outline with a nominal setup fee.`,
];

const analysisTemplates = [
  {
    strengths: ["Strong opener", "Clear value proposition", "Good closing question"],
    weaknesses: ["Did not confirm decision-makers", "Rushed through pricing"],
    missedDiscoveryQuestions: ["What does your current reporting workflow look like?", "Who else reviews these reports?"],
    missedObjectionOpportunities: ["Addressed pricing but not ROI context"],
    buyerIntent: "High" as const,
    sentiment: "Positive" as const,
    dealRisk: "Low" as const,
    missingNextStep: "Send calendar invite for demo",
    whatToImprove: "Slow down during the value proposition and confirm all stakeholders.",
    whatToSayInstead: "Instead of 'Most customers are live within two weeks,' ask 'What does your ideal timeline look like?'",
    recommendedCoachingAction: "Practice discovery questioning with a peer before the next demo.",
    practiceExercise: "Record a mock call focused on asking three open-ended discovery questions before pitching.",
    whatToDoOnNextCall: "Map stakeholders and confirm timeline with the economic buyer.",
    transcriptWarning: undefined,
  },
  {
    strengths: ["Handled pricing objection calmly", "Offered creative solution"],
    weaknesses: ["Did not anchor value before discounting", "Missed timeline urgency"],
    missedDiscoveryQuestions: ["What budget authority do you have?", "What happens if this isn't solved by Q3?"],
    missedObjectionOpportunities: ["Could have explored consequences of under-investing"],
    buyerIntent: "Medium" as const,
    sentiment: "Neutral" as const,
    dealRisk: "Medium" as const,
    missingNextStep: "Send revised pricing by EOD",
    whatToImprove: "Anchor ROI before adjusting price.",
    whatToSayInstead: "'Let's make sure the investment matches the outcome you're expecting' instead of immediately cutting scope.",
    recommendedCoachingAction: "Review value-based pricing framework.",
    practiceExercise: "Role-play a pricing objection and respond with three value anchors before offering options.",
    whatToDoOnNextCall: "Confirm which stakeholders will review the revised proposal.",
    transcriptWarning: undefined,
  },
  {
    strengths: ["Respected time constraint", "Asked priority question"],
    weaknesses: ["Did not surface the decision-making process", "Did not quantify pain"],
    missedDiscoveryQuestions: ["How much time is onboarding currently taking?", "What is your CFO's top priority this quarter?"],
    missedObjectionOpportunities: ["Could have connected onboarding delay to revenue risk"],
    buyerIntent: "Medium" as const,
    sentiment: "Neutral" as const,
    dealRisk: "Medium" as const,
    missingNextStep: "Send ROI brief",
    whatToImprove: "Make the ROI case more concrete with time savings and risk reduction.",
    whatToSayInstead: "'Teams like yours typically save 12 hours per week. What would that be worth to your operation?'",
    recommendedCoachingAction: "Build a reusable one-page ROI template.",
    practiceExercise: "Draft a custom ROI brief for three different personas.",
    whatToDoOnNextCall: "Present the ROI brief and ask for a stakeholder meeting.",
    transcriptWarning: "Call audio clipped briefly near the 3-minute mark.",
  },
  {
    strengths: ["Recommended specific tier", "Addressed scalability concern"],
    weaknesses: ["Did not uncover current tooling", "Did not discuss budget"],
    missedDiscoveryQuestions: ["What tools are you using today?", "What's prompting the switch?"],
    missedObjectionOpportunities: ["Missed chance to explore integration needs"],
    buyerIntent: "High" as const,
    sentiment: "Positive" as const,
    dealRisk: "Low" as const,
    missingNextStep: "Provision trial account",
    whatToImprove: "Start with discovery before recommending a tier.",
    whatToSayInstead: "'Before I recommend a tier, can you tell me about your current workflow?'",
    recommendedCoachingAction: "Use a discovery checklist at the start of every demo.",
    practiceExercise: "Run a 5-minute discovery-only mock call with a colleague.",
    whatToDoOnNextCall: "Complete discovery and confirm evaluation criteria.",
    transcriptWarning: undefined,
  },
  {
    strengths: ["Proactive follow-up", "Offered concrete help"],
    weaknesses: ["Did not identify adoption blocker root cause", "Did not involve champion"],
    missedDiscoveryQuestions: ["What does success look like for the pilot?", "Who on your team is most excited about the tool?"],
    missedObjectionOpportunities: ["Could have reframed training as quick win"],
    buyerIntent: "Low" as const,
    sentiment: "Mixed" as const,
    dealRisk: "High" as const,
    missingNextStep: "Join team standup for walkthrough",
    whatToImprove: "Diagnose adoption issues with specific usage data.",
    whatToSayInstead: "'I noticed the team hasn't logged in this week. What's getting in the way?'",
    recommendedCoachingAction: "Review customer health signals and intervention playbook.",
    practiceExercise: "Write three emails to re-engage a stalled pilot champion.",
    whatToDoOnNextCall: "Run training and identify an internal champion.",
    transcriptWarning: undefined,
  },
  {
    strengths: ["Confirmed next milestone", "Handled procurement concern"],
    weaknesses: ["Did not ask about competitive alternatives", "Did not reinforce urgency"],
    missedDiscoveryQuestions: ["Are you evaluating other vendors?", "What happens once legal approves?"],
    missedObjectionOpportunities: ["Could have created urgency with a mutual action plan"],
    buyerIntent: "High" as const,
    sentiment: "Positive" as const,
    dealRisk: "Low" as const,
    missingNextStep: "Check in Thursday before legal sign-off",
    whatToImprove: "Build a mutual close plan to reduce last-minute surprises.",
    whatToSayInstead: "'What can we do together to make sure Friday's deadline is met?'",
    recommendedCoachingAction: "Create a mutual action plan template for deals in legal.",
    practiceExercise: "Draft a mutual action plan for the top three open opportunities.",
    whatToDoOnNextCall: "Confirm legal timeline and blockers.",
    transcriptWarning: undefined,
  },
  {
    strengths: ["Respected time limit", "Got clear ownership on migration"],
    weaknesses: ["Did not discuss budget or timeline", "Did not identify risks"],
    missedDiscoveryQuestions: ["What's your target go-live date?", "What's the budget for this phase?"],
    missedObjectionOpportunities: ["Could have surfaced change management concerns"],
    buyerIntent: "Medium" as const,
    sentiment: "Neutral" as const,
    dealRisk: "Medium" as const,
    missingNextStep: "Include migration lead in SOW",
    whatToImprove: "Cover project scope, timeline, and budget in every implementation call.",
    whatToSayInstead: "'To write the SOW, I need to confirm budget, timeline, and success metrics.'",
    recommendedCoachingAction: "Use an implementation discovery checklist.",
    practiceExercise: "Mock-scribe an SOW with all required fields in under 10 minutes.",
    whatToDoOnNextCall: "Present SOW and confirm approval process.",
    transcriptWarning: undefined,
  },
  {
    strengths: ["Good qualification question", "Offered relevant demo"],
    weaknesses: ["Did not uncover buying timeline", "Did not identify decision-makers"],
    missedDiscoveryQuestions: ["When do you need a vendor selected?", "Who else is on the evaluation committee?"],
    missedObjectionOpportunities: ["Could have connected SSO to IT priorities"],
    buyerIntent: "Medium" as const,
    sentiment: "Neutral" as const,
    dealRisk: "Medium" as const,
    missingNextStep: "Send security demo time slots",
    whatToImprove: "Qualify timeline and decision process before sending resources.",
    whatToSayInstead: "'When do you need to make a decision, and who else needs to see this?'",
    recommendedCoachingAction: "Practice MEDDIC qualification for inbound leads.",
    practiceExercise: "Score the last 10 inbound leads using MEDDIC criteria.",
    whatToDoOnNextCall: "Run security deep-dive with technical buyer.",
    transcriptWarning: undefined,
  },
  {
    strengths: ["Handled competitor objection with empathy", "Asked clarifying question"],
    weaknesses: ["Did not differentiate on value", "Did not ask for decision timeline"],
    missedDiscoveryQuestions: ["What's the total cost of ownership you're comparing?", "When do you plan to decide?"],
    missedObjectionOpportunities: ["Could have introduced a reference earlier"],
    buyerIntent: "Low" as const,
    sentiment: "Mixed" as const,
    dealRisk: "High" as const,
    missingNextStep: "Send reference customer story",
    whatToImprove: "Lead with differentiation before defending price.",
    whatToSayInstead: "'Many customers chose us because setup takes hours, not weeks. Let me show you a comparison.'",
    recommendedCoachingAction: "Study competitive battlecards and reference stories.",
    practiceExercise: "Deliver a 60-second why-us pitch focused on support and setup speed.",
    whatToDoOnNextCall: "Share reference call and ROI comparison.",
    transcriptWarning: "Background noise detected in second half of call.",
  },
  {
    strengths: ["Created urgency without pressure", "Offered a low-risk path forward"],
    weaknesses: ["Did not confirm budget for pilot", "Did not map stakeholders"],
    missedDiscoveryQuestions: ["What does success look like for the pilot?", "Who will evaluate results?"],
    missedObjectionOpportunities: ["Could have tied pilot start to Q1 readiness"],
    buyerIntent: "Medium" as const,
    sentiment: "Neutral" as const,
    dealRisk: "Medium" as const,
    missingNextStep: "Send pilot outline",
    whatToImprove: "Confirm pilot budget and evaluation owner.",
    whatToSayInstead: "'A small pilot now means no delays in January. Who on your team should define success?'",
    recommendedCoachingAction: "Build a standard pilot success plan template.",
    practiceExercise: "Outline a 30-day pilot with milestones and success metrics.",
    whatToDoOnNextCall: "Review pilot plan and confirm start date.",
    transcriptWarning: undefined,
  },
];

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

function formatPhone(country: string) {
  const dial = countryDialCode[country] || "+1";
  const local =
    country === "US" || country === "CA"
      ? `${randomInt(200, 989)}-${randomInt(100, 999)}-${randomInt(1000, 9999)}`
      : country === "UK"
        ? `7${randomInt(100, 999)} ${randomInt(100, 999)} ${randomInt(100, 999)}`
        : country === "IN"
          ? `${randomInt(6, 9)}${randomInt(1000, 9999)} ${randomInt(1000, 9999)}`
          : `${randomInt(100, 999)} ${randomInt(100, 999)} ${randomInt(100, 999)}`;
  return `${dial} ${local}`;
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.|\.$/g, "");
}

function generateRecordingUrl(index: number) {
  return `https://salesflow.zoom.us/rec/share/call-${index.toString().padStart(5, "0")}-${Math.random().toString(36).slice(2, 10)}`;
}

function generateCalls(count: number): CallRecord[] {
  const calls: CallRecord[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const daysAgo = randomInt(0, 120);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(randomInt(8, 18), [0, 15, 30, 45][randomInt(0, 3)], 0, 0);

    const salesperson = salespeople[i % salespeople.length];
    const clientInfo = pick(clients);
    const company = pick(companies);
    const transcript = pick(transcripts);
    const deal = pick(deals);
    const analysisBase = pick(analysisTemplates);

    const statusPool: CallRecord["status"][] = [
      "Completed",
      "Completed",
      "Completed",
      "Completed",
      "Completed",
      "No Answer",
      "Voicemail",
      "Canceled",
    ];
    const status = pick(statusPool);

    const durationSeconds =
      status === "Completed"
        ? randomInt(180, 2400)
        : status === "Voicemail"
          ? randomInt(30, 90)
          : randomInt(15, 45);

    const direction: CallRecord["direction"] = pick(["Inbound", "Outbound"]);

    const outcomePool: CallRecord["outcome"][] =
      status === "Completed"
        ? [
            "Demo Scheduled",
            "Demo Scheduled",
            "Proposal Sent",
            "Follow Up",
            "Qualifying",
            "Closed Won",
            "Closed Lost",
            "Not Interested",
          ]
        : ["Follow Up", "Not Interested"];
    const outcome = pick(outcomePool);

    const stages: CallRecord["stage"][] = [
      "Prospecting",
      "Discovery",
      "Demo",
      "Proposal",
      "Negotiation",
      "Closed Won",
      "Closed Lost",
    ];
    const stage = pick(stages);

    const categoryScores = [
      { name: "Discovery", score: randomInt(2, 5) },
      { name: "Objection Handling", score: randomInt(2, 5) },
      { name: "Value Communication", score: randomInt(2, 5) },
      { name: "Closing", score: randomInt(1, 5) },
      { name: "Rapport", score: randomInt(2, 5) },
    ];

    const avg =
      categoryScores.reduce((sum, c) => sum + c.score, 0) /
      categoryScores.length;
    const overallScore = Math.round(40 + avg * 11 + randomInt(-5, 5));

    const analysisConfidence = randomInt(82, 99);

    const recordNumber = i + 1001;

    calls.push({
      id: `call-${i + 1}`,
      dateTime: date.toISOString(),
      salesperson,
      client: clientInfo.name,
      company,
      direction,
      status,
      outcome,
      durationSeconds,
      deal,
      pipeline: "Enterprise Sales",
      stage,
      aiScore: Math.max(0, Math.min(100, overallScore)),
      transcript,
      analysis: {
        overallScore: Math.max(0, Math.min(100, overallScore)),
        categoryScores,
        strengths: analysisBase.strengths,
        weaknesses: analysisBase.weaknesses,
        missedDiscoveryQuestions: analysisBase.missedDiscoveryQuestions,
        missedObjectionOpportunities: analysisBase.missedObjectionOpportunities,
        buyerIntent: analysisBase.buyerIntent,
        sentiment: analysisBase.sentiment,
        dealRisk: analysisBase.dealRisk,
        missingNextStep: analysisBase.missingNextStep,
        whatToImprove: analysisBase.whatToImprove,
        whatToSayInstead: analysisBase.whatToSayInstead,
        recommendedCoachingAction: analysisBase.recommendedCoachingAction,
        practiceExercise: analysisBase.practiceExercise,
        whatToDoOnNextCall: analysisBase.whatToDoOnNextCall,
        analysisConfidence,
        transcriptWarning: analysisBase.transcriptWarning,
      },
      phoneNumber: formatPhone(clientInfo.country),
      email: `${slugify(clientInfo.name)}@${clientInfo.emailDomain}`,
      countryRegion: `${clientInfo.country} - ${clientInfo.region}`,
      recordId: `HS-2025-${recordNumber.toString().padStart(6, "0")}`,
      recordingUrl: generateRecordingUrl(recordNumber),
      callNotes: pick(callNoteTemplates),
    });
  }

  return calls.sort(
    (a, b) =>
      new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()
  );
}

export const dummyCalls = generateCalls(200);

export const salespersons = Array.from(
  new Set(dummyCalls.map((c) => c.salesperson))
).sort();

export const companiesList = Array.from(
  new Set(dummyCalls.map((c) => c.company))
).sort();

export const formatDuration = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
};

export const formatDateTime = (iso: string) => {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(d);
};
