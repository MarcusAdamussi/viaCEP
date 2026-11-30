
async function consultaCEP(){
    let cep = document.querySelector('input').value.replace(/\D/g, '');
    let resultado = document.querySelector('#resultado');

    if (cep.length !== 8) {
        resultado.innerHTML = '<p>Digite um CEP válido com 8 números.</p>';
        return;
    }

    let response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    let data = await response.json();

    if (data.erro) {
        resultado.innerHTML = '<p>CEP não encontrado.</p>';
        return;
    }

    resultado.innerHTML = `
    <p>CEP: ${data.cep}</p>
    <p>Logradouro: ${data.logradouro}</p>
    <p>UF: ${data.uf}</p>
    <p>Estado: ${data.estado}</p>
    <p>Região: ${data.regiao}</p>`;
}









