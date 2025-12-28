
import {useEffect, useState, useRef} from "react";
import './App.css'
import { Tetris} from "./Tetris.js";

const t = new Tetris();

export default function App() {
    const rows = 22;
    const cols = 10;

    const [board, setBoard] = useState([...t.board]);
    const [next_board, setNext_board] = useState([...t.next_board]);
    const [gameOver, setGameOver] = useState(false);
    const [lines, setLines] = useState(0);
    const [score, setScore] = useState(0);
    const intervalRef = useRef(null);


    useEffect(() => {
        // Schedule the interval
        intervalRef.current = setInterval(() => {
            if (!t.gameOver) {
                t.down();
                setBoard([...t.board]);
            }
        }, 1000);


        return () => clearInterval(intervalRef.current);
    }, []);


    useEffect(() => {
        setNext_board([...t.next_board])
        console.log("test")
    }, [t.next_board]);

    useEffect(() => {
        if (t.check_if_game_over()) {
            setGameOver(true);
        }
    }, [t.gameOver]);
    useEffect(() => {
        setScore(t.score);
        setLines(t.lines);
    }, [t.lines]);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'ArrowUp') {
                t.rotate();
                setBoard([...t.board])
                }

        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, []);
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'ArrowLeft') {
                t.left();
                setBoard([...t.board])
            }

        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'ArrowRight') {
                t.right();
                setBoard([...t.board])
            }

        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === ' ') {
                t.hard_drop();
                setBoard([...t.board])
            }

        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'ArrowDown') {
                t.down();
                setBoard([...t.board])
            }

        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, []);

    const handleRestart = () => {
        t.restart();
        setGameOver(false);
        setBoard([...t.board]);
    }

    const nextCells = []
    if (next_board !== undefined) {
        console.log("next_board", next_board);
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 4; j++) {
                const isHighLighted = next_board[i][j] !== 0;
                nextCells.push(
                    <div
                        key={`${i}-${j}`}
                        className = "next-cell"
                        style={{
                            gridRow: i+1,
                            gridColumn: j+1,
                            backgroundColor: isHighLighted ? next_board[i][j] : 'gray',
                        }}
                    />
                )
            }
        }
    }

    const cells = [];
    if (board[0][0] !== undefined) {
        // Generate cells

        for (let r = 2; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const isHighlighted = board[r][c] !== 0;
                cells.push(
                    <div
                        key={`${r}-${c}`}
                        className="cell"
                        style={{
                            gridRow: r+1-2,
                            gridColumn: c+1,
                            backgroundColor: isHighlighted ? t.board[r][c] : 'lightgray',
                        }}
                    />
                );
            }
        }
    }

    return <div className="container">
            <div className="score">
            <div className="score-text"><p>{`Score:${score}`}</p><p>{`Lines:${lines}`}</p></div>
    </div>
        <div className="grid">{cells}</div>
        <div className="next-piece">
            <div className="next-piece-text">Next</div>
            <div className="next-piece-grid">{nextCells}</div>
        </div>
        {gameOver && (
            <div className="overlay">
                <div className="overlay-content">
                    <h1>Game Over</h1>
                    <button onClick={handleRestart}>Restart</button>
                </div>
            </div>
        )}
        </div>
  }





