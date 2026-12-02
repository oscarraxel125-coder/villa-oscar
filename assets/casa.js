export function crearCasita(THREE, scene, posX = 0, posY = 0, posZ = 0, escala = 1) {
    const grupo = new THREE.Group();

    // Base / paredes de la casita
    var paredGeom = new THREE.BoxGeometry(3.6, 2.6, 3.6);
    var paredMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    var pared = new THREE.Mesh(paredGeom, paredMat);
    pared.position.set(0, 0.3, 0);
    grupo.add(pared);

    // Techo / cubierta superior (prisma triangular acostado en Z)
    var techoGeom = new THREE.CylinderGeometry(2.7, 2.7, 4.1, 3);
    var techoMat = new THREE.MeshStandardMaterial({ color: 0xF7100C });
    var techo = new THREE.Mesh(techoGeom, techoMat);
    techo.rotation.y = Math.PI / 1;
    techo.rotation.x = Math.PI / 2;
    techo.position.set(0, 2.3, 0);
    grupo.add(techo);

    // Chimenea
    var chimeneaGeom = new THREE.BoxGeometry(0.7, 1.6, 0.7);
    var chimeneaMat = new THREE.MeshLambertMaterial({ color: 0x6F4E37, flatShading: true });
    var chimenea = new THREE.Mesh(chimeneaGeom, chimeneaMat);
    chimenea.position.set(1.1, 3.3, -0.8);
    grupo.add(chimenea);

    // Humo navideño (bolitas sobre la chimenea)
    var humoMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    var humo1 = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), humoMat);
    humo1.position.set(1.1, 4.35, -0.8);
    grupo.add(humo1);

    var humo2 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), humoMat);
    humo2.position.set(1.3, 4.8, -0.8);
    grupo.add(humo2);

    // Puerta
    var puertaGeom = new THREE.BoxGeometry(0.9, 1.5, 0.2);
    var puertaMat = new THREE.MeshLambertMaterial({ color: 0x6F4E37, flatShading: true });
    var puerta = new THREE.Mesh(puertaGeom, puertaMat);
    puerta.position.set(0, -0.25, 1.85);
    grupo.add(puerta);

    // Ventanas laterales / frontales
    var ventanaMat = new THREE.MeshStandardMaterial({ color: 0xF7670C });
    var ventanaIzq = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.2), ventanaMat);
    ventanaIzq.position.set(-1.1, 0.5, 1.85);
    grupo.add(ventanaIzq);

    var ventanaDer = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.2), ventanaMat);
    ventanaDer.position.set(1.1, 0.5, 1.85);
    grupo.add(ventanaDer);

    // Corona navideña en la puerta (esfera pequeña decorativa)
    var corona = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), new THREE.MeshStandardMaterial({ color: 0xF7670C }));
    corona.position.set(0, 0.2, 1.98);
    grupo.add(corona);

    grupo.position.set(posX, posY, posZ);
    grupo.scale.setScalar(escala);

    scene.add(grupo);
    return grupo;
}