(function () {
    var snow = document.getElementById('xmas-snow');
    if (!snow || !snow.getContext) return;

    var x = snow.getContext('2d');
    var W, H, flakes = [], sparks = [];

    function rsz() {
        W = snow.width = innerWidth;
        H = snow.height = innerHeight;
    }
    rsz();
    addEventListener('resize', rsz, { passive: true });

    function flakeCount() {
        return W < 600 ? 48 : 95;
    }
    function sparkCount() {
        return W < 600 ? 28 : 55;
    }

    function makeFlake(spawnTop) {
        var crystal = Math.random() < 0.45;
        return {
            x: Math.random() * W,
            y: spawnTop ? -12 : Math.random() * H,
            r: crystal ? (Math.random() * 7 + 5) : (Math.random() * 3.2 + 1.1),
            sp: Math.random() * 0.55 + 0.2,
            dr: (Math.random() - 0.5) * 0.32,
            an: Math.random() * 6.28,
            av: (Math.random() - 0.5) * 0.022,
            rot: Math.random() * 6.28,
            rv: (Math.random() - 0.5) * 0.035,
            op: Math.random() * 0.4 + 0.45,
            crystal: crystal
        };
    }

    function makeSpark(spawnTop) {
        return {
            x: Math.random() * W,
            y: spawnTop ? -8 : Math.random() * H,
            s: Math.random() * 5 + 2.5,
            sp: Math.random() * 0.28 + 0.08,
            dr: (Math.random() - 0.5) * 0.18,
            tw: Math.random() * 6.28,
            tv: Math.random() * 0.12 + 0.06,
            hold: Math.random() * 0.4 + 0.35
        };
    }

    var i;
    for (i = 0; i < flakeCount(); i++) flakes.push(makeFlake(false));
    for (i = 0; i < sparkCount(); i++) sparks.push(makeSpark(false));

    function drawCrystal(f) {
        x.save();
        x.translate(f.x, f.y);
        x.rotate(f.rot);
        x.strokeStyle = 'rgba(255,255,255,' + f.op + ')';
        x.lineWidth = 1.15;
        x.lineCap = 'round';
        var arm = f.r;
        for (var k = 0; k < 6; k++) {
            x.beginPath();
            x.moveTo(0, 0);
            x.lineTo(0, -arm);
            x.moveTo(0, -arm * 0.42);
            x.lineTo(-arm * 0.22, -arm * 0.62);
            x.moveTo(0, -arm * 0.42);
            x.lineTo(arm * 0.22, -arm * 0.62);
            x.moveTo(0, -arm * 0.7);
            x.lineTo(-arm * 0.12, -arm * 0.86);
            x.moveTo(0, -arm * 0.7);
            x.lineTo(arm * 0.12, -arm * 0.86);
            x.stroke();
            x.rotate(Math.PI / 3);
        }
        x.beginPath();
        x.arc(0, 0, 1.15, 0, 6.28);
        x.fillStyle = 'rgba(255,255,255,' + Math.min(1, f.op + 0.25) + ')';
        x.fill();
        x.restore();
    }

    function drawSpark(s, glow) {
        var pulse = Math.pow(Math.abs(Math.sin(s.tw)), 1.6);
        var a = s.hold * (0.15 + 0.85 * pulse);
        if (a < 0.04) return;

        x.save();
        x.translate(s.x, s.y);
        x.globalAlpha = a;
        if (glow) {
            x.shadowColor = 'rgba(255,255,255,0.95)';
            x.shadowBlur = 10 + pulse * 8;
        }
        x.strokeStyle = '#ffffff';
        x.fillStyle = '#ffffff';
        x.lineCap = 'round';

        var len = s.s * (0.7 + pulse * 0.55);
        x.lineWidth = 1.1 + pulse * 0.7;
        x.beginPath();
        x.moveTo(0, -len);
        x.lineTo(0, len);
        x.moveTo(-len, 0);
        x.lineTo(len, 0);
        x.stroke();

        x.lineWidth = 0.85;
        var d = len * 0.55;
        x.beginPath();
        x.moveTo(-d, -d);
        x.lineTo(d, d);
        x.moveTo(d, -d);
        x.lineTo(-d, d);
        x.stroke();

        x.beginPath();
        x.arc(0, 0, 1.1 + pulse * 1.4, 0, 6.28);
        x.fill();
        x.restore();
    }

    (function loop() {
        x.clearRect(0, 0, W, H);

        flakes.forEach(function (f) {
            if (f.crystal) {
                drawCrystal(f);
            } else {
                x.beginPath();
                x.arc(f.x, f.y, f.r, 0, 6.28);
                x.fillStyle = 'rgba(255,255,255,' + f.op + ')';
                x.fill();
            }
            f.an += f.av;
            f.rot += f.rv;
            f.y += f.sp;
            f.x += Math.sin(f.an) * 0.55 + f.dr;
            if (f.y > H + 16) {
                var n = makeFlake(true);
                f.x = n.x; f.y = n.y; f.r = n.r; f.sp = n.sp;
                f.dr = n.dr; f.crystal = n.crystal; f.op = n.op;
            }
            if (f.x > W + 12) f.x = -12;
            if (f.x < -12) f.x = W + 12;
        });

        sparks.forEach(function (s) {
            drawSpark(s, true);
            s.tw += s.tv;
            s.y += s.sp;
            s.x += s.dr + Math.sin(s.tw * 0.4) * 0.25;
            if (s.y > H + 10) {
                var n = makeSpark(true);
                s.x = n.x; s.y = n.y; s.s = n.s; s.sp = n.sp;
                s.dr = n.dr; s.hold = n.hold;
            }
            if (s.x > W + 8) s.x = -8;
            if (s.x < -8) s.x = W + 8;
        });

        requestAnimationFrame(loop);
    }());
}());
