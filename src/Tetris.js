const O = [[4, 14, 15, 5]]
const I = [[13, 14, 15, 16],[4, 14, 24, 34]]
const S = [[5, 4, 14, 13], [4, 14, 15, 25]]
const Z = [[4, 5, 15, 16], [5, 15, 14, 24]]
const L = [[5, 15, 14, 13], [4, 14, 24, 25],[6, 5, 4, 14],[4, 5, 15, 25]]
const J = [[4, 14, 15, 16],[5, 4, 14, 24],[16, 6, 5, 4],[5, 15, 25, 24]]
const T = [[4, 13, 14, 15],[ 4, 14, 24, 15], [4, 5, 6, 15],[5, 15, 25, 14]]
const OT = [0,4,5,1]
const IT = [0,1,2,3]
const ST = [1,2,4,5]
const ZT = [0,1,5,6]
const LT = [2,4,5,6]
const JT = [0,4,5,6]
const TT = [1,4,5,6]



const COLORS = ['red', 'green', 'blue','orange', 'gold', 'purple', 'cyan']
const SHAPES = [O,I,S,Z,L,J,T];
const SHAPES_T = [OT,IT,ST,ZT,LT,JT,TT];

export class Tetris {
    constructor() {
        this.idx = Math.floor(Math.random()*7);
        this.piece = SHAPES[this.idx];
        this.color = COLORS[this.idx];
        this.next_piece = undefined;
        this.next_color = 'gray';
        this.board = Array.from({length: 22}, () => Array(10).fill(0));
        this.pile = Array.from({length: 20}, () => Array(10).fill(0));
        this.delta = 0;
        this.rotation = 0;
        this.gameOver = false;
        this.top_of_board_flag = false;
        this.score = 0;
        this.lines = 0;
        this.next_board = Array.from({length: 2}, () => Array(4).fill(0));
        this.reset()
    }

    reset() {
        if (this.check_if_game_over()) {
            console.log("Game Over!");
            return;
        }
        this.piece = SHAPES[this.idx];
        this.color = COLORS[this.idx];
        this.delta = 0;
        this.rotation = 0;
        this.generate_next_piece(false)
        this.set();
    }

    generate_next_piece(restart) {
        this.next_board = Array.from({length: 2}, () => Array(4).fill(0));

        if (!restart) {
            this.random_no_repeat()
         }
        else {
            this.idx = Math.floor(Math.random()*7);
        }
        this.next_piece = SHAPES_T[this.idx]
        this.next_color = COLORS[this.idx]

        for (const cell of this.next_piece) {
            this.next_board[Math.floor(cell / 4)][cell % 4] = this.next_color;
        }
    }

    random_no_repeat() {
        let rand;
        do {
            rand = Math.floor(Math.random()*7);
        } while (rand === this.idx);
        this.idx = rand;
    }


    set() {
        this.piece[this.rotation].forEach(cell => {
                this.board[Math.floor((cell) / 10)][(cell) % 10] = this.color;
        });

        if (this.check_if_game_over()) {
            return;
        } else if (this.set_helper_1() && this.set_helper_2()) {
            console.log("helpers");
            this.top_of_board_flag = true;
            this.down();
        } else {
            this.clear_previous();
            this.delta = this.delta + 10;
            this.down()
            }

    }

     set_helper_1() {
         for(let row = 0; row < 1; row++) {
             for (let col = 0; col < 10; col++) {
                 if (this.pile[row][col] !== 0) {
                     return false
                 }
             }
         }
         return true
     }

    set_helper_2() {
        for(let row = 1; row < 2; row++) {
            for (let col = 0; col < 10; col++) {
                if (this.pile[row][col] !== 0) {
                    return true
                }
            }
        }
        return false
    }


    check_if_game_over() {
        for(let row = 0; row < 1; row++) {
            for (let col = 0; col < 10; col++) {
                if (this.pile[row][col] !== 0) {
                    this.gameOver = true;
                    return this.gameOver;
                }
            }
        }
        return this.gameOver;
    }



    clear_previous() {
        this.piece[this.rotation].forEach(cell => {
            this.board[Math.floor((cell + this.delta) / 10)][(cell + this.delta) % 10] = 0;
            }
        )};

    move() {
        this.piece[this.rotation].forEach(cell => {
                this.board[Math.floor((cell + this.delta) / 10)][(cell + this.delta) % 10] = this.color;
            }
        )};


    down() {
        if (this.check_if_game_over()) {
            return;
        }
        this.clear_previous();
        this.delta = this.delta + 10;
        this.move();
        if (this.top_of_board_flag) {
            this.add_piece_to_pile();
            this.check_if_game_over()
            this.top_of_board_flag = false;
            return;
        }
        if (this.check_if_touching() === true) {
            this.reset();
        }
    }

    hard_drop(){
        this.clear_previous()
        if (this.check_if_game_over()) {
            return;
        }
        while(!this.hard_drop_helper()) {
        }

        this.move();
        if (this.check_if_touching()) {
            this.reset();
        }
    }

    hard_drop_helper() {
        this.delta = this.delta + 10;
        if (this.check_if_touching_bottom_edge() || this.check_if_touching_pile()){
            return true;
        }
        return false
    }

    check_if_touching() {
        if (this.check_if_touching_bottom_edge() === true || this.check_if_touching_pile() === true) {
            this.add_piece_to_pile();
            this.delta = 0;
            this.process_rows();
            return true;
        }
        return false;
    }

    check_if_touching_bottom_edge() {
        for (let edge = 210; edge < 220; edge++) {
            for (const cell of this.piece[this.rotation]) {
                if (cell + this.delta === edge) {
                    return true;
                }
            }
        }
        return false;
    }

    add_piece_to_pile(){
        let buffer = this.top_of_board_flag?10:20;
        this.piece[this.rotation].forEach(cell => {
            this.pile[Math.floor((cell + this.delta - buffer) / 10)][(cell + this.delta - buffer) % 10] = 1;
        })
    }

    check_if_touching_pile() {
        let buffer = this.top_of_board_flag?10:20;
        for (const cell of this.piece[this.rotation]) {
            if (this.pile[Math.floor((cell+this.delta+10 - buffer)/ 10)][(cell+this.delta+10-buffer)%10] !== 0) {
                return true;
            }
        }
        return false;
    }


    rotate(){
        this.clear_previous()
        this.check_rotate_edge_cases()
        this.next_rotation()
        this.move()

        if (this.check_if_touching()) {
            this.reset()
        }
    }

    next_rotation() {
        let num_rotations = this.piece.length;
        if (this.rotation === num_rotations - 1) {
            this.rotation = 0;
        }
        else {
            this.rotation = this.rotation + 1
        }
        console.log(this.rotation);
    }

    check_rotate_edge_cases() {
        if (this.piece === I && this.rotation === 1){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 8)
                    .includes(this.piece[this.rotation][0] + this.delta)
            ) {
                this.delta = this.delta - 1;
            }
            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 9)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {
                this.delta = this.delta - 2;
            }
            if ( Array.from({ length: 22 }, (_, x) => 10 * x)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {
                this.delta = this.delta + 2;
            }
            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 1)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {
                this.delta = this.delta + 1;
            }
        }

        if (this.piece === T && this.rotation === 3){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x)
                .includes(this.piece[this.rotation][3] + this.delta)
            ) {

                this.delta = this.delta + 1;
            }
        }

        if (this.piece === T && this.rotation === 1){
            console.log(this.piece[this.rotation][3] + this.delta)
            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 9)
                .includes(this.piece[this.rotation][3] + this.delta)
            ) {

                this.delta = this.delta - 1;
            }
        }

        if (this.piece === Z && this.rotation === 1){

            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 9)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {

                this.delta = this.delta - 1;
            }
        }
        if (this.piece === S && this.rotation === 1){

            if ( Array.from({ length: 22 }, (_, x) => 10 * x)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {

                this.delta = this.delta + 1;
            }
        }

        if (this.piece === J && this.rotation === 1){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 9)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {
                this.delta = this.delta - 1;
            }
        }
        if (this.piece === J && this.rotation === 3){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 9)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {
                this.delta = this.delta - 1;
            }
        }
        if (this.piece === J && this.rotation === 3){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {
                this.delta = this.delta + 1;
            }
        }
        if (this.piece === L && this.rotation === 3){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 9)
                .includes(this.piece[this.rotation][2] + this.delta)
            ) {
                this.delta = this.delta - 1;
            }
        }
        if (this.piece === L && this.rotation === 1){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x + 9)
                .includes(this.piece[this.rotation][3] + this.delta)
            ) {
                this.delta = this.delta - 1;
            }
        }
        if (this.piece === L && this.rotation === 1){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x)
                .includes(this.piece[this.rotation][1] + this.delta)
            ) {
                this.delta = this.delta + 1;
            }
        }
        if (this.piece === L && this.rotation === 3){
            if ( Array.from({ length: 22 }, (_, x) => 10 * x)
                .includes(this.piece[this.rotation][0] + this.delta)
            ) {
                this.delta = this.delta + 1;
            }
        }

    }
    left() {
        if (!this.check_if_touching_left_edge()) {
            this.clear_previous();
            this.delta = this.delta - 1;
            this.move()
            }
        }


    check_if_touching_left_edge() {
        for (let edge of Array.from({ length: 22 }, (_, x) => 10 * x)) {
            for (const cell of this.piece[this.rotation]) {
                if (cell + this.delta === edge) {
                    return true
                }
            }
        }
        return false
    }

    right() {
        if (!this.check_if_touching_right_edge()) {
            this.clear_previous();
            this.delta = this.delta + 1;
            this.move()
        }


    }

    check_if_touching_right_edge() {
        for (let edge of Array.from({ length: 22 }, (_, x) => 10 * x + 9)) {
            for (const cell of this.piece[this.rotation]) {
                if (cell + this.delta === edge) {
                    return true
                }
            }
        }
        return false
    }

    process_rows() {
        const rows = this.check_rows()
        if (rows.length < 20) {
            this.eliminate_rows_from_board(rows)
            console.log(`Eliminated ${20 - rows.length} rows`)
        }
    }

    eliminate_rows_from_board(rows) {
        const num_eliminated_rows = 20 - rows.length;
        // num_eliminated_rows is the number of filled rows
        this.lines += num_eliminated_rows
        this.score = this.lines * 100
     

        for (let i = rows.length - 1; i >= 0; i--) {
            for (let j = 0; j < 10; j++) {
                this.board[i + num_eliminated_rows + 2][j] = this.board[rows[i]][j];
            }
        }

        for (let row = 2; row < num_eliminated_rows + 2; row++) {
            for (let col = 0; col < 10; col++) {
                this.board[row][col] = 0;
            }    
        }

        for (let row = 0; row < 20; row++) {
            for (let col = 0; col < 10; col++) {
                this.pile[row][col] = this.board[row + 2][col];
            }
        }
    }

    check_rows() {
        let filled_rows = []
        for (let row = 2; row < 22; row++) {
            if (this.check_rows_helper(row)) {
                filled_rows.push(row)
            }
        }
        // filled_rows contains indices of filled rows
        let rows = Array.from({ length: 20 }, (_, x) => 2 + x);

        let index = 0
        while (index < filled_rows.length) {
            const idx = rows.indexOf(filled_rows[index]);
            rows.splice(idx,1);
            index += 1;
        }
        console.log(`Number of unfilled rows: ${rows}`);
        return rows
        // rows contains indices of unfilled rows
    }

    check_rows_helper(row) {
        for (let col = 0; col  < 10; col++) {
            if (this.board[row][col] === 0) {
                return false
            }
        }
        return true
    }

    restart() {
        this.board = Array.from({ length: 22 }, () => Array(10).fill(0));
        this.pile = Array.from({ length: 20 }, () => Array(10).fill(0));
        this.delta = 0;
        this.gameOver = false;
        this.score = 0;
        this.lines = 0;
        this.generate_next_piece(true);
        this.reset();

    }
}