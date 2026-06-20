import Mamifero from "./Mamifero.js";

class Cachorro extends Mamifero{

     raça;
     porte;


     constructor(nome, raça, porte, idade, peso){
        super(nome, idade, peso);
        this.raça = raça;
        this.porte = porte;
    }
      emitirSom(){
        console.log("Au,au!")
    }

 }
export default Cachorro;