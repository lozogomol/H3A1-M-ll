import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { gsap } from 'gsap';

declare var VANTA: any;

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss'
})
export class Welcome implements AfterViewInit, OnDestroy {
  vantaEffect: any;

  ngAfterViewInit() {
    setTimeout(() => {
      if (typeof VANTA !== 'undefined') {
        this.vantaEffect = VANTA.NET({
          el: "#vanta-canvas",
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00,
          color: 0x00A86B,
          backgroundColor: 0x020817, // Azul Noche Profundo
          points: 10.00,
          maxDistance: 22.00,
          spacing: 18.00
        });

        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        
        tl.from(".logo", { 
          duration: 0.5, 
          opacity: 0, 
          y: -10 
        });

        tl.from(".status-bar", {
          duration: 0.4,
          opacity: 0
        }, "-=0.2");

        tl.from(".nav-actions .btn-gui", { 
          duration: 0.5, 
          opacity: 0, 
          y: 10,
          stagger: 0.1, 
          clearProps: "all" 
        }, "-=0.3");
      }
    }, 100);
  }

  ngOnDestroy() {
    if (this.vantaEffect) {
      this.vantaEffect.destroy();
    }
  }
}