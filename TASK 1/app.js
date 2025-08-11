function showLuck() {
  const name = document.getElementById("username").value.trim();
  const result = document.getElementById("result");

  if (!name) {
    result.textContent = "Please enter your name!";
    return;
  }

  let sum = 0;
  for (let i = 0; i < name.length; i++) {
    sum += name.charCodeAt(i);
  }

  let randomFactor = Math.random();

  let rawLuck = (sum + Math.floor(randomFactor * 100)) % 100;

  let luckPercent = Math.max(1, Math.round(rawLuck));

  result.textContent = `Your luck percentage today is ${luckPercent}%!`;
}
