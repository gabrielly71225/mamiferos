class Mamifero{
    nome;
    idade;
    peso;

    constructor(nome, idade, peso){
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
    }
  
      comer(){
        console.log("croc croc!")
    }
    
      dormir(){
        console.log("ZS ZS ZS")
    }
      emitirSom(){
        console.log("som de mamifero")
     }

}

export default Mamifero;