import React, { useState, useEffect } from 'react';
import { Carousel, Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function HeroCarousel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % carouselItems.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const carouselItems = [
    {
      id: 1,
      background: "url(https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D) no-repeat center center / cover",
      title: 'Welcome to MarketHub',
      subtitle: 'Your Ultimate Shopping Destination',
      description: 'Discover amazing products at unbeatable prices with fast, reliable shipping worldwide.',
      buttonText: 'Shop Now',
      buttonLink: '/search?category=all&query=all',
      icon: '🛍️'
    },
    {
      id: 2,
      background: "url(https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D) no-repeat center center / cover",
      title: 'Premium Quality Products',
      subtitle: 'Curated Collection Just for You',
      description: 'From fashion to electronics, find everything you need with our quality guarantee.',
      buttonText: 'Explore Categories',
      buttonLink: '/search?category=all&query=all',
      icon: '⭐'
    },
    {
      id: 3,
      background: "url(https://images.unsplash.com/photo-1756138030026-af7a6bb1a193?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D) no-repeat center center / cover",
      title: 'Global Shipping Available',
      subtitle: 'We Ship to Ethiopia & Worldwide',
      description: 'Fast and secure delivery to your doorstep. Special rates for Ethiopian customers.',
      buttonText: 'Shop Now',
      buttonLink: '/search?category=all&query=all',
      icon: '🌍'
    }
  ];

  return (
    <Carousel 
      activeIndex={index} 
      onSelect={handleSelect}
      className="hero-carousel mb-4"
      fade
      controls={true}
      indicators={true}
    >
      {carouselItems.map((item) => (
        <Carousel.Item key={item.id}>
          <div 
            className="carousel-image-container"
            style={{
              height: '500px',
              background: item.background,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            <Container>
              <Row className="justify-content-center text-center">
                <Col lg={8}>
                  <div className="hero-content text-white">
                    <div 
                      className="hero-icon mb-3"
                      style={{
                        fontSize: '4rem',
                        animation: 'bounce 2s infinite'
                      }}
                    >
                      {item.icon}
                    </div>
                    <h1 
                      className="display-4 fw-bold mb-3"
                      style={{
                        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                        animation: 'fadeInUp 1s ease-out'
                      }}
                    >
                      {item.title}
                    </h1>
                    <h3 
                      className="mb-4"
                      style={{
                        textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                        animation: 'fadeInUp 1s ease-out 0.2s both'
                      }}
                    >
                      {item.subtitle}
                    </h3>
                    <p 
                      className="lead mb-4"
                      style={{
                        textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                        animation: 'fadeInUp 1s ease-out 0.4s both'
                      }}
                    >
                      {item.description}
                    </p>
                    <Link to={item.buttonLink} style={{ textDecoration: 'none' }}>
                      <Button 
                        variant="light" 
                        size="lg"
                        className="px-5 py-3"
                        style={{
                          animation: 'fadeInUp 1s ease-out 0.6s both',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                          border: 'none',
                          borderRadius: '50px',
                          fontWeight: 'bold',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                          transition: 'transform 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                      >
                        {item.buttonText}
                      </Button>
                    </Link>
                  </div>
                </Col>
              </Row>
            </Container>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default HeroCarousel;