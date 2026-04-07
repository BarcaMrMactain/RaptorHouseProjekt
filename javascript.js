document.querySelector("#kontaktForm").addEventListener("submit", function(event){
    event.preventDefault();

    let navn = document.querySelector("#navn").value;
    let email = document.querySelector("#email").value;
    let emne = document.querySelector("#emne").value;
    let besked = document.querySelector("#besked").value;

    alert(
        "Tak for din besked!\n\n" +
        "Navn: " + navn + "\n" +
        "Email: " + email + "\n" +
        "Emne: " + emne + "\n" +
        "Besked:\n" + besked
    );
});
