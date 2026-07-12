let mnBtn=document.getElementById("btn")
mnBtn.addEventListener("click",function(){
    let texte=document.getElementById("mnInput").value
    console.log(texte)
    if(texte===""){
        alert("veillez entrez un mot pour faire ta liste")
        return
    }
    let li=document.createElement('li')
    let maListe=document.getElementById("lolo")
    li.textContent=texte
    maListe.appendChild(li)
    document.getElementById("mnInput").value=""
    let effacer=document.createElement("button")
    li.appendChild(effacer)
    
    effacer.textContent="❌"
    effacer.style.borderRadius="10 px"
    effacer.addEventListener("click",()=>{
    li.remove()
    })
})