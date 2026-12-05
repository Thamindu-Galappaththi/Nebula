(function () {
    var snow = document.getElementById('xmas-snow');
    if (!snow || !snow.getContext) return;

    var x = snow.getContext('2d');
    var W, H, F = [];

    function rsz() {
        W = snow.width = innerWidth;
        H = snow.height = innerHeight;
    }
    rsz();
    addEventListener('resize', rsz, { passive: true });

    var n = W < 600 ? 70 : 145;
    for (var i = 0; i < n; i++) {
        F.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 3.6 + 1.2,
            sp: Math.random() * 0.55 + 0.22,
            dr: (Math.random() - 0.5) * 0.28,
            an: Math.random() * 6.28,
            av: (Math.random() - 0.5) * 0.022,
            op: Math.random() * 0.5 + 0.5
        });
    }

    (function loop() {
        x.clearRect(0, 0, W, H);
        F.forEach(function (f) {
            x.beginPath();
            x.arc(f.x, f.y, f.r, 0, 6.28);
            x.fillStyle = 'rgba(255,255,255,' + f.op + ')';
            x.fill();
            f.an += f.av;
            f.y += f.sp;
            f.x += Math.sin(f.an) * 0.5 + f.dr;
            if (f.y > H + 5) { f.y = -f.r; f.x = Math.random() * W; }
            if (f.x > W + 5) f.x = -5;
            if (f.x < -5) f.x = W + 5;
        });
        requestAnimationFrame(loop);
    }());
}());
