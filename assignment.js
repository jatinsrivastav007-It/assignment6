let btn = document.getElementById("toggleBtn")


if(localStorage.getItem("mode") === "dark"){
    document.body.classList.add("dark")
}

btn.onclick = function(){

    document.body.classList.toggle("dark")

    if(document.body.classList.contains("dark")){
        localStorage.setItem("mode","dark")
    }else{
        localStorage.setItem("mode","light")
    }

}