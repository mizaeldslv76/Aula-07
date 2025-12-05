const cliente= {
    nome: document.querySelector("#nome").value,
    CPF: document.querySelector("#cpf").value,
}




const endereco = {
    complemento: document.querySelector
    uf: document.querySelector("#uf"),
  numero: document.querySelector("#numero"),
    Rua: document.querySelector("#logradouro"),
  bairro: document.querySelector("#bairro"),
  cidade: document.querySelector("#cidade"),
  estado: document.querySelector("#estado"),
  cep: document.querySelector("#cep"),

};
cliente.formulario.addEventListener("submit",(evento) =>){
console.log(cliente.nome.value)
console.log(cliente.CPF.value)
}

console.log(enderecoUsuario);
async function consultaCEP(cep) {
  const url = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const resposta = await url.json();

  const dadosdoCEP = {
    rua: resposta.logradouro,
    bairro: resposta.bairro,
    cidade: resposta.localidade,
    estado: resposta.estado,
    uf: resposta.uf,
  }
inserirdados(dadosdoCEP)
console.log(dadosdoCEP)
return dadosdoCEP;


  
}
consultaCEP(enderecoUsuario.cep);


function inserirdados(dadosdoCEP){

  enderecoUsuario.rua.innerText = dadosdoCEP.rua;
  enderecoUsuario.bairro.innerText = dadosdoCEP.bairro;
  enderecoUsuario.cidade.innerText = dadosdoCEP.cidade;
  enderecoUsuario.estado.innerText = dadosdoCEP.estado;


}       