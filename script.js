document.getElementById('buscar').addEventListener('click', () => {
    const logradouro = document.getElementById('logradouro').value.trim();
    const bairro = document.getElementById('bairro').value.trim();
    const cidade = document.getElementById('cidade').value.trim();
    const estado = document.getElementById('estado').value.trim();

    if (!logradouro || !cidade || !estado) {
        alert('Por favor, preencha pelo menos Logradouro, Cidade e Estado!');
        return;
    }

    // Formata URL para API ViaCEP
    const url = `https://viacep.com.br/ws/${estado}/${cidade}/${logradouro}/json/`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.erro || data.length === 0) {
                document.getElementById('resultado').innerHTML = 'Endereço não encontrado!';
            } else {
                let resultadoHTML = '';
                data.forEach(item => {
                    resultadoHTML += `
                        <p><strong>Logradouro:</strong> ${item.logradouro}</p>
                        <p><strong>Bairro:</strong> ${item.bairro}</p>
                        <p><strong>Cidade:</strong> ${item.localidade}</p>
                        <p><strong>Estado:</strong> ${item.uf}</p>
                        <p><strong>CEP:</strong> ${item.cep}</p>
                        <hr>
                    `;
                });
                document.getElementById('resultado').innerHTML = resultadoHTML;
            }
        })
        .catch(error => {
            console.error('Erro ao buscar CEP:', error);
            document.getElementById('resultado').innerHTML = 'Erro ao buscar CEP.';
        });
});