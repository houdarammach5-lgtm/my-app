function Header() {
  let ti = 19;
  let msg = "Bonjour";

  if (ti > 15) {
    msg = "Bonsoir";
  }
let styleB={
  color:"blue",
  backgroundColor:"aliceblue",
  padding:10,
  boderRadius:"1rem"
};
  return (
    <header>
      <h1>Mon Site React</h1>
      <p>Bienvenue sur mon site !</p>
      <h2 style={styleB}>{msg}</h2>
      
    </header>
  );
}

export default Header;
