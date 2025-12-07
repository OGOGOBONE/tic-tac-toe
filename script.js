const gameboard = (function() {
    let tiles = [];

    function makeTiles() {
        tiles = [];
        for (let i = 0; i < 9; i++) {
            tiles.push("");
        };
        renderTiles();
    };

    function changeTile(index, character) {
        if (tiles[index] === "") {
            tiles[index] = character;
        };
        renderTiles();
        console.log(tiles);
    };

    function renderTiles() {
        const divs = document.querySelectorAll("div div");
        for (let i = 0; i < tiles.length; i++) {
            divs[i].textContent = tiles[i];
        };
    };

    function viewTiles() {
        return tiles;
    };

    makeTiles();

    return {makeTiles, changeTile, viewTiles};
})();

const players = (function() {
    let players = [];

    function makePlayer(name) {
        if (players.length === 0) {
            players.push({name, mark: "X"});
        } else if (players.length === 1) {
            players.push({name, mark: "O"});
        };
    };

    function swapMarks() {
        for (const player of players) {
            if (player.mark === "X") {
                player.mark = "O";
            } else {
                player.mark = "X";
            };
        };
    };

    function viewPlayers() {
        return players;
    };

    return {makePlayer, swapMarks, viewPlayers};
})();

const game = (function() {
    let turn = 0;

    function placeMark(index) {
        const character = (turn++ % 2 === 0 ? "X" : "O");
        gameboard.changeTile(index, character);
        if (evalWin() === 1) {
            declareWinner();
        };
    };

    function rowWin() {
        for (let i = 0; i < 3; i++) {
            let row = (gameboard.viewTiles()[i * 3] === gameboard.viewTiles()[i * 3 + 1] && 
            gameboard.viewTiles()[i * 3] === gameboard.viewTiles()[i * 3 + 2] &&
            gameboard.viewTiles()[i * 3] !== "" ? 1 : 0);
            if (row === 1 && gameboard.viewTiles()[i * 3] === "X") {
                return 1;
            } else if (row === 1 && gameboard.viewTiles()[i * 3] === "O") {
                return 2;
            };
        };
        return 0;
    };

    function colWin() {
        for (let i = 0; i < 3; i++) {
            let col = (gameboard.viewTiles()[i] === gameboard.viewTiles()[i + 3] && 
            gameboard.viewTiles()[i] === gameboard.viewTiles()[i + 6] &&
            gameboard.viewTiles()[i] !== "" ? 1 : 0);
            if (col === 1 && gameboard.viewTiles()[i] === "X") {
                return 1;
            } else if (col === 1 && gameboard.viewTiles()[i] === "O") {
                return 2;
            };
        };
        return 0;
    };

    function diagWin() {
        for (let i = 1; i < 3; i++) {
            let diag = (gameboard.viewTiles()[4] === gameboard.viewTiles()[4 - i * 2] && 
            gameboard.viewTiles()[4] === gameboard.viewTiles()[4 + i * 2] &&
            gameboard.viewTiles()[4] !== "" ? 1 : 0);
            if (diag === 1) {
                return 1;
            };
        };
        return 0;
    };

    function evalWin() {
        if (rowWin() + colWin() + diagWin() >= 1) {
            return 1;
        };
    };

    function declareWinner() {
        const player1Score = document.getElementById("player1Score");
        const player2Score = document.getElementById("player2Score");
        const whoWon = (turn % 2 === 0 ? 2 : 1);
        const announcement = document.getElementById("announcement");
        if (whoWon === 1) {
            player1Score.textContent = Number(player1Score.textContent) + 1;
            announcement.textContent = `${players.viewPlayers()[0].name} won!`
        } else if (whoWon === 2) {
            player2Score.textContent = Number(player2Score.textContent) + 1;
            announcement.textContent = `${players.viewPlayers()[1].name} won!`
        };
        const end = document.getElementById("end");
        end.showModal();
    };

    return {placeMark};
})();

const dialog = document.querySelector("dialog");
const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");
const player1Name = document.getElementById("player1Name");
const player2Name = document.getElementById("player2Name");
const playerButton = document.getElementById("playerButton");
playerButton.addEventListener("click", () => {
    players.makePlayer(player1.value);
    players.makePlayer(player2.value);
    player1Name.textContent = players.viewPlayers()[0].name;
    player2Name.textContent = players.viewPlayers()[1].name;
    dialog.close();
});
const changeOpp = document.getElementById("changeOpp");
changeOpp.addEventListener("click", () => {
    location.reload();
});
const rematch = document.getElementById("rematch");
const end = document.getElementById("end");
rematch.addEventListener("click", () => {
    gameboard.makeTiles();
    players.swapMarks();
    end.close();
})

const divs = document.querySelectorAll("div div");
divs.forEach(item => {
    item.addEventListener("click", () => {
        game.placeMark(item.id - 1);
    });
});
