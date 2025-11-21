let box= document.querySelector("#box")
let h1 = document.querySelector("#box h1")

document.addEventListener("keydown", (e) => {
    if(e.key === ""){
        h1.innerHTML = "space"
    }
    else{
        console.log(e.key)
        h1.innerHTML = e.key
    }
    
})