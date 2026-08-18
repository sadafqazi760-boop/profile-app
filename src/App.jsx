import "./App.css";
import Profile from "./component/Profile";

function App() {
  return (
    <div className="app">
      <h1>My Profile</h1>

      <Profile
        name="Sadaf"
        age={18}
        course="Frontend Development"
        city="Peshawar"
      />
    </div>
  );
}

export default App;