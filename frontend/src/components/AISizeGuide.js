import React, { useState } from 'react';
import { Modal, Button, Card, Row, Col, Form, Alert, ProgressBar } from 'react-bootstrap';
import { toast } from 'react-toastify';

const AISizeGuide = ({ product, show, onHide }) => {
  const [measurements, setMeasurements] = useState({
    height: '',
    weight: '',
    chest: '',
    waist: '',
    hips: '',
    shoeSize: '',
    preferredFit: 'regular'
  });
  
  const [sizeRecommendation, setSizeRecommendation] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Handle input changes
  const handleInputChange = (field, value) => {
    setMeasurements(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // AI Size Analysis
  const analyzeSizeWithAI = async () => {
    // Validate required fields
    const requiredFields = product?.category === 'Shoes' 
      ? ['height', 'weight', 'shoeSize']
      : ['height', 'weight', 'chest', 'waist'];
    
    const missingFields = requiredFields.filter(field => !measurements[field]);
    
    if (missingFields.length > 0) {
      toast.error(`Please fill in: ${missingFields.join(', ')}`);
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // AI Size Calculation Logic
      const recommendation = calculateAISize(measurements, product);
      setSizeRecommendation(recommendation);
      toast.success('AI size analysis complete!');
    } catch (error) {
      toast.error('Size analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // AI Size Calculation Algorithm
  const calculateAISize = (measurements, product) => {
    const { height, weight, chest, waist, hips, shoeSize, preferredFit } = measurements;
    
    // BMI calculation
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    
    let recommendedSize;
    let confidence = 0.85;
    let fitNotes = [];
    
    if (product?.category === 'Shoes') {
      // Shoe size logic
      recommendedSize = shoeSize;
      fitNotes.push('Based on your provided shoe size');
      
      if (preferredFit === 'loose') {
        recommendedSize = (parseFloat(shoeSize) + 0.5).toString();
        fitNotes.push('Sized up for comfortable fit');
      }
    } else {
      // Clothing size logic
      const chestNum = parseFloat(chest);
      const waistNum = parseFloat(waist);
      
      // Size mapping algorithm
      if (chestNum <= 86 && waistNum <= 76) {
        recommendedSize = 'XS';
      } else if (chestNum <= 91 && waistNum <= 81) {
        recommendedSize = 'S';
      } else if (chestNum <= 96 && waistNum <= 86) {
        recommendedSize = 'M';
      } else if (chestNum <= 101 && waistNum <= 91) {
        recommendedSize = 'L';
      } else if (chestNum <= 106 && waistNum <= 96) {
        recommendedSize = 'XL';
      } else {
        recommendedSize = 'XXL';
      }
      
      // Adjust for preferred fit
      if (preferredFit === 'tight' && recommendedSize !== 'XS') {
        const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
        const currentIndex = sizes.indexOf(recommendedSize);
        recommendedSize = sizes[currentIndex - 1];
        fitNotes.push('Sized down for tighter fit');
      } else if (preferredFit === 'loose' && recommendedSize !== 'XXL') {
        const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
        const currentIndex = sizes.indexOf(recommendedSize);
        recommendedSize = sizes[currentIndex + 1];
        fitNotes.push('Sized up for looser fit');
      }
      
      // BMI adjustments
      if (bmi < 18.5) {
        fitNotes.push('Consider sizing down for better fit');
        confidence = 0.78;
      } else if (bmi > 25) {
        fitNotes.push('Consider sizing up for comfort');
        confidence = 0.82;
      }
      
      // Product-specific adjustments
      if (product?.category === 'Jackets') {
        fitNotes.push('Jacket sizing allows for layering');
      } else if (product?.category === 'Dresses') {
        if (hips && parseFloat(hips) > waistNum + 10) {
          fitNotes.push('Consider hip measurements for dress fit');
        }
      }
    }
    
    return {
      size: recommendedSize,
      confidence: confidence,
      fitNotes: fitNotes,
      measurements: measurements,
      bmi: bmi.toFixed(1),
      sizeChart: generateSizeChart(product?.category),
      alternatives: generateAlternatives(recommendedSize, product?.category)
    };
  };

  // Generate size chart
  const generateSizeChart = (category) => {
    if (category === 'Shoes') {
      return {
        'US 7': { eu: '38', uk: '5', cm: '24' },
        'US 8': { eu: '39', uk: '6', cm: '25' },
        'US 9': { eu: '40', uk: '7', cm: '26' },
        'US 10': { eu: '41', uk: '8', cm: '27' },
        'US 11': { eu: '42', uk: '9', cm: '28' }
      };
    }
    
    return {
      'XS': { chest: '81-86', waist: '71-76', hips: '86-91' },
      'S': { chest: '86-91', waist: '76-81', hips: '91-96' },
      'M': { chest: '91-96', waist: '81-86', hips: '96-101' },
      'L': { chest: '96-101', waist: '86-91', hips: '101-106' },
      'XL': { chest: '101-106', waist: '91-96', hips: '106-111' },
      'XXL': { chest: '106-111', waist: '96-101', hips: '111-116' }
    };
  };

  // Generate alternative sizes
  const generateAlternatives = (recommendedSize, category) => {
    if (category === 'Shoes') {
      const size = parseFloat(recommendedSize);
      return [
        { size: (size - 0.5).toString(), reason: 'Snug fit' },
        { size: (size + 0.5).toString(), reason: 'Loose fit' }
      ];
    }
    
    const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    const currentIndex = sizes.indexOf(recommendedSize);
    const alternatives = [];
    
    if (currentIndex > 0) {
      alternatives.push({ size: sizes[currentIndex - 1], reason: 'Tighter fit' });
    }
    if (currentIndex < sizes.length - 1) {
      alternatives.push({ size: sizes[currentIndex + 1], reason: 'Looser fit' });
    }
    
    return alternatives;
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="fas fa-ruler me-2"></i>
          AI Size Guide: {product?.name}
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        {!sizeRecommendation ? (
          <Row>
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5><i className="fas fa-user-cog me-2"></i>Your Measurements</h5>
                </Card.Header>
                <Card.Body>
                  <Form>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Height (cm) *</Form.Label>
                          <Form.Control
                            type="number"
                            placeholder="170"
                            value={measurements.height}
                            onChange={(e) => handleInputChange('height', e.target.value)}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Weight (kg) *</Form.Label>
                          <Form.Control
                            type="number"
                            placeholder="70"
                            value={measurements.weight}
                            onChange={(e) => handleInputChange('weight', e.target.value)}
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    
                    {product?.category !== 'Shoes' && (
                      <>
                        <Row>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Chest (cm) *</Form.Label>
                              <Form.Control
                                type="number"
                                placeholder="90"
                                value={measurements.chest}
                                onChange={(e) => handleInputChange('chest', e.target.value)}
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Waist (cm) *</Form.Label>
                              <Form.Control
                                type="number"
                                placeholder="80"
                                value={measurements.waist}
                                onChange={(e) => handleInputChange('waist', e.target.value)}
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                        
                        <Form.Group className="mb-3">
                          <Form.Label>Hips (cm)</Form.Label>
                          <Form.Control
                            type="number"
                            placeholder="95"
                            value={measurements.hips}
                            onChange={(e) => handleInputChange('hips', e.target.value)}
                          />
                        </Form.Group>
                      </>
                    )}
                    
                    {product?.category === 'Shoes' && (
                      <Form.Group className="mb-3">
                        <Form.Label>Current Shoe Size (US) *</Form.Label>
                        <Form.Control
                          type="number"
                          step="0.5"
                          placeholder="9"
                          value={measurements.shoeSize}
                          onChange={(e) => handleInputChange('shoeSize', e.target.value)}
                        />
                      </Form.Group>
                    )}
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Preferred Fit</Form.Label>
                      <Form.Select
                        value={measurements.preferredFit}
                        onChange={(e) => handleInputChange('preferredFit', e.target.value)}
                      >
                        <option value="tight">Tight Fit</option>
                        <option value="regular">Regular Fit</option>
                        <option value="loose">Loose Fit</option>
                      </Form.Select>
                    </Form.Group>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5><i className="fas fa-info-circle me-2"></i>Measurement Guide</h5>
                </Card.Header>
                <Card.Body>
                  <div className="measurement-guide">
                    <h6>How to Measure:</h6>
                    <ul className="list-unstyled">
                      <li className="mb-2">
                        <i className="fas fa-arrows-alt-v text-primary me-2"></i>
                        <strong>Height:</strong> Stand straight against a wall
                      </li>
                      <li className="mb-2">
                        <i className="fas fa-weight text-primary me-2"></i>
                        <strong>Weight:</strong> Use a digital scale
                      </li>
                      {product?.category !== 'Shoes' && (
                        <>
                          <li className="mb-2">
                            <i className="fas fa-arrows-alt-h text-primary me-2"></i>
                            <strong>Chest:</strong> Around fullest part of chest
                          </li>
                          <li className="mb-2">
                            <i className="fas fa-arrows-alt-h text-primary me-2"></i>
                            <strong>Waist:</strong> Around narrowest part of waist
                          </li>
                          <li className="mb-2">
                            <i className="fas fa-arrows-alt-h text-primary me-2"></i>
                            <strong>Hips:</strong> Around fullest part of hips
                          </li>
                        </>
                      )}
                    </ul>
                    
                    <Alert variant="info" className="mt-3">
                      <i className="fas fa-lightbulb me-2"></i>
                      <strong>Tip:</strong> For best results, have someone help you measure or use a flexible measuring tape.
                    </Alert>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        ) : (
          <div>
            <Row>
              <Col md={8}>
                <Card className="mb-3">
                  <Card.Header className="bg-success text-white">
                    <h5 className="mb-0">
                      <i className="fas fa-check-circle me-2"></i>
                      AI Size Recommendation
                    </h5>
                  </Card.Header>
                  <Card.Body>
                    <Row className="text-center">
                      <Col md={4}>
                        <div className="size-recommendation">
                          <h1 className="display-4 text-success">{sizeRecommendation.size}</h1>
                          <p className="text-muted">Recommended Size</p>
                        </div>
                      </Col>
                      <Col md={4}>
                        <div className="confidence-score">
                          <h3 className="text-primary">{Math.round(sizeRecommendation.confidence * 100)}%</h3>
                          <p className="text-muted">AI Confidence</p>
                          <ProgressBar 
                            now={sizeRecommendation.confidence * 100} 
                            variant="success"
                            className="mt-2"
                          />
                        </div>
                      </Col>
                      <Col md={4}>
                        <div className="bmi-info">
                          <h3 className="text-info">{sizeRecommendation.bmi}</h3>
                          <p className="text-muted">BMI</p>
                        </div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
                
                <Card>
                  <Card.Header>
                    <h5><i className="fas fa-list-alt me-2"></i>AI Analysis Notes</h5>
                  </Card.Header>
                  <Card.Body>
                    <ul className="list-unstyled">
                      {sizeRecommendation.fitNotes.map((note, index) => (
                        <li key={index} className="mb-2">
                          <i className="fas fa-check text-success me-2"></i>
                          {note}
                        </li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
              
              <Col md={4}>
                <Card>
                  <Card.Header>
                    <h5><i className="fas fa-exchange-alt me-2"></i>Alternative Sizes</h5>
                  </Card.Header>
                  <Card.Body>
                    {sizeRecommendation.alternatives.map((alt, index) => (
                      <div key={index} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded">
                        <span className="fw-bold">{alt.size}</span>
                        <small className="text-muted">{alt.reason}</small>
                      </div>
                    ))}
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>
        )}
      </Modal.Body>
      
      <Modal.Footer>
        {!sizeRecommendation ? (
          <>
            <Button variant="secondary" onClick={onHide}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={analyzeSizeWithAI}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <i className="fas fa-spinner fa-spin me-2"></i>
                  Analyzing...
                </>
              ) : (
                <>
                  <i className="fas fa-brain me-2"></i>
                  Get AI Size Recommendation
                </>
              )}
            </Button>
          </>
        ) : (
          <>
            <Button 
              variant="outline-primary" 
              onClick={() => setSizeRecommendation(null)}
            >
              Try Again
            </Button>
            <Button variant="success" onClick={onHide}>
              <i className="fas fa-shopping-cart me-2"></i>
              Add Size {sizeRecommendation.size} to Cart
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default AISizeGuide;