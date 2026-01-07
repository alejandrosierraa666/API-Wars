/*BLOQUE DE DEFINICION DE VARIABLES*/

const submit = document.getElementById('submit')
const character = document.getElementById('character')
const personalInfo = document.getElementById('personalInfo')
const peliculas = document.getElementById('films')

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

//esta funcion se va a encargar de hacer la petición a la segunda API
const getAditionalInfo = async () =>{
    let box = document.createDocumentFragment()

    films.forEach(f =>{
        fetch(`https://www.omdbapi.com/?t=${f}&apikey=${KEY}`)
            .then(response => response.json())
            .then(data => {
                
            })
    })
}

//funcion que se va a encargar de hacer una peticion a la API y recojer la informacion del personaje
const searchCharacter = async () =>{
    let response = await fetch(`https://www.swapi.tech/api/people/?name=${character.value}`)
    let data = await response.json()
    let box = document.createDocumentFragment()

    fullName = data.result[0].properties.name
    gender = data.result[0].properties.gender
    height = data.result[0].properties.height
    rawPlanet = data.result[0].properties.homeworld
    rawFilms = data.result[0].properties.films
    planet = await searchPlanet()
    await searchTitles()

    //Creamos la sección del personaje con la informacion de la primera API
    let nombre = document.createElement('H2')
    let sexo = document.createElement('P')
    let altura = document.createElement('P')
    let origen = document.createElement('P')

    nombre.textContent = fullName
    sexo.textContent = `Género : ${gender}`
    altura.textContent = `Altura : ${height} cm` 
    origen.textContent = `Planeta de Origen : ${planet}`

    box.append(nombre, sexo, altura, origen)
    personalInfo.appendChild(box)



    if(films.length > 0) getAditionalInfo()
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

    personalInfo.innerHTML = ""
}

/*LISTENERS*/
submit.addEventListener('click', (e)=>{
    e.preventDefault()
    resetGeneralInfo()
    checkViability()
})