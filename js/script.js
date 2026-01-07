/*BLOQUE DE DEFINICION DE VARIABLES*/

const submit = document.getElementById('submit')
const character = document.getElementById('character')

//Apikey para la segunda API que requiere autenticación
const KEY = 'a9c02057'

//Variables que van a recoger la informacion del personaje
let fullName = ""
let planet = ""
let gender = ""
let height = ""
let rawPlanet = ""
let rawFilms = []
let films = []

/*BLOQUE DE FUNCIONES*/

//funcion que se encarga de buscar el nombre del planeta con una petición
const searchPlanet = async () =>{
    let response = await fetch(rawPlanet)
    let data = await response.json()

    return data.result.properties.name
}

//Funcion que va a buscar los titulos de las peliculas en las que sale el personaje 
const searchTitles = async () =>{
    rawFilms.forEach(f =>{
        fetch(f)
            .then(response => response.json())
            .then(data => {
                films.push(data.result.properties.title)
            })
    })
}

//funcion que se va a encargar de hacer una peticion a la API y recojer la informacion del personaje
const searchCharacter = async () =>{
    let response = await fetch(`https://www.swapi.tech/api/people/?name=${character.value}`)
    let data = await response.json()

    fullName = data.result[0].properties.name
    gender = data.result[0].properties.gender
    height = data.result[0].properties.height
    rawPlanet = data.result[0].properties.homeworld
    rawFilms = data.result[0].properties.films
    planet = await searchPlanet()
    await searchTitles()

    console.log(films)
}

//Funcion intermedia que va a realizar la peticion a la API solo en caso de que se haya introducido datos en el buscador
const checkViability = () =>{
    if(!character.value || character.value == "") return
    
    searchCharacter()
}

//Funcion que reseta los valores de las variables por cada nueva búsqueda
const resetGeneralInfo = () =>{
    fullName = ""
    planet = ""
    gender = ""
    height = ""
    rawPlanet = ""
    rawFilms = []
    films = []
}

/*LISTENERS*/
submit.addEventListener('click', (e)=>{
    e.preventDefault()
    resetGeneralInfo()
    checkViability()
})