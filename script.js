function gerarNota() {
    const val = parseFloat(document.getElementById('valorServico').value);
    const red = parseFloat(document.getElementById('setor').value);
    
    if (!val) { alert("Informe o valor!"); return; }

    // Impostos 2026
    const cbs = val * (0.009 * red);
    const ibs = val * (0.001 * red);
    const liq = val - (cbs + ibs);

    // Dados Fiscais Obrigatórios
    const presNome = document.getElementById('presNome').value || "Não informado";
    const presDoc = document.getElementById('presDoc').value || "Não informado";
    const tomNome = document.getElementById('tomNome').value || "Não informado";
    const mun = document.getElementById('municipio').value || "Não informado";
    const cod = document.getElementById('codServico').value || "Não informado";

    document.getElementById('dadosFiscais').innerHTML = `
        <p><strong>EMISSOR:</strong> ${presNome} (${presDoc})</p>
        <p><strong>CLIENTE:</strong> ${tomNome}</p>
        <p><strong>LOCAL:</strong> ${mun} | <strong>CÓDIGO:</strong> ${cod}</p>
        <p><strong>DATA:</strong> ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString()}</p>
    `;

    document.getElementById('resValor').innerText = format(val);
    document.getElementById('resCBS').innerText = format(cbs);
    document.getElementById('resIBS').innerText = format(ibs);
    document.getElementById('resSplit').innerText = format(cbs + ibs);
    document.getElementById('resLiquido').innerText = format(liq);

    document.getElementById('notaFiscal').style.display = 'block';
    window.scrollTo({ top: document.getElementById('notaFiscal').offsetTop, behavior: 'smooth' });
}

function format(v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }

function enviarWhatsApp() {
    const liq = document.getElementById('resLiquido').innerText;
    const msg = encodeURIComponent(`📑 *Nota Fiscal 2026*\nLíquido: ${liq}\nGerado por Nota2026.com.br`);
    window.open(`https://wa.me/?text=${msg}`);
}

function baixarPDF() {
    const element = document.getElementById('notaFiscal');
    html2pdf().from(element).save('Rascunho_Nota_2026.pdf');
}