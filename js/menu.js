/*JS QUE CONTROLA EL COMPORTAMIENTO DEL MENÚ*/
const list = document.getElementById('list')
const char = document.getElementById('character')

const updateContent = (e) =>{
    window.scrollTo({top:0, behavior:'smooth'})
    char.value = e.target.textContent
}


list.addEventListener('click', (event)=>{
    if(event.target.tagName == 'P') updateContent(event)
})