import { Component, AfterViewInit, ElementRef, ViewChild, HostListener } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-globe',
  template: '<div #globeContainer></div>',
  styleUrls: ['./globe.component.css'],
})
export class GlobeComponent implements AfterViewInit {
  @ViewChild('globeContainer', { static: true }) globeContainer!: ElementRef;
  private globe: any;
  private raycaster: THREE.Raycaster = new THREE.Raycaster();
  private mouse: THREE.Vector2 = new THREE.Vector2();
  private intersects: any[] = [];

  constructor() {}

  ngAfterViewInit(): void {
    this.createGlobe();
  }

  createGlobe() {
    // 1. Create a Scene
    const scene = new THREE.Scene();

    // 2. Create a Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      this.globeContainer.nativeElement.offsetWidth / this.globeContainer.nativeElement.offsetHeight,
      0.1,
      1000
    );

    // 3. Create a Renderer
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(
      this.globeContainer.nativeElement.offsetWidth,
      this.globeContainer.nativeElement.offsetHeight
    );
    this.globeContainer.nativeElement.appendChild(renderer.domElement);

    // 4. Create a Sphere (Earth)
    const geometry = new THREE.SphereGeometry(5, 32, 32);
    const texture = new THREE.TextureLoader().load('assets/earth.jpg'); // Replace with your Earth texture
    const material = new THREE.MeshBasicMaterial({ map: texture });
    this.globe = new THREE.Mesh(geometry, material);
    scene.add(this.globe);

    // 5. Position the Camera
    camera.position.z = 10;

    // 6. Add Lighting (optional)
    const light = new THREE.AmbientLight(0xffffff); // Ambient light
    scene.add(light);

    // 7. Add Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      this.globe.rotation.y += 0.01; // Rotate the globe
      renderer.render(scene, camera);
    };

    animate();

    // 8. Handle Mouse Clicks
    this.handleMouseClick(scene, camera, renderer);
  }

  // 9. Mouse Move Listener (for interaction)
  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  }

  // 10. Handle Mouse Clicks and Detect Intersections
  handleMouseClick(scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer) {
    window.addEventListener('click', (event: MouseEvent) => {
      // Update the raycaster with mouse position
      this.raycaster.update(camera.position, this.mouse);
      this.raycaster.update();

      // Get objects intersected by the ray
      this.intersects = this.raycaster.intersectObject(this.globe);
      if (this.intersects.length > 0) {
        // Handle the click (you could check the continent clicked here)
        const clickedObject = this.intersects[0].object;
        console.log('Clicked on the object:', clickedObject);
        this.onContinentClick(clickedObject);  // Call a method based on your logic
      }
    });
  }

  // 11. Handle Continent Clicks
  onContinentClick(continent: any) {
    // Example: open a new URL based on the continent clicked
    switch (continent.name) {
      case 'Africa':
        window.open('https://en.wikipedia.org/wiki/Africa', '_blank');
        break;
      case 'Asia':
        window.open('https://en.wikipedia.org/wiki/Asia', '_blank');
        break;
      case 'Europe':
        window.open('https://en.wikipedia.org/wiki/Europe', '_blank');
        break;
      default:
        console.log('No link for this continent');
    }
  }
}
