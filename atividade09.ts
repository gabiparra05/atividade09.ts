class arraySimples<t> {
//atributos privado para armazenar o array
    private elementos: t[];
//constructor recebe o array inicial
    constructor(elementos: t[]){
        this.elementos = elementos;
    }
//aqui vamos remover os duplicados
public removeDuplicados(): t[] {
    const resultado: t[] = [];

    for (let i = 0; i < this.elementos.length; i++){
        const itemAtual = this.elementos[i];
        //verifca se o item ja esta no resultado
        let jaExiste = false;
        for (let j = 0; j < resultado.length; j++){
            if (resultado[j]=== itemAtual){
                jaExiste = true;
                break;
            }
        }
        if (!jaExiste){
            resultado.push(itemAtual);
        }
    }
    return resultado;
}
public mostrar(): void{
    console.log("Elementos atuais: ", this.elementos);
}

}