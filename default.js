let display = document.getElementById("display")
document.getElementById("a1").onclick = () => display.value += "1"
document.getElementById("a2").onclick = () => display.value += "2"
document.getElementById("a3").onclick = () => display.value += "3"
document.getElementById("a+").onclick = () => display.value += "+"
document.getElementById("a4").onclick = () => display.value += "4"
document.getElementById("a5").onclick = () => display.value += "5"
document.getElementById("a6").onclick = () => display.value += "6"
document.getElementById("a-").onclick = () => display.value += "-"
document.getElementById("a7").onclick = () => display.value += "7"
document.getElementById("a8").onclick = () => display.value += "8"
document.getElementById("a9").onclick = () => display.value += "9"
document.getElementById("a*").onclick = () => display.value += "*"
document.getElementById("a0").onclick = () => display.value += "0"
document.getElementById("a/").onclick = () => display.value += "/"
document.getElementById("a.").onclick = () => display.value += "."
document.getElementById("a=").onclick = () => {
    if(display.value == "67"){
        
    display.value = "You must die..."
    }
    else{
        
    
    display.value = eval(display.value)
    }
}
document.getElementById("delete").onclick = () => display.value = ""