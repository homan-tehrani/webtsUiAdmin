import React from "react";
import {CKEditor} from "@ckeditor/ckeditor5-react";
// import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import Editor from 'ckeditor5-custom-build/build/ckeditor';
import {ApiContentnative} from "../../../Api/Api";
import {useCountState} from "../../../../providers/CountProvider";
import {toast} from 'react-toastify';
const API_URL = `${ApiContentnative}api/v1/content/admin/CKeditor/`;
const token = localStorage.getItem('TOKEN')


export default function MyEditor({handleChange, ...props}) {
    const {stateSingleDataContent} = useCountState()
    const [singleDataContent, setSingleDataContent] = stateSingleDataContent
    function uploadAdapter(loader) {
        return {
            upload: () => {
                return new Promise((resolve, reject) => {
                    setSingleDataContent(["statusUploadImg",true])
                    const body = new FormData();
                    loader.file.then((file) => {
                        body.append("address", file);
                        body.append("contentId", props.id);
                        let headers = new Headers();
                        headers.append("Authorization", `Bearer ${token}`);
                        fetch(`${API_URL}`, {
                            method: "post",
                            body: body,
                            headers: headers
                        })
                            .then((res) => res.json())
                            .then((res) => {
                                toast.success("تصویر با موفقیت بارگزاری شد")
                                setSingleDataContent(["statusUploadImg",false])
                                resolve({
                                    default: res.data.address
                                });
                            })
                            .catch((err) => {
                                setSingleDataContent(["statusUploadImg",false])
                                toast.error("تصویر بارگزاری نشد")
                                reject(err);
                            });
                    });
                });
            }
        };
    }

    function uploadPlugin(editor) {
        editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
            return uploadAdapter(loader);
        };
    }
    return (
        <div className="App">
            <CKEditor
                config={{
                    language: "fa",
                    extraPlugins: [uploadPlugin],
                }}
                editor={Editor}
                onChange={(event, editor) => {
                    handleChange(editor.getData());
                }}
                data={props.data}
                {...props}
            />
        </div>
    );
}