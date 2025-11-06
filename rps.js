const canvas = document.getElementById("canvas1")
const ctx = canvas.getContext("2d")

document.getElementById("rock").addEventListener("click", () => play("rock"))
document.getElementById("paper").addEventListener("click", () => play("paper"))
document.getElementById("scissors").addEventListener("click", () => play("scissors"))

score = 0
function play(playerchoises) {
    const choises = ["rock", "paper", "scissors"];
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.textBaseline = "middle"
    ctx.textAlign = "center"
    ctx.font = "30px ariel"
    ctx.fillStyle = "black"
    if (playerchoises == null) {
        ctx.fillText(`Click on of the buttons to start`, canvas.height / 2, canvas.height - 60)
    } else {
        ctx.fillText(`you chose ${playerchoises}`, canvas.height / 2, canvas.height - 60)
        setTimeout(() => {
            const computer = choises[Math.floor(Math.random() * choises.length)]
            ctx.fillText(`computer chose ${computer}`, canvas.height / 2, canvas.height - 300)
            if (playerchoises == "paper" && computer == "rock") {
                ctx.fillStyle = "green"
                ctx.font = "60px ariel"
                ctx.fillText(`player won`, canvas.width / 2, canvas.height / 2)
                score += 1

            };
            if (playerchoises == "rock" && computer == "scissors") {
                ctx.fillStyle = "green"
                ctx.font = "60px ariel"
                ctx.fillText(`player won`, canvas.width / 2, canvas.height / 2)
                score += 1

            };

            if (playerchoises == "scissors" && computer == "paper") {
                ctx.fillStyle = "green"
                ctx.font = "60px ariel"
                ctx.fillText(`player won`, canvas.width / 2, canvas.height / 2)
                score += 1

            };
            // PC TURn
            if (playerchoises == "scissors" && computer == "rock") {
                ctx.fillStyle = "red"
                ctx.font = "60px ariel"
                ctx.fillText(`computer won`, canvas.width / 2, canvas.height / 2)

            };
            if (playerchoises == "paper" && computer == "scissors") {
                ctx.fillStyle = "red"
                ctx.font = "60px ariel"
                ctx.fillText(`computer won`, canvas.width / 2, canvas.height / 2)

            };
            if (playerchoises == "rock" && computer == "paper") {
                ctx.fillStyle = "red"
                ctx.font = "60px ariel"
                ctx.fillText(`computer won`, canvas.width / 2, canvas.height / 2)

            };
            // ties
            if (playerchoises == "scissors" && computer == "scissors") {
                ctx.fillStyle = "yellow"
                ctx.font = "60px ariel"
                ctx.fillText(`tie`, canvas.width / 2, canvas.height / 2)

            };
            if (playerchoises == "rock" && computer == "rock") {
                ctx.fillStyle = "yellow"
                ctx.font = "60px ariel"
                ctx.fillText(`tie`, canvas.width / 2, canvas.height / 2)

            };
            if (playerchoises == "paper" && computer == "paper") {
                ctx.fillStyle = "yellow"
                ctx.font = "60px ariel"
                ctx.fillText(`tie`, canvas.width / 2, canvas.height / 2)

            };
        }, 1000);



    }

}
play()