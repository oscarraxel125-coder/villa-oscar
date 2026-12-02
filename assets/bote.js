export function crearBote(THREE, scene, posX = 0, posY = 0, posZ = 0, escala = 1) {
    const grupo = new THREE.Group();

    // Materiales del bote de basura
    var cuerpoMat = new THREE.MeshStandardMaterial({ color: 0x888888 });
    var bordeMat = new THREE.MeshLambertMaterial({ color: 0x6F4E37, flatShading: true });
    var franjaRojaMat = new THREE.MeshStandardMaterial({ color: 0xF7100C });
    var franjaNaranjaMat = new THREE.MeshStandardMaterial({ color: 0xF7670C });

    // Cuerpo cilíndrico del bote (asentado sobre el plano en y = -1)
    var cuerpoBote = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.05, 2.8, 28), cuerpoMat);
    cuerpoBote.position.set(0, 0.4, 0);
    grupo.add(cuerpoBote);

    // Aro / borde superior del bote
    var aroSuperior = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.1, 12, 32), bordeMat);
    aroSuperior.position.set(0, 1.8, 0);
    aroSuperior.rotation.x = Math.PI / 2;
    grupo.add(aroSuperior);

    // Franjas decorativas alrededor del bote
    var franja1 = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.07, 10, 32), franjaRojaMat);
    franja1.position.set(0, 0.85, 0);
    franja1.rotation.x = Math.PI / 2;
    grupo.add(franja1);

    var franja2 = new THREE.Mesh(new THREE.TorusGeometry(1.13, 0.07, 10, 32), franjaNaranjaMat);
    franja2.position.set(0, 0.1, 0);
    franja2.rotation.x = Math.PI / 2;
    grupo.add(franja2);

    // Tapa superior del bote
    var tapaBote = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.42, 0.35, 28), cuerpoMat);
    tapaBote.position.set(0, 2.02, 0);
    grupo.add(tapaBote);

    // Asa superior de la tapa
    var asaBote = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 10, 24, Math.PI), bordeMat);
    asaBote.position.set(0, 2.18, 0);
    grupo.add(asaBote);

    // Asas laterales para cargarlo
    var asaIzq = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 10, 24, Math.PI), bordeMat);
    asaIzq.position.set(-1.32, 1.35, 0);
    asaIzq.rotation.y = Math.PI / 2;
    asaIzq.rotation.z = Math.PI / 2;
    grupo.add(asaIzq);

    var asaDer = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 10, 24, Math.PI), bordeMat);
    asaDer.position.set(1.32, 1.35, 0);
    asaDer.rotation.y = -Math.PI / 2;
    asaDer.rotation.z = Math.PI / 2;
    grupo.add(asaDer);

    grupo.position.set(posX, posY, posZ);
    grupo.scale.setScalar(escala);

    scene.add(grupo);
    return grupo;
}