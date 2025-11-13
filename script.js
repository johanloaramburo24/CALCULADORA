function agregar(valor) {
  document.form.display.value += valor;
}

function borrar() {
  document.form.display.value = "";
}

function calcular() {
  try {
    document.form.display.value = eval(document.form.display.value);
  } catch (error) {
    document.form.display.value = "Error";
  }
}


