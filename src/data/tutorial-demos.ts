export const demos = {
  advisory: [
    "Which message should the advisory send?",
    [
      "Clear photo and fresh local forecast",
      "Blurry photo and old forecast",
      "User withdrew consent",
    ],
    [
      "Show the advisory in the chosen language with source time and review notes.",
      "Ask for a clearer photo and avoid weather-specific advice until refreshed.",
      "Stop outbound messaging and update the consent record.",
    ],
  ],
  vision: [
    "Choose a prediction to review",
    ["0.91 score, sharp image", "0.62 score, sharp image", "0.94 score, blurry image"],
    [
      "Show likely class with uncertainty and provenance.",
      "Route to a reviewer because the score is below the toy threshold.",
      "Ask for another photo. Quality gating takes precedence over score.",
    ],
  ],
  ledger: [
    "Replay a payment request",
    ["New key and payload", "Same key and same payload", "Same key and changed amount"],
    [
      "Post one balanced journal and store the response.",
      "Replay the saved response with no additional journal.",
      "Reject the conflicting reuse and preserve the original result.",
    ],
  ],
  claims: [
    "Route the claim to its next step",
    ["Required fields match policy", "OCR misses the loss date", "Two suspiciously similar claims"],
    [
      "Send to the adjuster for its regular decision.",
      "Send a document task to request or verify the date.",
      "Send a review signal with both records and evidence.",
    ],
  ],
  agent: [
    "Run an incoming request through the workflow",
    ["Known category", "Uncertain category", "Provider unavailable"],
    [
      "Draft a reply and create a review item.",
      "Send the original request to manual triage.",
      "Save the item as retryable and preserve its event ID.",
    ],
  ],
  rag: [
    "Choose the policy question",
    [
      "Coverage for dates in the active policy",
      "Question across two conflicting versions",
      "Question outside retrieved material",
    ],
    [
      "Answer with the active policy section and effective date.",
      "Ask which period applies or return the version distinction explicitly.",
      "Say which evidence is missing and suggest a human contact.",
    ],
  ],
  web: [
    "Select a browser environment",
    ["Anchor positioning and normal motion", "No anchor positioning", "Reduced motion enabled"],
    [
      "Use anchored positioning and keep the original keyboard interaction.",
      "Keep the panel in normal flow beside its trigger.",
      "Keep the final DOM state and skip decorative motion.",
    ],
  ],
  three: [
    "Choose how the canvas should behave",
    ["Visible desktop, capable GPU", "Background tab", "Reduced motion or mobile"],
    [
      "Load after the poster and cap DPR.",
      "Pause the frame loop until visible again.",
      "Serve the 2D poster without importing the scene.",
    ],
  ],
  career: [
    "Pick your first debugging move",
    ["Duplicate processing", "Slow database request", "Unclear handoff"],
    [
      "Find the stable event identity and reproduce a retry.",
      "Collect a plan and compare representative inputs.",
      "Write down owner, required input, and observable completion.",
    ],
  ],
  responsible: [
    "Decide what to log and who should review",
    ["Model flags a claim", "Required evidence unavailable", "Reviewer overrides a suggestion"],
    [
      "Store reason and evidence references and send the case to a reviewer.",
      "Mark the assessment incomplete, record missing evidence, and ask for it.",
      "Record who changed the outcome, the reason, and the policy version.",
    ],
  ],
} as const;
