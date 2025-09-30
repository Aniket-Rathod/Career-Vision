import React, { useState } from "react";
import { Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";
import FromField from "./FormField";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { hideLoading, showLoading } from "../features/loadingSlice";
import { getError } from "../utils/getError";
import api from "../utils/axios";
import { setUser } from "../features/userSlice";
import toast from "react-hot-toast";

function AuthCard() {
  const [firstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [certificate10, setCertificate10] = useState(null);
  const [certificate12, setCertificate12] = useState(null);
  const [extraCurricular, setExtraCurricular] = useState("");

  const location = useLocation();
  const isStudentLogin = location.pathname.includes("user-login");
  const isStudentReg = location.pathname.includes("user-reg");
  const { isLoading } = useSelector((state) => state.loading);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const bgStyle = {
    background: "rgba( 255, 255, 255, 0.1 )",
    boxShadow: "0 8px 32px 0 rgba( 31, 38, 135, 0.37 )",
    backdropFilter: "blur( 20px )",
    WebkitBackdropFilter: "blur( 20px )",
    borderRadius: "10px",
    minHeight: "500px",
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      dispatch(showLoading());
      const response = await api.post("/api/student-login", {
        email: email,
        password: password,
      });

      if (response?.status === 200) {
        const { user, token } = response?.data;
        const { firstname, lastname } = response?.data?.user;
        console.log(token);
        dispatch(setUser({ user, token }));
        toast.success(`Welcome Back ${firstname} ${lastname}`);
        navigate("/");
      }
      dispatch(hideLoading());

      console.log(response);
    } catch (error) {
      dispatch(hideLoading());
      getError(error);
    }
  };

  const handleRegistration = async (e) => {
    e.preventDefault();

    try {
      dispatch(showLoading());
      // const response = await api.post("/api/student-register", {

      //   firstname: firstName,
      //   lastname: LastName,
      //   mobile:mobile,
      //   email: email,
      //   password: password,
      // });

      // Create a FormData object for file uploads
      const formData = new FormData();
      formData.append("firstname", firstName);
      formData.append("lastname", LastName);
      formData.append("mobile", mobile);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("extraCurricularActivities", extraCurricular);
      if (certificate10) {
        formData.append("certificate10", certificate10);
      }
      if (certificate12) {
        formData.append("certificate12", certificate12);
      }

      const response = await api.post("/api/student-register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response?.status === 200) {
        const { user, token } = response?.data;
        const { firstname, lastname } = response?.data?.user;
        console.log(token);
        dispatch(setUser({ user, token }));
        toast.success(
          `Welcome ${firstname} ${lastname}. User account created successfully`
        );
        navigate("/");
      }
      dispatch(hideLoading());

      console.log(response);
    } catch (error) {
      dispatch(hideLoading());
      getError(error);
    }
  };

  return (
    <Form
      className=""
      onSubmit={
        isStudentLogin ? handleLogin : isStudentReg ? handleRegistration : null
      }
    >
      <Card
        className="rounded-5 p-3 mt-3"
        style={bgStyle}
        data-aos="zoom-in"
        data-aos-duration="500"
        data-aos-delay="300"
      >
        <Card.Body>
          <h1>
            {isStudentLogin
              ? "User Login"
              : isStudentReg
              ? "User Registration"
              : null}
          </h1>

          {isStudentLogin ? (
            <p className="text-end">
              New Member? <Link to="/auth/user-reg">Register</Link>
            </p>
          ) : isStudentReg ? (
            <p className="text-end">
              Already a Member? <Link to="/auth/user-login">Login</Link>
            </p>
          ) : null}

          {isStudentReg ? (
            <>
              <Row>
                <Col md={6}>
                  <FromField
                    label="First Name"
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </Col>
                <Col>
                  <FromField
                    label="Last Name"
                    type="text"
                    placeholder="Last Name"
                    value={LastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </Col>
              </Row>

              <FromField
                label="Mobile No."
                type="number"
                placeholder="Mobile No."
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />

              <Row>
                <Col>
                  <Form.Group controlId="certificate10">
                    <Form.Label>10th Certificate</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) => setCertificate10(e.target.files[0])}
                    />
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Group controlId="certificate12">
                    <Form.Label>12th Certificate</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) => setCertificate12(e.target.files[0])}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <FromField
                label="Extracurricular Activities"
                type="text"
                placeholder="Enter your extracurricular activities"
                value={extraCurricular}
                onChange={(e) => setExtraCurricular(e.target.value)}
              />
            </>
          ) : null}
          <FromField
            label="Email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <FromField
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Card.Body>
        <Card.Footer className="border-0">
          <Button type="submit" className="w-100 rounded-pill">
            {isLoading ? (
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />
            ) : isStudentLogin ? (
              "Login"
            ) : isStudentReg ? (
              "Register"
            ) : null}
          </Button>
        </Card.Footer>
      </Card>
    </Form>
  );
}

export default AuthCard;
