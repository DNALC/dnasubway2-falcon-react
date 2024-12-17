import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Card, Col, Row } from 'react-bootstrap';
import corner4 from 'assets/img/illustrations/corner-4.png';
import createMarkup from 'helpers/createMarkup';

const SectionHeader = ({
    title,
    preTitle,
    titleTag: TitleTag,
    description,
    image,
    col,
    children,
    ...rest
}) => (
    <Row className="mt-2 mb-0 mx-0 px-4 align-items-center justify-content-start text-start flex-fill" style={{ backgroundColor: '#0039A6', WebkitTextFillColor: 'white', borderRadius: 0, gap: 0 }}{...rest}>


      
            {preTitle && <h6 className="">{preTitle}</h6>}
            <TitleTag className="mb-0">{title}</TitleTag>
            {description && (
                <p
                    className={classNames('mt-2', { 'mb-0': !children })}
                    dangerouslySetInnerHTML={createMarkup(description)}
                />
            )}
            {children}
      
    </Row>
)

SectionHeader.propTypes = {
    title: PropTypes.string.isRequired,
    preTitle: PropTypes.string,
    titleTag: PropTypes.string,
    description: PropTypes.string,
    col: PropTypes.shape(Col.propTypes),
    image: PropTypes.string,
    className: PropTypes.string,
    children: PropTypes.node
};

SectionHeader.defaultProps = { col: { lg: 8 }, titleTag: 'h2' };

export default SectionHeader;
