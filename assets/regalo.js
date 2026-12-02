export function crearRegalo(THREE, scene, posX = 0, posY = 0, posZ = 0, escala = 1) {
    const grupo = new THREE.Group();

    // --- CAJA PRINCIPAL (PlaneGeometry) ---
    var matCaja = new THREE.MeshStandardMaterial({ color: 0xF7100C, side: THREE.DoubleSide });

    var caraFrente = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), matCaja);
    caraFrente.position.set(0, 0.5, 2);
    grupo.add(caraFrente);

    var caraAtras = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), matCaja);
    caraAtras.position.set(0, 0.5, -2);
    grupo.add(caraAtras);

    var caraIzq = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), matCaja);
    caraIzq.position.set(-2, 0.5, 0);
    caraIzq.rotation.y = Math.PI / 2;
    grupo.add(caraIzq);

    var caraDer = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), matCaja);
    caraDer.position.set(2, 0.5, 0);
    caraDer.rotation.y = Math.PI / 2;
    grupo.add(caraDer);

    // --- TAPA DE LA CAJA (PlaneGeometry) ---
    var tapaSup = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 4.3), matCaja);
    tapaSup.position.set(0, 2.3, 0);
    tapaSup.rotation.x = -Math.PI / 2;
    grupo.add(tapaSup);

    var tapaFrente = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 0.5), matCaja);
    tapaFrente.position.set(0, 2.05, 2.15);
    grupo.add(tapaFrente);

    var tapaAtras = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 0.5), matCaja);
    tapaAtras.position.set(0, 2.05, -2.15);
    grupo.add(tapaAtras);

    var tapaIzq = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 0.5), matCaja);
    tapaIzq.position.set(-2.15, 2.05, 0);
    tapaIzq.rotation.y = Math.PI / 2;
    grupo.add(tapaIzq);

    var tapaDer = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 0.5), matCaja);
    tapaDer.position.set(2.15, 2.05, 0);
    tapaDer.rotation.y = Math.PI / 2;
    grupo.add(tapaDer);

    // --- LISTONES (PlaneGeometry) ---
    var matListon = new THREE.MeshStandardMaterial({ color: 0xF7670C, side: THREE.DoubleSide });

    var listonFrente = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 3.32), matListon);
    listonFrente.position.set(0, 0.66, 2.16);
    grupo.add(listonFrente);

    var listonAtras = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 3.32), matListon);
    listonAtras.position.set(0, 0.66, -2.16);
    grupo.add(listonAtras);

    var listonIzq = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 3.32), matListon);
    listonIzq.position.set(-2.16, 0.66, 0);
    listonIzq.rotation.y = Math.PI / 2;
    grupo.add(listonIzq);

    var listonDer = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 3.32), matListon);
    listonDer.position.set(2.16, 0.66, 0);
    listonDer.rotation.y = Math.PI / 2;
    grupo.add(listonDer);

    var listonTapa1 = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 4.32), matListon);
    listonTapa1.position.set(0, 2.31, 0);
    listonTapa1.rotation.x = -Math.PI / 2;
    grupo.add(listonTapa1);

    var listonTapa2 = new THREE.Mesh(new THREE.PlaneGeometry(4.32, 0.7), matListon);
    listonTapa2.position.set(0, 2.31, 0);
    listonTapa2.rotation.x = -Math.PI / 2;
    grupo.add(listonTapa2);

    // --- MOÑO SUPERIOR (SphereGeometry y TorusGeometry) ---
    var centroMono = new THREE.Mesh(new THREE.SphereGeometry(0.35), matListon);
    centroMono.position.set(0, 2.5, 0);
    grupo.add(centroMono);

    var lazo1 = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.15, 8, 32, Math.PI * 1.5), matListon);
    lazo1.position.set(-0.6, 2.7, 0);
    lazo1.rotation.set(0.3, 0, 0.4);
    grupo.add(lazo1);

    var lazo2 = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.15, 8, 32, Math.PI * 1.5), matListon);
    lazo2.position.set(0.6, 2.7, 0);
    lazo2.rotation.set(0.3, Math.PI, 0.4);
    grupo.add(lazo2);

    var lazo3 = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.15, 8, 32, Math.PI * 1.5), matListon);
    lazo3.position.set(0, 2.7, 0.6);
    lazo3.rotation.set(0.3, Math.PI / 2, 0.4);
    grupo.add(lazo3);

    var lazo4 = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.15, 8, 32, Math.PI * 1.5), matListon);
    lazo4.position.set(0, 2.7, -0.6);
    lazo4.rotation.set(0.3, -Math.PI / 2, 0.4);
    grupo.add(lazo4);

    grupo.position.set(posX, posY, posZ);
    grupo.scale.setScalar(escala);

    scene.add(grupo);
    return grupo;
}