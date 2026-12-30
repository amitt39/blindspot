const usageKey = "blindspot-guest-analysis-used";

// Only the allowance persists. History entries and copied URLs can't restore input.
let activeAnalysis = null;

export function startGuestAnalysis(input) {
  if (localStorage.getItem(usageKey) === "true") return null;

  const id = crypto.randomUUID();
  localStorage.setItem(usageKey, "true");
  activeAnalysis = { id, input };
  return id;
}

export function getGuestAnalysis(id) {
  return activeAnalysis?.id === id ? activeAnalysis : null;
}

export function discardGuestAnalysis() {
  activeAnalysis = null;
}
