import logo from './logo.svg';
import './App.css';

// example data
const user = {
  name: "herold",
  img: "/logo192.png",
  imageSize: 90,
}

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          React Testing App
        </p>
        <MyButton/>
        <Content/>
      </header>
    </div>
  );
}

function Content() {
  let content;
  if (true) {
    content = <About/>;
  } else {
    content = <User/>;
  }
  return (
    <div>
      {content}
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>About</h1>
      <img src="/logo512.png"/>
      <p>This is the about page</p>
    </div>
  );
}

function User() {
  return (
    <div>
      <h1>{user.name}</h1>
      <img src={user.img}/>
    </div>
  );
}

function MyButton() {
  return (
    <button>Press me</button>
  );
}

export default App;
