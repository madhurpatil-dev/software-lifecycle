import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-content">
      <router-outlet></router-outlet>
    </div>
    <footer class="site-footer">
      <p>
        <span>© 2026</span>
        <a href="https://www.linkedin.com/in/madhurpatilofficial/" target="_blank" rel="noopener noreferrer" aria-label="Madhur Dhondu Patil on LinkedIn">
          Madhur Dhondu Patil
        </a>
      </p>
    </footer>
  `,
  styles: [`
    :host {
      display: flex;
      min-height: 100vh;
      flex-direction: column;
    }

    .app-content {
      display: flex;
      flex: 1 0 auto;
      flex-direction: column;
    }

    .app-content > router-outlet + * {
      flex: 1 0 auto;
    }

    .site-footer {
      flex-shrink: 0;
      padding: 20px 24px;
      border-top: 1px solid #dce3ee;
      background: rgb(255 255 255 / 82%);
      color: #647087;
      font-size: 0.84rem;
      text-align: center;
    }

    .site-footer p {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 18px;
      margin: 0;
    }

    .site-footer a {
      color: #23439f;
      font-weight: 650;
      text-decoration-color: transparent;
      text-underline-offset: 3px;
      transition: text-decoration-color 140ms ease;
    }

    .site-footer a:hover,
    .site-footer a:focus-visible {
      text-decoration-color: currentColor;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AppComponent {}
