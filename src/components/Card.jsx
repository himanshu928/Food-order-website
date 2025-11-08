import React from 'react';
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';
import image4 from '../assets/image4.jpg';
import image5 from '../assets/image5.jpg';
import image6 from '../assets/image6.jpg';
import image7 from '../assets/image7.jpg';
import image8 from '../assets/image8.jpg';  
import image9 from '../assets/image9.jpg';
// import "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css";
function Card() {
  return (
    <>
    <h1 style={{color:"white", textAlign:"center",margin:"20px", fontSize:"50px",fontFamily:"Varela Round", backgroundColor:"red", borderRadius:"10px"}}>Food Category</h1>
    <div style={{display:"flex", }}>
      <div className="card" style={{ width: "18rem", margin: "20px" }}>
  <img src={image1} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">Spicy Veggie Wrap</h5>
    <p className="card-text">Flavorful vegetable filling (carrots, peas, potatoes) wrapped tightly in a soft, homemade chapati. A quick and satisfying Indian-style roll.</p>
    <a href="/" className="btn btn-primary">View Product</a>
  </div>
</div>

 <div className="card" style={{ width: "18rem", margin: "20px" }}>
  <img src={image5} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">Spring Roles</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="/" className="btn btn-primary">View Product</a>
  </div>
</div>

 <div className="card" style={{ width: "18rem", margin: "20px" }}>
  <img src={image7} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">Capricciosa Pizza</h5>
    <p className="card-text">Thin-crust pizza loaded with juicy shrimp, black olives, capers, and fresh rocket leaves. Every slice promises a burst of rich, savory flavor.</p>
    <a href="/" className="btn btn-primary">View Product</a>
  </div>
</div>

 <div className="card" style={{ width: "18rem", margin: "20px" }}>
  <img src={image4} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">Quinoa Egg Salad</h5>
    <p className="card-text">Fresh, crunchy greens, sweet corn, colorful cabbage, and protein-packed quail eggs. A perfect, light, and healthy meal choice for a refreshing treat.</p>
    <a href="/" className="btn btn-primary">View Product</a>
  </div>
</div>

</div>

 <div style={{display:"flex", }}>
      <div className="card" style={{ width: "18rem", margin: "20px" }}>
  <img src={image2} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">Creamy Lentil Soup</h5>
    <p className="card-text">A warm bowl of rich lentil soup, garnished with fresh herbs and a slice of zesty lemon. Served with crunchy croutons and fresh tomatoes.</p>
    <a href="/" className="btn btn-primary">View Product</a>
  </div>
</div>

 <div className="card" style={{ width: "18rem", margin: "20px" }}>
  <img src={image6} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">Spring Roles</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="/" className="btn btn-primary">View Product</a>
  </div>
</div>

 <div className="card" style={{ width: "18rem", margin: "20px" }}>
  <img src={image3} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">Cheesy Margherita Slice</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="/" className="btn btn-primary">View Product</a>
  </div>
</div>

 <div className="card" style={{ width: "18rem", margin: "20px" }}>
  <img src={image8} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">Gourmet Beef Burger</h5>
    <p className="card-text">Juicy patty topped with crisp lettuce, melted cheese, bacon, and olives on a toasted sesame bun. Served with a cool milkshake on the side.</p>
    <a href="/" className="btn btn-primary">View Product</a>
  </div>
</div>

</div>
    </> 
  );
}

export default Card
