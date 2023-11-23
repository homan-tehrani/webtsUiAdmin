import React from "react";
import {MDBIcon} from "mdb-react-ui-kit";
import {MDBBreadcrumb, MDBBreadcrumbItem} from 'mdb-react-ui-kit';
import {Link, useLocation} from "react-router-dom";

function Breadcrumbs({Breadcrumb}) {
    const location = useLocation()
    return (
        <>
            <MDBBreadcrumb>
                <MDBBreadcrumbItem active>
                    <Link to={'/'}>
                        <MDBIcon fas size="sm" icon="home" color="primary"/>
                    </Link>
                </MDBBreadcrumbItem>
                {
                    Breadcrumb.map((item, index) => (
                        <MDBBreadcrumbItem key={index}>
                            <Link to={item[1]} className={` ${location.pathname === item[1] && "action"}`}>
                                {item[0]}
                            </Link>
                        </MDBBreadcrumbItem>
                    ))
                }
            </MDBBreadcrumb>
        </>
    );
}

export default Breadcrumbs;
