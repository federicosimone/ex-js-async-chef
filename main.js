async function fetchJson(url) {
    const response = await fetch(url);
    const obj = await response.json();
    return obj;
}



async function getChefBirthday(id) {
    const ricetta = await fetchJson(`https://dummyjson.com/recipes/${id}`);
    const user = await fetchJson(`https://dummyjson.com/users/${ricetta.userId}`)
    return user.birthDate;
}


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






