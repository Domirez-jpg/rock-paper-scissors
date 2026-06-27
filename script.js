function getComputerChoice(num = 3) {
    let randomNumber = Math.floor(Math.random() * num);
    
    switch (randomNumber) {
        case 0:
            console.log("rock");
            break;
        case 1:
            console.log("paper");
            break;
        case 2:
            console.log("scissors");
    }
}
