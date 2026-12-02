export function crearBarda(THREE, scene, posX = 0, posZ = 0, escala = 1) {
    const grupo = new THREE.Group();

    // Cubo con textura de ladrillos
    var texture = new THREE.TextureLoader().load("./public/Assets/foto1.jpg");
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1, 1);

    var material = new THREE.MeshLambertMaterial({
        map: texture,
        side: THREE.DoubleSide
    });

    var cubo1 = new THREE.Mesh(new THREE.BoxGeometry(50, 20, 5), material);
    cubo1.position.set(0, 0, 0);
    grupo.add(cubo1);

    grupo.position.set(posX, 0, posZ);
    grupo.scale.setScalar(escala);

    scene.add(grupo);
    return grupo;
}