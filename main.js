//In questo esercizio, utilizzerai async/await per creare la funzione getChefBirthday(id). Questa funzione accetta un id di una ricetta e deve:
// Recuperare la ricetta da https://dummyjson.com/recipes/{id}
// Estrarre la proprietà userId dalla ricetta
// Usare userId per ottenere le informazioni dello chef da https://dummyjson.com/users/{userId}
// Restituire la data di nascita dello chef


function getChefBirthday(id){
    // const url = `https://dummyjson.com/recipes/${id}`;
    // console.log(url);
    return new Promise((resolve, reject) => {
    const url = `https://dummyjson.com/recipes/${id}`;
    console.log(url);

    fetch(url)
        .then(res => res.json())
        .then(data => resolve(data.name, data.userId))
        
    })

    
}
getChefBirthday(1)
.then(id => console.log(id))





// Scrivi la funzione getChefBirthday(id), che deve:
// Essere asincrona (async).
// Utilizzare await per chiamare le API.
// Restituire una Promise con la data di nascita dello chef.
// Gestire gli errori con try/catch