const Gameboard = (function () {
  //El tablero de juego se guarda como un array
  let board = ["", "", "", "", "", "", "", "", ""];

  //Funcion para obtener el estado actual del tablero
  const getBoard = () => {
    return [...board];
  };

  //Funcion para marcar una casilla con X o O
  const markCell = (index, marker) => {
    if (board[index] !== "") {
      console.log("Cell is already marked");
      return false;
    }
    board[index] = marker;
    return true;
  };

  const resetBoard = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return {
    getBoard,
    markCell,
    resetBoard,
  };
})();

function Player(name, marker) {
  this.name = name;
  this.marker = marker;
}

function GameController(nombre1, nombre2) {
  const Player1 = new Player(nombre1, "X");
  const Player2 = new Player(nombre2, "O");

  function obtenerNombre(currentMarker) {
    if (Player1.marker === currentMarker) {
      return Player1.name;
    } else {
      return Player2.name;
    }
  }
  const mensaje = document.getElementById("mensaje");

  Gameboard.resetBoard();

  let currentPlayer = ["X", "O"][Math.floor(Math.random() * 2)];
  console.log("Es el turno de: " + obtenerNombre(currentPlayer));

  mensaje.innerText = "Es el turno de: " + obtenerNombre(currentPlayer);

  let partidaTerminada = false;

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], //filas
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], //columnas
    [0, 4, 8],
    [2, 4, 6], //diagonales
  ];

  // Funcion que extrae el nombre del ganador
  const getWinnerMarker = () => {
    const board = Gameboard.getBoard();
    // Funcion que me retorna la combinacion ganadora tipo: [0,1,2]
    const combinacionGanadora = winningCombos.find((combo) => {
      return (
        board[combo[0]] !== "" &&
        board[combo[0]] === board[combo[1]] &&
        board[combo[1]] === board[combo[2]]
      );
    });

    if (combinacionGanadora) {
      const winnerMarker = board[combinacionGanadora[0]]; // winnerMarker ahora es "X" o "O"
      // Función para ver quien es el ganador
      return obtenerNombre(winnerMarker);
    } else {
      return;
    }
  };

  function playRound(index) {
    const board = Gameboard.getBoard();

    if (!partidaTerminada) {
      if (board[index] === "") {
        Gameboard.markCell(index, currentPlayer);
        console.log("En la casilla: " + index + ", se marco: " + currentPlayer);
        const winnerName = getWinnerMarker();

        if (winnerName !== undefined) {
          console.log("Ganó: " + winnerName);
          mensaje.innerText = "¡Ganaste " + winnerName + "! A festejar.";
          partidaTerminada = true;
        } else {
          const boardUpdate = Gameboard.getBoard();
          if (boardUpdate.includes("")) {
            if (currentPlayer === "X") {
              currentPlayer = "O";
              console.log("Turno de: " + currentPlayer);
              mensaje.innerText =
                "Es el turno de: " + obtenerNombre(currentPlayer);
            } else {
              currentPlayer = "X";
              console.log("Turno de: " + currentPlayer);
              mensaje.innerText =
                "Es el turno de: " + obtenerNombre(currentPlayer);
            }
          } else {
            console.log("Es un empate, vuelvan a jugar");
            mensaje.innerText = "¡Empataron! Suerte la proxima. ¡A jugar!";
            partidaTerminada = true;
          }
        }
      }
    }
  }

  return { playRound };
}

function iniciarPartida(nombre1, nombre2) {
  const juegoActual = GameController(nombre1, nombre2);
  const board = document.getElementById("board");

  board.replaceChildren();

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    board.appendChild(cell);
    cell.setAttribute("class", "cell");
    cell.dataset.index = i;
    cell.addEventListener("click", () => {
      juegoActual.playRound(i);
      renderBoard();
    });
  }

  function renderBoard() {
    const board = Gameboard.getBoard(); //Obtiene el estado actual del tablero
    const cells = document.querySelectorAll(".cell"); //Obtiene las casillas

    cells.forEach((cell, index) => {
      cell.textContent = board[index];
    });
  }

  renderBoard();
}

const btnIniciarPartida = document.getElementById("btnIniciarPartida");
const btnResetearPartida = document.getElementById("btnResetearPartida");

btnIniciarPartida.addEventListener("click", () => {
  const nombre1 = document.getElementById("inputNombre1").value;
  const nombre2 = document.getElementById("inputNombre2").value;

  btnResetearPartida.addEventListener("click", () => {
    iniciarPartida(nombre1, nombre2);
  });

  document.getElementById("modalOverlay").style.display = "none";
  btnResetearPartida.style.display = "block";
  iniciarPartida(nombre1, nombre2);
});
