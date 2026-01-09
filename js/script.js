/*BLOQUE DE DEFINICION DE VARIABLES*/

const submit = document.getElementById('submit')
const character = document.getElementById('character')
const personalInfo = document.getElementById('personalInfo')
const peliculas = document.getElementById('films')
let estado = true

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
    for (let f of rawFilms){
        let response = await fetch(f)
        let data = await response.json()
        films.push(data.result.properties.title)
    }
}

//funcion que va a comprobar los datos que me llegan de la API, inlcuyendo un mensaje predefinido en caso de que éstos sean N/A. A su vez se encarga de añadir una clase css, en el caso de que la tuviese
const checkInfo = (data, element, option, className) =>{
    if(data == 'N/A'){
        element.textContent = `${option.charAt(0).toUpperCase() + option.slice(1)} : No se conoce ${option} para esta película`
        element.classList.add('not__found')
    }else{
        element.textContent = `${option.charAt(0).toUpperCase() + option.slice(1)} : ${data.toLowerCase()}`
        if(className != null) element.classList.add(className)
    }
}

//esta funcion se va a encargar de hacer la petición a la segunda API
const getAditionalInfo = async () =>{
    let box = document.createDocumentFragment()

    films.forEach(f =>{
        fetch(`https://www.omdbapi.com/?t=${f}&apikey=${KEY}`)
            .then(response => response.json())
            .then(data => {

                console.log(data)
                let article = document.createElement('ARTICLE')
                let titulo = document.createElement('P')
                let image = document.createElement('IMG')
                let resume = document.createElement('P')
                let pais = document.createElement('P')
                let actors = document.createElement('P')
                let duracion = document.createElement('P')
                let fecha = document.createElement('P')

                article.classList.add('film')
                titulo.classList.add('character__planet')

                image.src = data.Poster
                image.classList.add('imagen')

                //Comprobamos si la ruta de imagen está mal. Ponemos un cartel predefinido
                image.onerror = () =>{
                    image.src = '../assets/images/noDisponible.png'
                }

                titulo.textContent = data.Title.toLowerCase()

                checkInfo(data.Plot, resume, 'resumen', 'resume')

                checkInfo(data.Country, pais, 'pais', null)
                
                checkInfo(data.Actors, actors, 'actores', 'character__planet')

                checkInfo(data.Runtime, duracion, 'duración', null)

                checkInfo(data.Released, fecha, 'fecha', 'character__gender')


                article.append(titulo, image, resume, pais, actors, duracion, fecha)
                box.appendChild(article)
                peliculas.appendChild(box)
            })
    })

    estado = true

}

//funcion que se va a encargar de hacer una peticion a la API y recojer la informacion del personaje
const searchCharacter = async () =>{
    let response = await fetch(`https://www.swapi.tech/api/people/?name=${character.value}`)
    let data = await response.json()
    let box = document.createDocumentFragment()

    console.log(data)
    
    fullName = data.result[0].properties.name.toLowerCase()
    data.result[0].properties.gender == 'n/a' ? gender = 'Desconocido' : gender = data.result[0].properties.gender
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
    nombre.classList.add('character__name')
    sexo.textContent = `Género : ${gender}`
    sexo.classList.add('character__gender')
    altura.textContent = `Altura : ${height} cm`
    altura.classList.add('character__gender') 
    origen.textContent = `Planeta de origen : ${planet}`
    origen.classList.add('character__planet')

    box.append(nombre, sexo, altura, origen)
    personalInfo.appendChild(box)
    personalInfo.style.display = 'block'

    if(films.length > 0) getAditionalInfo()
    else{
        estado = true
        peliculas.innerHTML = '<p class="not__found">No se han encontrado peliculas relacionadas con este personaje!</p>'
    }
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
    personalInfo.style.display = 'none'
    peliculas.innerHTML = ""
}

/*LISTENERS*/
submit.addEventListener('click', (e)=>{
    e.preventDefault()

    if(estado){
        estado = false
        resetGeneralInfo()
        checkViability()
    }
})