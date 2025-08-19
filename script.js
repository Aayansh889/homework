var number=0;
var start=document.getElementById("button-start");
var stop= document.getElementById("button-stop");
var reset=document.getElementById("button-reset");
var interval=Interval;
buttonStart.onclick= function() {
     clearInterval(Interval);
    Interval= setInterval(startTimer)
    }

    buttonStop.onclick=function() {
        clearInterval(Interval);
    }

    buttonReset.onclick= function() {
        clearInterval(Interval);
        number=0;
    }
    function startTimer(){
        number++;
    }
