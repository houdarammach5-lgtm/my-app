
function Content(param){
  const p = {code:1,produit_name:"pc asus","Prix":100};
  function somme(a,b){
    return a+b;
  }
  function multiplication(a,b){
    return a*b;
  }
    return(
        <div>
          
        <h1>Lorem ipsum dolor sit.</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis, autem obcaecati nihil, nostrum distinctio at laborum culpa molestias delectus in libero.</p>
       <h2>Produits details</h2>
       <ul>
        <li>Code:{p.code}</li>
        <li>name:{p.produit_name}</li>
        <li>prix:{p.Prix}</li>
       </ul>
       <h3>Sum Function result</h3>
       <p>5+10= {somme(5,10)}</p>
       <p>3+4= {somme(3,4)}</p>

         <h3>multiplication Function result</h3>
       <p>5*10= {multiplication(5,10)}</p>
       <p>3*4= {multiplication(3,4)}</p>
        </div>
        
    );
}
export default Content;