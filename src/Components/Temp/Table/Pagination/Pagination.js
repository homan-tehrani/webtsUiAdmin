import React from 'react';
import {usePagination, DOTS} from './UserPagination';
import {MDBIcon} from 'mdb-react-ui-kit';
import {useNavigate} from "react-router-dom";
import {useCountState} from '../../../../providers/CountProvider'

const Pagination = (props) => {
    let navigate = useNavigate();
    const {stateParamFilter} = useCountState()
    const [paramFilter, setParamFilter] = stateParamFilter
    const {
        // onPageChange,
        totalCount,
        siblingCount = 1,
        currentPage,
        pageSize,
        className
    } = props;
    const paginationRange = usePagination({
        currentPage,
        totalCount,
        siblingCount,
        pageSize
    });
    if (currentPage === 0 || paginationRange.length < 2) {
        return null;
    }
    const onNext = () => {
        console.log(paramFilter)
        navigate(`${props.url}?${paramFilter}&page=${currentPage + 1}`);
    };
    const onPageChange = (pageNumber) => {
        navigate(`${props.url}?${paramFilter}&page=${pageNumber}`);
    };
    const onPrevious = () => {
        navigate(`${props.url}?page=${currentPage - 1}`);
    };
    let lastPage = paginationRange[paginationRange.length - 1];
    return (
        <ul className={`pagination-container ${className}`}>
            <li className={`pagination-item ${currentPage === 1 ? 'disabled' : ''}`} onClick={() => onPrevious()}>
                <div className="arrow left d-flex align-items-center"><span>قبلی</span>
                </div>
            </li>
            {paginationRange.map((pageNumber, index) => {
                if (pageNumber === DOTS) {
                    return <li key={index} className="pagination-item dots">&#8230;</li>;
                }
                return (
                    <li key={index}
                        className={`pagination-item ${pageNumber === currentPage ? 'selected' : ''}`}
                        onClick={() => onPageChange(pageNumber)}
                    >
                        {pageNumber}
                    </li>
                );
            })}
            <li className={`pagination-item ${currentPage === lastPage ? 'disabled' : ''}`} onClick={() => onNext()}>
                <div className={"arrow right d-flex align-items-center"}><span className={""}>بعدی</span>
                </div>
            </li>
        </ul>
    );
};

export default Pagination;

