// script.js

// 1. Estado Mobile Menu (mobileMenuOpen)
let mobileMenuOpen = false;
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

function setMobileMenuOpen(isOpen) {
    mobileMenuOpen = isOpen;
    if (mobileMenuOpen) {
        mobileMenu.classList.remove('hidden');
        menuIconOpen.classList.add('hidden');
        menuIconClose.classList.remove('hidden');
    } else {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
    }
}

mobileMenuBtn.addEventListener('click', () => {
    setMobileMenuOpen(!mobileMenuOpen);
});

// 2. Estado Scrolled (scrolled) - Efeito Navbar
let scrolled = false;
const navbar = document.getElementById('navbar');

function setScrolled(isScrolled) {
    if (scrolled === isScrolled) return;
    scrolled = isScrolled;
    
    // Simula a classe condicional do React/Tailwind
    if (scrolled) {
        navbar.classList.add('nav-scrolled');
        navbar.classList.remove('bg-transparent');
    } else {
        navbar.classList.remove('nav-scrolled');
        navbar.classList.add('bg-transparent');
    }
}

// useEffect para rolagem
const handleScroll = () => {
    setScrolled(window.scrollY > 50);
};

window.addEventListener('scroll', handleScroll);
// Chama uma vez para configurar o estado inicial, se necessário (embora não seja necessário para scroll > 50)
handleScroll(); 


// 3. Função de Rolagem (scrollToSection)
window.scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
        // Usa a API de scroll suave nativa
        element.scrollIntoView({ behavior: "smooth" });
        // Fecha o menu mobile após clicar em um link
        if (mobileMenuOpen) {
            setMobileMenuOpen(false);
        }
    }
};

// Adiciona o evento de clique para os botões do menu mobile para fechar
document.querySelectorAll('.mobile-nav-btn').forEach(button => {
    button.addEventListener('click', () => {
        setMobileMenuOpen(false);
    });
});