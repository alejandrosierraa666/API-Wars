const submit = document.getElementById('submit')
const character = document.getElementById('character')
let fullName = ""
let planet = ""
let gender = ""
let height = ""

const searchCharacter = async () =>{
    let response = await fetch(`https://www.swapi.tech/api/people/?name=${character.value}`)
    let data = await response.json()

    console.log(data.result)


}


const checkViability = () =>{
    if(!character.value || character.value == "") return
    
    searchCharacter()
}

submit.addEventListener('click', (e)=>{
    e.preventDefault()
    checkViability()
})