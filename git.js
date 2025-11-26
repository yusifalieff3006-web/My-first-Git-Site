let element = document.getElementById("h1")
let x = 1
function change() {
    if(x==1){
        element.innerHTML = "Bye"
        x++
    }
    else{
        element.innerHTML = "Hi"
        x--
    }
}