# Replica Meter
Explore the CPU recommendation for a Kubernetes Deployment. [Open the lab](https://melvyncodes.github.io/kubernetes-autoscaling/).

Select four pods and 90% CPU to see six recommended against a 60% target. The browser reads the actual autoscaling/v2 manifest. The calculation rounds upward, holds inside a 10% tolerance and clips to two through eight pods. No measurements or settings are saved.

Run `python -m http.server 8000` here and open http://localhost:8000. Run `node --test` for the formula, bounds, invalid samples and manifest relationships.

## Local cluster example
On an existing disposable local cluster with a working resource metrics API, apply `kubectl apply -f deployment.json -f autoscaler.json` and inspect `kubectl get hpa sample-web -w`. The nginx container requests 100 millicores, so 90% corresponds to 90 millicores per pod on average. The cluster needs to pull the image. Remove both example objects with `kubectl delete -f autoscaler.json -f deployment.json`. Use a dedicated namespace or empty local cluster. No cluster is needed for the lab. The static model assumes ready pods and complete metrics. It omits stabilization, rate limits and controller timing. [Kubernetes algorithm](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/).

## Design references
IBM Carbon uses role-based surface and interactive tokens, including white, #161616 and #0f62fe. Its IBM Plex family informed the compact headings; the local system equivalent here is Segoe UI. [Color](https://carbondesignsystem.com/elements/color/tokens/) · [Type](https://carbondesignsystem.com/elements/typography/overview/).
The US Web Design System blue scale pairs #e8f5ff and #005ea2. Here those shades distinguish a sample panel and filled replica cells. A number and an arithmetic explanation also carry the result. [USWDS colors](https://designsystem.digital.gov/design-tokens/color/system-tokens/).
