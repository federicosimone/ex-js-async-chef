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
    const compleannoChef = await getChefBirthday(2);
    console.log('Lo chef è nato il ', compleannoChef);
})();






