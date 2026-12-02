export function crearPoste(THREE, scene, posX = 0, posZ = 0, escala = 1) {
    const grupo = new THREE.Group();

    // Materiales del poste de luz
    var metalMat = new THREE.MeshLambertMaterial({ color: 0x6F4E37, flatShading: true });
    var rojoMat = new THREE.MeshStandardMaterial({ color: 0xF7100C });
    var luzMat = new THREE.MeshStandardMaterial({ color: 0xF5F4E9 });
    var adornoMat = new THREE.MeshStandardMaterial({ color: 0xF7670C });

    // Base escalonada (asentada sobre el plano en y = -1)
    var base1 = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.45, 24), metalMat);
    base1.position.set(0, -0.775, 0);
    grupo.add(base1);

    var base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 0.6, 24), metalMat);
    base2.position.set(0, -0.25, 0);
    grupo.add(base2);

    // Columna principal del poste
    var columna = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 5.2, 24), metalMat);
    columna.position.set(0, 2.65, 0);
    grupo.add(columna);

    // Detalles navideños (anillos rojos y esferas naranjas en el mástil)
    var anillo1 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 10, 24), rojoMat);
    anillo1.position.set(0, 1.4, 0);
    anillo1.rotation.x = Math.PI / 2;
    grupo.add(anillo1);

    var anillo2 = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 10, 24), rojoMat);
    anillo2.position.set(0, 3.2, 0);
    anillo2.rotation.x = Math.PI / 2;
    grupo.add(anillo2);

    var esferaPoste1 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), adornoMat);
    esferaPoste1.position.set(0.35, 2.3, 0);
    grupo.add(esferaPoste1);

    var esferaPoste2 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), adornoMat);
    esferaPoste2.position.set(-0.35, 2.3, 0);
    grupo.add(esferaPoste2);

    // Base del farol
    var farolBase = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.35, 0.35, 24), metalMat);
    farolBase.position.set(0, 5.4, 0);
    grupo.add(farolBase);

    // Cristal / cuerpo luminoso del farol
    var farolCristal = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.55, 1.3, 24), luzMat);
    farolCristal.position.set(0, 6.22, 0);
    grupo.add(farolCristal);

    // Tapa superior del farol
    var farolTapa = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.95, 0.65, 24), rojoMat);
    farolTapa.position.set(0, 7.2, 0);
    grupo.add(farolTapa);

    // Remate superior
    var remate = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), adornoMat);
    remate.position.set(0, 7.65, 0);
    grupo.add(remate);

    grupo.position.set(posX, 0, posZ);
    grupo.scale.setScalar(escala);

    scene.add(grupo);
    return grupo;
}