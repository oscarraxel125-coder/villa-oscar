export function crearArbol(THREE, scene, posX = 0, posZ = 0, escala = 1) {
    const grupo = new THREE.Group();

    // Tronco del árbol (asentado sobre el plano en y = -1)
    var troncoGeom = new THREE.CylinderGeometry(0.45, 0.65, 2.2, 20);
    var troncoMat = new THREE.MeshLambertMaterial({ color: 0x613007, flatShading: true });
    var tronco = new THREE.Mesh(troncoGeom, troncoMat);
    tronco.position.set(0, 0.1, 0);
    grupo.add(tronco);

    // Capas del árbol (conos hechos con CylinderGeometry)
    var copaMat = new THREE.MeshStandardMaterial({ color: 0x076123 });

    // Capa inferior
    var copa1 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 3.2, 2.6, 24), copaMat);
    copa1.position.set(0, 2.2, 0);
    grupo.add(copa1);

    // Capa media
    var copa2 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 2.4, 2.3, 24), copaMat);
    copa2.position.set(0, 4.1, 0);
    grupo.add(copa2);

    // Capa superior
    var copa3 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 1.6, 2.0, 24), copaMat);
    copa3.position.set(0, 5.8, 0);
    grupo.add(copa3);

    // Esferas navideñas en el árbol
    var esferaRojaMat = new THREE.MeshStandardMaterial({ color: 0xF7100C });
    var esferaNaranjaMat = new THREE.MeshStandardMaterial({ color: 0xF7670C });

    var adorno1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), esferaRojaMat);
    adorno1.position.set(1.6, 1.4, 2);
    grupo.add(adorno1);

    var adorno2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), esferaNaranjaMat);
    adorno2.position.set(-1.7, 1.5, 2);
    grupo.add(adorno2);

    var adorno3 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), esferaRojaMat);
    adorno3.position.set(1.2, 3.3, -1.8);
    grupo.add(adorno3);

    var adorno4 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), esferaNaranjaMat);
    adorno4.position.set(-1.1, 3.4, 2);
    grupo.add(adorno4);

    var adorno5 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), esferaRojaMat);
    adorno5.position.set(0.8, 5.1, 1.5);
    grupo.add(adorno5);

    // Punta superior (estrella/esfera luminosa)
    var punta = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), esferaNaranjaMat);
    punta.position.set(0, 7.05, 0);
    grupo.add(punta);

    grupo.position.set(posX, 0, posZ);
    grupo.scale.setScalar(escala);

    scene.add(grupo);
    return grupo;
}