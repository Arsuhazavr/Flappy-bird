//Variables
let bird = new Image()
let background = new Image()
let pipeDown = new Image()
let pipeUp = new Image()
let road = new Image()
let flyAudio = new Audio()
let ScrAudio = new Audio()
let cvs = document.getElementById("canvas")
let scr = document.getElementById("score")
let maxscr = document.getElementById("max")
let ps = document.getElementById("ps")
let ctx = cvs.getContext("2d")
let xPos = 10
let yPos = 150
let Gravity = 0.2
let pipe = []
let score = 0
let maxScore = 0
let pause = false

//VariablesInfo
bird.src = "Img/bird.png"
background.src = "Img/back.png"
pipeDown.src = "Img/pipeBottom.png"
pipeUp.src = "Img/pipeUp.png"
road.src = "Img/road.png"
flyAudio.src = "Audio/fly.mp3"
ScrAudio.src = "Audio/score.mp3"
cvs.width = 256
cvs.height = 512


//Script
pipe[0] = {
    x: cvs.width,
    y: 0
}

function Physic() {
    if(!pause){ctx.drawImage(background, 0, 0)
    ctx.drawImage(bird, xPos, yPos)
    ctx.drawImage(road, 0, cvs.height - road.height)
    if (yPos + bird.height >= cvs.height - road.height) {
        Gravity -= 40;
        reload()
    }
    Gravity += 0.1
    yPos += Gravity

    for (let i = 0; i < pipe.length; i++) {
        if (pipe[i].x < -pipeUp.width) {
            pipe.shift()
        } else {
            ctx.drawImage(pipeUp, pipe[i].x, pipe[i].y)
            ctx.drawImage(pipeDown, pipe[i].x, pipe[i].y + pipeUp.height + 110)
            pipe[i].x -= 1
            if (pipe[i].x == 80) {
                pipe.push({
                    x: cvs.width,
                    y: Math.floor(Math.random() * pipeUp.height) - pipeUp.height
                }
                )
            }
        }

        if(xPos + bird.width >= pipe[i].x &&
        xPos <= pipe[i].x + pipeUp.width &&
        (yPos <= pipe[i].y + pipeUp.height ||
            yPos + bird.width >= pipe[i].y + pipeUp.height + 110
        )
        ){
            reload()
        }
        if(pipe[i].x == 0){
            score += 1
            scr.innerHTML = 'Score : ' + score
            ScrAudio.play()
        }
        if(maxScore <= score){
            maxScore = score
            maxscr.innerHTML = 'Max Score : ' + maxScore
        }
    }
} 
}


document.addEventListener("keydown", function(event){
    if(event.code == 'ArrowUp' || event.code == 'Space'){
        Gravity -= 4;
        flyAudio.play()
    }
})

cvs.addEventListener("mousedown", Jump)

function Jump(){
    Gravity -= 4;
    flyAudio.play()
}

function reload(){
    score = 0
    scr.innerHTML = 'Score : ' + score
    Gravity = 0.2
    xPos = 10
    yPos = 150
    pipe = []
    pipe[0] = {
        x: cvs.width,
        y: 0
    }
}

function Pause(){
    pause = !pause
    if (pause == false){
            ps.innerHTML = 'ΙΙ'
        }
    else if(pause == true){
        ps.innerHTML = '▶'
    }
}

setInterval(Physic, 20)
