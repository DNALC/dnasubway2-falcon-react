import React from "react";
import { Row, Col } from "react-bootstrap";
import Select from "../Select";
import Edit from "../Edit";
import Analyze from "../Analyze";
import SectionHeader from "./SectionHeader";


const ScrollSetup = () => {
    return (
        <Col>
            <Row>
                <SectionHeader title='Select'></SectionHeader>
                <Select></Select>
            </Row>
            <Row>
                <SectionHeader title='Edit'></SectionHeader>
                <Edit></Edit>
            </Row>
            <Row>
                <SectionHeader title='Analyze'></SectionHeader>
                <Analyze></Analyze>
            </Row>
        </Col>
    );
}

export default ScrollSetup