// ★★★ APNI SETTINGS YAHAN BADLEIN ★★★
const PERSON_NAME = "MIRUU";
const CARD_TEXT = "I am so happy to be sharing this special day with you. Our time together has been truly special. Can't wait to see what this next year will bring!";
const PHOTO_FILES = ["p1.jpg", "p2.jpg", "p3.jpg", "p4.jpg"];

// 1. TERMINAL TYPING
document.getElementById('cardMessage').innerText = CARD_TEXT;
const termLines = ["> " + PERSON_NAME, "...", "> Happy birthday", "...", "> HEHEHHEEHHEHEHEHEHEHEHEHEHEHEHEHEHEHEHEEHE", "...", "٩(◕‿◕)۶   ٩(◕‿◕)۶   ٩(◕‿◕)۶"];
const termContent = document.getElementById('termContent');
let tLine = 0, tChar = 0, curDiv = document.createElement('div');
curDiv.className = 'term-line';
termContent.appendChild(curDiv);

function runTerminal() {
    if (tLine >= termLines.length) {
        setTimeout(() => {
            document.getElementById('terminal').style.opacity = '0';
            document.getElementById('hint').style.opacity = '1';
            setTimeout(() => document.getElementById('terminal').style.display = 'none', 1200);
        }, 800);
        return;
    }
    const txt = termLines[tLine];
    if (tChar < txt.length) {
        curDiv.innerHTML = txt.slice(0, ++tChar) + '<span class="cursor"></span>';
        setTimeout(runTerminal, txt === "..." ? 220 : 45);
    } else {
        curDiv.innerHTML = txt; tLine++; tChar = 0;
        if (tLine < termLines.length) { curDiv = document.createElement('div'); curDiv.className = 'term-line'; termContent.appendChild(curDiv); }
        setTimeout(runTerminal, 280);
    }
}
runTerminal();

// 2. 3D SCENE & 360 SKYLINE
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x070514, 0.018);
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 4.6, 10.2);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI / 2.15;
controls.minDistance = 5.5;
controls.maxDistance = 15;
controls.target.set(0, 1.3, 0);

scene.add(new THREE.AmbientLight(0xdbe8ff, 0.65));
const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.0);
keyLight.position.set(6, 11, 8); keyLight.castShadow = true; scene.add(keyLight);
const pinkRim = new THREE.DirectionalLight(0xff2a85, 0.65);
pinkRim.position.set(-7, 6, -6); scene.add(pinkRim);
const cyanRim = new THREE.DirectionalLight(0x00e5ff, 0.55);
cyanRim.position.set(7, 5, -6); scene.add(cyanRim);
const candleLight = new THREE.PointLight(0xff9922, 2.2, 9);
candleLight.position.set(0, 3.6, 0); scene.add(candleLight);

function makeTex(w, h, drawFn, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    drawFn(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
    return t;
}

const skyTex = makeTex(3072, 768, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, 520);
    g.addColorStop(0, '#03020a'); g.addColorStop(0.55, '#12082e'); g.addColorStop(1, '#1d1147');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, 520);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 240; i++) ctx.fillRect(Math.random() * w, Math.random() * 250, 1.5, 1.5);
    const neonCols = ['#ff2a85', '#00e5ff', '#b537f2', '#ffe066'];
    for (let x = 0; x < w; x += 46) {
        const bw = 34 + Math.random() * 22, bh = 110 + Math.random() * 270, ty = 520 - bh;
        ctx.fillStyle = '#070514'; ctx.fillRect(x, ty, bw, bh);
        for (let wy = ty + 14; wy < 510; wy += 11) {
            if (Math.random() > 0.3) {
                ctx.fillStyle = Math.random() > 0.35 ? 'rgba(130,225,255,0.65)' : 'rgba(255,140,210,0.65)';
                ctx.fillRect(x + 5, wy, bw - 10, 3);
            }
        }
        if (Math.random() > 0.55) {
            ctx.fillStyle = neonCols[Math.floor(Math.random() * neonCols.length)];
            ctx.fillRect(x + 6, ty + 22, bw - 12, 8);
        }
    }
    const wg = ctx.createLinearGradient(0, 520, 0, h);
    wg.addColorStop(0, '#0d0726'); wg.addColorStop(1, '#04020d');
    ctx.fillStyle = wg; ctx.fillRect(0, 520, w, 248);
    for (let i = 0; i < 600; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,42,133,0.28)' : 'rgba(0,229,255,0.28)';
        ctx.fillRect(Math.random() * w, 525 + Math.random() * 230, 22 + Math.random() * 40, 2);
    }
});
const skyDome = new THREE.Mesh(new THREE.CylinderGeometry(32, 32, 26, 64, 1, true), new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide }));
skyDome.position.y = 5.5; scene.add(skyDome);
const tableTex = makeTex(512, 512, (ctx) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#1b1e28' : '#e4e7f0';
        ctx.fillRect(x * 64, y * 64, 64, 64);
    }
}, 6);
const table = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), new THREE.MeshStandardMaterial({ map: tableTex, roughness: 0.75 }));
table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);

// 3. 3D CAKE & CANDLES
const cake = new THREE.Group(); scene.add(cake);
const addCyl = (rt, rb, h, y, col, r = 0.4) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 48), new THREE.MeshStandardMaterial({ color: col, roughness: r }));
    m.position.y = y; m.castShadow = true; m.receiveShadow = true; cake.add(m);
};
addCyl(2.55, 2.15, 0.16, 0.08, 0xffffff, 0.15);
addCyl(1.95, 1.95, 1.15, 0.72, 0xffe4c4, 0.45);
addCyl(1.97, 1.97, 0.36, 0.72, 0xff4d79, 0.30);
addCyl(1.38, 1.38, 0.88, 1.72, 0xffa6bd, 0.25);

const pearlMat = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.35 });
for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, p = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), pearlMat);
    p.position.set(Math.cos(a) * 1.95, 0.22, Math.sin(a) * 1.95); cake.add(p);
}

const berryMat = new THREE.MeshStandardMaterial({ color: 0xd90429, roughness: 0.25 });
[[-0.5, 0.35], [-0.18, 0.58], [-0.65, 0.05]].forEach(([bx, bz]) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.42, 20), berryMat);
    m.rotation.x = Math.PI; m.position.set(bx, 2.32, bz); cake.add(m);
});

const flames = [], candlePos = [[0.22, -0.18], [0.52, 0.14]];
candlePos.forEach(([cx, cz]) => {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.15, 16), new THREE.MeshStandardMaterial({ color: 0xd97742 }));
    stick.position.set(cx, 2.65, cz); cake.add(stick);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffdd33 }));
    flame.scale.set(0.65, 1.7, 0.65); flame.position.set(cx, 3.35, cz); cake.add(flame); flames.push(flame);
});

// 4. 4 PHOTO FRAMES & CLICKABLE CARD
const loader = new THREE.TextureLoader();
const picMeshes = [];
[[-4.6, 0.4, 0.52, 0], [-2.8, -1.8, 0.26, 1], [2.8, -1.8, -0.26, 2], [4.6, 0.4, -0.52, 3]].forEach(([fx, fz, ry, idx]) => {
    const grp = new THREE.Group();
    grp.position.set(fx, 1.15, fz); grp.rotation.set(-0.14, ry, 0);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.15, 0.12), new THREE.MeshStandardMaterial({ color: 0xe6b85c, metalness: 0.5, roughness: 0.25 }));
    frame.castShadow = true; grp.add(frame);
    const fbTex = makeTex(256, 320, (ctx) => {
        const g = ctx.createLinearGradient(0, 0, 256, 320); g.addColorStop(0, '#ff758c'); g.addColorStop(1, '#ff7eb3');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 320);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Photo ' + (idx + 1), 128, 165);
    });
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 1.88), new THREE.MeshBasicMaterial({ map: fbTex }));
    pic.position.z = 0.07; grp.add(pic); picMeshes.push(pic);
    loader.load(PHOTO_FILES[idx], (t) => { pic.material.map = t; pic.material.needsUpdate = true; });
    scene.add(grp);
});

const cardTex = makeTex(256, 320, (ctx) => {
    ctx.fillStyle = '#7c4e5d'; ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = '#ff66a3'; ctx.lineWidth = 10; ctx.strokeRect(10, 10, 236, 300);
    ctx.fillStyle = '#e60073'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('HAPPY', 128, 60); ctx.fillText('BIRTHDAY', 128, 90);
    ctx.font = '64px sans-serif'; ctx.fillText('🧸', 128, 180);
    ctx.fillStyle = '#666'; ctx.font = '14px sans-serif'; ctx.fillText('Click to read', 128, 255);
});
const tableCard = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 1.6), new THREE.MeshStandardMaterial({ map: cardTex, roughness: 0.4 }));
tableCard.position.set(2.9, 0.03, 2.2); tableCard.rotation.y = -0.35; tableCard.castShadow = true; scene.add(tableCard);
const cardHitbox = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 2.2), new THREE.MeshBasicMaterial({ visible: false }));
cardHitbox.position.copy(tableCard.position); scene.add(cardHitbox);

// 5. CLICK, HOVER & SPACEBAR CONTROLS
const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 }, activeFrame = -1;

window.addEventListener('pointerdown', (e) => { downPos = { x: e.clientX, y: e.clientY }; });
window.addEventListener('pointermove', (e) => {
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const overCard = raycaster.intersectObject(cardHitbox).length > 0;
    const overPic = raycaster.intersectObjects(picMeshes).length > 0;
    document.body.style.cursor = (overCard || overPic) ? 'pointer' : 'grab';
    tableCard.position.y = overCard ? 0.14 : 0.03;
});
window.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
    if (document.getElementById('cardModal').style.display === 'flex') return;
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.intersectObject(cardHitbox).length > 0) {
        document.getElementById('cardModal').style.display = 'flex';
        setTimeout(() => document.getElementById('bdayCardBox').classList.add('show'), 20);
        return;
    }
    const picHits = raycaster.intersectObjects(picMeshes);
    if (picHits.length > 0) {
        activeFrame = picMeshes.indexOf(picHits[0].object);
        document.getElementById('picUpload').click();
    }
});
document.getElementById('picUpload').onchange = (e) => {
    const f = e.target.files[0];
    if (f && activeFrame >= 0) {
        const r = new FileReader();
        r.onload = (ev) => { loader.load(ev.target.result, (t) => { picMeshes[activeFrame].material.map = t; picMeshes[activeFrame].material.needsUpdate = true; }); };
        r.readAsDataURL(f);
    }
};
document.getElementById('closeBtn').onclick = () => {
    document.getElementById('bdayCardBox').classList.remove('show');
    setTimeout(() => document.getElementById('cardModal').style.display = 'none', 250);
};

let lit = true;
const smoke = [];
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && lit) {
        lit = false; flames.forEach(f => f.visible = false); candleLight.intensity = 0;
        candlePos.forEach(([cx, cz]) => {
            for (let i = 0; i < 16; i++) {
                const puff = new THREE.Mesh(new THREE.SphereGeometry(0.08 + Math.random() * 0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xd9d9d9, transparent: true, opacity: 0.65 }));
                puff.position.set(cx + (Math.random() - 0.5) * 0.1, 3.35 + i * 0.08, cz);
                scene.add(puff); smoke.push({ mesh: puff, vy: 0.015 + Math.random() * 0.01 });
            }
        });
    }
});

// 6. FLOATING BOKEH PARTICLES & RENDER LOOP
const pGeo = new THREE.BufferGeometry(), pPos = new Float32Array(240);
for (let i = 0; i < 240; i += 3) { pPos[i] = (Math.random() - 0.5) * 26; pPos[i+1] = 0.5 + Math.random() * 9; pPos[i+2] = (Math.random() - 0.5) * 26; }
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const bokehPts = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffb3d9, size: 0.16, transparent: true, opacity: 0.75 }));
scene.add(bokehPts);

const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    bokehPts.rotation.y = t * 0.04;
    if (lit) {
        flames.forEach((f, idx) => { f.scale.y = 1.6 + Math.sin(t * 16 + idx) * 0.25; f.position.x = candlePos[idx][0] + Math.sin(t * 11) * 0.012; });
        candleLight.intensity = 2.0 + Math.sin(t * 14) * 0.25;
    }
    for (let i = smoke.length - 1; i >= 0; i--) {
        const s = smoke[i]; s.mesh.position.y += s.vy; s.mesh.material.opacity -= 0.005;
        if (s.mesh.material.opacity <= 0) { scene.remove(s.mesh); smoke.splice(i, 1); }
    }
    controls.update(); renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight);
});
