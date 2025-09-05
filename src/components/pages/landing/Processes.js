import React from "react";
import processList from "data/feature/processList";
import Section from "components/common/Section";
import Process from "./Process";
import SectionHeader from "./SectionHeader";
import { isIterableArray } from "helpers/utils";
import {
  Accordion,
  AccordionBody,
  AccordionButton,
  AccordionHeader,
  AccordionItem,
  Button,
  Card,
  Col,
  Row,
} from "react-bootstrap";
import { Donut } from "react-awesome-shapes/dist/shapes/donut";
import Flex from "components/common/Flex";

//NOT USED

//Accordion that describes the Blue Line processes
const Processes = () => (
  <Section
    style={{
      background: "linear-gradient(#00000050, #000000)",
      height: "500px",
    }}
  >
    <SectionHeader
      style={{ color: "white" }}
      title="Explore the DNA Subway Lines"
    />

    <Accordion
      style={{ textAlign: "center", marginBottom: 10, borderRadius: 12 }}
    >
      <Accordion.Button
        className="align-items-center px-5"
        style={{ backgroundColor: "black", WebkitTextFillColor: "white" }}
      >
        <h4>
          <b>Blue Line:</b> <p>Determine Sequence Relationships</p>
        </h4>
      </Accordion.Button>
      <Accordion.Body
        className="mx-0 px-0"
        style={{
          paddingBottom: "40px",
          borderBottomLeftRadius: 12,
          borderBottomRightRadius: 12,
          padding: 0,
          height: "100%",
        }}
      >
        <Row
          className="align-content-center justify-content-center text-center mx-0 px-0"
          style={{}}
        >
          <Col className="mx-0 px-0" style={{}}>
            <Col
              sm={3}
              className="mx-0 px-0 text-center text-sm-center align-content-center justify-content-center position-relative"
              style={{ height: "100%" }}
            >
              <div
                style={{
                  height: 70,
                  width: "100%",
                  position: "absolute",
                  alignContent: "center",
                }}
              >
                <Row className="mx-0 align-items-center justify-content-center text-center">
                  <div
                    className="mx-0 px-0 align-self-center"
                    style={{
                      height: "30px",
                      backgroundColor: "#0039A6",
                      padding: 0,
                    }}
                  ></div>
                  <div
                    style={{
                      height: 70,
                      width: 70,
                      backgroundColor: "white",
                      borderRadius: "50%",
                      border: "12px solid #0039A6",
                      position: "absolute",
                    }}
                  />
                </Row>
              </div>
            </Col>
            <Row>
              <Col
                sm={3}
                className="mx-0 px-0 text-center text-sm-center align-content-center justify-content-center"
              >
                <div style={{ padding: "14px", paddingRight: "20px" }}>
                  <h4> Add Sqeuences</h4>{" "}
                  <p>Add reference data and other sequences to your analysis</p>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Accordion.Body>
    </Accordion>
  </Section>
);

export default Processes;
