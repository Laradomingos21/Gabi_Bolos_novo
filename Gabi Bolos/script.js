// Menu hambúrguer (celular)
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.Menu-wrap');
if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
        const aberto = menu.classList.toggle('ativo');
        hamburger.setAttribute('aria-expanded', aberto);
    });
}

// Tema claro/escuro: lembra a escolha da pessoa
const btnTema = document.getElementById('theme-toggle');
if (btnTema) {
    btnTema.addEventListener('click', () => {
        const escuro = document.documentElement.classList.toggle('dark');
        try { localStorage.setItem('tema', escuro ? 'escuro' : 'claro'); } catch (e) { }
    });
}

// Animação suave ao rolar a página
const itens = document.querySelectorAll('.rv');
if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.12 });
    itens.forEach((el) => obs.observe(el));
} else {
    itens.forEach((el) => el.classList.add('in'));
}

// Filtro por categoria (cards de bolos)
const abas = document.querySelectorAll('#tabs button');
const cartoes = document.querySelectorAll('.card');
const vazio = document.getElementById('empty');
abas.forEach((aba) => {
    aba.addEventListener('click', () => {
        abas.forEach((x) => x.classList.toggle('on', x === aba));
        const f = aba.dataset.f;
        let n = 0;
        cartoes.forEach((c) => {
            const ok = f === 'all' || c.dataset.c === f;
            c.hidden = !ok;
            if (ok) n++;
        });
        if (vazio) vazio.hidden = n > 0;
    });
});
