
    const levels={
        easy:["🌸","🌻","🪻","🪷","🌸","🌻","🪻","🪷"],
        medium:["🌸","🌻","🪻","🪷","🌼","🍀","🌸","🌻","🪻","🪷","🌼","🍀"],
        hard:["🌸","🌻","🪻","🪷","🌼","🍀","🏵️","🌹","🌸","🌻","🪻","🪷","🌼","🍀","🏵️","🌹"]

    };

    let currentlevel="easy";
    let first=null;
    let second=null;
    let lock=false;
    let moves=0;
    let matches=0;

    const game = document.getElementById("game");

    function shuffle(array){
        return array.sort(()=> 0.5- Math.random());
    }

    function startgame(level=currentlevel){
        currentlevel=level;
        game.innerHTML="";

        moves=0;
        matches=0;

        document.getElementById("move").innerText=moves;
        document.getElementById("match").innerText=matches;
        let data = shuffle([...levels[level]]);

        data.forEach(symbol => {
            const card= document.createElement("div");
            card.classList.add("card");

            card.innerHTML=`
            <div class="inner">
            <div class="front">${symbol}</div>
            <div class ="back">💭</div>
            </div>`;

            card.addEventListener("click",()=>flip(card,symbol));
            game.appendChild(card);
            
        });

    }

    function flip(card,symbol){
        if (lock|| card.classList.contains("flipped"))return;
        card.classList.add("flipped");

        if(!first){
            first={card,symbol};
        }
        else{
            second={card,symbol};
            moves++;
            document.getElementById("move").innerText=moves;
            lock=true;
            
            if (first.symbol===second.symbol){
                matches++;
                document.getElementById("match").innerText=matches;
                reset();

                if(matches===levels[currentlevel].length / 2){
                    setTimeout(()=>{
                        if(currentlevel==="easy")
                           { alert(" 🎉 Level Easy Completed !!!");
                            startgame("medium");}
                        else if(currentlevel==="medium")
                            {alert(" 🎉 Level Medium Completed !!!");
                            startgame("hard");}
                        else
                            alert(" 🏆 Level Hard Completed");
                    },500);
                }
            }
            else{
                setTimeout(()=>{
                    first.card.classList.remove("flipped");
                    second.card.classList.remove("flipped");
                    reset();
                },800);
            }

        }

    }
    function reset(){
        first = null;
        second = null;
        lock =false;
    }
    startgame();

