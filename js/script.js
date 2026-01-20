
// @ https://flynn.boolean.careers/exercises/api/random/mail

const element = document.getElementById("output");

console.log("Ciao"); // $ 1

axios.get("https://flynn.boolean.careers/exercises/api/random/mail")
  .then( risposta => { // $ 3
    console.log(risposta.headers);
    console.log(risposta.data.response);
    element.textContent = risposta.data.response;
  })
  .catch ( errore => { // $ 3
    console.error(errore);
  })
  .finally(() => { // $ 4
    console.log("Codice della chiamata concluso!");
});

console.log("Ciao 2"); // $ 2
