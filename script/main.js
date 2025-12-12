// Função para abrir WhatsApp com mensagem personalizada
function abrirWhatsApp() {
    const numeroWhatsApp = '5511999999999'; // Substitua pelo número real
    const mensagem = encodeURIComponent('Olá! Gostaria de agendar um horário no Glamuor Flor.');
    
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensagem}`, '_blank');
}

// Função para abrir WhatsApp com serviço específico
function abrirWhatsAppServico(servico) {
    const numeroWhatsApp = '5511999999999'; // Substitua pelo número real
    const mensagem = encodeURIComponent(`Olá! Tenho interesse no serviço: ${servico}. Gostaria de mais informações e agendar um horário.`);
    
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensagem}`, '_blank');
}

// Animação de scroll para elementos
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar animação aos cards quando aparecerem na tela
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar cards de promoção
    document.querySelectorAll('.promo-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
    
    // Smooth scroll para links de navegação
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header com efeito ao rolar
    let lastScroll = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'linear-gradient(135deg, rgba(212, 165, 165, 0.95), rgba(200, 168, 168, 0.95))';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #D4A5A5, #C8A8A8)';
            header.style.backdropFilter = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Efeito hover nos botões
    document.querySelectorAll('.btn-whatsapp, .btn-agendar').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Validação de formulário (se houver no futuro)
    function validarFormulario(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let valido = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                valido = false;
            } else {
                input.classList.remove('error');
            }
        });
        
        return valido;
    }
    
    // Menu hambúrguer responsivo
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Fechar menu ao clicar em um link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
        
        // Fechar menu ao clicar fora
        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !navLinks.contains(event.target)) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }
    
    // Animação de digitação para o título principal
    const tituloPrincipal = document.querySelector('.container-sobre h1');
    if (tituloPrincipal) {
        const textoOriginal = tituloPrincipal.textContent;
        tituloPrincipal.textContent = '';
        let index = 0;
        
        function digitar() {
            if (index < textoOriginal.length) {
                tituloPrincipal.textContent += textoOriginal[index];
                index++;
                setTimeout(digitar, 50);
            }
        }
        
        setTimeout(digitar, 1000);
    }
});

// Função para compartilhamento em redes sociais
function compartilharRedesSocial(rede) {
    const url = window.location.href;
    const texto = 'Conheça o Glamuor Flor - Salão de Beleza';
    
    switch(rede) {
        case 'facebook':
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
            break;
        case 'instagram':
            // Instagram não permite compartilhamento direto via URL
            alert('Siga-nos no Instagram: @glamuorflor');
            break;
        default:
            // Copiar link para área de transferência
            navigator.clipboard.writeText(url).then(() => {
                alert('Link copiado para a área de transferência!');
            });
    }
}

// Contador de visitas (simples)
let visitas = localStorage.getItem('visitas_glamuor_flor') || 0;
visitas++;
localStorage.setItem('visitas_glamuor_flor', visitas);

// Função para mostrar notificação
function mostrarNotificacao(mensagem, tipo = 'info') {
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao ${tipo}`;
    notificacao.textContent = mensagem;
    notificacao.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${tipo === 'success' ? '#25D366' : tipo === 'error' ? '#FF1493' : '#FF69B4'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notificacao);
    
    setTimeout(() => {
        notificacao.style.opacity = '1';
        notificacao.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notificacao.style.opacity = '0';
        notificacao.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notificacao);
        }, 300);
    }, 3000);
}
