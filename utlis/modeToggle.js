export const handleDarkMode = (modeName) => {
  let sun = document.getElementById("sun");
  let moon = document.getElementById("moon");

  const htmlElm = document.body;
  const isLightMode = localStorage?.getItem("isLightMode");

  if (modeName == "dark") {
    if (sun) sun.style.display = "block";
    if (moon) moon.style.display = "none";
    htmlElm.classList.remove("light");
    localStorage.setItem("isLightMode", "false");
    localStorage.setItem("darkMode", "true");
  } else if (modeName == "light") {
    if (sun) sun.style.display = "none";
    if (moon) moon.style.display = "block";
    htmlElm.classList.add("light");
    localStorage.setItem("isLightMode", "true");
    localStorage.setItem("darkMode", "false");
  } else {
    if (isLightMode === "true") {
      if (sun) sun.style.display = "block";
      if (moon) moon.style.display = "none";
      htmlElm.classList.remove("light");
      localStorage.setItem("isLightMode", "false");
      localStorage.setItem("darkMode", "true");
    } else {
      if (sun) sun.style.display = "none";
      if (moon) moon.style.display = "block";
      htmlElm.classList.add("light");
      localStorage.setItem("isLightMode", "true");
      localStorage.setItem("darkMode", "false");
    }
  }
};
export const getMode = () => {
  const htmlElm = document.body;
  let sun = document.getElementById("sun");
  let moon = document.getElementById("moon");

  const isLightMode = localStorage?.getItem("isLightMode");
  const savedDarkMode = localStorage?.getItem("darkMode");
  const shouldUseLight =
    savedDarkMode !== null ? savedDarkMode === "false" : isLightMode === "true";

  if (shouldUseLight) {
    if (sun) sun.style.display = "none";
    if (moon) moon.style.display = "block";
    htmlElm.classList.add("light");
  } else {
    if (sun) sun.style.display = "block";
    if (moon) moon.style.display = "none";
    htmlElm.classList.remove("light");
  }
};
