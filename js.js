const btn = document.getElementById('btn-feriado');

btn.addEventListener('click', async () => {
    const ano = Number(document.getElementById('ano').value);
    const ul = document.querySelector('ul');
    ul.innerHTML = '';

    if (ano < 1900 || ano > 2199) {
        ul.innerHTML = '<li>Por favor, digite um ano entre 1900 e 2199.</li>';
        return;
    }

    const response = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`);
    const feriados = await response.json();

    feriados.forEach(feriado => {
        const li = document.createElement('li');
        li.textContent = `${feriado.date} - ${feriado.name}`;
        ul.appendChild(li);
    });
});


