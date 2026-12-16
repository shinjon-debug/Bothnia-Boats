// Automatic boat selection

const parameters = new URLSearchParams(window.location.search);

const selectedBoat = parameters.get("boat");

const boatDropdown = document.getElementById("boat");

if (
    boatDropdown &&
    ["terhi", "nordic", "arctic"].includes(selectedBoat)
) {
    boatDropdown.value = selectedBoat;
}