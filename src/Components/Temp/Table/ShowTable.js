import React from 'react';
import Table from "../Temp/Table/DataTable";
import data from './data.json';

const ShowTable = () => {
    return (
        <div>
            <Table data={data} items={['id', 'first_name','id' , 'email','id']}
                   buttonOperation={[['مشاهده',''],['ویرایش','user_edit']]}
                   header={['نام','وزن','وضعیت' , 'مدیریت' ,'']}
                   optionFilter={[['first_name', 'نام'],['email','ایمیل']]}/>
                   
        </div>
    );
};

export default ShowTable;