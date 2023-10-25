import React, {useEffect} from 'react';
import Sidebar from "./Sidebar/Sidebar";
import Loader from "./Temp/Loader/Loader";
import {useCountState} from "../providers/CountProvider";

const Front = () => {
    const {statelLoaderStatus} = useCountState();
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    useEffect(() => {
        setLoaderStatus(true)
    }, []);
    return (
        <>
            {loaderStatus ?
                <div className={" row wrapper_page"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <div className={"page__admin"}>
                                <div className={"row"}>
                                    <div className={"col-lg-3 col-md-12"}>
                                        <h1>menu</h1>
                                    </div>
                                    <div className={"col-lg-8 col-md-12"}>
                                        Conent
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                :
                <Loader/>
            }

        </>
    );
};

export default Front;