// Seleção de elementos
const hero = document.getElementById('hero');
const mEsq = document.getElementById('mEsq');
const mDir = document.getElementById('mDir');
const btnO = document.getElementById('btnO');
const portas = document.querySelectorAll('.porta');

// Variáveis de estado
let px = 100;    // Posição inicial X
let v = 12;      // Velocidade
let t = null;    // Timer do movimento

// Função principal de movimento
function engine(direcao) {
    if (direcao === 'R') {
        px += v;
        hero.style.transform = "scaleX(1)"; // Olha para a direita
    } else {
        px -= v;
        if (px < 0) px = 0; // Limite do mapa (esquerda)
        hero.style.transform = "scaleX(-1)"; // Olha para a esquerda
    }
    
    // Atualiza posição do herói
    hero.style.left = px + "px";
    
    // Faz a "Câmera" seguir o personagem centralizado
    window.scrollTo({
        left: px - (window.innerWidth / 2),
        behavior: 'auto'
    });
}

// Iniciar e parar movimento
const start = (d) => { 
    if(!t) t = setInterval(() => engine(d), 20); 
};

const stop = () => { 
    clearInterval(t); 
    t = null; 
};

// Eventos para Mobile e Mouse
mDir.addEventListener('pointerdown', (e) => { e.preventDefault(); start('R'); });
mEsq.addEventListener('pointerdown', (e) => { e.preventDefault(); start('L'); });
window.addEventListener('pointerup', stop);

// Ação do botão "O" (Entrar em portas)
btnO.addEventListener('click', () => {
    portas.forEach(p => {
        let distancia = Math.abs(hero.offsetLeft - p.offsetLeft);
        if (distancia < 100) {
            alert("Acessando nova área...");
            // Exemplo: window.location.href = "fase2.html";
        }
    });
});

// Anti-inspeção básico
document.onkeydown = (e) => {
    if(e.keyCode == 123 || (e.ctrlKey && e.shiftKey && e.keyCode == 73)) return false;
};
