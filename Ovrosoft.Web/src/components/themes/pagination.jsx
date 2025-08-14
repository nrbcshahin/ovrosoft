'use client';

import React, { useState } from "react";

export default function Pagination({ total }) {


  return (
    <div className="flex justify-center space-x-1">
      <a href="#" className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-sm text-gray-700">
        Prev
      </a>
      {
        Array.from({ length: total }, (_, i) => {
          const x = i + 1;
          return (
            <button key={x} className="px-4 py-2 rounded-full text-sm text-gray-700 hover:bg-gray-200">
              {x}
            </button>
          )
        })
      }
      <a href="#" className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-sm text-gray-700">
        Next
      </a>
    </div>
  );
};