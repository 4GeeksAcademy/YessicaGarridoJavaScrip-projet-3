let who = ['Mi madre', 'Mi sobrina', 'Mi esposo', 'Mi hermana'];
let action = ['esta enferma', 'esta llorando', 'esta loc@', 'esta moribund@'];
let when = ['en mi casa', 'en el centro comercial', 'en el manicomio', 'en la ducha', 'en el hospital'];

function alerta() {
  let quien = who[Math.floor(Math.random() * who.length)];
  let accion = action[Math.floor(Math.random() * action.length)];
  let cuando = when[Math.floor(Math.random() * when.length)];

  document.getElementById("excuse1").innerHTML = quien + " " + accion + " " + " " + cuando;
}