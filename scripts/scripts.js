   /* let botao = document.getElementById('botao')
    botao.addEventListener('click', clicar)

    let total = 0

    let registros = []  

    let btnHisto = document.getElementById('add')
    btnHisto.addEventListener('click', mostrarHistorico)

    function clicar(){
    let cliente = document.getElementById('inome')
    let servico = document.getElementById('iservico')
    let valor = document.getElementById('ivalor')
    let data    = document.getElementById('idia')
    let horario = document. getElementById('ihorario')
    let situacao = document.getElementById('situacao')
    let totaldia = document.getElementById('totaldia')
    let informacao = document.getElementById('info')

    let convertvalor = Number(valor.value)

    if(cliente.value.length === 0 || servico.value.length === 0 || 
        valor.value.length === 0 || data.value.length === 0 || horario.value.length === 0 
    ){
        window.alert('Preencha o campo corretamente para fazer o cadastro!')
        return
    } else {
        situacao.innerHTML = `Finalizado!`
        situacao.style.background = 'Green'
        situacao.style.color = 'white'
        situacao.style.width = '30%'
        situacao.style.height = '36px'
        situacao.style.margin = 'auto'
        situacao.style.display= 'flex'
        situacao.style.alignItems = 'center'
        situacao.style.justifyContent = 'center'
        situacao.style.borderRadius = '10px'
    }
        informacao.innerHTML = ''
        let dataFormata = new Date(data.value).toLocaleDateString('pt-BR')

        let ul = document.createElement('ul')
        let li = document.createElement('li')

        li.innerHTML = `<p>Cliente: <strong>${cliente.value}</strong><br>
        Serviço: <strong>${servico.value}</strong> <br>
        Valor: <strong>R$ ${convertvalor.toFixed(2)}</strong> <br>
        Data: <strong>${dataFormata}</strong> <br>
        Horas: <strong>${horario.value}</strong>
        </p>`
        ul.appendChild(li)
        informacao.appendChild(ul)
        
        informacao.style.background = 'white'
        informacao.style.width = '300px'
        informacao.style.margin = '20px auto'
        informacao.style.padding = '10px'
        informacao.style.borderRadius = '10px'

        ul.style.listStyleType = 'none'

        let corpo = document.getElementById('corpo-tabela')

        let linha = document.createElement('tr')

        // Criando cada célula
        let tdCliente = document.createElement('td')
        let tdServico = document.createElement('td')
        let tdValor   = document.createElement('td')
        let tdData    = document.createElement('td')
        let tdHorario = document.createElement('td')

        // Colocando os valores dentro das células
        tdCliente.textContent = cliente.value
        tdServico.textContent = servico.value
        tdValor.textContent   = convertvalor.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
        tdData.textContent    = dataFormata
        tdHorario.textContent = horario.value

        // Adicionando as células na linha
        linha.appendChild(tdCliente)
        linha.appendChild(tdServico)
        linha.appendChild(tdValor)
        linha.appendChild(tdData)
        linha.appendChild(tdHorario)

        // Adicionando a linha no corpo da tabela
        corpo.appendChild(linha)

        let novoRegistro = {
        cliente: cliente.value,
        servico: servico.value,
        valor: convertvalor,
        data: dataFormata,
        horario: horario.value
    }

    registros.push(novoRegistro)


        cliente.value = ''
        servico.value = ''
        valor.value = ''
        data.value = ''
        horario.value = ''
        cliente.focus()
        
        total += convertvalor
        
        totaldia.innerHTML = `${total.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}`
        return
    }

    function mostrarHistorico(){
    let historicoclicado = document.getElementById('tabela-container')
    historicoclicado.style.display = 'block'
    }
*/
// 1. MAPEANDO OS ELEMENTOS DO SITE
const secaoInicio = document.querySelector('main');
const secaoCaixa = document.getElementById('caixa');
const secaoHistorico = document.getElementById('historico-cliente');
const formulario = document.getElementById('formulario');
const corpoTabela = document.getElementById('corpo-tabela');
const totalDiaTexto = document.getElementById('totaldia');
const informacao = document.getElementById('info'); // Seleciona o <p id="info">
const situacaoTxt = document.getElementById('situacao'); // Seleciona o "Aguarde..."

// 2. BUSCANDO DADOS SALVOS (Se não houver nada, começa com uma lista vazia [])
let registros = JSON.parse(localStorage.getItem('meu_salao_dados')) || [];

// 3. FUNÇÃO PARA TROCAR DE TELA
function alternarTela(exibirHistorico) {
    if (exibirHistorico) {
        secaoInicio.style.display = 'none';
        secaoCaixa.style.display = 'none';
        secaoHistorico.style.display = 'block';
    } else {
        secaoInicio.style.display = 'grid';
        secaoCaixa.style.display = 'block';
        secaoHistorico.style.display = 'none';
    }
}

// 4. FUNÇÃO PARA ATUALIZAR A TELA E O CAIXA
function atualizarInterface() {
    corpoTabela.innerHTML = ''; 
    let somaHoje = 0;
    const hoje = new Date().toISOString().split('T')[0];

    // Criamos uma cópia da lista e invertemos para o mais novo aparecer primeiro
    const registrosInvertidos = [...registros].reverse();

    registrosInvertidos.forEach((reg) => {
        if (reg.data === hoje) {
            somaHoje += reg.valor;
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${reg.cliente}</td>
            <td>${reg.servico}</td>
            <td>R$ ${reg.valor.toFixed(2)}</td>
            <td>${reg.data.split('-').reverse().join('/')}</td>
            <td>${reg.horario}</td>
        `;
        corpoTabela.appendChild(tr);
    });

    totalDiaTexto.innerText = `R$ ${somaHoje.toFixed(2)}`;
}

// 5. EVENTO DE SALVAR O FORMULÁRIO
formulario.addEventListener('submit', (e) => {
    e.preventDefault(); 

    // 1. Pegando os valores dos campos do HTML
    const nome = document.getElementById('inome').value;
    const serv = document.getElementById('iservico').value;
    const val = Number(document.getElementById('ivalor').value);
    const dataRaw = document.getElementById('idia').value;
    const hora = document.getElementById('ihorario').value;

    // 2. Criando o objeto do novo registro
    const novo = {
        cliente: nome,
        servico: serv,
        valor: val,
        data: dataRaw,
        horario: hora
    };

    // 3. Salvando na lista e no LocalStorage
    registros.push(novo);
    localStorage.setItem('meu_salao_dados', JSON.stringify(registros));

    // --- 4. AQUI É O QUE VOCÊ SENTIU FALTA: MOSTRAR NA TELA INICIAL ---
    const informacao = document.getElementById('info');
    const situacaoTxt = document.getElementById('situacao');
    
    situacaoTxt.innerText = "Cadastrado com sucesso!";
    situacaoTxt.style.color = "white";
    situacaoTxt.style.background = "green"
    situacaoTxt.style.width = "250px"
    situacaoTxt.style.padding = "10px"
    situacaoTxt.style.borderRadius = "15px"
    situacaoTxt.style.margin = "15px auto 0px"
    

    // Formata a data de AAAA-MM-DD para DD/MM/AAAA
    const dataBr = dataRaw.split('-').reverse().join('/');

    // Criando o visual que você tinha feito
    informacao.innerHTML = `
        <ul style="list-style-type: none;">
            <li>
                <p>Cliente: <strong>${nome}</strong><br>
                Serviço: <strong>${serv}</strong> <br>
                Valor: <strong>R$ ${val.toFixed(2)}</strong> <br>
                Data: <strong>${dataBr}</strong> <br>
                Horas: <strong>${hora}</strong>
                </p>
            </li>
        </ul>
    `;

    // Aplicando seus estilos de volta
    informacao.style.background = 'white';
    informacao.style.width = '300px';
    informacao.style.margin = '20px auto';
    informacao.style.padding = '10px';
    informacao.style.borderRadius = '10px';
    informacao.style.boxShadow = '0px 4px 6px rgba(0,0,0,0.1)';

    // 5. Limpa o formulário e atualiza o histórico e o total
    formulario.reset(); 
    atualizarInterface();
});

// 6. EVENTOS DOS BOTÕES
document.getElementById('add').onclick = () => alternarTela(true);
document.getElementById('btnVoltar').onclick = () => alternarTela(false);

// Inicia o sistema mostrando os dados já salvos
atualizarInterface();


