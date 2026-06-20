import Cachorro from "./models/Cachorro.js";
import Pessoa from "./models/Pessoa.js";
import Gato from "./models/Gato.js";

const cachorro = new Cachorro("Bolt", "Vira-Lata", "Médio", "3", "5");
const pessoa = new Pessoa("Gabrielly", "19", "57", "Jogar", "Gloss");
const gato = new Gato("Luck","4", "5", "Ratinho", "Bege")
cachorro.emitirSom(); 
pessoa.emitirSom();
gato.emitirSom();