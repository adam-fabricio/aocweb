function resolver() {
  const input = document.getElementById("input").value;
  const day = document.getElementById("daySelect").value;
  let resultado = "";

  switch (day) {
    case "1": resultado = day1(input); break;
    case "2": resultado = day2(input); break;
    default: resultado = "Dia não implementado ainda.";
  }

  document.getElementById("output").textContent = resultado;
}
