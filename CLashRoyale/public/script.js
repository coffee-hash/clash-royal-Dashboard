const handleForm = document.querySelector("#form");

handleForm.addEventListener("submit", async (event)=>{
    event.preventDefault();

    const cr_handle = document.querySelector("#input").value.trim();

    const response = await fetch(`/api/player/${cr_handle}`);
    const data = await response.json();

    const resultDiv = document.querySelector(".result");
    
    const totalBattle = data.totalBattle;

    resultDiv.innerHTML = `
        <h5>Total Battles Fought: ${totalBattle}</h5>
    `
})