export function crearEsfera(THREE, scene, posX = 0, posZ = 0, escala = 1) {
    const grupo = new THREE.Group();

    // Cuerpo principal de la esfera
    var esferaGeom = new THREE.SphereGeometry(2, 32, 32);
    var esferaMat = new THREE.MeshStandardMaterial({ color: 0xF7100C });
    var esfera = new THREE.Mesh(esferaGeom, esferaMat);
    esfera.position.set(0, 1.2, 0);
    grupo.add(esfera);

    // Franja decorativa alrededor de la esfera
    var franjaGeom = new THREE.TorusGeometry(2.01, 0.16, 12, 36);
    var franjaMat = new THREE.MeshStandardMaterial({ color: 0xF7670C });
    var franja = new THREE.Mesh(franjaGeom, franjaMat);
    franja.position.set(0, 1.2, 0);
    franja.rotation.x = Math.PI / 2;
    grupo.add(franja);

    // Casquillo / tapa metálica superior
    var casquilloGeom = new THREE.CylinderGeometry(0.45, 0.55, 0.5, 24);
    var casquilloMat = new THREE.MeshLambertMaterial({ color: 0x6F4E37, flatShading: true });
    var casquillo = new THREE.Mesh(casquilloGeom, casquilloMat);
    casquillo.position.set(0, 3.35, 0);
    grupo.add(casquillo);

    // Argolla para colgar
    var argollaGeom = new THREE.TorusGeometry(0.35, 0.08, 10, 24);
    var argollaMat = new THREE.MeshStandardMaterial({ color: 0xF7670C });
    var argolla = new THREE.Mesh(argollaGeom, argollaMat);
    argolla.position.set(0, 3.85, 0);
    grupo.add(argolla);

    // Detalles brillantes (esferas pequeñas) alrededor de la franja
    var detalleMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    var detalle1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), detalleMat);
    detalle1.position.set(0, 1.2, 2.12);
    grupo.add(detalle1);

    var detalle2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), detalleMat);
    detalle2.position.set(2.12, 1.2, 0);
    grupo.add(detalle2);

    var detalle3 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), detalleMat);
    detalle3.position.set(-2.12, 1.2, 0);
    grupo.add(detalle3);

    var detalle4 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), detalleMat);
    detalle4.position.set(0, 1.2, -2.12);
    grupo.add(detalle4);

    grupo.position.set(posX, 0, posZ);
    grupo.scale.setScalar(escala);

    scene.add(grupo);
    return grupo;
}