import React, { useState, useRef, useEffect } from 'react';
import { Modal, Button, Card, Row, Col, Form, Alert, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';

const VirtualTryOn = ({ product, show, onHide }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [tryOnResult, setTryOnResult] = useState(null);
  const [userPhoto, setUserPhoto] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Initialize camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (error) {
      toast.error('Camera access denied. Please upload a photo instead.');
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      setCameraActive(false);
    }
  };

  // Capture photo from camera
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      
      canvas.toBlob((blob) => {
        setUserPhoto(blob);
        stopCamera();
        toast.success('Photo captured! Ready for virtual try-on.');
      }, 'image/jpeg', 0.8);
    }
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      setUserPhoto(file);
      toast.success('Photo uploaded! Ready for virtual try-on.');
    }
  };

  // AI Virtual Try-On Processing
  const processVirtualTryOn = async () => {
    if (!userPhoto) {
      toast.error('Please capture or upload a photo first');
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate AI processing (in real implementation, this would call an AI service)
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock AI result - in production, this would be the actual AI-generated image
      const mockResult = {
        originalImage: URL.createObjectURL(userPhoto),
        tryOnImage: generateMockTryOnImage(product),
        confidence: 0.92,
        fitAnalysis: {
          size: 'M',
          fit: 'Perfect Fit',
          recommendations: [
            'This size fits your body measurements perfectly',
            'The style complements your body type',
            'Color matches well with your skin tone'
          ]
        }
      };
      
      setTryOnResult(mockResult);
      toast.success('Virtual try-on complete!');
    } catch (error) {
      toast.error('Virtual try-on failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Generate mock try-on image (placeholder for AI service)
  const generateMockTryOnImage = (product) => {
    // In production, this would be replaced with actual AI service call
    return `https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=600&fit=crop&crop=center&overlay=product`;
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="fas fa-magic me-2"></i>
          Virtual Try-On: {product?.name}
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        {!tryOnResult ? (
          <Row>
            <Col md={6}>
              <Card className="h-100">
                <Card.Header>
                  <h5><i className="fas fa-camera me-2"></i>Capture Your Photo</h5>
                </Card.Header>
                <Card.Body className="text-center">
                  {!cameraActive ? (
                    <div>
                      <video 
                        ref={videoRef} 
                        autoPlay 
                        muted 
                        style={{ width: '100%', maxHeight: '300px', display: 'none' }}
                      />
                      <div className="mb-3">
                        <Button 
                          variant="primary" 
                          onClick={startCamera}
                          className="me-2"
                        >
                          <i className="fas fa-camera me-2"></i>
                          Start Camera
                        </Button>
                        <Button 
                          variant="outline-primary" 
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <i className="fas fa-upload me-2"></i>
                          Upload Photo
                        </Button>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                      />
                      {userPhoto && (
                        <Alert variant="success">
                          <i className="fas fa-check-circle me-2"></i>
                          Photo ready for virtual try-on!
                        </Alert>
                      )}
                    </div>
                  ) : (
                    <div>
                      <video 
                        ref={videoRef} 
                        autoPlay 
                        muted 
                        style={{ width: '100%', maxHeight: '300px' }}
                      />
                      <div className="mt-3">
                        <Button 
                          variant="success" 
                          onClick={capturePhoto}
                          className="me-2"
                        >
                          <i className="fas fa-camera me-2"></i>
                          Capture Photo
                        </Button>
                        <Button 
                          variant="secondary" 
                          onClick={stopCamera}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                  <canvas ref={canvasRef} style={{ display: 'none' }} />
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={6}>
              <Card className="h-100">
                <Card.Header>
                  <h5><i className="fas fa-tshirt me-2"></i>Product Preview</h5>
                </Card.Header>
                <Card.Body className="text-center">
                  <img 
                    src={product?.image} 
                    alt={product?.name}
                    style={{ width: '100%', maxHeight: '300px', objectFit: 'contain' }}
                  />
                  <h6 className="mt-3">{product?.name}</h6>
                  <p className="text-muted">{product?.category}</p>
                  <p className="fw-bold text-primary">${product?.price}</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        ) : (
          <Row>
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5><i className="fas fa-user me-2"></i>Original Photo</h5>
                </Card.Header>
                <Card.Body className="text-center">
                  <img 
                    src={tryOnResult.originalImage} 
                    alt="Original"
                    style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }}
                  />
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5>
                    <i className="fas fa-magic me-2"></i>
                    Virtual Try-On Result
                    <span className="badge bg-success ms-2">
                      {Math.round(tryOnResult.confidence * 100)}% Match
                    </span>
                  </h5>
                </Card.Header>
                <Card.Body className="text-center">
                  <img 
                    src={tryOnResult.tryOnImage} 
                    alt="Try-on Result"
                    style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }}
                  />
                </Card.Body>
              </Card>
            </Col>
            
            <Col xs={12} className="mt-3">
              <Card>
                <Card.Header>
                  <h5><i className="fas fa-chart-line me-2"></i>AI Fit Analysis</h5>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={4}>
                      <div className="text-center">
                        <h3 className="text-primary">{tryOnResult.fitAnalysis.size}</h3>
                        <p className="text-muted">Recommended Size</p>
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="text-center">
                        <h5 className="text-success">{tryOnResult.fitAnalysis.fit}</h5>
                        <p className="text-muted">Fit Quality</p>
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="text-center">
                        <h5 className="text-info">{Math.round(tryOnResult.confidence * 100)}%</h5>
                        <p className="text-muted">AI Confidence</p>
                      </div>
                    </Col>
                  </Row>
                  
                  <h6 className="mt-3">AI Recommendations:</h6>
                  <ul className="list-unstyled">
                    {tryOnResult.fitAnalysis.recommendations.map((rec, index) => (
                      <li key={index} className="mb-2">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Modal.Body>
      
      <Modal.Footer>
        {!tryOnResult ? (
          <>
            <Button variant="secondary" onClick={onHide}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={processVirtualTryOn}
              disabled={!userPhoto || isLoading}
            >
              {isLoading ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Processing AI Try-On...
                </>
              ) : (
                <>
                  <i className="fas fa-magic me-2"></i>
                  Start Virtual Try-On
                </>
              )}
            </Button>
          </>
        ) : (
          <>
            <Button 
              variant="outline-primary" 
              onClick={() => {
                setTryOnResult(null);
                setUserPhoto(null);
              }}
            >
              Try Again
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

export default VirtualTryOn;