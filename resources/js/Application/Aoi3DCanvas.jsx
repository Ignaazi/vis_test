import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const DEFAULT_CAMERA = {
    rotX: 0.62,
    rotY: -0.58,
    distance: 5.4,
};

export default function Aoi3DCanvas({
    componentName = 'SMT',
    defectType = 'bridge',
    resetSignal = 0,
}) {
    const mountRef = useRef(null);
    const controlsRef = useRef({
        ...DEFAULT_CAMERA,
        dragging: false,
        lastX: 0,
        lastY: 0,
    });
    const [statusText, setStatusText] = useState('WebGL 3D Active');

    useEffect(() => {
        controlsRef.current.rotX = DEFAULT_CAMERA.rotX;
        controlsRef.current.rotY = DEFAULT_CAMERA.rotY;
        controlsRef.current.distance = DEFAULT_CAMERA.distance;
        controlsRef.current.dragging = false;
    }, [resetSignal, componentName, defectType]);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const getSize = () => ({
            width: Math.max(container.clientWidth || 400, 200),
            height: Math.max(container.clientHeight || 360, 200),
        });

        const initial = getSize();

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        } catch {
            setStatusText('WebGL tidak tersedia di browser ini');
            return;
        }

        renderer.setSize(initial.width, initial.height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#090d16');

        const camera = new THREE.PerspectiveCamera(
            42,
            initial.width / initial.height,
            0.1,
            100
        );

        // Lighting
        scene.add(new THREE.AmbientLight(0xdbeafe, 0.85));

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
        keyLight.position.set(4, 7, 5);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.7);
        rimLight.position.set(-5, 3, -4);
        scene.add(rimLight);

        // Grid referensi inspeksi
        const grid = new THREE.GridHelper(10, 20, 0x2563eb, 0x1e293b);
        grid.position.y = -0.35;
        scene.add(grid);

        // Grup PCB & Komponen SMT
        const boardGroup = new THREE.Group();
        scene.add(boardGroup);

        const disposables = [];
        const trackGeo = (geo) => (disposables.push(geo), geo);
        const trackMat = (mat) => (disposables.push(mat), mat);

        // PCB Substrate
        const pcb = new THREE.Mesh(
            trackGeo(new THREE.BoxGeometry(4.6, 0.28, 3.2)),
            trackMat(
                new THREE.MeshStandardMaterial({
                    color: 0x0f5132,
                    roughness: 0.55,
                    metalness: 0.1,
                })
            )
        );
        pcb.receiveShadow = true;
        boardGroup.add(pcb);

        const padMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xd97706,
                roughness: 0.3,
                metalness: 0.85,
            })
        );
        const solderMat = trackMat(
            new THREE.MeshStandardMaterial({
                color: 0xe2e8f0,
                roughness: 0.22,
                metalness: 0.92,
            })
        );

        const isIC = /qfp|ic|u\d+/i.test(componentName);
        let markerPos = [0.45, 0.92, 0.35];

        if (isIC) {
            const body = new THREE.Mesh(
                trackGeo(new THREE.BoxGeometry(1.9, 0.42, 1.9)),
                trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }))
            );
            body.position.y = 0.35;
            body.castShadow = true;
            boardGroup.add(body);

            const frontBackPinGeo = trackGeo(new THREE.BoxGeometry(0.1, 0.12, 0.42));
            const sidePinGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.12, 0.1));

            for (let i = -3; i <= 3; i++) {
                const offset = i * 0.24;
                const frontPin = new THREE.Mesh(frontBackPinGeo, solderMat);
                frontPin.position.set(offset, 0.2, 1.12);
                boardGroup.add(frontPin);

                const backPin = new THREE.Mesh(frontBackPinGeo, solderMat);
                backPin.position.set(offset, 0.2, -1.12);
                boardGroup.add(backPin);

                const leftPin = new THREE.Mesh(sidePinGeo, solderMat);
                leftPin.position.set(-1.12, 0.2, offset);
                boardGroup.add(leftPin);

                const rightPin = new THREE.Mesh(sidePinGeo, solderMat);
                rightPin.position.set(1.12, 0.2, offset);
                boardGroup.add(rightPin);
            }

            if (defectType === 'bridge') {
                const bridge = new THREE.Mesh(
                    trackGeo(new THREE.BoxGeometry(0.34, 0.14, 0.18)),
                    trackMat(
                        new THREE.MeshStandardMaterial({
                            color: 0xef4444,
                            emissive: 0x7f1d1d,
                        })
                    )
                );
                bridge.position.set(0.12, 0.22, 1.16);
                boardGroup.add(bridge);
                markerPos = [0.12, 0.55, 1.16];
            } else {
                markerPos = [0, 0.92, 0];
            }
        } else {
            const padGeo = trackGeo(new THREE.BoxGeometry(0.75, 0.06, 1.15));
            const leftPad = new THREE.Mesh(padGeo, padMat);
            leftPad.position.set(-0.95, 0.17, 0);
            boardGroup.add(leftPad);

            const rightPad = new THREE.Mesh(padGeo, padMat);
            rightPad.position.set(0.95, 0.17, 0);
            boardGroup.add(rightPad);

            const filletGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.36, 0.36, 16));
            const leftFillet = new THREE.Mesh(filletGeo, solderMat);
            leftFillet.position.set(-0.78, 0.32, 0);
            boardGroup.add(leftFillet);

            const rightFillet = new THREE.Mesh(filletGeo, solderMat);
            rightFillet.position.set(0.78, 0.32, 0);
            boardGroup.add(rightFillet);

            const chip = new THREE.Mesh(
                trackGeo(new THREE.BoxGeometry(1.55, 0.56, 0.95)),
                trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45 }))
            );
            chip.position.set(0, 0.45, 0);
            chip.castShadow = true;

            if (defectType === 'tombstone') {
                chip.rotation.z = 0.42;
                chip.position.y = 0.68;
                markerPos = [0.42, 1.15, 0];
            } else {
                markerPos = [0, 0.98, 0];
            }
            boardGroup.add(chip);
        }

        // Marker ring 3D
        const markerRing = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.42, 0.045, 12, 32)),
            trackMat(new THREE.MeshBasicMaterial({ color: 0xfacc15 }))
        );
        markerRing.rotation.x = Math.PI / 2;
        markerRing.position.set(markerPos[0], markerPos[1], markerPos[2]);
        boardGroup.add(markerRing);

        setStatusText(`Defect: ${defectType || 'none'}`);

        // Mouse / pointer drag & wheel zoom
        const ctrl = controlsRef.current;
        const dom = renderer.domElement;

        const onPointerDown = (e) => {
            ctrl.dragging = true;
            ctrl.lastX = e.clientX;
            ctrl.lastY = e.clientY;
            dom.style.cursor = 'grabbing';
        };

        const onPointerMove = (e) => {
            if (!ctrl.dragging) return;
            const dx = e.clientX - ctrl.lastX;
            const dy = e.clientY - ctrl.lastY;
            ctrl.lastX = e.clientX;
            ctrl.lastY = e.clientY;
            ctrl.rotY += dx * 0.012;
            ctrl.rotX = Math.max(-1.25, Math.min(1.25, ctrl.rotX + dy * 0.012));
        };

        const onPointerUp = () => {
            ctrl.dragging = false;
            dom.style.cursor = 'grab';
        };

        const onWheel = (e) => {
            e.preventDefault();
            ctrl.distance = Math.max(
                3.2,
                Math.min(9.5, ctrl.distance + e.deltaY * 0.004)
            );
        };

        dom.style.cursor = 'grab';
        dom.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        dom.addEventListener('wheel', onWheel, { passive: false });

        const applyResize = () => {
            const { width, height } = getSize();
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        };

        const resizeObserver = new ResizeObserver(applyResize);
        resizeObserver.observe(container);

        let frameId = 0;
        const baseMarkerY = markerPos[1];
        const animate = () => {
            frameId = requestAnimationFrame(animate);

            if (!ctrl.dragging) {
                ctrl.rotY += 0.004;
            }

            boardGroup.rotation.x = ctrl.rotX;
            boardGroup.rotation.y = ctrl.rotY;

            camera.position.set(0, ctrl.distance * 0.52, ctrl.distance);
            camera.lookAt(0, 0.2, 0);

            markerRing.position.y = baseMarkerY + Math.sin(performance.now() * 0.005) * 0.07;

            renderer.render(scene, camera);
        };
        animate();

        return () => {
            cancelAnimationFrame(frameId);
            resizeObserver.disconnect();
            dom.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            dom.removeEventListener('wheel', onWheel);
            disposables.forEach((item) => item.dispose());
            renderer.dispose();
        };
    }, [componentName, defectType]);

    return (
        <div
            className="position-relative rounded-3 overflow-hidden border h-100"
            style={{ minHeight: '360px', backgroundColor: '#090d16' }}
        >
            <div ref={mountRef} className="w-100 h-100" />
            <div className="position-absolute top-0 start-0 m-2 badge text-bg-primary">
                3D THREE.JS • {componentName}
            </div>
            <div className="position-absolute bottom-0 start-0 end-0 px-3 py-2 d-flex justify-content-between small text-light bg-dark bg-opacity-75">
                <span>Drag putar • Scroll zoom</span>
                <span>{statusText}</span>
            </div>
        </div>
    );
}