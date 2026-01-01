import axios from 'axios';
import { useContext, useEffect, useReducer, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Rating from '../components/Rating';
import InteractiveRating from '../components/InteractiveRating';
import VirtualTryOn from '../components/VirtualTryOn';
import AISizeGuide from '../components/AISizeGuide';
import ARVisualization from '../components/ARVisualization';
import { Helmet } from 'react-helmet-async';
import LoadingBox from '../components/LoadingBox';
import MessageBox from '../components/MessageBox';
import { getError } from '../utils';
import { Store } from '../Store';
import Form from 'react-bootstrap/Form';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { toast } from 'react-toastify';


// Functional component for displaying product details and reviews

// Reducer function to manage the state based on dispatched actions
const reducer = (state, action) => {
  switch (action.type) {
    //for order review
    case 'REFRESH_PRODUCT':
      return { ...state, product: action.payload };
    case 'CREATE_REQUEST':
      return { ...state, loadingCreateReview: true };
    case 'CREATE_SUCCESS':
      return { ...state, loadingCreateReview: false };
    case 'CREATE_FAIL':
      return { ...state, loadingCreateReview: false };
    case 'DELETE_REQUEST':
      return { ...state, loadingDeleteReview: true };
    case 'DELETE_SUCCESS':
      return { ...state, loadingDeleteReview: false };
    case 'DELETE_FAIL':
      return { ...state, loadingDeleteReview: false };
    //for product
    case 'FETCH_REQUEST':
      return { ...state, loading: true };
    case 'FETCH_SUCCESS':
      return { ...state, product: action.payload, loading: false };
    case 'FETCH_FAIL':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};



function ProductScreen() {

  // useRef to store a reference to the reviews section for scrolling
  let reviewsRef = useRef();

  // State variables for rating and comment inputs
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  
  // AI Modal states
  const [showVirtualTryOn, setShowVirtualTryOn] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showARVisualization, setShowARVisualization] = useState(false);
  
  const navigate = useNavigate();

  // Extracting parameters from the URL using useParams
  const params = useParams();
  const { slug } = params;

  // useReducer to manage state and dispatch actions using the defined reducer
  const [{ loading, error, product, loadingCreateReview, loadingDeleteReview }, dispatch] =
    useReducer(reducer, {
      product: [],
      loading: true,
      error: '',
    });



  // uses the useEffect hook to fetch product data when the component mounts or when the slug parameter changes.
  useEffect(() => {
    const fetchData = async () => {
      dispatch({ type: 'FETCH_REQUEST' });
      try {
        //${slug} is the value of slug user entered in the url
        const result = await axios.get (`/api/products/slug/${slug}`);
        // if the request is successful, it dispatches a 'FETCH_SUCCESS' action with the fetched data.
        dispatch({ type: 'FETCH_SUCCESS', payload: result.data });
      } catch (err) {
        dispatch({ type: 'FETCH_FAIL', payload: getError(err) });
      }
    };
    fetchData();
  }, [slug]);     // run useEffect when slug change (when user click on a different product)



  
  // Extracting cart and user information from the global state using useContext
  const { state, dispatch: ctxDispatch } = useContext(Store);
  const { cart, userInfo } = state; //diconstructing



  // Event handler for adding the product to the cart
  const addToCartHandler = async () => {
    //if current product exist in cart, increase quantity by 1 when clicked
    const existItem = cart.cartItems.find((x) => x._id === product._id);
    const quantity = existItem ? existItem.quantity + 1 : 1;
    //ajax request to current product to check if the product stock is less than the quantity im going to add to the cart
    const { data } = await axios.get(`/api/products/${product._id}`);
    if (data.countInStock < quantity) {
      toast.error('Sorry. Product is out of stock');
      return;
    }

    // Dispatch an action to add the item to the cart
    ctxDispatch({
      type: 'CART_ADD_ITEM',
      payload: { ...product, quantity },
    });
    //redirect user to cart screen
    navigate('/cart');
  };



  // Event handler for submitting a review
  const submitHandler = async (e) => {
    e.preventDefault();
    if (!comment || !rating) {
      toast.error('Please enter comment and rating');
      return;
    }
    try {
      // Send a POST request to submit the review
      const { data } = await axios.post(
        `/api/products/${product._id}/reviews`,
        { rating, comment, name: userInfo.name },
        {
          headers: { Authorization: `Bearer ${userInfo.token}` },   //server requires valid user token to access protected routes
        }
      );

      // Dispatch actions for order review
      dispatch({
        type: 'CREATE_SUCCESS',
      });
      toast.success('Review submitted successfully');

      // Update product reviews and ratings
      product.reviews.unshift(data.review);
      product.numReviews = data.numReviews;
      product.rating = data.rating;

      // Refresh the product in the global state
      dispatch({ type: 'REFRESH_PRODUCT', payload: product });

      // Scroll to the reviews section
      window.scrollTo({
        behavior: 'smooth',
        top: reviewsRef.current.offsetTop,
      });
    } catch (error) {
      toast.error(getError(error));
      dispatch({ type: 'CREATE_FAIL' });
    }
  };

  // Event handler for deleting a review
  const deleteReviewHandler = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        dispatch({ type: 'DELETE_REQUEST' });
        
        const { data } = await axios.delete(
          `/api/products/${product._id}/reviews/${reviewId}`,
          {
            headers: { Authorization: `Bearer ${userInfo.token}` },
          }
        );

        dispatch({ type: 'DELETE_SUCCESS' });
        toast.success('Review deleted successfully');

        // Remove the review from the product reviews array
        product.reviews = product.reviews.filter((review) => review._id !== reviewId);
        product.numReviews = data.numReviews;
        product.rating = data.rating;

        // Refresh the product in the global state
        dispatch({ type: 'REFRESH_PRODUCT', payload: product });
      } catch (error) {
        toast.error(getError(error));
        dispatch({ type: 'DELETE_FAIL' });
      }
    }
  };




  return loading ? (
    <LoadingBox />
  ) : error ? (
    <MessageBox variant="danger">{error}</MessageBox>
  ) : (
    <div>
      {/* Displaying product details */}
      <Row>
        <Col md={6}>
          <img
            className="img-large"
            src={product.image}
            alt={product.name}
          ></img>
        </Col>
        <Col md={3}>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <Helmet>
                <title>{product.name}</title>
              </Helmet>
              <h1>{product.name}</h1>
            </ListGroup.Item>
            <ListGroup.Item>
              <Rating
                rating={product.rating}
                numReviews={product.numReviews}
              ></Rating>
            </ListGroup.Item>
            <ListGroup.Item>Price : ${product.price}</ListGroup.Item>
            <ListGroup.Item>
              Description:
              <p>{product.description}</p>
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={3}>
          <Card>
            <Card.Body>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <Row>
                    <Col>Price:</Col>
                    <Col>${product.price}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item>
                  <Row>
                    <Col>Status:</Col>
                    <Col>
                      {product.countInStock > 0 ? (
                        <Badge bg="success">In Stock</Badge>
                      ) : (
                        <Badge bg="danger">Unavailable</Badge>
                      )}
                    </Col>
                  </Row>
                </ListGroup.Item>

                {/*conditionally render the Add to Cart button*/}
                {product.countInStock > 0 && (
                  <ListGroup.Item>
                    <div className="d-grid gap-2">
                      <Button onClick={addToCartHandler} variant="primary">
                        <i className="fas fa-shopping-cart me-2"></i>
                        Add to Cart
                      </Button>
                      
                      {/* AI Features Buttons */}
                      <Row className="g-2">
                        <Col xs={4}>
                          <Button 
                            variant="outline-success" 
                            size="sm" 
                            className="w-100 ai-feature-btn"
                            onClick={() => setShowVirtualTryOn(true)}
                          >
                            <i className="fas fa-magic d-block"></i>
                            <small>Try On</small>
                          </Button>
                        </Col>
                        <Col xs={4}>
                          <Button 
                            variant="outline-info" 
                            size="sm" 
                            className="w-100 ai-feature-btn"
                            onClick={() => setShowSizeGuide(true)}
                          >
                            <i className="fas fa-ruler d-block"></i>
                            <small>Size AI</small>
                          </Button>
                        </Col>
                        <Col xs={4}>
                          <Button 
                            variant="outline-warning" 
                            size="sm" 
                            className="w-100 ai-feature-btn"
                            onClick={() => setShowARVisualization(true)}
                          >
                            <i className="fas fa-eye d-block"></i>
                            <small>AR View</small>
                          </Button>
                        </Col>
                      </Row>
                    </div>
                  </ListGroup.Item>
                )}
                
                {/* AI Features Section */}
                <ListGroup.Item>
                  <h6 className="mb-3">🤖 AI Shopping Assistant</h6>
                  <div className="d-grid gap-2">
                    <Button 
                      variant="info" 
                      size="sm"
                      onClick={() => setShowVirtualTryOn(true)}
                    >
                      👗 Virtual Try-On
                    </Button>
                    <Button 
                      variant="success" 
                      size="sm"
                      onClick={() => setShowSizeGuide(true)}
                    >
                      📏 AI Size Guide
                    </Button>
                    <Button 
                      variant="warning" 
                      size="sm"
                      onClick={() => setShowARVisualization(true)}
                    >
                      🥽 AR Visualization
                    </Button>
                  </div>
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      {/*Order Reviews*/}
      <div className="my-3">
        <h2 ref={reviewsRef}>Reviews</h2>
        <div className="mb-3">
          {product.reviews.length === 0 && (
            <MessageBox>There is no review</MessageBox>
          )}
        </div>
        <ListGroup>
          {product.reviews.map((review) => (
            <ListGroup.Item key={review._id}>
              <div className="d-flex justify-content-between align-items-start">
                <div className="flex-grow-1">
                  <strong>{review.name}</strong>
                  <Rating rating={review.rating} caption=" "></Rating>
                  <p>{review.createdAt.substring(0, 10)}</p>
                  <p>{review.comment}</p>
                </div>
                {userInfo && userInfo.name === review.name && (
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => deleteReviewHandler(review._id)}
                    disabled={loadingDeleteReview}
                  >
                    {loadingDeleteReview ? 'Deleting...' : 'Delete'}
                  </Button>
                )}
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
        <div className="my-3">
          {userInfo ? (
            <form onSubmit={submitHandler}>
              <h2>Write a customer review</h2>
              <Form.Group className="mb-3" controlId="rating">
                <Form.Label>Rating</Form.Label>
                <InteractiveRating 
                  rating={rating} 
                  setRating={setRating}
                  size="1.5em"
                />
              </Form.Group>
              <FloatingLabel
                controlId="floatingTextarea"
                label="Comments"
                className="mb-3"
              >
                <Form.Control
                  as="textarea"
                  placeholder="Leave a comment here"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </FloatingLabel>

              <div className="mb-3">
                <Button disabled={loadingCreateReview} type="submit">
                  Submit
                </Button>
                {loadingCreateReview && <LoadingBox></LoadingBox>}
              </div>
            </form>
          ) : (
            <MessageBox>
              Please{' '}
              <Link to={`/signin?redirect=/product/${product.slug}`}>
                Sign In
              </Link>{' '}
              to write a review
            </MessageBox>
          )}
        </div>
      </div>
      
      {/* AI Feature Modals */}
      <VirtualTryOn 
        product={product}
        show={showVirtualTryOn}
        onHide={() => setShowVirtualTryOn(false)}
      />
      
      <AISizeGuide 
        product={product}
        show={showSizeGuide}
        onHide={() => setShowSizeGuide(false)}
      />
      
      <ARVisualization 
        product={product}
        show={showARVisualization}
        onHide={() => setShowARVisualization(false)}
      />
    </div>
  );
}
export default ProductScreen;
