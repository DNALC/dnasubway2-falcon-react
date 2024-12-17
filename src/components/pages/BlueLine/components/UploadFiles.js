
import FalconDropzone from "components/common/FalconDropzone";
import React, { useContext } from "react"
import { Card, Row, Col, Button, Accordion, useAccordionButton, AccordionContext, AccordionButton, AccordionCollapse } from "react-bootstrap"
import MyDropzone from "./Dropzone";
import Flex from "components/common/Flex";
function CustomToggle({ children, eventKey, callback }) {

    const { activeEventKey } = useContext(AccordionContext);
    const decoratedOnClick = useAccordionButton(eventKey,
        () => callback && callback(eventKey)
    );
    const isCurrentEventKey = activeEventKey === eventKey;
    const text = { isCurrentEventKey } ? 'open' : 'close'
    return (
        <Accordion.Header
            style={{ backgroundColor: isCurrentEventKey ? '' : '' }}
            className='my-0 mx-0 px-0 flex-fill align-items-center justify-content-center text-center'
            onClick={decoratedOnClick}

        >
            {children}
        </Accordion.Header>
    );
}
const UploadFiles = () => {
    
    return (
        
            <Card className=' px-2 pb-2 justify-content-start align-content-center text-start flex-fill' style={{ }}>
<CustomToggle eventKey='3'>
<Card.Header>
                <h4 className=' mx-0 px-0'>Upload Files</h4>
                </Card.Header>
                </CustomToggle>
                <AccordionCollapse eventKey='3'>
                <Row className='mx-0 px-0 justify-content-center align-content-center flex-fill'>
                    <Row className='px-0 mx-0'>
                        <Col className='px-0 mx-0 flex-fill align-content-between '>
                            <MyDropzone className='mx-0 px-0 justify-content-center flex-fill align-content-center '></MyDropzone>
                        </Col>
                    </Row>
                    <Row className='justify-content-center text-end mx-0 px-0 pt-2'>
                        
<Col>
                            <Button
                                type='button'
                                size="md"
                                className="py-2 my-1 border-2 align-items-center"
                                style={{flex:1}}>
                                <p className="py-0 my-0 px-3">Save</p>
                            </Button>
                        </Col>
                    </Row>
                </Row>
                </AccordionCollapse>
            </Card >
      
    );
};
export default UploadFiles