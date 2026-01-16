async function selectPrompt() {
  const timeOfDay = document.getElementById("timeOfDay").value;
  const hasWater = document.getElementById("hasWater").value;

  const selector = await fetch("promptSelector.json").then(res => res.json());
  const prompts = await fetch("prompts.json").then(res => res.json());

  const key = `${timeOfDay}_${hasWater}`;
  const promptKey = selector.mapping[key];
  const selectedPrompt = prompts[promptKey];

  document.getElementById("output").textContent = selectedPrompt;
}
