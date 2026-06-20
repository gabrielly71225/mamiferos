import Mamifero from "./Mamifero.js";

class Gato extends Mamifero{

    brinquedoFav;
    pelagem;

    constructor(nome,idade, peso, brinquedoFav, pelagem){
        super(nome, idade, peso,);
        this.brinquedoFav = brinquedoFav;
        this.pelagem = pelagem;
    }
       emitirSom(){
        console.log("miau")
    }

 }
export default Gato;
