import { recommend } from "./model.mjs";
const byId = id => document.getElementById(id);
async function start() {
  const response = await fetch("./autoscaler.json");
  if (!response.ok) throw new Error("Missing policy");
  const { spec } = await response.json();
  for (let n = spec.minReplicas; n <= spec.maxReplicas; n++) byId("pods").add(new Option(n, n));
  byId("pods").value = "4";
  const presets=document.createElement('div');
  presets.id='cpu-presets';
  for(const value of [20,60,150]){
    const button=document.createElement('button');
    button.type='button';
    button.textContent=value+'% CPU';
    button.onclick=()=>{byId('cpu').value=String(value);render();};
    presets.append(button);
  }
  byId('reading').after(presets);
  function render() {
    const current = Number(byId("pods").value);
    const load = Number(byId("cpu").value);
    const { count, raw, withinTolerance, target } = recommend(current, load, spec);
    byId("reading").textContent = load + "%";
    byId("count").textContent = count;
    byId("meter").replaceChildren(...Array.from({ length: spec.maxReplicas }, (_, index) => {
      const cell = document.createElement("i");
      cell.classList.toggle("active", index < count);
      return cell;
    }));
    const rule = withinTolerance ? "Inside tolerance: hold the running count." :
      "Round up to " + raw + ", then keep between " + spec.minReplicas + " and " + spec.maxReplicas + ".";
    byId("reason").textContent = current + " × " + load + "% ÷ " + target + "%. " + rule;
  }
  byId("pods").addEventListener("change", render);
  byId("cpu").addEventListener("input", render);
  render();
}
start().catch(() => { byId("reason").textContent = "Could not load the scaling policy. Serve this folder over HTTP and reload."; });


