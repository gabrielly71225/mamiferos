import Mamifero from "./Mamifero.js";

class Pessoa extends Mamifero{
        hobby;
        acessorioFav;

     constructor(nome, idade, peso, hobby, acessorioFav){
        super(nome, idade, peso)
        this.hobby = hobby
        this.acessorioFav = acessorioFav;
    }
       emitirSom(){
        console.log("olá!")

    }

}
export default Pessoa;