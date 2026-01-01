import React, { useContext, useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import Button from "react-bootstrap/Button";
import context from "react-bootstrap/esm/AccordionContext";
import { Navigate, useNavigate } from "react-router-dom";
import { Store } from "../Store";
import CheckoutSteps from "../components/CheckoutSteps";
import { validatePostalCode } from "../utils";
import { toast } from 'react-toastify';

export default function ShippingAddressScreen() {
  const navigate = useNavigate();
  const { state, dispatch: ctxDispatch } = useContext(Store);
  const {
    userInfo,
    cart: { shippingAddress },
  } = state;

  const [fullName, setFullName] = useState(shippingAddress.fullName || "");
  const [address, setAddress] = useState(shippingAddress.address || "");
  const [city, setCity] = useState(shippingAddress.city || "");
  const [postalCode, setPostalCode] = useState(
    shippingAddress.postalCode || ""
  );

  //useEffect for send an ajax request to get the dashboard data
  //try and catch beacuse we have to catch any error on ajax requests to backend
  useEffect(() => {
    if (!userInfo) {
      navigate("/signin?redirect=/shipping");
    }
  }, [userInfo, navigate]);

  const [country, setCountry] = useState(shippingAddress.country || "");

  const submitHandler = (e) => {
    e.preventDefault();
    
    // Validate postal code for the selected country
    if (!validatePostalCode(postalCode, country)) {
      toast.error(`Please enter a valid postal code for ${country}`);
      return;
    }
    
    ctxDispatch({
      type: "SAVE_SHIPPING_ADDRESS",
      payload: {
        fullName,
        address,
        city,
        postalCode,
        country,
      },
    });
    localStorage.setItem(
      "shippingAddress",
      JSON.stringify({
        fullName,
        address,
        city,
        postalCode,
        country,
      })
    );
    navigate("/payment");
  };

  return (
    <div>
      <Helmet>
        <title>Shipping Address</title>
      </Helmet>

      <CheckoutSteps step1 step2></CheckoutSteps>
      <div className="container small-container">
        <h1 className="my-3">Shipping Address</h1>
        <Form onSubmit={submitHandler}>
          <Form.Group className="mb-3" controlId="fullName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              pattern="[A-Za-z]+ [A-Za-z]+"
              title="Enter first and last name"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="address">
            <Form.Label>Address</Form.Label>
            <Form.Control
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              pattern="{2,}"
              title="There are no addresses with 1 letter!"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="city">
            <Form.Label>City</Form.Label>
            <Form.Control
              value={city}
              onChange={(e) => setCity(e.target.value)}
              pattern="{2,}"
              title="There are no Cities with 1 letter!"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="postalCode">
            <Form.Label>Postal Code</Form.Label>
            <Form.Control
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder={
                country === "Ethiopia" ? "e.g., 1000 or 12345" :
                country === "USA" ? "e.g., 12345 or 12345-6789" :
                country === "Canada" ? "e.g., K1A 0A6" :
                country === "UK" ? "e.g., SW1A 1AA" :
                country === "Germany" ? "e.g., 10115" :
                country === "Australia" ? "e.g., 2000" :
                "Enter postal code"
              }
              required
            />
            {country && (
              <Form.Text className="text-muted">
                {country === "Ethiopia" && "Ethiopian postal codes are 4-5 digits (e.g., 1000, 12345)"}
                {country === "USA" && "US ZIP codes are 5 digits or 5+4 format (e.g., 12345 or 12345-6789)"}
                {country === "Canada" && "Canadian postal codes follow A1A 1A1 format"}
                {country === "UK" && "UK postcodes follow formats like SW1A 1AA"}
                {country === "Germany" && "German postal codes are 5 digits"}
                {country === "Australia" && "Australian postcodes are 4 digits"}
                {!["Ethiopia", "USA", "Canada", "UK", "Germany", "Australia"].includes(country) && 
                 "Please enter a valid postal code for your country"}
              </Form.Text>
            )}
          </Form.Group>
          <Form.Group className="mb-3" controlId="country">
            <Form.Label>Country</Form.Label>
            <Form.Control
              as="select"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            >
              <option value="">Select a country...</option>
              <option value="Ethiopia">Ethiopia</option>
              <option value="USA">United States</option>
              <option value="Canada">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="Germany">Germany</option>
              <option value="France">France</option>
              <option value="Italy">Italy</option>
              <option value="Spain">Spain</option>
              <option value="Australia">Australia</option>
              <option value="Japan">Japan</option>
              <option value="China">China</option>
              <option value="India">India</option>
              <option value="Brazil">Brazil</option>
              <option value="Mexico">Mexico</option>
              <option value="South Africa">South Africa</option>
              <option value="Nigeria">Nigeria</option>
              <option value="Kenya">Kenya</option>
              <option value="Egypt">Egypt</option>
            </Form.Control>
            {country && (
              <Form.Text className="text-muted">
                {country === "Ethiopia" && "Shipping: $15 (Free on orders over $150)"}
                {country === "USA" && "Shipping: $10 (Free on orders over $100)"}
                {country === "Canada" && "Shipping: $12 (Free on orders over $120)"}
                {country === "UK" && "Shipping: $8 (Free on orders over $80)"}
                {country === "Germany" && "Shipping: $9 (Free on orders over $90)"}
                {country === "Australia" && "Shipping: $20 (Free on orders over $200)"}
                {!["Ethiopia", "USA", "Canada", "UK", "Germany", "Australia"].includes(country) && 
                 "Shipping rates vary by country"}
              </Form.Text>
            )}
          </Form.Group>
          <div className="mb-3">
            <Button variant="primary" type="submit">
              Continue
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}
