export function recommend(current, utilization, spec) {
  const { minReplicas, maxReplicas, metrics } = spec;
  const target = metrics[0].resource.target.averageUtilization;
  if (!Number.isInteger(current) || current < minReplicas || current > maxReplicas ||
      !Number.isFinite(utilization) || utilization < 0) {
    throw new RangeError("Check replica count and CPU utilization.");
  }
  const raw = Math.ceil(current * utilization / target);
  const withinTolerance = Math.abs(utilization - target) <= target * 0.1;
  const count = withinTolerance ? current : Math.min(maxReplicas, Math.max(minReplicas, raw));
  return { count, raw, withinTolerance, target };
}
