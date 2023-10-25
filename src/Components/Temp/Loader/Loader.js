import React from 'react';
import LoaderImg from '../../../Assets/image/loader.gif'
const Loader = () => {
    return (
        <div className={"wrapper__loader_page"}>
            <img src={LoaderImg} alt="loader_page"/>
        </div>
    );
};

export default Loader;