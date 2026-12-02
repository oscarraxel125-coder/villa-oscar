export function crearMuneco(THREE, scene, posX = 0, posY = 0, posZ = 0, escala = 1) {
    const grupo = new THREE.Group();

    // 5. BOLAS
    var geometry = new THREE.SphereGeometry(1.5);
    var material = new THREE.MeshStandardMaterial({ color: 0xffffff });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 1.1, 0);
    grupo.add(mesh);

    var geometry = new THREE.SphereGeometry(1);
    var material = new THREE.MeshStandardMaterial({ color: 0xffffff });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 3.5, 0);
    grupo.add(mesh);

    var geometry = new THREE.SphereGeometry(.1);
    var material = new THREE.MeshStandardMaterial({ color: 0xf });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 1, 1.6);
    grupo.add(mesh);
    mesh.scale.set(1, 1, 1);

    var geometry = new THREE.SphereGeometry(.1);
    var material = new THREE.MeshStandardMaterial({ color: 0xf });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 1.5, 1.57);
    grupo.add(mesh);
    mesh.scale.set(1, 1, 1);

    var geometry = new THREE.SphereGeometry(.1);
    var material = new THREE.MeshStandardMaterial({ color: 0xf });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 2, 1.3);
    grupo.add(mesh);
    mesh.scale.set(1, 1, 1);

    // ojos
    var geometry = new THREE.SphereGeometry(.1);
    var material = new THREE.MeshStandardMaterial({ color: 0xf });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(-.4, 3.9, .9);
    grupo.add(mesh);

    var geometry = new THREE.SphereGeometry(.1);
    var material = new THREE.MeshStandardMaterial({ color: 0xf });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(.4, 3.9, .9);
    grupo.add(mesh);

    // NARIZ
    var geometry = new THREE.CylinderGeometry(.3, 0, 1.4, 20);
    var material = new THREE.MeshStandardMaterial({ color: 0xF7670C });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 3.7, 1);
    mesh.rotation.set(1.5, 0, 3.2);
    mesh.castShadow = true;
    grupo.add(mesh);

    // boca
    var geometry = new THREE.TorusGeometry(3, 0.1, 4, 32, Math.PI);
    var material = new THREE.MeshStandardMaterial({ color: 0xF });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 3.6, .9);
    mesh.rotation.set(0, 0, 3.2);
    mesh.scale.set(.2, .2, .2);
    mesh.castShadow = true;
    grupo.add(mesh);

    // gorro
    var geometry = new THREE.CircleGeometry(3, 32);
    var material = new THREE.MeshStandardMaterial({
        color: 0xf,
        side: THREE.DoubleSide
    });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 4.45, 0);
    mesh.scale.set(.4, .4, .4);
    mesh.rotation.set(4.7, 0, 0);
    mesh.castShadow = true;
    grupo.add(mesh);

    var geometry = new THREE.CylinderGeometry(1, 1, 1, 50);
    var material = new THREE.MeshStandardMaterial({ color: 0xF });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 4.90, 0);
    mesh.scale.set(.8, .8, .8);
    mesh.rotation.set(0, 0, 0);
    mesh.castShadow = true;
    grupo.add(mesh);

    var geometry = new THREE.CylinderGeometry(1, 1, .3, 50);
    var material = new THREE.MeshStandardMaterial({ color: 0xF7100C });

    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, 4.6, 0);
    mesh.scale.set(.9, .9, .9);
    mesh.rotation.set(0, 0, 0);
    mesh.castShadow = true;
    grupo.add(mesh);

    // manos
    var boton22 = new THREE.CylinderGeometry(0.2, 0.2, 5);
    var material22 = new THREE.MeshLambertMaterial({
        color: 0x6F4E37,
        flatShading: true
    });
    var mesh22 = new THREE.Mesh(boton22, material22);
    mesh22.position.set(1, 2, 0);
    mesh22.rotation.set(0, 0, -0.70);
    mesh22.scale.set(.5, .5, .5);
    grupo.add(mesh22);

    var boton23 = new THREE.CylinderGeometry(0.2, 0.2, 5);
    var material23 = new THREE.MeshLambertMaterial({
        color: 0x6F4E37,
        flatShading: true
    });
    var mesh23 = new THREE.Mesh(boton23, material23);
    mesh23.position.set(-1, 2, 0);
    mesh23.rotation.set(0, 0, 0.98);
    mesh23.scale.set(.5, .5, .5);
    grupo.add(mesh23);

    var boton24 = new THREE.CylinderGeometry(0.1, 0.1, 2);
    var material24 = new THREE.MeshLambertMaterial({
        color: 0x6F4E37,
        flatShading: true
    });
    var mesh24 = new THREE.Mesh(boton24, material24);
    mesh24.position.set(1.7, 3.4, 0);
    mesh24.rotation.set(0, 0, 0);
    mesh24.scale.set(.5, .5, .5);
    grupo.add(mesh24);

    var boton25 = new THREE.CylinderGeometry(0.1, 0.1, 2);
    var material25 = new THREE.MeshLambertMaterial({
        color: 0x6F4E37,
        flatShading: true
    });
    var mesh25 = new THREE.Mesh(boton25, material25);
    mesh25.position.set(-1.9, 3, .399);
    mesh25.rotation.set(0.80, 0.30, 0);
    mesh25.scale.set(.5, .5, .5);
    grupo.add(mesh25);

    var boton26 = new THREE.CylinderGeometry(0.1, 0.1, 1.2);
    var material26 = new THREE.MeshLambertMaterial({
        color: 0x6F4E37,
        flatShading: true
    });
    var mesh26 = new THREE.Mesh(boton26, material26);
    mesh26.position.set(-2.2, 2.9, 0);
    mesh26.rotation.set(0, 0, 0.80);
    mesh26.scale.set(.5, .5, .5);
    grupo.add(mesh26);

    var boton27 = new THREE.CylinderGeometry(0.1, 0.1, 1.2);
    var material27 = new THREE.MeshLambertMaterial({
        color: 0x6F4E37,
        flatShading: true
    });
    var mesh27 = new THREE.Mesh(boton27, material27);
    mesh27.position.set(2.1, 2.9, 0.19);
    mesh27.rotation.set(0, -0.50, 1.5);
    mesh27.scale.set(.5, .5, .5);
    grupo.add(mesh27);

    grupo.position.set(posX, posY, posZ);
    grupo.scale.setScalar(escala);

    scene.add(grupo);
    return grupo;
}