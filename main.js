/*async function fetchJson(url) {
    const responseRicetta = await fetch(url);
    const obj = await response.json();
    return obj;
}*/

async function getChefBirthday(id) {
    let ricetta;

    try {
        const responseRicetta = await fetch(`https://dummyjson.com/recipes/${id}`);
        ricetta = await responseRicetta.json();
    } catch (error) {
        throw new Error(`Impossibile recuperare ricetta id: ${id}`)
    }

    if (ricetta.message) {
        throw new Error(ricetta.message)
    }

    let chef;

    try {
        const chefResponse = await fetch(`https://dummyjson.com/users/${ricetta.userId}`);
        chef = await chefResponse.json();
    } catch (error) {
        throw new Error(`Impossibile recuperare chef id: ${id}`)
    }

    if (chef.message) {
        throw new Error(chef.message)
    }


    return chef.birthDate;
}



/*async function getChefBirthday(id) {
    const ricetta = await fetchJson();
    const user = await fetchJson(`https://dummyjson.com/users/${ricetta.userId}`)
    return user.birthDate;
}*/


(async () => {
    try {
        const compleannoChef = await getChefBirthday(2);
        console.log('Lo chef è nato il ', compleannoChef);
    } catch (error) {
        console.error("Si è verificato un errore : ", error.message);
    } finally {
        console.log("Operazione completata!")
    }

})();






