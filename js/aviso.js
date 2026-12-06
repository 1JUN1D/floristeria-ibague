// ===================================
// AVISO TEMPORAL - Receso de diciembre
// Se muestra al entrar a la página y deja de aparecer SOLO
// después del 8 de diciembre de 2026 a las 23:59 (hora de Colombia).
// Para un aviso futuro: cambiar FIN_AVISO y MENSAJE_AVISO.
// ===================================
(function () {
    var FIN_AVISO = new Date('2026-12-08T23:59:59-05:00'); // hora Colombia
    var MENSAJE_AVISO = 'Hola, un gusto saludarte, estamos en un pequeño receso, retomaremos pedidos y labores el día 09 de diciembre, gracias por tu comprensión, lindo día 🌸✨';

    if (new Date() > FIN_AVISO) return; // ya pasó la fecha: no se muestra nada

    function mostrar() {
        if (document.getElementById('aviso-receso')) return;

        var css = document.createElement('style');
        css.textContent =
            '#aviso-receso{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.55);opacity:0;transition:opacity .3s ease}' +
            '#aviso-receso.visible{opacity:1}' +
            '#aviso-receso .aviso-caja{position:relative;max-width:420px;width:100%;background:#fff;border-radius:18px;padding:34px 26px 26px;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.3);transform:translateY(16px) scale(.97);transition:transform .3s ease;font-family:inherit}' +
            '#aviso-receso.visible .aviso-caja{transform:none}' +
            '#aviso-receso .aviso-icono{font-size:42px;line-height:1;margin-bottom:12px}' +
            '#aviso-receso .aviso-titulo{margin:0 0 10px;font-size:1.25rem;font-weight:700;color:#155902}' +
            '#aviso-receso .aviso-texto{margin:0 0 22px;font-size:1rem;line-height:1.55;color:#333}' +
            '#aviso-receso .aviso-btn{border:0;border-radius:50px;padding:12px 30px;background:#155902;color:#fff;font-size:1rem;font-weight:600;cursor:pointer}' +
            '#aviso-receso .aviso-btn:hover{background:#0f4001}' +
            '#aviso-receso .aviso-cerrar{position:absolute;top:10px;right:12px;width:34px;height:34px;border:0;border-radius:50%;background:#f1f1f1;color:#555;font-size:22px;line-height:34px;cursor:pointer;padding:0}';
        document.head.appendChild(css);

        var fondo = document.createElement('div');
        fondo.id = 'aviso-receso';
        fondo.setAttribute('role', 'dialog');
        fondo.setAttribute('aria-modal', 'true');
        fondo.setAttribute('aria-labelledby', 'aviso-receso-titulo');
        fondo.innerHTML =
            '<div class="aviso-caja">' +
                '<button type="button" class="aviso-cerrar" aria-label="Cerrar aviso">&times;</button>' +
                '<div class="aviso-icono">🌸</div>' +
                '<p class="aviso-titulo" id="aviso-receso-titulo">Aviso importante</p>' +
                '<p class="aviso-texto"></p>' +
                '<button type="button" class="aviso-btn">Entendido</button>' +
            '</div>';
        fondo.querySelector('.aviso-texto').textContent = MENSAJE_AVISO;
        document.body.appendChild(fondo);

        function cerrar() {
            fondo.classList.remove('visible');
            document.removeEventListener('keydown', alTeclear);
            setTimeout(function () { if (fondo.parentNode) fondo.parentNode.removeChild(fondo); }, 300);
        }
        function alTeclear(e) { if (e.key === 'Escape') cerrar(); }

        fondo.querySelector('.aviso-cerrar').addEventListener('click', cerrar);
        fondo.querySelector('.aviso-btn').addEventListener('click', cerrar);
        fondo.addEventListener('click', function (e) { if (e.target === fondo) cerrar(); });
        document.addEventListener('keydown', alTeclear);

        requestAnimationFrame(function () { fondo.classList.add('visible'); });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mostrar);
    } else {
        mostrar();
    }
})();
