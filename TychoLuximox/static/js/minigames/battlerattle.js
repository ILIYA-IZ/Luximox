document.getElementById("player2").style.display='none';
document.getElementById("Deck").style.display='block';
alert('Build your combination | ترکیبتو بساز');
STATE="DECK";

var unittiles = [
    ["0","0","0","0","0"],
    ["0","0","0","0","0"],
    ["0","0","0","0","0"],
    ["0","0","0","0","0"],
    ["0","0","0","0","0"],
];
var saved = [
    ["","","","",""],
    ["","","","",""],
    ["","","","",""],
    ["","","","",""],
    ["","","","",""],
];
var gonner = [
    ["","","","",""],
    ["","","","",""],
    ["","","","",""],
    ["","","","",""],
    ["","","","",""],
];
boards=["king","w1","w2","w3","b1","b2","b3"];

function start() {
    if(document.getElementById("unit").childElementCount>0) {
        alert("Complete your board| ترکیب کامل کن");
    }
    else {
        STATE="GAME";
        document.getElementById("player2").style.display='flex';
        document.getElementById("Deck").style.display='none';

        for (onboard=8;onboard>0;onboard--){
            Index1=Math.floor(Math.random()*4);
            Index2=Math.floor(Math.random()*4);
            if(unittiles[Index1][Index2]=="0"){
                unittiles[Index1][Index2]=boards[0];
                // alert(boards[0]);
                boards=boards.slice(1);

                }
            }

        // alert(unittiles)

    }
}

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
    if(STATE=="DECK"){
      letters="ABCDE";
      ev.preventDefault();
      var data = ev.dataTransfer.getData("text");
      dataX=parseInt(ev.target.id.toString()[0]);
      dataY=parseInt(ev.target.id.toString()[1]) ;

      // unittiles[dataX][dataY]=data;
      if(document.getElementById(dataX.toString()+dataY.toString()).childElementCount == 0) {
          ev.target.appendChild(document.getElementById(data));
          if (check(dataX, dataY, "") == 0) {
              alert("cant place here|نمیشه اینجا گذاشت");
              document.getElementById("unit").appendChild(document.getElementById(data));
          }
  }
}

//---------------

function check(x,y,player) {
        var wnumb=0;
        var bnumb=0;
        for ( let j=x-1; j<x+2 && j <5;j++) {
            if (j >= 0) {
                for (let i = y - 1; i < y + 2 && i < 6; i++) {
                    if (i >= 0) {
                        checking = document.getElementById(j.toString() + i.toString() + player);
                            if (checking.childNodes[0].id[0] == "w") {
                                if (wnumb >= 2) {
                                    return 0;
                                    break;
                                } else {
                                    wnumb++;
                                }
                            }
                            if (checking.childNodes[0].id[0] == "b") {
                                if (bnumb >= 2) {
                                    return 0;
                                    break;
                                } else {
                                    bnumb++;
                                }
                            }

                        }
                    }

                }
            }
        }
    return 1;
}
//--------------------------
function selecting(id) {
    if(STATE=="GAME" || STATE=="GAME2") {
        var X = document.getElementById(id);
        X.style.background = "#0014ff";
        X.style.fontSize = "5vh";
        if (unittiles[id[0]][id[1]] != "1") {
            if (unittiles[id[0]][id[1]] != "0") {
                X.innerText = document.getElementById(unittiles[id[0]][id[1]]).textContent;
                if (unittiles[id[0]][id[1]] == "king") {
                    document.getElementById("statue").innerText = "YOU WON!!";
                    STATE="GAME";
                }
                if (unittiles[id[0]][id[1]][0] == "w") {
                    document.getElementById("statue").innerText = "YOU SCORES!!";
                    STATE="GAME";
                }
                if (unittiles[id[0]][id[1]][0] == "b") {
                    STATE = "ICY";
                    document.getElementById("statue").innerText = "NOW TAKE A SHOT";
                }
            } else {
                document.getElementById("statue").innerText = "find enemies boards مهره های دشمن رو پیدا کن";
            }
            unittiles[id[0]][id[1]] = "1";

            if(STATE=="GAME"){
                while (true) {
                id2 = Math.floor(Math.random() * 5).toString() + Math.floor(Math.random() * 5).toString();
                if (saved[id2[0]][id2[1]] == "") {
                    var Y = document.getElementById(id2);
                    Y.style.background = "#ff001f";
                    Y.id = "gone";
                    saved[id2[0]][id2[1]] = "1";
                    break
                }
            }
            if (Y.childNodes[0].id == "king") {
                document.getElementById("statue").innerText = "YOU LOOSE!!";
            }
            if (Y.childNodes[0].id[0] == "b") {
                document.getElementById("statue").innerText = "GOTCHA!!";
            }
            if (Y.childNodes[0].id[0] == "w") {
                document.getElementById("statue").innerText = "ITS ALL MINE!!";
            }
            }

        }
    }
}

function Ichooseyou(id) {
    if(STATE=="heal"){
        if(saved[id2[0]][id2[1]] == "1") {
            document.getElementById(id).parentNode.style.background="#008dff";
            saved[id2[0]][id2[1]] = "0";
            STATE = "GAME";
        }
    }
    if(STATE=="mine"){

    }
    if(STATE=="ICY"){
        if(id=="w1"){
            if(confirm("You want to revive?میخواهید یک مهره را برگردانید ")){
                STATE="heal";
            }
        }
        if(id=="w2"){
            if(confirm("You want to freeze?میخواهید یک مهره را برگردانید ")){
            }
        }
        if(id=="w3"){
            if(confirm("You want to plant a mine?میخواهید یک مین بکارید ")){
                STATE="mine"
            }
        }
        if(id=="b1"){
            if(confirm("You want an extra attack?یک حمله اضافی میخواهید ")){
                while (true) {
                id2 = Math.floor(Math.random() * 5).toString() + Math.floor(Math.random() * 5).toString();
                if (unittiles[id2[0]][id2[1]] != "0") {
                    selecting(id2);
                    STATE="GAME2";
                    break
                }
              }
            }
        }

    }
}