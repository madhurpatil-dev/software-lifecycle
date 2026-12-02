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
      padding: 18px 20px;
      border-top: 1px solid #dce5e9;
      background: #fff;
      color: #60717b;
      font-size: 0.9rem;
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
      color: #075e68;
      font-weight: 650;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AppComponent {}
