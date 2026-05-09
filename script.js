// ── CONFIG ──
// ⚠️ SUBSTITUA pelo número real do barbeiro (apenas dígitos, com DDI+DDD)
const telefone = '5511959105383';

// ── DATA MÍNIMA (não permite agendar domingo ou data passada) ──
window.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('data');
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;

    dateInput.addEventListener('change', () => {
        const chosen = new Date(dateInput.value + 'T00:00:00');
        if (chosen.getDay() === 0) {
            alert('Não abrimos aos domingos! Por favor escolha outro dia.');
            dateInput.value = '';
        }
    });
});

// Arrumando as coisas do horario pra não ter problema
const horarioInput = document.getElementById('horario');

horarioInput.addEventListener('input', () => {
    let valor = horarioInput.value.replace(/\D/g, '');

    if (valor.length > 2) {
        valor = valor.slice(0, 2) + ':' + valor.slice(2, 4);
    }

    horarioInput.value = valor;
});


// ── ENVIAR ──
function enviarAgendamento(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;
    const servico = document.getElementById('servico').value;

    if (!nome || !data || !horario) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }

    // Formatar data em português
    const [y, m, d] = data.split('-');
    const dias = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const dateObj = new Date(data + 'T00:00:00');
    const diaSemana = dias[dateObj.getDay()];
    const dataFormatada = `${d} de ${meses[parseInt(m) - 1]} de ${y} (${diaSemana})`;

    let msg = `💈 *Agendamento – Black Gold Barber*\n\n`;
    msg += `👤 *Nome:* ${nome}\n`;
    msg += `📅 *Data:* ${dataFormatada}\n`;
    msg += `🕐 *Horário:* ${horario}\n`;

    if (servico.trim() !== "") {
        msg += `✂️ *Serviço:* ${servico}\n`;
    }

    msg += `\n⚠️ _Estou ciente de que o limite de tolerância de atraso é de 10 minutos._\n`;
    msg += `\n_Mensagem enviada pelo site da barbearia._`;

    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(msg)}`;

    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
        window.open(url, '_blank');
    }, 1200);
}