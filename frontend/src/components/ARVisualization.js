import React, { useState, useRef, useEffect } from 'react';
import { Modal, Button, Card, Row, Col, Form, Alert, Badge } from 'react-bootstrap';
import { toast } from 'react-toastify';

const ARVisualization = ({ product, show, onHide }) => {
  const [arMode, setArMode] = useState('3d'); // '3d', 'room', 'hand'
  const [isLoading, setIsLoading] = useState(false);
  const [arActive, setArActive] = useState(false);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  
  // AR Modes
  const arModes = {
    '3d': {
      name: '3D Product View',
      icon: 'fas fa-cube',
      description: 'Rotate and zoom the product in 3D space'
    },
    'room': {
      name: 'Room Placement',
      icon: 'fas fa-home',
      description: 'See how the product looks in your space'
    },
    'hand': {
      name: 'Hand Try-On',
      icon: 'fas fa-hand-paper',
      description: 'Try on accessories using your camera'
    }
  };

  // Initialize AR
  const initializeAR = async () => {
    setIsLoading(true);
    
    try {
      if (arMode === 'room' || arMode === 'hand') {
        // Request camera access for AR modes that need it
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }
      
      // Simulate AR initialization
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setArActive(true);
      toast.success('AR visualization ready!');
      
      // Start AR rendering
      startARRendering();
      
    } catch (error) {
      toast.error('AR initialization failed. Please check camera permissions.');
    } finally {
      setIsLoading(false);
    }
  };

  // Start AR rendering loop
  const startARRendering = () => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 640;
    canvas.height = 480;
    
    const renderLoop = () => {
      if (!arActive) return;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw video feed if available
      if (videoRef.current && (arMode === 'room' || arMode === 'hand')) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      } else {
        // Draw 3D background
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#f8f9fa');
        gradient.addColorStop(1, '#e9ecef');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      // Render AR content based on mode
      renderARContent(ctx);
      
      requestAnimationFrame(renderLoop);
    };
    
    renderLoop();
  };

  // Render AR content
  const renderARContent = (ctx) => {
    const time = Date.now() * 0.001;
    
    switch (arMode) {
      case '3d':
        render3DProduct(ctx, time);
        break;
      case 'room':
        renderRoomPlacement(ctx, time);
        break;
      case 'hand':
        renderHandTryOn(ctx, time);
        break;
    }
  };

  // Render 3D product visualization
  const render3DProduct = (ctx, time) => {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    const rotation = time * 0.5;
    
    // Draw rotating 3D-like product
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);
    
    // Product shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(-80, 60, 160, 20);
    
    // Product base (simulated 3D)
    const gradient = ctx.createLinearGradient(-60, -60, 60, 60);
    gradient.addColorStop(0, '#007bff');
    gradient.addColorStop(0.5, '#0056b3');
    gradient.addColorStop(1, '#004085');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(-60, -60, 120, 120);
    
    // Product highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(-60, -60, 120, 30);
    
    ctx.restore();
    
    // AR UI elements
    drawARUI(ctx, '3D Product View');
  };

  // Render room placement AR
  const renderRoomPlacement = (ctx, time) => {
    // Draw floor grid
    ctx.strokeStyle = 'rgba(0, 123, 255, 0.5)';
    ctx.lineWidth = 1;
    
    for (let i = 0; i < ctx.canvas.width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, ctx.canvas.height * 0.7);
      ctx.lineTo(i, ctx.canvas.height);
      ctx.stroke();
    }
    
    for (let i = ctx.canvas.height * 0.7; i < ctx.canvas.height; i += 20) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(ctx.canvas.width, i);
      ctx.stroke();
    }
    
    // Draw product in room
    const productX = ctx.canvas.width * 0.5;
    const productY = ctx.canvas.height * 0.6;
    const scale = 1 + Math.sin(time) * 0.1;
    
    ctx.save();
    ctx.translate(productX, productY);
    ctx.scale(scale, scale);
    
    // Product in room
    ctx.fillStyle = '#28a745';
    ctx.fillRect(-40, -40, 80, 80);
    
    // Product label
    ctx.fillStyle = 'white';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(product?.name || 'Product', 0, 5);
    
    ctx.restore();
    
    drawARUI(ctx, 'Room Placement');
  };

  // Render hand try-on AR
  const renderHandTryOn = (ctx, time) => {
    // Simulate hand detection
    const handX = ctx.canvas.width * 0.4 + Math.sin(time * 2) * 50;
    const handY = ctx.canvas.height * 0.6 + Math.cos(time * 1.5) * 30;
    
    // Draw hand outline (simulated)
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(handX, handY, 60, 0, Math.PI * 2);
    ctx.stroke();
    
    // Draw product on hand
    ctx.save();
    ctx.translate(handX, handY);
    
    if (product?.category === 'Jewelry') {
      // Ring or bracelet
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, 0, 25, 0, Math.PI * 2);
      ctx.stroke();
    } else if (product?.category === 'Accessories') {
      // Watch or accessory
      ctx.fillStyle = '#333';
      ctx.fillRect(-30, -10, 60, 20);
      ctx.fillStyle = '#007bff';
      ctx.fillRect(-25, -5, 50, 10);
    }
    
    ctx.restore();
    
    drawARUI(ctx, 'Hand Try-On');
  };

  // Draw AR UI elements
  const drawARUI = (ctx, mode) => {
    // AR mode indicator
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(10, 10, 200, 40);
    
    ctx.fillStyle = 'white';
    ctx.font = '16px Arial';
    ctx.fillText(`AR Mode: ${mode}`, 20, 35);
    
    // Product info
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(10, ctx.canvas.height - 80, 300, 70);
    
    ctx.fillStyle = 'white';
    ctx.font = '14px Arial';
    ctx.fillText(product?.name || 'Product Name', 20, ctx.canvas.height - 55);
    ctx.fillText(`$${product?.price || '0.00'}`, 20, ctx.canvas.height - 35);
    ctx.fillText(`Category: ${product?.category || 'Unknown'}`, 20, ctx.canvas.height - 15);
    
    // AR controls hint
    ctx.fillStyle = 'rgba(0, 123, 255, 0.8)';
    ctx.fillRect(ctx.canvas.width - 150, ctx.canvas.height - 40, 140, 30);
    
    ctx.fillStyle = 'white';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Tap to interact', ctx.canvas.width - 80, ctx.canvas.height - 20);
    ctx.textAlign = 'left';
  };

  // Stop AR
  const stopAR = () => {
    setArActive(false);
    
    // Stop camera if active
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAR();
    };
  }, []);

  return (
    <Modal show={show} onHide={onHide} size="xl" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="fas fa-eye me-2"></i>
          AR Visualization: {product?.name}
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        {!arActive ? (
          <Row>
            <Col md={8}>
              <Card>
                <Card.Header>
                  <h5><i className="fas fa-cog me-2"></i>Choose AR Mode</h5>
                </Card.Header>
                <Card.Body>
                  <Row>
                    {Object.entries(arModes).map(([key, mode]) => (
                      <Col md={4} key={key} className="mb-3">
                        <Card 
                          className={`h-100 cursor-pointer ${arMode === key ? 'border-primary' : ''}`}
                          onClick={() => setArMode(key)}
                          style={{ cursor: 'pointer' }}
                        >
                          <Card.Body className="text-center">
                            <i className={`${mode.icon} fa-3x text-primary mb-3`}></i>
                            <h6>{mode.name}</h6>
                            <p className="text-muted small">{mode.description}</p>
                            {arMode === key && (
                              <Badge bg="primary">Selected</Badge>
                            )}
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4}>
              <Card>
                <Card.Header>
                  <h5><i className="fas fa-info-circle me-2"></i>Product Info</h5>
                </Card.Header>
                <Card.Body>
                  <img 
                    src={product?.image} 
                    alt={product?.name}
                    className="img-fluid mb-3 rounded"
                  />
                  <h6>{product?.name}</h6>
                  <p className="text-muted">{product?.category}</p>
                  <p className="fw-bold text-primary">${product?.price}</p>
                  
                  <Alert variant="info" className="mt-3">
                    <i className="fas fa-lightbulb me-2"></i>
                    <strong>AR Features:</strong>
                    <ul className="mb-0 mt-2">
                      <li>360° product rotation</li>
                      <li>Real-time size comparison</li>
                      <li>Environmental placement</li>
                      <li>Interactive controls</li>
                    </ul>
                  </Alert>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        ) : (
          <div className="ar-container">
            <div className="position-relative">
              <canvas 
                ref={canvasRef}
                className="border rounded"
                style={{ width: '100%', maxHeight: '500px' }}
              />
              <video 
                ref={videoRef}
                autoPlay
                muted
                style={{ display: 'none' }}
              />
              
              {/* AR Controls */}
              <div className="position-absolute top-0 end-0 m-3">
                <Button 
                  variant="outline-light" 
                  size="sm" 
                  className="me-2"
                  onClick={() => {
                    stopAR();
                    setArMode(arMode === '3d' ? 'room' : arMode === 'room' ? 'hand' : '3d');
                    setTimeout(initializeAR, 500);
                  }}
                >
                  <i className="fas fa-sync-alt"></i>
                </Button>
                <Button 
                  variant="outline-light" 
                  size="sm"
                  onClick={stopAR}
                >
                  <i className="fas fa-stop"></i>
                </Button>
              </div>
            </div>
            
            <Row className="mt-3">
              <Col md={12}>
                <Alert variant="success">
                  <i className="fas fa-check-circle me-2"></i>
                  <strong>AR Active:</strong> {arModes[arMode].name} - 
                  {arMode === '3d' && ' Rotate your device to view different angles'}
                  {arMode === 'room' && ' Move your camera to place the product'}
                  {arMode === 'hand' && ' Show your hand to the camera for try-on'}
                </Alert>
              </Col>
            </Row>
          </div>
        )}
      </Modal.Body>
      
      <Modal.Footer>
        {!arActive ? (
          <>
            <Button variant="secondary" onClick={onHide}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={initializeAR}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin me-2"></i>
                  Initializing AR...
                </>
              ) : (
                <>
                  <i className="fas fa-play me-2"></i>
                  Start AR Experience
                </>
              )}
            </Button>
          </>
        ) : (
          <>
            <Button 
              variant="outline-primary" 
              onClick={stopAR}
            >
              <i className="fas fa-stop me-2"></i>
              Stop AR
            </Button>
            <Button variant="success" onClick={onHide}>
              <i className="fas fa-shopping-cart me-2"></i>
              Add to Cart
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default ARVisualization;