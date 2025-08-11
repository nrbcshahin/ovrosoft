"use client";
import Editor from '@monaco-editor/react';
import { useState } from 'react';

export default function JsonToXml() {

    const [inputData, setInputData] = useState('');
    const [outputData, setOutputData] = useState('');

    const handleSubmit = () => {
        console.log(inputData);
        setOutputData(inputData)
    };

    return (
        <div>
            <section className="container mx-auto px-20 py-5">
                <h1 className='uppercase py-2 font-semibold text-center text-xl'>JSON to XML Converter</h1>
                <div class="grid grid-cols-2 gap-1 bg-gray-600 text-white px-4 uppercase rounded-t-md border border-b-0 py-3 font-semibold">
                    <div>
                        <h2>Input your JSON</h2>
                    </div>
                    <div className='flex justify-end'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 ml-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                        </svg>
                    </div>
                </div>

                <Editor
                    className='border rounded-md'
                    height="50vh"
                    width='100%'
                    defaultLanguage="xml"
                    theme='vs-light'
                    name="inputData"
                    defaultValue={inputData}
                    onChange={(e) => setInputData(e)} />

                <div className='text-center py-3'>
                    <button onClick={handleSubmit} className="px-4 py-1 bg-blue-500 text-white rounded-sm shadow-md">
                        Convert
                    </button>
                </div>

                <h2 className='uppercase rounded-t-md border border-b-0 bg-gray-600 text-white px-3 py-2 font-semibold'>Output XML</h2>
                <Editor
                    className='border rounded-t-md'
                    height="50vh"
                    width='100%'
                    defaultLanguage="xml"
                    theme='vs-light'
                    value={outputData}
                    options={{ readOnly: true }}
                    defaultValue='' />
            </section>
            <section className="container mx-auto px-20 py-5">
                <div className='border bg-white'>
                    bbb
                </div>
            </section>
        </div>
    );
}