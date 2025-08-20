import './App.css'

export default function App({
  message = "Wishing you a wonderful day 🎉",
  buttonText = "click me",
  onButtonClick = () => alert("Have a great success ahead"),
}) {
  return (
    <div className="gc">
      <div className="gc-card">
        <div className="gc-confetti" aria-hidden="true">✨</div>

        <h1 className="gc-title">Hi Folks</h1>
        <p className="gc-subtitle">Welcome to the Kalvium</p>
        <p className="gc-message">{message}</p>

        <button className="gc-btn" onClick={onButtonClick}>
          {buttonText}
        </button>
      </div>

      <footer className="gc-footer">
        Made with ❤ in React
      </footer>
    </div>
  );
}
