const cells = document.querySelectorAll(".cell")

let current = "X"

cells.forEach(cell=>{
cell.addEventListener("click",()=>{
if(cell.textContent===""){
cell.textContent=current
checkWinner()
current = current==="X" ? "0" : "X"
}
})
})

function checkWinner(){
const win = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
]

win.forEach(pattern=>{
const [a,b,c]=pattern
if(
cells[a].textContent &&
cells[a].textContent===cells[b].textContent &&
cells[a].textContent===cells[c].textContent
){
alert(cells[a].textContent+" yutdi")
location.reload()
}
})
}