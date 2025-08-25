import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-envelope',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pamphlet-container">
      <!-- Header -->
      <header class="header">
        <div class="logo-container">
          <div class="logo-geometric">
            <div class="geometric-shape"></div>
          </div>
          <h1 class="logo">ZepWash</h1>
        </div>
      </header>

      <!-- Single Large Pamphlet -->
      <div class="pamphlet">
        <div class="pamphlet-content">
          <div class="headline-section">
            <h2>Zep-tacular Shine!</h2>
          </div>
          
          <div class="tagline-section">
            <p>Premium gadi kharidi, toh ZepWash ki premium service bhi karo, <strong>bhai!</strong></p>
          </div>
          
          <div class="benefits-section">
            <ul class="benefits-list">
              <li><strong>Eco Bling Bomb:</strong> Our foam obliterates grime with zero water waste, so your gadi glows and the planet parties hard!</li>
              <li><strong>Paise ka Power Punch:</strong> Daily dust offs or supreme shine, we make your ride a stunner without robbing your wallet, yaar!</li>
              <li><strong>App ka Allu Arjun:</strong> Book our slick washes faster than Pushpa’s dance moves, making your car a total salaam star!</li>
              <li><strong>Bharosa ka Bhaukaal:</strong> Our verified crew cleans with more dhamaka than a Dabangg stunt, your gadi’s true bhai-jaan!</li>
            </ul>
          </div>
          
          <div class="visual-element">
            <div class="geometric-pattern">
              <div class="pattern-line line-1"></div>
              <div class="pattern-line line-2"></div>
              <div class="pattern-line line-3"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <footer class="footer">
        <p>Made with 🩷 (our foam color) by ZepWash</p>
      </footer>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700;900&display=swap');

    .pamphlet-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #87CEEB 0%, #B0E0E6 50%, #E0F6FF 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      font-family: 'Poppins', sans-serif;
    }

    /* Header */
    .header {
      background: var(--white-transparent);
      backdrop-filter: blur(10px);
      padding: 20px 40px;
      border-radius: 15px;
      margin-bottom: 30px;
      box-shadow: 0 4px 20px var(--shadow-light);
    }

    .logo-container {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .logo-geometric {
      width: 40px;
      height: 40px;
      position: relative;
      background: var(--sky-blue-primary);
      transform: rotate(45deg);
      overflow: hidden;
    }

    .geometric-shape {
      position: absolute;
      width: 100%;
      height: 100%;
      background: var(--white);
      clip-path: polygon(20% 0%, 80% 0%, 60% 100%, 40% 100%);
    }

    .logo {
      font-size: 2rem;
      font-weight: 900;
      color: var(--sky-blue-dark);
      text-shadow: 0 2px 4px var(--shadow-light);
    }

    /* Single Large Pamphlet */
    .pamphlet {
      background: var(--white);
      border-radius: 25px;
      padding: 60px;
      box-shadow: 0 15px 50px var(--shadow-medium);
      max-width: 900px;
      width: 100%;
      min-height: 700px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .pamphlet-content {
      width: 100%;
      text-align: center;
    }

    .headline-section {
      margin-bottom: 50px;
    }

    .headline-section h2 {
      font-size: 4rem;
      font-weight: 900;
      color: var(--sky-blue-dark);
      line-height: 1.1;
      margin: 0;
      text-shadow: 0 2px 4px var(--shadow-light);
    }

    .tagline-section {
      margin-bottom: 60px;
    }

    .tagline-section p {
      font-size: 1.8rem;
      color: var(--text-secondary);
      line-height: 1.6;
      margin: 0;
      font-weight: 500;
    }

    .benefits-section {
      margin-bottom: 50px;
    }

    .benefits-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .benefits-list li {
      padding: 20px;
      color: var(--text-secondary);
      font-size: 1.3rem;
      position: relative;
      padding-left: 40px;
      text-align: left;
      background: var(--white-transparent);
      border-radius: 15px;
      box-shadow: 0 4px 15px var(--shadow-light);
      transition: all 0.3s ease;
      font-weight: 400;
    }

    .benefits-list li:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px var(--shadow-medium);
    }

    .benefits-list li::before {
      content: '•';
      position: absolute;
      left: 15px;
      color: var(--sky-blue-primary);
      font-weight: bold;
      font-size: 2rem;
    }

    .benefits-list li strong {
      font-weight: 700;
    }

    .visual-element {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 40px;
    }

    .geometric-pattern {
      position: relative;
      width: 200px;
      height: 200px;
    }

    .pattern-line {
      position: absolute;
      background: var(--sky-blue-primary);
      border-radius: 6px;
    }

    .line-1 {
      width: 120px;
      height: 8px;
      top: 40px;
      left: 0;
      transform: rotate(-45deg);
    }

    .line-2 {
      width: 90px;
      height: 8px;
      top: 100px;
      right: 0;
      transform: rotate(45deg);
    }

    .line-3 {
      width: 60px;
      height: 8px;
      bottom: 80px;
      left: 40px;
      transform: rotate(-30deg);
    }

    /* Footer */
    .footer {
      margin-top: 30px;
      background: var(--white-transparent);
      backdrop-filter: blur(10px);
      padding: 15px 30px;
      border-radius: 10px;
      box-shadow: 0 2px 10px var(--shadow-light);
    }

    .footer p {
      color: var(--text-secondary);
      font-size: 0.9rem;
      text-align: center;
      margin: 0;
      font-weight: 500;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .pamphlet {
        padding: 40px 30px;
        min-height: 600px;
      }

      .headline-section h2 {
        font-size: 3rem;
      }

      .tagline-section p {
        font-size: 1.4rem;
      }

      .benefits-list {
        grid-template-columns: 1fr;
        gap: 15px;
      }

      .benefits-list li {
        font-size: 1.1rem;
        padding: 15px;
        padding-left: 35px;
      }

      .geometric-pattern {
        width: 150px;
        height: 150px;
      }
    }

    @media (max-width: 480px) {
      .pamphlet-container {
        padding: 10px;
      }

      .header {
        padding: 15px 20px;
      }

      .logo {
        font-size: 1.5rem;
      }

      .pamphlet {
        padding: 30px 20px;
        min-height: 500px;
      }

      .headline-section h2 {
        font-size: 2.5rem;
      }

      .tagline-section p {
        font-size: 1.2rem;
      }

      .benefits-list li {
        font-size: 1rem;
        padding: 12px;
        padding-left: 30px;
      }
    }
  `]
})
export class EnvelopeComponent implements OnInit {
  ngOnInit() {
    // Add some initial animations
    setTimeout(() => {
      document.querySelector('.pamphlet-container')?.classList.add('fade-in');
    }, 100);
  }
}