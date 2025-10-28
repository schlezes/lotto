/*global
    console
    window
*/
//  program variables

var project = [
    "this is single page ap",
    "random number generator",
    "38 numbers",
    "5 random quick picks",
    "click the <span>quick pick</span> button",
    "to get 5 random numbers",
    "the random generator will start all over",
    "numbers matched will appear in red",
    " the program will stop when 5 numbers are matched",
    "if no numbers are matched at 38 the program will stop",
    "number duplicates are skipped as they are already picked",
    "there are no duplicates allowed in the 5 quick picks",
    "the random number generator does tend to duplicate numbers"
];

var methods = [
    "Math.random()",
    "array.forEach()",
    "array.filter()",
    "if else",
    "concat",
    "array.push()",
    "set interval",
    "set timeout",
    "click event",
    "onmouseover event",
    "document.body.appendChild()",
    "document.createElement()",
    "event.target.id",
    "add.addEventListener()",
    "array.splice()",
    "canvas",
    "object refinement",
    "css transisition"
];

//  run game
var getId = (id) => document.getElementById(id);

function runGame() {
    "use strict";

    var lottery = [];

    var myNav = ["<a href='#'>instructions</a>",
            "<a href='#'>methods</a>"];
    /*    var menuNav = ["", "", "<h2>Lottery</h2>", ""];*/
    var str = "headerDiv";
    var i;
    var div; // variable for headerDiv and bodyDiv for inside function

    //  container + side by side divs inside

    var gameDiv = [];
    var result;
    for (i = 0; i < 3; i = i + 1) {
        result = str.concat(i);
        gameDiv.push(result);
        if (i === 0) {
            div = gameDiv;
            div[i] = document.createElement("div");
            div[i].id = "gameDiv" + i;
            div[i].className = "headerContainer";
            getId("content").appendChild(div[i]);


        } else {
            div[i] = document.createElement("div"); // 1 = headerdiv[1]
            div[i].id = "gameDiv" + i;
            div[i].style.border = "black 1px dashed";
            div[i].style.width = 125 + "px";
            div[i].innerHTML = myNav[i - 1];
            // div[i].className = "headerDiv";
            console.log(div[i]);
            div[i].addEventListener('click', action, false);

            gameDiv[0].appendChild(div[i]);
        }
    }


    var menuDiv = [];

    for (i = 0; i < 4; i = i + 1) {
        // console.log(str);
        result = str.concat(i);
        menuDiv.push(result);
        if (i === 0) {
            div = menuDiv;
            div[i] = document.createElement("div"); //  this over writes "menuDiv0" the array value at 0 changed
            div[i].className = "menuContainer";
            div[i].id = "menuDiv" + i;
            getId("content").appendChild(div[i]);
        } else {
            div[i] = document.createElement("div");
            div[i].id = "menuDiv" + i;
            div[i].className = "lottoMenuDiv";
            // div[i].innerHTML = menuNav[i - 1];
            menuDiv[0].appendChild(div[i]);
        }
    }

    menuDiv[2].style.textAlign = "center";

    //  - - - - - - - - mouse action center - - - -

        function replace() {
        menuDiv[2].innerHTML = "";
        gameDiv[1].addEventListener('click', action, false); //  after clear
        gameDiv[2].addEventListener('click', action, false); //  after clear

    }

    function action(event) {
        menuDiv[2].style.color = "blue";
        menuDiv[2].style.fontSize = "0.9em";
        menuDiv[2].style.display = "block";

        var z = event.currentTarget; // - - > div
        console.log(z.id); //  - - > headerDiv1, headerDiv2, headerDiv3
        console.log(z.textContent); // - - > instructions, a single page ap, methods

        menuDiv[2].addEventListener('click', replace, false);

        if (z.textContent === "instructions") {
            menuDiv[2].style.textAlign = "left";
            menuDiv[2].innerHTML = ""; // clear first
            gameDiv[1].removeEventListener('click', action, false); // no repeat
            gameDiv[2].addEventListener('click', action, false); // activate methods

            for (i = 0; i < project.length; i = i + 1) {
                menuDiv[2].innerHTML += project[i] + "<br />";
            }

        } else {
            menuDiv[2].style.textAlign = "right";
            menuDiv[2].innerHTML = ""; //  clear first
            gameDiv[2].removeEventListener('click', action, false); // no repeat
            gameDiv[1].addEventListener('click', action, false); // activate instructions

            for (i = 0; i < methods.length; i = i + 1) {
                menuDiv[2].innerHTML += methods[i] + "<br />";
            }
        }
    }

    // function replace() {
    //     menuDiv[2].innerHTML = "";
    //     gameDiv[1].addEventListener('click', action, false); //  after clear
    //     gameDiv[2].addEventListener('click', action, false); //  after clear

    // }

    //  - - - - - - - - mouse action center - - - -

    str = "bodyDiv";

    function styleDiv(height, width, textAlign, border, backgroundColor, display, margin) {
        div[i].style.height = height;
        div[i].style.width = width;
        div[i].style.textAlign = textAlign;
        div[i].style.border = border;
        div[i].style.backgroundColor = backgroundColor;
        div[i].style.display = display;
        div[i].style.margin = margin;
    }

    var bodyDiv = [];

    for (i = 0; i < 39; i = i + 1) {
        div = bodyDiv;
        result = str.concat(i);
        bodyDiv.push(result);
        if (i === 0) {
            div[i] = document.createElement("div");
            styleDiv("auto", "auto", "center", "1px dotted black", "#ffffff", "inline-block", "2px");
            div[i].style.boxShadow = "3px 5px 7px #666666";
            div[i].style.marginBottom = "2%";
            div[i].style.borderRadius = "5px 5px 5px 5px";
            getId("content").appendChild(div[i]);
        } else {
            div[i] = document.createElement("div");
            div[i].innerHTML = i;
            div[i].style.fontSize = "2em";
            styleDiv("50px", "50px", "center", "1px dotted black", "inherit", "inline-block", "0.5%");
            div[0].appendChild(div[i]);
        }

    }

    //  begin the random number generator
    //  show some action
    //  color the picks
    //  start by setting a timeout

    var numInterval;
    intervalBegin();
    var n;
    var all = [];
    var count = -1;
    var noDups = [];

    function intervalBegin() {
        numInterval = setInterval(go, 150);
    }

    //  need 39 numbers otherwise does not end

    function go() {
        count = count + 1; // counter for resolving duplicates
        numGen(1, 39);
    }

    function numGen(min, max) {
        n = Math.floor(Math.random() * (max - min)) + min;
        all.push(n);

        noDups = all.filter(function (value, index, array) {
            return (array.indexOf(value) === index);
        });

        //  extract the duplicates

        if (noDups.length >= 38) {
            console.log(noDups);
            lottery.forEach(checkLotto);
            intervalStop();
            // color last cell
            bodyDiv[n].style.backgroundColor = "#ff00ff";
            menuDiv[1].addEventListener("click", storeNbr);

            console.log("stopped");
        } else if (count !== noDups.lastIndexOf(noDups[noDups.length - 1])) {
            // console.log("skip-it");
            count = count - 1; // have to adjust the count to go forward again

        } else {
            bodyDiv[n].style.backgroundColor = "#ff00ff";
            lottery.forEach(checkLotto);
        }
    }

    function intervalStop() {
        clearInterval(numInterval);
    }

    //  now check the  numbers //

    var winBox = [];

    function checkLotto(value) {
        if (noDups[noDups.length - 1] === value) {
            winBox.push(value);
            var five = winBox.filter(function (value, index, array) {
                return (array.indexOf(value) === index);
            });

            //  no repeats//

            for (i = 0; i < five.length; i = i + 1) {
                if (noDups[noDups.length - 1] === five[i]) {
                    // console.log(bodyDiv[five[i]].innerHTML);
                    bodyDiv[bodyDiv[five[i]].innerHTML].style.border = "3px solid red";
                    bodyDiv[bodyDiv[five[i]].innerHTML].style.color = "#00ff00";
                    bodyDiv[bodyDiv[five[i]].innerHTML].style.backgroundColor = "#000000";

                    bodyDiv[bodyDiv[five[i]].innerHTML].style.fontWeight = "bold";

                    menuDiv[2].style.textAlign = "center";
                    menuDiv[2].innerHTML = "<h2>" + (i + 1) + " " + "out of 5 picked</h2>";

                } else {
                    console.log("do nothing");
                }
                lotteryDiv[0].innerHTML = "";
            }

            if (five.length === 5) {
                intervalStop();
                console.log("game-ended all matched");
                lotteryDiv[0].innerHTML = "<h2> Winner - You Won the Lottery - Winner</h2>";
                lotteryDiv[0].style.backgroundColor = "#00ff00";
                lotteryDiv[0].style.borderRadius = 5 + "px";

                startDiv();
            }
        }
    }

    //  make two divs

    str = "lotteryDiv";
    var lotteryDiv = [];

    for (i = 0; i < 2; i = i + 1) {
        result = str.concat(i);
        lotteryDiv.push(result);
        if (i === 0) {
            div = lotteryDiv;
            div[i] = document.createElement("div");
            div[i].innerHTML = "<h2>Lottery</h2>";
            menuDiv[3].appendChild(div[i]);

        } else {
            div[i] = document.createElement("button");
            div[i].type = "button";
            div[i].innerHTML = "quick pick";
            div[i].style.backgroundColor = "#00ff00";
            menuDiv[1].appendChild(div[i]);
            div[i].addEventListener("click", storeNbr);
        }
    }

    //  show some action with some random numbers
    //  color the picks to show action

    //  then click the button for 5 random numbers

    var j;
    var m;

    function storeNbr() {

        div[1].removeEventListener("click", storeNbr); // mis-firing ?
        // stop further clicks on inst and methods
        gameDiv[1].removeEventListener('click', action, false);
        gameDiv[2].removeEventListener('click', action, false);
        menuDiv[2].innerHTML = " ";

        lottery = [];
        for (j = 0; j < 5; j = j + 1) {
            lottoGen(1, 38);
        }

        function lottoGen(min, max) {
            m = Math.floor(Math.random() * (max - min)) + min;
            lottery.push(m);
            // console.log(lottery);
        }
        //  no duplicates in lottery . . //
        var dup = lottery.filter(function (value, index, array) {
            return (array.indexOf(value) === index);
        });
        // console.log(dup);
        lottery = dup.slice(0);
        // console.log(lottery);

        if (dup.length <= 4) {
            lottoGen(1, 38);
        } else {
            var clutter = lottery.sort(function (a, b) {
                return a - b;
            }).toString();
            console.log(clutter);

            createIt();
        }
    }

    //  okay, got the 5 numbers now get the lotto going
    //  also remove the event handler on the quick pick
    //  clear the boxes

    function createIt() {
        var lotto = document.createElement("div"); //  used to be spot
        lotto.className = "lotto"; //  used to be spot
        // lotto.innerHTML = clutter;                  //  used to be spot
        lotteryDiv[0].appendChild(lotto); //  used to be spot

        intervalStop(); // stop-it here
        all = []; // clear the array
        noDups = []; // clear the array
        count = -1; //  have to clear the count

        //  clear the existing pink boxes
        //  start-over random number generator

        for (n = 0; n <= 38; n = n + 1) {
            bodyDiv[n].style.backgroundColor = "#ffffff";
        }
        menuDiv[1].innerHTML = "";
        menuDiv[1].style.color = "#00ff00";
        menuDiv[1].style.fontSize = "1.5em";
        menuDiv[1].style.fontWeight = "bold";

        //  show the quick pick numbers

        for (n = 0; n <= 4; n = n + 1) {
            menuDiv[1].textContent += lottery[n] + " ";
        }

        intervalBegin(); //  start-it again here
    }

    //   game ended start again with ending div

    function startOver() {
        // "use strict";
        location.reload();

    }

    function startDiv() {
        // "use strict";
        var pinkDiv = document.createElement("div");
        pinkDiv.innerHTML = "<h2>Lottery Game Over - Click here to begin again</h2>";
        pinkDiv.className = "pinkDiv";
        pinkDiv.addEventListener("click", startOver, false);
        menuDiv[3].appendChild(pinkDiv);
    }
}
runGame();