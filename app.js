alert ('Bem Vindo ao Jogo');
let NumeroMaximo = 5000
let NumeroSecreto = parseInt(Math.random() * NumeroMaximo + 1);
console.log(NumeroSecreto);
let chute;
let tentativas = 1;

// enquanto chute não for igual ao Nmr Secreto
while (chute != NumeroSecreto)
    {chute = prompt (`Escolha um Número entre 1 a ${NumeroMaximo}`);

    //se chute for igual ao número secreto
    if(chute == NumeroSecreto){
    }
    else{
        if(chute > NumeroSecreto){
            alert(`O número secreto é menor que ${chute}`);
          }  else {
                alert(`O número secreto é maior que ${chute}`)  
            }
        //tentativas = tentativas +1;
        tentativas++
    }
    }  
    let PalavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    alert(`Isso ai! Você descobriu o número secreto ${NumeroSecreto} com ${tentativas} ${PalavraTentativa}`);