interface HeaderProps {
  onGoHome: () => void;
  isRecipeView: boolean;
}

export function Header({
  onGoHome,
  isRecipeView,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <button
          type="button"
          className="brand-lockup"
          onClick={onGoHome}
          aria-label="House of JNB — return to home"
        >
          <span className="brand-lockup__name">House of JNB</span>
        </button>

        <div className="header-controls">
          {!isRecipeView && (
            <nav className="header-nav" aria-label="Primary">
              <a className="header-nav__link" href="#calendar">
                The 25 Doors
              </a>
              <a className="header-nav__link" href="#dispatch">
                Daily Dispatch
              </a>
              <a className="header-nav__link" href="#about">
                About
              </a>
              <a className="header-nav__link" href="#/body-ready">
                Body Ready, Soul Ready
              </a>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
