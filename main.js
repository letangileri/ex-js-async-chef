//In questo esercizio, utilizzerai async/await per creare la funzione getChefBirthday(id). Questa funzione accetta un id di una ricetta e deve:
// Recuperare la ricetta da https://dummyjson.com/recipes/{id}
// Estrarre la proprietà userId dalla ricetta
// Usare userId per ottenere le informazioni dello chef da https://dummyjson.com/users/{userId}
// Restituire la data di nascita dello chef


async function getChefBirthday(id){
    // const url = `https://dummyjson.com/recipes/${id}`;
    // console.log(url);
    const recipeResponse = await fetch (`https://dummyjson.com/recipes/${id}`); //restituisce l'oggetto response
    console.log(await fetch (`https://dummyjson.com/recipes/${id}`));
    
    const recipe = await recipeResponse.json(); // ottieni direttamente l’oggetto JSON 
    console.log(recipe);
    const chefResponse = await fetch(`https://dummyjson.com/recipes/${recipe.userId}`)
    const chef = await chefResponse.json();
    return chef.birthDate;
}


(async() => {
    try{
        const birthday = await getChefBirthday(1);
        console.log(birthday);
        
    } catch {
        console.error(error.message)
    }
} )();

// const people = [
//     {
//     id: 3,
//     fullName: 'Caio'
//     },
//     {
//     id: 0,
//     fullName: 'Abele'
//     },
//     {
//     id: 4,
//     fullName: 'Luca'
//     },
//     {
//     id: 1,
//     fullName: 'Mario'
//     }
// ]

// let maxPersonId = people[0];
// for(let i=1; i<people.length; i++){
//     const currentPerson = people[i];
//     if (currentPerson.id > maxPersonId.id){
//         maxPersonId = currentPerson;
//     }
//     console.log(maxPersonId);
// }

// Scrivi la funzione getChefBirthday(id), che deve:
// Essere asincrona (async).
// Utilizzare await per chiamare le API.
// Restituire una Promise con la data di nascita dello chef.
// Gestire gli errori con try/catch