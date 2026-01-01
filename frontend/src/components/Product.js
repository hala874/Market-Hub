import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import Rating from './Rating';
import axios from 'axios';
import { useContext, useState } from 'react';
import { Store } from '../Store';
import { toast } from 'react-toastify';



// The Product component receives a 'product' prop containing information about a specific product.
function Product (props) {

  const { product } = props;

  // Extracting cartItems from the global state using useContext
  const { state, dispatch: ctxDispatch } = useContext (Store);
  const { cart: { cartItems },  } = state;

  // State to manage the "Add to Cart" button click animation
  const [isClicked, setIsClicked] = useState (false);
  // State to handle image loading errors
  const [imageError, setImageError] = useState(false);

  // Function to handle image loading errors
  const handleImageError = () => {
    setImageError(true);
  };

  // Function to create a placeholder image
  const getPlaceholderImage = (productName) => {
    const colors = {
      'Gray T-shirt': '#dddddd',
      'Workout blue set': '#4285f4',
      'White Pants': '#f8f9fa',
      'Crop cotton shirt': '#fef3c7'
    };
    const color = colors[productName] || '#e5e7eb';
    return `data:image/svg+xml;base64,${btoa(`
      <svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="${color}"/>
        <text x="50%" y="50%" font-size="16" text-anchor="middle" dy=".3em" fill="#6b7280">${productName}</text>
      </svg>
    `)}`;
  };

  
// Function to handle adding the product to the cart
  const addToCartHandler = async (item) => {
    const existItem = cartItems.find( (x) => x._id === product._id);

    const quantity = existItem ? existItem.quantity + 1 : 1;

    
    // Fetch product details, including updated quantity, from the server
    const { data } = await axios.get (`/api/products/${item._id}`, { quantity });


    // Check if the product is still in stock
    if (data.countInStock < quantity) {
      toast.error('Sorry. Product is out of stock');
      return;
    }

        // Dispatch an action to add the item to the cart
    ctxDispatch({
      type: 'CART_ADD_ITEM',
      payload: { ...item, quantity },
    });



        // Set the state to trigger the "Add to Cart" button click animation
    setIsClicked(true);

        // Reset the animation state after a short delay
    setTimeout(() => {
      setIsClicked(false);
    }, 200);

  };






  // <Card> ussed to display product information.
  return (
    <Card>
          {/* <Link> from react-router-dom used to navigate to the individual product page. */}
      <Link to={`/product/${product.slug}`}>
        <img 
          src={imageError ? getPlaceholderImage(product.name) : product.image} 
          className="card-img-top" 
          alt={product.name}
          onError={handleImageError}
          style={{
            width: '100%',
            height: '250px',
            objectFit: 'cover',
            backgroundColor: '#f8f9fa'
          }}
        />
      </Link>

      <Card.Body>
        <Link to={`/product/${product.slug}`}>
          <Card.Title>{product.name}</Card.Title>
        </Link>

        <Rating rating={product.rating} numReviews={product.numReviews} />

        <Card.Text>${product.price}</Card.Text>

        {/* Conditionally render either a disabled button (if out of stock) or an "Add to Cart" button */}
        {product.countInStock === 0 ? (
          <Button variant="light" disabled>
            Out of stock
          </Button>
        ) : (

            // onClick triggers addToCartHandler when the button is clicked
            <Button
            onClick = { () => addToCartHandler (product) }
            // Styling includes a transition effect for visual feedback on button click
            style = { {
              position: 'relative',
              transition: 'transform 200ms ease-out',
              transform: isClicked ? 'scale(0.95)' : 'none',
            } }
          >
            Add to cart
          </Button>

        )}
      </Card.Body>

    </Card>
  );
}

export default Product;