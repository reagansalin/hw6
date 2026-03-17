const countryList = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antarctica",
  "Antigua-and-Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Autria",
  "Azerbaïjan"
];

const input = document.getElementById("country");
const suggestions = document.getElementById("suggestions");

input.addEventListener("input", () => {
  const text = input.value.toLowerCase();
  suggestions.innerHTML = "";

  if (text.length === 0) return;

  const matches = countryList.filter(c =>
    c.toLowerCase().startsWith(text)
  );

  matches.forEach(country => {
    const div = document.createElement("div");
    div.textContent = country;
    div.classList.add("suggestion");

    div.addEventListener("click", () => {
      input.value = country;
      suggestions.innerHTML = "";
    });

    suggestions.appendChild(div);
  });
});