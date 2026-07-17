import SettingsForm from './components/SettingsForm';

function App() {
  return (
    <main className="page-shell">
      <section className="card" aria-labelledby="settings-title">
        <header className="card-header">
          <p className="eyebrow">Portfolio Settings</p>
          <h1 id="settings-title">Manage your profile details</h1>
          <p className="card-description">
            Keep your public portfolio information accurate and easy to find.
          </p>
        </header>
        <SettingsForm />
      </section>
    </main>
  );
}

export default App;
