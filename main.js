async function getChefBirthday(id) {
    const responseRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
    const ricetta = await responseRicetta.json();
    return ricetta
}

const ricetta = getChefBirthday(2) // il return della funzione viene salvato nella variabile "ricetta"
console.log(ricetta) // che è una promise e non un valore pronto all'uso! 