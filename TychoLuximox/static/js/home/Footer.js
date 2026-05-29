var pupil = document.getElementsByClassName("pupil");
var balls = document.getElementsByClassName("ball");
document.onmousemove = function(){
var x = event.clientX * 100 / window.innerWidth + "%";
var y = event.clientY * 100 / window.innerHeight + "%";

for(var i=0;i<2;i++){
    balls[i].style.left = x;
    balls[i].style.top = y;
    balls[i].style.transform = "translate(-"+x+",-"+y+")";

    pupil[i].style.left = x;
    pupil[i].style.top = y;
    pupil[i].style.transform = "translate(-"+x+",-"+y+")";
}
}
