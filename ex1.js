const houses = [
  {
    code: "ST",
    name: "Stark"
  },
  {
    code: "LA",
    name: "Lannister"
  },
  {
    code: "BA",
    name: "Baratheon"
  },
  {
    code: "TA",
    name: "Targaryen"
  }
];
// Return an array of characters belonging to a house
const getCharacters = houseCode => {
  switch (houseCode) {
    case "ST":
      return ["Eddard", "Catelyn", "Robb", "Sansa", "Arya", "Jon Snow"];
    case "LA":
      return ["Tywin", "Cersei", "Jaime", "Tyrion"];
    case "BA":
      return ["Robert", "Stannis", "Renly"];
    case "TA":
      return ["Aerys", "Daenerys", "Viserys"];
    default:
      return []; // Empty array
  }
};


window.onload = () => {
  const houseSelect = document.getElementById("house");
  const characterList = document.getElementById("characters");

  // Fill dropdown
  houses.forEach(h => {
    const option = document.createElement("option");
    option.value = h.code;
    option.textContent = h.name;
    houseSelect.appendChild(option);
  });

  // Update characters when house changes
  houseSelect.addEventListener("change", () => {
    characterList.innerHTML = "";
    const chars = getCharacters(houseSelect.value);

    chars.forEach(c => {
      const li = document.createElement("li");
      li.textContent = c;
      characterList.appendChild(li);
    });
  });
};
