State=0;
Pixels=[];

for (i=0;i<400;i++){
    document.getElementById("paper").innerHTML+=
        "<div class= 'pixel' id='"+i+"' onmouseover='sth(id)'></div>";
}

document.getElementById("paper").addEventListener('mousedown',function () {
   State=1;
});
document.getElementById("paper").addEventListener('mouseup',function () {
   State=0;
});
function sth(id) {
    if(State==1) {
        Pixels.push(id)
        document.getElementById(id).style.background = "red";
    }
}
setInterval(function () {
   document.getElementById(Pixels[0]).style.background="";
   Pixels.shift()
},2000);